//
//  SCEntry.m - dylib 入口：加进 LC_LOAD_DYLIB 后由 dyld 在启动时调用 constructor
//
#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
#import <unistd.h>

#import "SCFeatures.h"
#import "SCLog.h"
#import "SCMenu.h"
#import "SCMono.h"

@interface SCEntryWatcher : NSObject
@end

@implementation SCEntryWatcher
- (void)becomeActive {
    dispatch_async(dispatch_get_main_queue(), ^{
        SCFeaturesInit(); // 此时 Mono 运行时已起来
        SCMenuInstall();
    });
}
@end

static SCEntryWatcher *gWatcher = nil;

__attribute__((constructor))
static void SCEntryPoint(void) {
    @autoreleasepool {
        SCLog(@"libstardewcheat 已加载 (pid %d)", getpid());

        // 注意：constructor 阶段 Mono 运行时还没初始化，这里只能拿符号，
        // 任何 mono_* 调用都要等 App 起来（didBecomeActive / 2s 后）。
        dispatch_async(dispatch_get_main_queue(), ^{
            if (!SCMonoLoad()) {
                SCLog(@"Mono 符号解析失败，功能不可用（面板只显示诊断）");
            }
        });

        gWatcher = [[SCEntryWatcher alloc] init];
        [[NSNotificationCenter defaultCenter] addObserver:gWatcher
                                                 selector:@selector(becomeActive)
                                                     name:UIApplicationDidBecomeActiveNotification
                                                   object:nil];

        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(2.0 * NSEC_PER_SEC)),
                       dispatch_get_main_queue(), ^{
            SCFeaturesInit();
            SCMenuInstall();
        });
    }
}
