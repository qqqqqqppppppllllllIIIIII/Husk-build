//
//  SCFeatures.h - 功能实现（字段直写为主，AOT 方法调用为辅）
//
#import <Foundation/Foundation.h>

#ifdef __cplusplus
extern "C" {
#endif

/// 解析 Game1 / Farmer 等类型与字段；失败时返回 NO 并在日志说明
BOOL SCFeaturesInit(void);
BOOL SCFeaturesReady(void);

/// 金钱（读）
long long SCMoneyGet(BOOL *ok);
/// 金钱（写），返回是否成功
BOOL SCMoneySet(long long value, NSString **errMsg);
/// 金钱 +N（常用入口）
BOOL SCMoneyAdd(long long delta, NSString **errMsg);

/// 时间冻结开关（主线程定时把 Game1.gameTimeInterval 清零）
void SCTimeFreezeSetEnabled(BOOL on);
BOOL SCTimeFreezeEnabled(void);
/// 由主线程 timer 调用
void SCTimeFreezeTick(void);

/// 实验性：hook Farmer::set_Money（仅当能拿到非 stub 的 AOT 代码时才会挂）
BOOL SCHookMoneySetter(NSString **errMsg);

/// 面板状态文本
NSString *SCStatusText(void);

#ifdef __cplusplus
}
#endif
