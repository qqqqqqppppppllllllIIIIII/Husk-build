#import "SCHook.h"
#import "SCLog.h"

#if __has_include(<dobby.h>)
#  include <dobby.h>
#  define SC_HAVE_DOBBY 1
#else
#  define SC_HAVE_DOBBY 0
#endif

BOOL SCHookInstall(void *target, void *replacement, void **origin, NSString *tag) {
    if (!target || !replacement) {
        SCLog(@"hook[%@]: 参数为空，跳过", tag);
        return NO;
    }
#if SC_HAVE_DOBBY
    void *orig = NULL;
    int rc = DobbyHook(target, replacement, &orig);
    if (rc != 0) {
        SCLog(@"hook[%@]: DobbyHook 失败(%d)，target=%p。"
              @"通常意味着当前安装方式不允许写 __TEXT 页。", tag, rc, target);
        return NO;
    }
    if (origin) *origin = orig;
    SCLog(@"hook[%@]: 已挂上 target=%p origin=%p", tag, target, orig);
    return YES;
#else
    SCLog(@"hook[%@]: 本 dylib 未编入 Dobby，hook 不可用", tag);
    return NO;
#endif
}

BOOL SCHookUninstall(void *target) {
    if (!target) return NO;
#if SC_HAVE_DOBBY
    int rc = DobbyDestroy(target);
    SCLog(@"unhook %p -> %d", target, rc);
    return rc == 0;
#else
    return NO;
#endif
}
