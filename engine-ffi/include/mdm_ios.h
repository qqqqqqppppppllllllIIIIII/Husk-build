/*
 * mdm_ios.h — mis 下载引擎的 C ABI（手写，与 engine-ffi/src/lib.rs 一一对应）。
 *
 * 约定：
 *  - 所有返回 char* 的函数返回「堆上、由调用方释放」的 UTF-8 JSON；释放用 mdm_engine_string_free。
 *  - 返回指针可能为 NULL（内存不足/内部 panic），调用方必须判空。
 *  - 参数为 const char* 的则是「借用的」UTF-8 字符串，函数返回后调用方可立即释放。
 *  - 除 mdm_engine_version 外，同一 MdmEngine 上的调用可在任意线程串行/并行进行（内部加锁）。
 */

#ifndef MDM_IOS_H
#define MDM_IOS_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* 不透明句柄：内部持有一个 Tokio 运行时 + 引擎任务表。 */
typedef struct MdmEngine MdmEngine;

/* 建引擎。
 * config_json: {"downloads_dir":"/abs/path","max_concurrent":3,"connections":8}
 * 返回 NULL 表示失败（配置读不懂、运行时起不来）。 */
MdmEngine *mdm_engine_new(const char *config_json);

/* 关引擎。会取消所有在跑的下载（.mdm.json 断点状态留在磁盘上，下次可续）。 */
void mdm_engine_free(MdmEngine *engine);

/* 版本串（静态常量，不要释放）。 */
const char *mdm_engine_version(void);

/* 释放任何本库返回的字符串。传 NULL 安全。 */
void mdm_engine_string_free(char *s);

/* 新增/恢复一个任务，入队后由内部调度器在并发上限内启动。
 * spec_json: {
 *   "id":"UUID字符串", "url":"https://…",
 *   "dest":"/abs/path/Name.ext",       // 最终文件名，调用方保证唯一
 *   "headers":{"Referer":"…"},          // 可选
 *   "connections":8,                    // 可选，1..=32
 *   "speed_limit":0                     // 可选，字节/秒，0 或省略 = 不限
 * }
 * 返回 {"ok":true} 或 {"ok":false,"error":"…"}。 */
char *mdm_engine_add(MdmEngine *engine, const char *spec_json);

/* 全部任务快照。
 * 返回 {"tasks":[{"id","url","dest","status","downloaded","size","speed",
 *                 "connections","file","error"}]}
 * status: queued | running | paused | done | failed | cancelled */
char *mdm_engine_list(MdmEngine *engine);

/* 暂停（取消当前连接，断点状态写盘，保留在列表里）。 */
char *mdm_engine_pause(MdmEngine *engine, const char *id);

/* 继续（从 .mdm.json 续传；没有断点状态就从头发起）。 */
char *mdm_engine_start(MdmEngine *engine, const char *id);

/* 删除任务。delete_files != 0 时连同 .mdm.part / .mdm.json / 成品一起删。 */
char *mdm_engine_remove(MdmEngine *engine, const char *id, int32_t delete_files);

/* 改单任务限速（字节/秒，<=0 表示不限）。 */
char *mdm_engine_set_speed_limit(MdmEngine *engine, const char *id, int64_t bytes_per_sec);

/* 后台并发上限。 */
char *mdm_engine_set_max_concurrent(MdmEngine *engine, uint32_t max_concurrent);

/* 预检：只发一次 GET 拿最终 URL / 大小 / 服务器给的文件名（阻塞调用，别在 UI 线程上用）。
 * 返回 {"ok":true,"final_url":"…","size":123,"file_name":"…","web_page":false}
 * 或 {"ok":false,"error":"…"}。 */
char *mdm_engine_probe(MdmEngine *engine, const char *url, const char *headers_json);

#ifdef __cplusplus
}
#endif

#endif /* MDM_IOS_H */
