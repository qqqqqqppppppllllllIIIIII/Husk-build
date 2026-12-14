//
//  SCLog.h - 极简日志：NSLog + 面板内存缓冲
//
#import <Foundation/Foundation.h>

extern NSString *const SCLogDidChangeNotification;

void SCLog(NSString *fmt, ...) NS_FORMAT_FUNCTION(1, 2);
NSString *SCLogText(void);
void SCLogClear(void);
