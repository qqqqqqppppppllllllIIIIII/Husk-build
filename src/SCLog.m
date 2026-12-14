#import "SCLog.h"

NSString *const SCLogDidChangeNotification = @"SCLogDidChangeNotification";

static NSMutableArray<NSString *> *SCLines(void) {
    static NSMutableArray<NSString *> *lines;
    static dispatch_once_t once;
    dispatch_once(&once, ^{
        lines = [NSMutableArray array];
    });
    return lines;
}

static void SCPush(NSString *s) {
    NSMutableArray *lines = SCLines();
    @synchronized (lines) {
        [lines addObject:s];
        while (lines.count > 200) {
            [lines removeObjectAtIndex:0];
        }
    }
    dispatch_async(dispatch_get_main_queue(), ^{
        [[NSNotificationCenter defaultCenter] postNotificationName:SCLogDidChangeNotification object:nil];
    });
}

void SCLog(NSString *fmt, ...) {
    va_list ap;
    va_start(ap, fmt);
    NSString *msg = [[NSString alloc] initWithFormat:fmt arguments:ap];
    va_end(ap);

    NSDateFormatter *df = [[NSDateFormatter alloc] init];
    df.dateFormat = @"HH:mm:ss";
    NSString *line = [NSString stringWithFormat:@"[%@] %@", [df stringFromDate:[NSDate date]], msg];
    NSLog(@"[StardewCheat] %@", msg);
    SCPush(line);
}

NSString *SCLogText(void) {
    NSMutableArray *lines = SCLines();
    @synchronized (lines) {
        return [lines componentsJoinedByString:@"\n"];
    }
}

void SCLogClear(void) {
    NSMutableArray *lines = SCLines();
    @synchronized (lines) {
        [lines removeAllObjects];
    }
}
