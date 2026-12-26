//! mdm-engine 的 iOS 桥：把 mis 的下载引擎包成一层 C ABI，给 SwiftUI 壳调用。
//!
//! 设计取舍（"最小可行"，不是终极方案）：
//!
//! 1. **一个进程一个 Tokio 运行时**，由 `MdmEngine` 持有。引擎的 `Download::start` /
//!    `resume_or_start` 必须在运行时上下文里调用，所以所有启动动作都发生在内部的
//!    driver 协程里，不发生在 Swift 的调用线程上。
//! 2. **引擎句柄只待在 driver 这一个任务里**：`Download` 不跨线程、不共享，
//!    因此这里不需要假设它是 `Send`/`Sync`。C 侧的命令走一条 mpsc 通道，
//!    快照走一块只放"纯数据"的 `Mutex<Views>`。
//! 3. **跨语言只传 JSON 字符串**：不共享结构体布局，加字段不破 ABI，
//!    也不需要 UniFFI 的构建期代码生成。
//! 4. **每个入口 catch_unwind**：panic 不穿过 FFI 边界。
//!
//! 没做的事（留给下一轮）：全局限速（引擎的 `Limiter` 在私有模块里，外部拿不到）、
//! 队列/分组、计划任务、BT（引擎不管 BT，那是 mdm-torrent/librqbit）。

use std::collections::HashMap;
use std::ffi::{c_char, CStr, CString};
use std::panic::{catch_unwind, AssertUnwindSafe};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::Duration;

use mdm_engine::download::{ConnStatus, State};
use mdm_engine::{Destination, Download, Options, Request};
use serde::Deserialize;
use serde_json::{json, Value};
use tokio::sync::mpsc;

/// driver 的节拍：UI 0.5s 一刷，这里更快一点，让"完成"早半拍落到快照里。
const TICK: Duration = Duration::from_millis(400);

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
}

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

/// 一条任务的静态部分（Swift 侧持久化，重启后原样送回来）。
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

#[derive(Deserialize)]
struct Config {
    downloads_dir: String,
    #[serde(default)]
    max_concurrent: Option<u32>,
    #[serde(default)]
    connections: Option<u32>,
}

/// C 侧发过来的命令：全是纯数据，可跨线程。
enum Command {
    Add(Spec),
    Pause(String),
    Start(String),
    Remove { id: String, delete_files: bool },
    Limit { id: String, rate: Option<u64> },
    MaxConcurrent(usize),
}

// ---------------------------------------------------------------- driver（唯一的引擎所有者）

struct Driver {
    tasks: HashMap<String, Task>,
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
    fn apply(&mut self, cmd: Command, shared: &Arc<Mutex<Views>>) {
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
                        for p in [dest.clone(), mdm_engine::state::state_path(&dest), part_path(&dest)] {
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
        }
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
                State::Cancelled => Some(if task.paused { Status::Paused } else { Status::Cancelled }),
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
                            && self
                                .tasks
                                .get(id.as_str())
                                .is_some_and(|t| t.dl.is_none())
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
        std::fs::create_dir_all(dir).map_err(|e| format!("cannot create {}: {e}", dir.display()))?;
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

async fn driver(mut rx: mpsc::UnboundedReceiver<Command>, shared: Arc<Mutex<Views>>, mut state: Driver) {
    loop {
        tokio::select! {
            cmd = rx.recv() => match cmd {
                Some(cmd) => {
                    state.apply(cmd, &shared);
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

/// 建引擎。config: {"downloads_dir":"/abs","max_concurrent":3,"connections":8}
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

        let rt = tokio::runtime::Builder::new_multi_thread()
            .worker_threads(2)
            .enable_all()
            .build()
            .map_err(|e| format!("tokio: {e}"))?;

        let shared: Arc<Mutex<Views>> = Arc::new(Mutex::new(Views::default()));
        let (tx, rx) = mpsc::unbounded_channel();
        let state = Driver {
            tasks: HashMap::new(),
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
    // 先断命令通道，再丢运行时：driver 退出，所有 Download 句柄被 drop。
    // 引擎写 .mdm.json 是原子替换，半路被杀不会写坏断点。
    drop(Box::from_raw(engine));
}

#[no_mangle]
pub extern "C" fn mdm_engine_version() -> *const c_char {
    // 静态字符串，调用方不要释放。
    b"mdm-ios/0.1.0 (mdm-engine pin 43d8fe2)\0".as_ptr() as *const c_char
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
pub unsafe extern "C" fn mdm_engine_add(engine: *mut MdmEngine, spec_json: *const c_char) -> *mut c_char {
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
        Ok(json!({ "tasks": tasks }))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_pause(engine: *mut MdmEngine, id: *const c_char) -> *mut c_char {
    let id = borrow(id).to_string();
    api(move || {
        let engine = engine_ref(engine)?;
        send(engine, Command::Pause(id))
    })
}

/// # Safety
/// `engine` 有效；`id` 为 NUL 结尾字符串。
#[no_mangle]
pub unsafe extern "C" fn mdm_engine_start(engine: *mut MdmEngine, id: *const c_char) -> *mut c_char {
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
        send(engine, Command::Remove { id, delete_files: delete_files != 0 })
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
