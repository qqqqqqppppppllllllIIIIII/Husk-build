//! mis 引擎的 iOS 桥：把 `mdm-engine`（HTTP/FTP）与 `mdm-torrent`（librqbit / BT）包成一层
//! C ABI，给 SwiftUI 壳调用。
//!
//! 设计取舍（"最小可行"，不是终极方案）：
//!
//! 1. **一个进程一个 Tokio 运行时**，由 `MdmEngine` 持有。引擎的 `Download::start` /
//!    `resume_or_start` / `Torrents::start` 都必须在运行时上下文里调用，所以所有启动动作都
//!    发生在内部的 driver 协程里，不发生在 Swift 的调用线程上。
//! 2. **引擎句柄只待在 driver 这一个任务里**：`Download` 不跨线程、不共享，因此这里不需要
//!    假设它是 `Send`/`Sync`。BT 会话是 `Arc<Torrents>`（内部就是 `Arc<Session>`，本来就
//!    是并发安全的），加种子时克隆出去给一个独立任务做（磁力解析可能要几十秒，不能卡住
//!    driver）。C 侧的命令走一条 mpsc 通道，快照走一块只放"纯数据"的 `Mutex<Views>`。
//! 3. **跨语言只传 JSON 字符串**：不共享结构体布局，加字段不破 ABI，也不需要 UniFFI 的
//!    构建期代码生成。
//! 4. **每个入口 catch_unwind**：panic 不穿过 FFI 边界。
//!
//! 没做的事（留给下一轮）：全局限速（引擎的 `Limiter` 在私有模块里，外部拿不到）、
//! 队列/分组、计划任务、种子的选文件与分片图、tracker 列表。

use std::collections::HashMap;
use std::ffi::{c_char, CStr, CString};
use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use mdm_engine::download::{ConnStatus, State};
use mdm_engine::{Destination, Download, Options, Request};
use mdm_torrent::{Phase, Source, Torrents};
use serde::Deserialize;
use serde_json::{json, Value};
use tokio::sync::mpsc;

/// driver 的节拍：UI 0.5s 一刷，这里更快一点，让"完成"早半拍落到快照里。
const TICK: Duration = Duration::from_millis(400);

/// 磁力链接等元数据的上限：超过就报错，别把任务永远挂在"解析中"。
const METADATA_WAIT: Duration = Duration::from_secs(120);

/// 交给 C 的不透明句柄。
pub struct MdmEngine {
    shared: Arc<Mutex<Views>>,
    tx: mpsc::UnboundedSender<Command>,
    rt: tokio::runtime::Runtime,
}

/// 只放纯数据的快照区：任何线程都能读，不含任何引擎对象。
#[derive(Default)]
struct Views {
    order: Vec<String>,
    tasks: HashMap<String, View>,
    torrent_order: Vec<String>,
    torrents: HashMap<String, TorrentView>,
}

// ---------------------------------------------------------------- HTTP 任务

#[derive(Clone)]
struct View {
    spec: Spec,
    status: Status,
    downloaded: u64,
    size: Option<u64>,
    speed: u64,
    open: u32,
    file: Option<PathBuf>,
    error: Option<String>,
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Status {
    Queued,
    Running,
    Paused,
    Done,
    Failed,
    Cancelled,
}

impl Status {
    fn as_str(self) -> &'static str {
        match self {
            Status::Queued => "queued",
            Status::Running => "running",
            Status::Paused => "paused",
            Status::Done => "done",
            Status::Failed => "failed",
            Status::Cancelled => "cancelled",
        }
    }
}

/// 一条 HTTP 任务的静态部分（Swift 侧持久化，重启后原样送回来）。
#[derive(Clone, Deserialize)]
struct Spec {
    id: String,
    url: String,
    /// 最终文件的绝对路径。断点状态是 `dest + ".mdm.json"`（引擎的规则），
    /// 所以必须由调用方给定，不能等引擎命名。
    dest: String,
    #[serde(default)]
    headers: HashMap<String, String>,
    #[serde(default)]
    connections: Option<u32>,
    #[serde(default)]
    speed_limit: Option<u64>,
}

// ---------------------------------------------------------------- BT 任务

/// 一条 BT 任务的静态部分。
#[derive(Clone, Deserialize)]
struct TorrentSpec {
    id: String,
    /// "magnet" 或 "file"。
    source: String,
    /// 磁力链接原文，或 .torrent 文件的绝对路径。
    value: String,
    /// 保存目录（种子内部的目录结构会建在它下面）。
    dir: String,
    /// 界面上显示的名字（磁力链接的 dn、种子的 name）；None 用元数据里的。
    #[serde(default)]
    name: Option<String>,
}

#[derive(Clone)]
struct TorrentView {
    spec: TorrentSpec,
    /// fetching（解析磁力/读种子）| checking | downloading | paused | finished | error
    phase: String,
    /// 信息哈希（40 位十六进制）；元数据到手前是 None。
    hash: Option<String>,
    name: String,
    done: u64,
    total: u64,
    down_speed: f64,
    peers_live: usize,
    peers_seen: usize,
    error: Option<String>,
}

fn phase_str(phase: &Phase) -> &'static str {
    match phase {
        Phase::Checking => "checking",
        Phase::Downloading => "downloading",
        Phase::Finished => "finished",
        Phase::Paused => "paused",
        Phase::Error => "error",
    }
}

// ---------------------------------------------------------------- 命令

#[derive(Deserialize)]
struct Config {
    downloads_dir: String,
    #[serde(default)]
    max_concurrent: Option<u32>,
    #[serde(default)]
    connections: Option<u32>,
    /// librqbit 的会话数据（session.json / dht.json / 分片图）。
    /// None: `<downloads_dir>/.torrent`。
    #[serde(default)]
    torrent_state_dir: Option<String>,
}

/// C 侧发过来的命令：全是纯数据，可跨线程。
enum Command {
    Add(Spec),
    Pause(String),
    Start(String),
    Remove { id: String, delete_files: bool },
    Limit { id: String, rate: Option<u64> },
    MaxConcurrent(usize),
    /// 进后台前：把一切停下来，好让状态写完。
    PauseAll,
    TorrentAdd(TorrentSpec),
    TorrentPause(String),
    TorrentStart(String),
    TorrentRemove { id: String, delete_files: bool },
}

// ---------------------------------------------------------------- driver（唯一的引擎所有者）

struct Driver {
    tasks: HashMap<String, Task>,
    /// BT 会话：用到才建（librqbit 的会话会立刻开监听端口与 DHT）。
    session: Option<Arc<Torrents>>,
    torrent_dir: PathBuf,
    max_concurrent: usize,
    connections: u32,
}

struct Task {
    spec: Spec,
    /// 正在跑时的引擎句柄。只在这个任务里出现，绝不跨线程。
    dl: Option<Download>,
    paused: bool,
}

impl Driver {
    async fn apply(&mut self, cmd: Command, shared: &Arc<Mutex<Views>>) {
        match cmd {
            Command::Add(spec) => {
                let id = spec.id.clone();
                let view = View {
                    spec: spec.clone(),
                    status: Status::Queued,
                    downloaded: 0,
                    size: None,
                    speed: 0,
                    open: 0,
                    file: None,
                    error: None,
                };
                let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                g.order.push(id.clone());
                g.tasks.insert(id.clone(), view);
                drop(g);
                self.tasks.insert(
                    id,
                    Task {
                        spec,
                        dl: None,
                        paused: false,
                    },
                );
            }
            Command::Pause(id) => {
                if let Some(task) = self.tasks.get_mut(&id) {
                    if let Some(dl) = task.dl.take() {
                        dl.cancel();
                    }
                    task.paused = true;
                }
                self.update(shared, &id, |v| {
                    v.status = Status::Paused;
                    v.speed = 0;
                    v.open = 0;
                });
            }
            Command::Start(id) => {
                if let Some(task) = self.tasks.get_mut(&id) {
                    task.paused = false;
                }
                self.update(shared, &id, |v| {
                    if v.status != Status::Done {
                        v.status = Status::Queued;
                        v.error = None;
                    }
                });
            }
            Command::Remove { id, delete_files } => {
                if let Some(task) = self.tasks.remove(&id) {
                    if let Some(dl) = task.dl.as_ref() {
                        dl.cancel();
                    }
                    if delete_files {
                        let dest = PathBuf::from(&task.spec.dest);
                        for p in [
                            dest.clone(),
                            mdm_engine::state::state_path(&dest),
                            part_path(&dest),
                        ] {
                            let _ = std::fs::remove_file(p);
                        }
                    }
                }
                let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                g.tasks.remove(&id);
                g.order.retain(|x| x != &id);
            }
            Command::Limit { id, rate } => {
                if let Some(task) = self.tasks.get_mut(&id) {
                    task.spec.speed_limit = rate;
                    if let Some(dl) = task.dl.as_ref() {
                        dl.set_speed_limit(rate);
                    }
                }
            }
            Command::MaxConcurrent(n) => self.max_concurrent = n.clamp(1, 16),
            Command::PauseAll => {
                // HTTP：cancel 就是"暂停"，断点状态由引擎写完。
                let ids: Vec<String> = self.tasks.keys().cloned().collect();
                for id in ids {
                    if let Some(task) = self.tasks.get_mut(&id) {
                        if let Some(dl) = task.dl.take() {
                            dl.cancel();
                        }
                        task.paused = true;
                    }
                    self.update(shared, &id, |v| {
                        if v.status == Status::Running || v.status == Status::Queued {
                            v.status = Status::Paused;
                        }
                        v.speed = 0;
                        v.open = 0;
                    });
                }
                // BT：librqbit 的 resume 数据在 pause 时落盘（fastresume）。
                if let Some(session) = self.session.clone() {
                    for hash in self.torrent_hashes(shared) {
                        let _ = session.pause(&hash).await;
                    }
                }
            }
            Command::TorrentAdd(spec) => {
                let id = spec.id.clone();
                let view = TorrentView {
                    spec: spec.clone(),
                    phase: "fetching".into(),
                    hash: None,
                    name: spec.name.clone().unwrap_or_else(|| id.clone()),
                    done: 0,
                    total: 0,
                    down_speed: 0.0,
                    peers_live: 0,
                    peers_seen: 0,
                    error: None,
                };
                {
                    let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                    if g.torrents.contains_key(&id) {
                        return;
                    }
                    g.torrent_order.push(id.clone());
                    g.torrents.insert(id, view);
                }
                match self.ensure_session().await {
                    Ok(session) => spawn_torrent_add(session, spec, shared.clone()),
                    Err(e) => {
                        let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                        if let Some(v) = g.torrents.get_mut(&spec.id) {
                            v.phase = "error".into();
                            v.error = Some(e);
                        }
                    }
                }
            }
            Command::TorrentPause(id) => {
                if let (Some(session), Some(hash)) = (self.session.clone(), self.hash_of(shared, &id))
                {
                    let res = session.pause(&hash).await;
                    self.set_torrent(shared, &id, |v| {
                        match res {
                            Ok(()) => {
                                v.phase = "paused".into();
                                v.down_speed = 0.0;
                                v.peers_live = 0;
                            }
                            Err(e) => v.error = Some(e.to_string()),
                        }
                    });
                }
            }
            Command::TorrentStart(id) => {
                if let (Some(session), Some(hash)) = (self.session.clone(), self.hash_of(shared, &id))
                {
                    let res = session.resume(&hash).await;
                    self.set_torrent(shared, &id, |v| {
                        if let Err(e) = res {
                            v.error = Some(e.to_string());
                        } else {
                            v.error = None;
                        }
                    });
                }
            }
            Command::TorrentRemove { id, delete_files } => {
                if let (Some(session), Some(hash)) = (self.session.clone(), self.hash_of(shared, &id))
                {
                    let _ = session.remove(&hash, delete_files).await;
                }
                let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                g.torrents.remove(&id);
                g.torrent_order.retain(|x| x != &id);
            }
        }
    }

    async fn ensure_session(&mut self) -> Result<Arc<Torrents>, String> {
        if let Some(session) = self.session.clone() {
            return Ok(session);
        }
        // iOS 上的取舍：
        //  · listen 开：允许入站 peer（局域网/打洞），但会触发"本地网络"权限弹窗。
        //  · upnp / lsd 关：都是 SSDP 组播，需要 Apple 受限的 multicast entitlement。
        //  · dht 开：外连 UDP，正常可用；utp 跟着 listener 一起开。
        //  · require_authorization 关：iOS 沙盒里没有可授予的 security-scoped 句柄，
        //    和上游对"命令行一次性会话"的处理一致。
        let mut cfg = mdm_torrent::Config::new(self.torrent_dir.clone());
        cfg.require_authorization = false;
        cfg.listen = true;
        cfg.upnp = false;
        cfg.lsd = false;
        cfg.dht = true;
        cfg.utp = true;
        cfg.bind = None;
        cfg.proxy = None;
        cfg.blocklist = None;
        cfg.offline = false;

        let session = Torrents::start(cfg).await.map_err(|e| e.to_string())?;
        let session = Arc::new(session);
        self.session = Some(session.clone());
        Ok(session)
    }

    fn hash_of(&self, shared: &Arc<Mutex<Views>>, id: &str) -> Option<String> {
        let g = shared.lock().unwrap_or_else(|e| e.into_inner());
        g.torrents.get(id).and_then(|v| v.hash.clone())
    }

    fn torrent_hashes(&self, shared: &Arc<Mutex<Views>>) -> Vec<String> {
        let g = shared.lock().unwrap_or_else(|e| e.into_inner());
        g.torrents.values().filter_map(|v| v.hash.clone()).collect()
    }

    /// 从引擎拉快照并收敛状态；结束的丢掉句柄。
    fn tick(&mut self, shared: &Arc<Mutex<Views>>) {
        for (id, task) in self.tasks.iter_mut() {
            let Some(dl) = task.dl.as_ref() else { continue };
            let snap = dl.snapshot();
            let mut view = View {
                spec: task.spec.clone(),
                status: Status::Running,
                downloaded: snap.downloaded,
                size: snap.size,
                speed: snap.connections.iter().map(|c| c.speed).sum(),
                open: snap
                    .connections
                    .iter()
                    .filter(|c| matches!(c.status, ConnStatus::Connecting | ConnStatus::Receiving))
                    .count() as u32,
                file: snap.file.clone(),
                error: None,
            };
            let terminal = match snap.state {
                State::Done => Some(Status::Done),
                State::Failed => Some(Status::Failed),
                State::Cancelled => Some(if task.paused {
                    Status::Paused
                } else {
                    Status::Cancelled
                }),
                _ => None,
            };
            match terminal {
                Some(status) => {
                    view.status = status;
                    view.speed = 0;
                    view.open = 0;
                    view.error = snap.error.clone();
                    task.dl = None; // detach，不打断已结束的任务
                    let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                    g.tasks.insert(id.clone(), view);
                }
                None => {
                    let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
                    g.tasks.insert(id.clone(), view);
                }
            }
        }
        self.start_queue(shared);
        self.tick_torrents(shared);
    }

    /// BT 的进度：只读 `seen`（不等待、不碰 librqbit 的锁）。
    fn tick_torrents(&self, shared: &Arc<Mutex<Views>>) {
        let Some(session) = self.session.clone() else { return };
        let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
        for view in g.torrents.values_mut() {
            let Some(hash) = view.hash.clone() else { continue };
            let Some(stats) = session.seen(&hash) else { continue };
            view.phase = phase_str(&stats.phase).into();
            view.done = stats.done;
            view.total = stats.total;
            view.down_speed = stats.down_speed;
            view.peers_live = stats.peers_live;
            view.peers_seen = stats.peers_seen;
            if let Some(e) = stats.error {
                view.error = Some(e);
            }
        }
    }

    fn start_queue(&mut self, shared: &Arc<Mutex<Views>>) {
        loop {
            let running = self.tasks.values().filter(|t| t.dl.is_some()).count();
            if running >= self.max_concurrent {
                return;
            }
            let next = {
                let g = shared.lock().unwrap_or_else(|e| e.into_inner());
                g.order
                    .iter()
                    .find(|id| {
                        g.tasks
                            .get(id.as_str())
                            .is_some_and(|v| v.status == Status::Queued)
                            && self.tasks.get(id.as_str()).is_some_and(|t| t.dl.is_none())
                    })
                    .map(|id| id.to_string())
            };
            let Some(id) = next else { return };
            // 先只读地起，再改状态：避免同时持有 self.tasks 的可变借用和 self.update 的不可变借用。
            let started = match self.tasks.get(&id) {
                Some(task) => start_one(&task.spec, self.connections),
                None => return,
            };
            match started {
                Ok(dl) => {
                    if let Some(task) = self.tasks.get_mut(&id) {
                        task.dl = Some(dl);
                        task.paused = false;
                    }
                    self.update(shared, &id, |v| {
                        v.status = Status::Running;
                        v.error = None;
                    });
                }
                Err(e) => {
                    self.update(shared, &id, |v| {
                        v.status = Status::Failed;
                        v.error = Some(e);
                    });
                }
            }
        }
    }

    fn update<F>(&self, shared: &Arc<Mutex<Views>>, id: &str, f: F)
    where
        F: FnOnce(&mut View),
    {
        let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(view) = g.tasks.get_mut(id) {
            f(view);
        }
    }

    fn set_torrent<F>(&self, shared: &Arc<Mutex<Views>>, id: &str, f: F)
    where
        F: FnOnce(&mut TorrentView),
    {
        let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(view) = g.torrents.get_mut(id) {
            f(view);
        }
    }
}

/// 磁力解析 + 加种子。放在独立任务里：解析可能要几十秒，不能卡 driver。
fn spawn_torrent_add(session: Arc<Torrents>, spec: TorrentSpec, shared: Arc<Mutex<Views>>) {
    tokio::spawn(async move {
        let outcome: Result<(String, String, u64), String> = async {
            let src = if spec.source == "magnet" {
                Source::magnet(&spec.value).ok_or_else(|| "not a magnet link".to_string())?
            } else {
                let bytes = std::fs::read(&spec.value)
                    .map_err(|e| format!("cannot read {}: {e}", spec.value))?;
                Source::File(bytes)
            };
            let meta = session
                .metadata(&src, METADATA_WAIT, None)
                .await
                .map_err(|e| e.to_string())?;
            let dir = PathBuf::from(&spec.dir);
            std::fs::create_dir_all(&dir)
                .map_err(|e| format!("cannot create {}: {e}", dir.display()))?;
            // 多文件的种子在自己的目录里；单文件直接落在 dir。
            let folder = meta.folder_in(&dir);
            let total = meta.total();
            let hash = session
                .add(&meta.torrent, &folder, None, meta.peers.clone(), false)
                .await
                .map_err(|e| e.to_string())?;
            Ok((hash, meta.name, total))
        }
        .await;

        let mut g = shared.lock().unwrap_or_else(|e| e.into_inner());
        if let Some(view) = g.torrents.get_mut(&spec.id) {
            match outcome {
                Ok((hash, name, total)) => {
                    view.hash = Some(hash);
                    view.phase = "downloading".into();
                    if view.spec.name.is_none() && !name.is_empty() {
                        view.name = name;
                    }
                    view.total = total;
                    view.error = None;
                }
                Err(e) => {
                    view.phase = "error".into();
                    view.error = Some(e);
                }
            }
        }
    });
}

fn part_path(dest: &Path) -> PathBuf {
    let mut s = dest.as_os_str().to_owned();
    s.push(".mdm.part");
    PathBuf::from(s)
}

/// 起一个下载（或续传）。**必须在 Tokio 运行时上下文里调用。**
fn start_one(spec: &Spec, default_connections: u32) -> Result<Download, String> {
    let url = url::Url::parse(&spec.url).map_err(|e| format!("bad url: {e}"))?;
    if !mdm_engine::supported(&url) {
        return Err("scheme not supported by the engine (http/https/ftp)".into());
    }

    let dest = PathBuf::from(&spec.dest);
    if let Some(dir) = dest.parent() {
        std::fs::create_dir_all(dir)
            .map_err(|e| format!("cannot create {}: {e}", dir.display()))?;
    }

    let mut headers = http::HeaderMap::new();
    for (k, v) in &spec.headers {
        let name: http::HeaderName = k.parse().map_err(|_| format!("bad header name: {k}"))?;
        let value: http::HeaderValue = v.parse().map_err(|_| format!("bad header value: {k}"))?;
        headers.insert(name, value);
    }

    let mut opts = Options::default();
    opts.max_connections = spec.connections.unwrap_or(default_connections).clamp(1, 32);
    opts.speed_limit = spec.speed_limit.filter(|v| *v > 0);
    // 刻意保留默认：dns 走系统解析、route 不绑网卡、proxy 不用。
    // iOS 上 VPN/蜂窝的路由由系统决定，引擎再绑一次只会把连接弄死。

    let req = Request {
        url,
        headers,
        dest: Destination::File(dest.clone()),
    };

    // resume_or_start：有 .mdm.json 就续，没有就从头发起。这正是"App 重启后继续"的语义。
    let state_file = mdm_engine::state::state_path(&dest);
    Ok(Download::resume_or_start(state_file, req, opts, None, 0))
}

async fn driver(
    mut rx: mpsc::UnboundedReceiver<Command>,
    shared: Arc<Mutex<Views>>,
    mut state: Driver,
) {
    loop {
        tokio::select! {
            cmd = rx.recv() => match cmd {
                Some(cmd) => {
                    state.apply(cmd, &shared).await;
                    // 命令之后立刻推一把，别让"添加任务"等下一个节拍。
                    state.tick(&shared);
                }
                // 发送端全没了：句柄被释放，收工。
                None => break,
            },
            _ = tokio::time::sleep(TICK) => state.tick(&shared),
        }
    }
}

// ---------------------------------------------------------------- C 字符串小工具

/// JSON 化的一次调用：panic 也兜住，一律变成 {"ok":false,"error":…}。
fn api<F>(f: F) -> *mut c_char
where
    F: FnOnce() -> Result<Value, String>,
{
    let value = match catch_unwind(AssertUnwindSafe(f)) {
        Ok(Ok(v)) => v,
        Ok(Err(e)) => json!({ "ok": false, "error": e }),
        Err(_) => json!({ "ok": false, "error": "internal panic in the engine bridge" }),
    };
    let text = serde_json::to_string(&value).unwrap_or_else(|_| "{\"ok\":false}".to_string());
    match CString::new(text) {
        Ok(c) => c.into_raw(),
        Err(_) => std::ptr::null_mut(),
    }
}

/// 借用进来的 UTF-8 字符串；NULL 当空串。
///
/// # Safety
/// `s` 必须是 NUL 结尾的有效字符串或 NULL。
unsafe fn borrow<'a>(s: *const c_char) -> &'a str {
    if s.is_null() {
        return "";
    }
    CStr::from_ptr(s).to_str().unwrap_or("")
}

fn engine_ref<'a>(engine: *mut MdmEngine) -> Result<&'a MdmEngine, String> {
    unsafe { engine.as_ref() }.ok_or_else(|| "null engine handle".to_string())
}

fn send(engine: &MdmEngine, cmd: Command) -> Result<Value, String> {
    engine
        .tx
        .send(cmd)
        .map_err(|_| "engine driver is gone".to_string())?;
    Ok(json!({ "ok": true }))
}

// ---------------------------------------------------------------- C ABI

/// 建引擎。config:
/// {"downloads_dir":"/abs","max_concurrent":3,"connections":8,"torrent_state_dir":"/abs/.torrent"}
///
/// # Safety
/// `config_json` 必须是 NUL 结尾的 UTF-8 字符串或 NULL。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_new(config_json: *const c_char) -> *mut MdmEngine {
    let built = catch_unwind(AssertUnwindSafe(|| -> Result<MdmEngine, String> {
        let raw = borrow(config_json);
        if raw.trim().is_empty() {
            return Err("config_json is required".into());
        }
        let cfg: Config = serde_json::from_str(raw).map_err(|e| format!("config: {e}"))?;
        let downloads_dir = PathBuf::from(&cfg.downloads_dir);
        std::fs::create_dir_all(&downloads_dir)
            .map_err(|e| format!("cannot create {}: {e}", downloads_dir.display()))?;
        let torrent_dir = cfg
            .torrent_state_dir
            .as_ref()
            .map(PathBuf::from)
            .unwrap_or_else(|| downloads_dir.join(".torrent"));
        std::fs::create_dir_all(&torrent_dir)
            .map_err(|e| format!("cannot create {}: {e}", torrent_dir.display()))?;

        let rt = tokio::runtime::Builder::new_multi_thread()
            .worker_threads(2)
            .enable_all()
            .build()
            .map_err(|e| format!("tokio: {e}"))?;

        let shared: Arc<Mutex<Views>> = Arc::new(Mutex::new(Views::default()));
        let (tx, rx) = mpsc::unbounded_channel();
        let state = Driver {
            tasks: HashMap::new(),
            session: None,
            torrent_dir,
            max_concurrent: cfg.max_concurrent.unwrap_or(3).clamp(1, 16) as usize,
            connections: cfg.connections.unwrap_or(8).clamp(1, 32),
        };
        rt.spawn(driver(rx, shared.clone(), state));
        Ok(MdmEngine { shared, tx, rt })
    }));

    match built {
        Ok(Ok(engine)) => Box::into_raw(Box::new(engine)),
        _ => std::ptr::null_mut(),
    }
}

/// 关引擎：丢掉运行时，在跑的下载随之结束；断点状态（.mdm.json）留在磁盘上。
///
/// # Safety
/// `engine` 必须是 `mdm_engine_new` 的返回值，且只释放一次。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_free(engine: *mut MdmEngine) {
    if engine.is_null() {
        return;
    }
    // 先断命令通道，再丢运行时：driver 退出，所有 Download / 会话句柄被 drop。
    // 引擎写 .mdm.json 是原子替换，半路被杀不会写坏断点。
    drop(Box::from_raw(engine));
}

#[no_mangle]
pub extern "C" fn mdm_engine_version() -> *const c_char {
    // 静态字符串，调用方不要释放。
    b"mdm-ios/0.2.0 (mdm-engine + mdm-torrent pin 43d8fe2)\0".as_ptr() as *const c_char
}

/// # Safety
/// `s` 必须是本库返回且尚未释放的字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_string_free(s: *mut c_char) {
    if !s.is_null() {
        drop(CString::from_raw(s));
    }
}

/// # Safety
/// `engine` 有效；`spec_json` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_add(
    engine: *mut MdmEngine,
    spec_json: *const c_char,
) -> *mut c_char {
    let raw = borrow(spec_json).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        let spec: Spec = serde_json::from_str(&raw).map_err(|e| format!("spec: {e}"))?;
        if spec.id.trim().is_empty() {
            return Err("spec.id is empty".into());
        }
        {
            let g = engine.shared.lock().map_err(|_| "engine poisoned".to_string())?;
            if g.tasks.contains_key(&spec.id) {
                return Err(format!("task {} already exists", spec.id));
            }
        }
        send(engine, Command::Add(spec))
    })
}

/// # Safety
/// `engine` 有效。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_list(engine: *mut MdmEngine) -> *mut c_char {
    api(move || {
        let engine = engine_ref(engine)?;
        let g = engine.shared.lock().map_err(|_| "engine poisoned".to_string())?;
        let tasks: Vec<Value> = g
            .order
            .iter()
            .filter_map(|id| g.tasks.get(id.as_str()))
            .map(|v| {
                json!({
                    "id": v.spec.id,
                    "url": v.spec.url,
                    "dest": v.spec.dest,
                    "status": v.status.as_str(),
                    "downloaded": v.downloaded,
                    "size": v.size,
                    "speed": v.speed,
                    "connections": v.open,
                    "file": v.file.as_ref().map(|p| p.to_string_lossy().to_string()),
                    "error": v.error,
                })
            })
            .collect();
        let torrents: Vec<Value> = g
            .torrent_order
            .iter()
            .filter_map(|id| g.torrents.get(id.as_str()))
            .map(|v| {
                json!({
                    "id": v.spec.id,
                    "name": v.name,
                    "hash": v.hash,
                    "dir": v.spec.dir,
                    "phase": v.phase,
                    "done": v.done,
                    "total": v.total,
                    "down_speed": v.down_speed,
                    "peers_live": v.peers_live,
                    "peers_seen": v.peers_seen,
                    "error": v.error,
                })
            })
            .collect();
        Ok(json!({ "tasks": tasks, "torrents": torrents }))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_pause(
    engine: *mut MdmEngine,
    id: *const c_char,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::Pause(id))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_start(
    engine: *mut MdmEngine,
    id: *const c_char,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::Start(id))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_remove(
    engine: *mut MdmEngine,
    id: *const c_char,
    delete_files: i32,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(
            engine,
            Command::Remove {
                id,
                delete_files: delete_files != 0,
            },
        )
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_set_speed_limit(
    engine: *mut MdmEngine,
    id: *const c_char,
    bytes_per_sec: i64,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        let rate = (bytes_per_sec > 0).then_some(bytes_per_sec as u64);
        send(engine, Command::Limit { id, rate })
    })
}

/// # Safety
/// `engine` 有效。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_set_max_concurrent(
    engine: *mut MdmEngine,
    max_concurrent: u32,
) -> *mut c_char {
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::MaxConcurrent(max_concurrent as usize))
    })
}

/// 预检：只发一次 GET 拿最终 URL / 大小 / 服务器给的文件名。
/// 阻塞调用（真发请求），别在 UI 线程上用。
///
/// # Safety
/// `engine` 有效；`url`、`headers_json` 为 NUL 结尾字符串（headers 可为 NULL）。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_probe(
    engine: *mut MdmEngine,
    url: *const c_char,
    headers_json: *const c_char,
) -> *mut c_char {
    let url = borrow(url).to_string();
    let headers_raw = borrow(headers_json).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        let parsed = url::Url::parse(&url).map_err(|e| format!("bad url: {e}"))?;
        let mut headers = http::HeaderMap::new();
        if !headers_raw.trim().is_empty() {
            let map: HashMap<String, String> =
                serde_json::from_str(&headers_raw).map_err(|e| format!("headers: {e}"))?;
            for (k, v) in map {
                let name: http::HeaderName = k.parse().map_err(|_| format!("bad header {k}"))?;
                let value: http::HeaderValue = v.parse().map_err(|_| format!("bad header {k}"))?;
                headers.insert(name, value);
            }
        }
        let opts = Options::default();
        // block_on 只能从运行时外调用（Swift 线程）。probe 不碰 Download，不干扰 driver。
        let info = engine
            .rt
            .block_on(mdm_engine::probe(parsed, headers, &opts))
            .map_err(|e| e.to_string())?;
        Ok(json!({
            "ok": true,
            "final_url": info.final_url.to_string(),
            "size": info.size,
            "file_name": info.file_name,
            "web_page": info.web_page,
        }))
    })
}

// ---------------------------------------------------------------- BT

/// 新增一个 BT 任务（磁力或 .torrent）。
/// spec_json: {"id":"UUID","source":"magnet|file","value":"magnet:?… 或 /abs/x.torrent",
///             "dir":"/abs/downloads","name":"可选显示名"}
/// 立刻返回；磁力解析在内部任务里跑，进度从 mdm_engine_list 的 torrents 看。
///
/// # Safety
/// `engine` 有效；`spec_json` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_torrent_add(
    engine: *mut MdmEngine,
    spec_json: *const c_char,
) -> *mut c_char {
    let raw = borrow(spec_json).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        let spec: TorrentSpec = serde_json::from_str(&raw).map_err(|e| format!("spec: {e}"))?;
        if spec.id.trim().is_empty() {
            return Err("spec.id is empty".into());
        }
        if spec.source != "magnet" && spec.source != "file" {
            return Err("spec.source must be \"magnet\" or \"file\"".into());
        }
        {
            let g = engine.shared.lock().map_err(|_| "engine poisoned".to_string())?;
            if g.torrents.contains_key(&spec.id) {
                return Err(format!("torrent {} already exists", spec.id));
            }
        }
        send(engine, Command::TorrentAdd(spec))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_torrent_pause(
    engine: *mut MdmEngine,
    id: *const c_char,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::TorrentPause(id))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_torrent_start(
    engine: *mut MdmEngine,
    id: *const c_char,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::TorrentStart(id))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_torrent_remove(
    engine: *mut MdmEngine,
    id: *const c_char,
    delete_files: i32,
) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(
            engine,
            Command::TorrentRemove {
                id,
                delete_files: delete_files != 0,
            },
        )
    })
}

// ---------------------------------------------------------------- 后台

/// 进后台前调用：把 HTTP 任务全部 cancel、BT 会话全部 pause，然后**最多等 timeout_ms**
/// 让引擎把 `.mdm.json` 与 seed 的 resume 数据写完。
/// 返回 {"ok":true,"pending":N}，N>0 表示到点还有 N 个没停稳（数据仍可续，只是没写完）。
/// 阻塞调用：在 Swift 侧放到后台线程/Task 里，别占主线程。
///
/// # Safety
/// `engine` 有效。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_prepare_background(
    engine: *mut MdmEngine,
    timeout_ms: i32,
) -> *mut c_char {
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::PauseAll)?;
        let limit = Duration::from_millis(timeout_ms.clamp(200, 30_000) as u64);
        let start = Instant::now();
        loop {
            let pending = {
                let g = engine.shared.lock().map_err(|_| "engine poisoned".to_string())?;
                let http = g
                    .tasks
                    .values()
                    .filter(|v| matches!(v.status, Status::Running | Status::Queued))
                    .count();
                let torrents = g
                    .torrents
                    .values()
                    .filter(|v| matches!(v.phase.as_str(), "fetching" | "checking" | "downloading"))
                    .count();
                http + torrents
            };
            if pending == 0 {
                return Ok(json!({ "ok": true, "pending": 0 }));
            }
            if start.elapsed() >= limit {
                return Ok(json!({ "ok": true, "pending": pending }));
            }
            std::thread::sleep(Duration::from_millis(100));
        }
    })
}
