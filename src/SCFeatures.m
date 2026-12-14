#import "SCFeatures.h"
#import "SCMono.h"
#import "SCHook.h"
#import "SCLog.h"

#import <stdint.h>

static MonoClass *gGame1 = NULL;
static MonoClass *gFarmer = NULL;
static MonoClassField *gPlayerField = NULL;      // Game1._player (static Farmer)
static MonoClassField *gTimeIntervalField = NULL; // Game1.gameTimeInterval (static int)
static MonoClassField *gTeamRootField = NULL;    // Farmer.teamRoot (NetRoot<FarmerTeam>)

static BOOL gReady = NO;
static BOOL gTimeFreeze = NO;
static BOOL gLoggedTimeReadback = NO;

#pragma mark - 基础读写

static MonoObject *SCPlayer(void) {
    if (!gMono || !gPlayerField) return NULL;
    void *p = NULL;
    gMono->field_get_value(NULL, gPlayerField, &p); // 静态字段：obj 传 NULL
    return (MonoObject *)p;
}

static BOOL SCReadObjectField(MonoObject *obj, MonoClassField *field, MonoObject **out) {
    if (!obj || !field || !out) return NO;
    void *p = NULL;
    gMono->field_get_value(obj, field, &p);
    *out = (MonoObject *)p;
    return *out != NULL;
}

static int64_t SCReadInt32Field(MonoObject *obj, MonoClassField *field, BOOL *ok) {
    if (ok) *ok = NO;
    if (!obj || !field) return 0;
    int32_t v = 0;
    gMono->field_get_value(obj, field, &v);
    if (ok) *ok = YES;
    return (int64_t)v;
}

// Game1.player.teamRoot -> FarmerTeam -> money -> value / networkValue
static MonoObject *SCMoneyObject(NSString **why) {
    MonoObject *player = SCPlayer();
    if (!player) {
        if (why) *why = @"Game1._player 为空（可能还没进存档）";
        return NULL;
    }
    if (!gTeamRootField) {
        if (why) *why = @"找不到 Farmer.teamRoot 字段";
        return NULL;
    }
    MonoObject *root = NULL;
    if (!SCReadObjectField(player, gTeamRootField, &root)) {
        if (why) *why = @"teamRoot 为 NULL";
        return NULL;
    }
    if (!gMono->object_get_class) {
        if (why) *why = @"缺少 mono_object_get_class";
        return NULL;
    }
    MonoClass *rootCls = gMono->object_get_class(root);
    MonoClassField *valueField = SCMonoField(rootCls, "value"); // NetFieldBase<,>
    MonoObject *team = NULL;
    if (!valueField || !SCReadObjectField(root, valueField, &team)) {
        if (why) *why = @"NetRoot.value 取 FarmerTeam 失败";
        return NULL;
    }
    MonoClass *teamCls = gMono->object_get_class(team);
    MonoClassField *moneyField = SCMonoField(teamCls, "money"); // FarmerTeam.money (NetIntDelta)
    MonoObject *money = NULL;
    if (!moneyField || !SCReadObjectField(team, moneyField, &money)) {
        if (why) *why = @"FarmerTeam.money 取 NetIntDelta 失败";
        return NULL;
    }
    return money;
}

static MonoClassField *SCMoneyIntField(MonoObject *money) {
    MonoClass *moneyCls = gMono->object_get_class(money);
    MonoClassField *f = SCMonoField(moneyCls, "value"); // NetFieldBase<int, NetIntDelta>.value
    if (!f) f = SCMonoField(moneyCls, "networkValue");  // 兜底：网络值
    return f;
}

#pragma mark - 初始化

BOOL SCFeaturesInit(void) {
    gReady = NO;
    if (!SCMonoLoad()) return NO;
    if (!gMono->get_root_domain) return NO;
    if (gMono->get_root_domain() == NULL) {
        SCLog(@"Mono 域还没初始化，稍后再试（didBecomeActive 或手动重新检测）");
        return NO;
    }

    gGame1 = SCMonoClass(@"StardewValley", @"StardewValley", @"Game1");
    gFarmer = SCMonoClass(@"StardewValley", @"StardewValley", @"Farmer");
    if (!gGame1 || !gFarmer) return NO;

    gPlayerField = SCMonoField(gGame1, "_player");
    gTimeIntervalField = SCMonoField(gGame1, "gameTimeInterval");
    gTeamRootField = SCMonoField(gFarmer, "teamRoot");

    SCLog(@"字段定位: _player=%p gameTimeInterval=%p teamRoot=%p",
          gPlayerField, gTimeIntervalField, gTeamRootField);

    gReady = (gPlayerField != NULL && gTimeIntervalField != NULL);
    SCLog(gReady ? @"功能初始化完成" : @"功能初始化失败：关键字段缺失");
    return gReady;
}

BOOL SCFeaturesReady(void) {
    return gReady;
}

#pragma mark - 金钱

long long SCMoneyGet(BOOL *ok) {
    if (ok) *ok = NO;
    if (!gReady) return 0;
    NSString *why = nil;
    MonoObject *money = SCMoneyObject(&why);
    if (!money) {
        if (why) SCLog(@"读金钱失败: %@", why);
        return 0;
    }
    MonoClassField *f = SCMoneyIntField(money);
    if (!f) {
        SCLog(@"NetIntDelta 里找不到 value/networkValue 字段");
        return 0;
    }
    BOOL read = NO;
    int64_t v = SCReadInt32Field(money, f, &read);
    if (ok) *ok = read;
    return v;
}

BOOL SCMoneySet(long long value, NSString **errMsg) {
    if (!gReady) {
        if (errMsg) *errMsg = @"功能未初始化（Mono 符号/类型缺失）";
        return NO;
    }
    MonoObject *player = SCPlayer();
    if (!player) {
        if (errMsg) *errMsg = @"还没进存档（Game1._player 为 NULL）";
        return NO;
    }

    // 首选：调用 AOT 编译后的 Farmer.set_Money，能触发游戏自身的结算/UI 刷新
    if (gMono->class_get_property_from_name && gMono->property_get_set_method) {
        MonoProperty *prop = gMono->class_get_property_from_name(gFarmer, "Money");
        if (prop) {
            MonoMethod *setter = gMono->property_get_set_method(prop);
            if (setter && gMono->compile_method) {
                void *code = gMono->compile_method(setter);
                if (!SCMonoCodeIsStub(code)) {
                    ((void (*)(MonoObject *, int32_t))code)(player, (int32_t)value);
                    SCLog(@"金钱(属性 setter) -> %lld", value);
                    return YES;
                }
            }
        }
    }

    // 兜底：直写 NetIntDelta 的整数字段
    NSString *why = nil;
    MonoObject *money = SCMoneyObject(&why);
    if (!money) {
        if (errMsg) *errMsg = why ?: @"拿不到金钱对象";
        return NO;
    }
    MonoClassField *f = SCMoneyIntField(money);
    if (!f) {
        if (errMsg) *errMsg = @"NetIntDelta 里找不到 value/networkValue 字段";
        return NO;
    }
    int32_t v = (int32_t)value;
    gMono->field_set_value(money, f, &v);

    BOOL okRead = NO;
    int64_t back = SCReadInt32Field(money, f, &okRead);
    SCLog(@"金钱(字段直写) -> %d，回读 %lld", v, back);
    if (!okRead || back != v) {
        if (errMsg) *errMsg = @"写入后回读不一致（字段偏移可能随版本变化）";
        return NO;
    }
    return YES;
}

BOOL SCMoneyAdd(long long delta, NSString **errMsg) {
    BOOL ok = NO;
    long long cur = SCMoneyGet(&ok);
    if (!ok) {
        if (errMsg) *errMsg = @"读不到当前金钱";
        return NO;
    }
    return SCMoneySet(cur + delta, errMsg);
}

#pragma mark - 时间冻结

void SCTimeFreezeSetEnabled(BOOL on) {
    gTimeFreeze = on;
    SCLog(@"时间冻结 %@", on ? @"开启" : @"关闭");
}

BOOL SCTimeFreezeEnabled(void) {
    return gTimeFreeze;
}

void SCTimeFreezeTick(void) {
    if (!gTimeFreeze || !gReady || !gMono || !gTimeIntervalField) return;
    int32_t zero = 0;
    gMono->field_set_value(NULL, gTimeIntervalField, &zero); // 静态字段

    if (!gLoggedTimeReadback) {
        gLoggedTimeReadback = YES;
        int32_t back = -1;
        gMono->field_get_value(NULL, gTimeIntervalField, &back);
        SCLog(@"时间冻结自检: gameTimeInterval 回读 = %d", back);
    }
}

#pragma mark - 实验性 hook

static void (*gOrigSetMoney)(MonoObject *, int32_t) = NULL;

static void SCHookedSetMoney(MonoObject *self, int32_t v) {
    SCLog(@"hook Farmer::set_Money(%d)", v);
    if (gOrigSetMoney) gOrigSetMoney(self, v);
}

BOOL SCHookMoneySetter(NSString **errMsg) {
    if (!gReady) {
        if (errMsg) *errMsg = @"功能未初始化";
        return NO;
    }
    if (!gMono->class_get_property_from_name || !gMono->property_get_set_method || !gMono->compile_method) {
        if (errMsg) *errMsg = @"缺少属性/编译相关 Mono 符号";
        return NO;
    }
    MonoProperty *prop = gMono->class_get_property_from_name(gFarmer, "Money");
    if (!prop) {
        if (errMsg) *errMsg = @"找不到 Farmer.Money 属性";
        return NO;
    }
    MonoMethod *setter = gMono->property_get_set_method(prop);
    if (!setter) {
        if (errMsg) *errMsg = @"Farmer.Money 没有 setter";
        return NO;
    }
    void *code = gMono->compile_method(setter);
    if (SCMonoCodeIsStub(code)) {
        if (errMsg) *errMsg = @"setter 编译结果是 ret 桩，无法 hook";
        SCLog(@"%@", errMsg ? *errMsg : @"");
        return NO;
    }
    return SCHookInstall(code, (void *)SCHookedSetMoney, (void **)&gOrigSetMoney, @"Farmer.set_Money");
}

#pragma mark - 状态

NSString *SCStatusText(void) {
    NSMutableString *s = [NSMutableString string];
    [s appendFormat:@"Mono: %@\n", SCMonoReady() ? @"已就绪" : @"未找到（符号被剥离）"];
    [s appendFormat:@"类型/字段: %@\n", gReady ? @"已就绪" : @"不可用"];
    BOOL ok = NO;
    long long money = SCMoneyGet(&ok);
    [s appendFormat:@"金钱: %@\n", ok ? [NSString stringWithFormat:@"%lld", money] : @"读取失败"];
    [s appendFormat:@"时间冻结: %@", gTimeFreeze ? @"开" : @"关"];
    return s;
}
