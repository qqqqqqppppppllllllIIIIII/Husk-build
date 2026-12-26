/*
 * mdm_ios.h — mis 下载引擎（HTTP/FTP + BitTorrent）的 C ABI。
 * 手写，与 engine-ffi/src/lib.rs 的 #[no_mangle] 一一对应；scripts/check-abi.sh 会比对。
 *
 * 约定：
 *  - 所有返回 char* 的函数返回「堆上、由调用方释放」的 UTF-8 JSON；释放用 mdm_engine_string_free。
 *  - 返回指针可能为 NULL（内存不足/内部 panic），调用方必须判空。
 *  - 参数为 const char* 的是「借用的」UTF-8 字符串，函数返回后调用方可立即释放。
 */

#ifndef MDM_IOS_H
#define MDM_IOS_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* 不透明句柄：内部持有一个 Tokio 运行时 + HTTP 任务表 + 一个 BT 会话。 */
typedef struct MdmEngine MdmEngine;

/* 建引擎。
 * config_json: {"downloads_dir":"/abs","max_concurrent":3,"connections":8,
 *               "torrent_state_dir":"/abs/.torrent"}
 * 返回 NULL 表示失败（配置读不懂、运行时起不来、目录建不出来）。 */
MdmEngine *mdm_engine_new(const char *config_json);

/* 关引擎。取消在跑的下载；.mdm.json 断点与 BT 的 resume 数据留在磁盘上。 */
void mdm_engine_free(MdmEngine *engine);

/* 版本串（静态常量，不要释放）。 */
const char *mdm_engine_version(void);

/* 释放任何本库返回的字符串。传 NULL 安全。 */
void mdm_engine_string_free(char *s);

/* ── HTTP / FTP 任务 ───────────────────────────────────────────── */

/* 新增/恢复一个任务，入队后由内部调度器在并发上限内启动。
 * spec_json: {"id":"UUID","url":"https://…","dest":"/abs/Name.ext",
 *             "headers":{"Referer":"…"},"connections":8,"speed_limit":0}
 * 返回 {"ok":true} 或 {"ok":false,"error":"…"}。 */
char *mdm_engine_add(MdmEngine *engine, const char *spec_json);

/* 全部任务快照：
 * {"tasks":[{"id","url","dest","status","downloaded","size","speed",
 *            "connections","file","error"}],
 *  "torrents":[{"id","name","hash","dir","phase","done","total","down_speed",
 *               "peers_live","peers_seen","error"}]}
 * status: queued | running | paused | done | failed | cancelled
 * phase : fetching | checking | downloading | paused | finished | error */
char *mdm_engine_list(MdmEngine *engine);

/* 暂停（取消当前连接，断点状态写盘，保留在列表里）。 */
char *mdm_engine_pause(MdmEngine *engine, const char *id);

/* 继续（从 .mdm.json 续传；没有断点状态就从头发起）。 */
char *mdm_engine_start(MdmEngine *engine, const char *id);

/* 删除任务。delete_files != 0 时连同 .mdm.part / .mdm.json / 成品一起删。 */
char *mdm_engine_remove(MdmEngine *engine, const char *id, int32_t delete_files);

/* 改单任务限速（字节/秒，<=0 表示不限）。 */
char *mdm_engine_set_speed_limit(MdmEngine *engine, const char *id, int64_t bytes_per_sec);

/* HTTP 任务的后台并发上限（BT 任务不受它管）。 */
char *mdm_engine_set_max_concurrent(MdmEngine *engine, uint32_t max_concurrent);

/* 预检：只发一次 GET 拿最终 URL / 大小 / 服务器给的文件名（阻塞调用，别在 UI 线程上用）。
 * 返回 {"ok":true,"final_url":"…","size":123,"file_name":"…","web_page":false} */
char *mdm_engine_probe(MdmEngine *engine, const char *url, const char *headers_json);

/* ── BitTorrent ───────────────────────────────────────────────── */

/* 新增一个 BT 任务。**立刻返回**：磁力解析在内部任务里跑（最长 120s），进度看 list 的 torrents。
 * spec_json: {"id":"UUID","source":"magnet|file",
 *             "value":"magnet:?xt=… 或 /abs/x.torrent","dir":"/abs/downloads","name":"可选"}
 * 首次调用会启动 BT 会话（开监听端口与 DHT），之后复用。 */
char *mdm_engine_torrent_add(MdmEngine *engine, const char *spec_json);

/* 暂停 / 继续 / 删除一个 BT 任务（按 id，不是 info hash）。 */
char *mdm_engine_torrent_pause(MdmEngine *engine, const char *id);
char *mdm_engine_torrent_start(MdmEngine *engine, const char *id);
char *mdm_engine_torrent_remove(MdmEngine *engine, const char *id, int32_t delete_files);

/* ── 后台 ─────────────────────────────────────────────────────── */

/* 进后台前调用：cancel 所有 HTTP、pause 所有 BT，然后最多等 timeout_ms 让状态写完。
 * 阻塞调用（放到后台线程）。返回 {"ok":true,"pending":N}，N>0 = 到点仍有 N 个没停稳。 */
char *mdm_engine_prepare_background(MdmEngine *engine, int32_t timeout_ms);

#ifdef __cplusplus
}
#endif

#endif /* MDM_IOS_H */
