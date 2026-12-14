#import "SCMenu.h"
#import "SCFeatures.h"
#import "SCLog.h"

#import <UIKit/UIKit.h>

static UIView *SCKeyView(void) {
    UIWindow *fallback = nil;
    for (UIWindow *w in [UIApplication sharedApplication].windows) {
        if (w.isHidden || w.alpha < 0.01) continue;
        if (w.isKeyWindow) return w;
        if (!fallback) fallback = w;
    }
    if (fallback) return fallback;
    return [UIApplication sharedApplication].windows.firstObject;
}

@interface SCMenuController : NSObject
+ (instancetype)shared;
- (void)install;
@end

@implementation SCMenuController {
    UIView *_ball;
    UIView *_panel;
    UILabel *_moneyLabel;
    UISwitch *_timeSwitch;
    UISwitch *_hookSwitch;
    UITextView *_logView;
    NSTimer *_timer;
    BOOL _installed;
    CGFloat _lastRefresh;
}

+ (instancetype)shared {
    static SCMenuController *c;
    static dispatch_once_t once;
    dispatch_once(&once, ^{ c = [[SCMenuController alloc] init]; });
    return c;
}

#pragma mark - 安装

- (void)install {
    if (_installed) return;
    UIView *host = SCKeyView();
    if (!host) {
        SCLog(@"等待主窗口…");
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(1.0 * NSEC_PER_SEC)),
                       dispatch_get_main_queue(), ^{ [self install]; });
        return;
    }

    _installed = YES;
    CGRect bounds = host.bounds;

    // 悬浮球
    _ball = [[UIView alloc] initWithFrame:CGRectMake(bounds.size.width - 64, 90, 48, 48)];
    _ball.backgroundColor = [UIColor colorWithWhite:0.1 alpha:0.75];
    _ball.layer.cornerRadius = 24;
    _ball.layer.borderWidth = 1.5;
    _ball.layer.borderColor = [UIColor colorWithRed:0.4 green:0.9 blue:0.5 alpha:1.0].CGColor;
    _ball.userInteractionEnabled = YES;

    UILabel *ballLabel = [[UILabel alloc] initWithFrame:_ball.bounds];
    ballLabel.text = @"SC";
    ballLabel.textColor = [UIColor whiteColor];
    ballLabel.font = [UIFont boldSystemFontOfSize:16];
    ballLabel.textAlignment = NSTextAlignmentCenter;
    [_ball addSubview:ballLabel];

    UIPanGestureRecognizer *pan = [[UIPanGestureRecognizer alloc] initWithTarget:self action:@selector(onPan:)];
    [_ball addGestureRecognizer:pan];
    UITapGestureRecognizer *tap = [[UITapGestureRecognizer alloc] initWithTarget:self action:@selector(togglePanel)];
    [_ball addGestureRecognizer:tap];

    [host addSubview:_ball];

    // 面板
    CGFloat w = 310, h = 400;
    _panel = [[UIView alloc] initWithFrame:CGRectMake((bounds.size.width - w) / 2,
                                                     (bounds.size.height - h) / 2, w, h)];
    _panel.backgroundColor = [UIColor colorWithWhite:0.09 alpha:0.97];
    _panel.layer.cornerRadius = 14;
    _panel.layer.borderWidth = 1;
    _panel.layer.borderColor = [UIColor colorWithWhite:0.35 alpha:1].CGColor;
    _panel.hidden = YES;
    [host addSubview:_panel];

    UILabel *title = [[UILabel alloc] initWithFrame:CGRectMake(16, 12, w - 90, 24)];
    title.text = @"Stardew 作弊菜单 v1";
    title.textColor = [UIColor whiteColor];
    title.font = [UIFont boldSystemFontOfSize:16];
    [_panel addSubview:title];

    UIButton *close = [UIButton buttonWithType:UIButtonTypeSystem];
    close.frame = CGRectMake(w - 56, 10, 44, 28);
    [close setTitle:@"收起" forState:UIControlStateNormal];
    [close addTarget:self action:@selector(togglePanel) forControlEvents:UIControlEventTouchUpInside];
    [_panel addSubview:close];

    // 行 1：时间冻结
    UILabel *timeLabel = [self label:@"冻结游戏时间" frame:CGRectMake(16, 48, 190, 30)];
    [_panel addSubview:timeLabel];
    _timeSwitch = [[UISwitch alloc] initWithFrame:CGRectMake(w - 70, 48, 51, 31)];
    [_timeSwitch addTarget:self action:@selector(onTimeSwitch) forControlEvents:UIControlEventValueChanged];
    [_panel addSubview:_timeSwitch];

    // 行 2：金钱
    UILabel *moneyTitle = [self label:@"金钱" frame:CGRectMake(16, 90, 60, 30)];
    [_panel addSubview:moneyTitle];
    _moneyLabel = [self label:@"--" frame:CGRectMake(70, 90, 130, 30)];
    _moneyLabel.textColor = [UIColor colorWithRed:0.5 green:1.0 blue:0.6 alpha:1];
    [_panel addSubview:_moneyLabel];

    UIButton *add1000 = [self button:@"+1000" frame:CGRectMake(w - 76, 88, 60, 34) action:@selector(onAddMoney)];
    [_panel addSubview:add1000];

    // 行 3：重新检测 + hook
    UIButton *reinit = [self button:@"重新检测" frame:CGRectMake(16, 132, 96, 34) action:@selector(onReinit)];
    [_panel addSubview:reinit];

    UILabel *hookLabel = [self label:@"Hook Money setter(实验)" frame:CGRectMake(120, 132, 130, 34)];
    hookLabel.font = [UIFont systemFontOfSize:11];
    [_panel addSubview:hookLabel];
    _hookSwitch = [[UISwitch alloc] initWithFrame:CGRectMake(w - 70, 134, 51, 31)];
    _hookSwitch.transform = CGAffineTransformMakeScale(0.8, 0.8);
    [_hookSwitch addTarget:self action:@selector(onHookSwitch) forControlEvents:UIControlEventValueChanged];
    [_panel addSubview:_hookSwitch];

    // 日志
    _logView = [[UITextView alloc] initWithFrame:CGRectMake(12, 176, w - 24, h - 192)];
    _logView.backgroundColor = [UIColor colorWithWhite:0.02 alpha:1];
    _logView.textColor = [UIColor colorWithWhite:0.85 alpha:1];
    _logView.font = [UIFont fontWithName:@"Menlo" size:10];
    _logView.editable = NO;
    _logView.layer.cornerRadius = 8;
    _logView.text = SCLogText();
    [_panel addSubview:_logView];

    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(onLogChanged)
                                                 name:SCLogDidChangeNotification
                                               object:nil];

    _timer = [NSTimer scheduledTimerWithTimeInterval:0.1 target:self selector:@selector(onTick) userInfo:nil repeats:YES];
    SCLog(@"菜单已安装");
}

- (UILabel *)label:(NSString *)text frame:(CGRect)frame {
    UILabel *l = [[UILabel alloc] initWithFrame:frame];
    l.text = text;
    l.textColor = [UIColor whiteColor];
    l.font = [UIFont systemFontOfSize:14];
    return l;
}

- (UIButton *)button:(NSString *)title frame:(CGRect)frame action:(SEL)action {
    UIButton *b = [UIButton buttonWithType:UIButtonTypeSystem];
    b.frame = frame;
    [b setTitle:title forState:UIControlStateNormal];
    b.titleLabel.font = [UIFont systemFontOfSize:13];
    b.backgroundColor = [UIColor colorWithWhite:0.22 alpha:1];
    b.layer.cornerRadius = 8;
    [b addTarget:self action:action forControlEvents:UIControlEventTouchUpInside];
    return b;
}

#pragma mark - 手势

- (void)onPan:(UIPanGestureRecognizer *)g {
    UIView *v = g.view;
    CGPoint t = [g translationInView:v.superview];
    v.center = CGPointMake(v.center.x + t.x, v.center.y + t.y);
    [g setTranslation:CGPointZero inView:v.superview];
}

- (void)togglePanel {
    _panel.hidden = !_panel.hidden;
    if (!_panel.hidden) [self refresh];
}

#pragma mark - 事件

- (void)onTimeSwitch {
    BOOL on = _timeSwitch.isOn;
    if (on && !SCFeaturesReady()) {
        SCLog(@"功能未就绪，无法冻结时间");
        _timeSwitch.on = NO;
        return;
    }
    SCTimeFreezeSetEnabled(on);
    [self refresh];
}

- (void)onAddMoney {
    NSString *err = nil;
    BOOL ok = SCMoneyAdd(1000, &err);
    SCLog(@"加钱 %@%@", ok ? @"成功" : @"失败", err ? [@"：" stringByAppendingString:err] : @"");
    [self refresh];
}

- (void)onReinit {
    SCLog(@"--- 重新检测 ---");
    SCFeaturesInit();
    [self refresh];
}

- (void)onHookSwitch {
    if (!_hookSwitch.isOn) return;
    NSString *err = nil;
    BOOL ok = SCHookMoneySetter(&err);
    if (!ok) {
        SCLog(@"Hook 失败%@", err ? [@"：" stringByAppendingString:err] : @"");
        _hookSwitch.on = NO;
    }
}

- (void)onLogChanged {
    if (_panel.hidden) return;
    _logView.text = SCLogText();
    [_logView scrollRangeToVisible:NSMakeRange(_logView.text.length, 0)];
}

- (void)onTick {
    SCTimeFreezeTick();

    _lastRefresh += 0.1;
    if (_lastRefresh >= 1.0) {
        _lastRefresh = 0;
        if (!_panel.hidden) [self refresh];
    }
}

- (void)refresh {
    BOOL ok = NO;
    long long money = SCMoneyGet(&ok);
    _moneyLabel.text = ok ? [NSString stringWithFormat:@"%lld", money] : @"不可用";
    _logView.text = SCLogText();
}

@end

void SCMenuInstall(void) {
    if (![NSThread isMainThread]) {
        dispatch_async(dispatch_get_main_queue(), ^{ SCMenuInstall(); });
        return;
    }
    [[SCMenuController shared] install];
}
