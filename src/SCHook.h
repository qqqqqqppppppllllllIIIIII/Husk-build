//
//  SCHook.h - Dobby inline hook 封装
//
//  说明：iOS 上能否改 __TEXT 页取决于安装方式（TrollStore / 越狱 / 自签）。
//  mprotect 或代码页分配失败时这里会返回 NO 并在日志里说明，功能自动降级。
//
#import <Foundation/Foundation.h>

#ifdef __cplusplus
extern "C" {
#endif

BOOL SCHookInstall(void *target, void *replacement, void **origin, NSString *tag);
BOOL SCHookUninstall(void *target);

#ifdef __cplusplus
}
#endif
