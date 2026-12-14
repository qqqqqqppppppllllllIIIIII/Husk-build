# Stardew Valley iOS 作弊菜单（v1，可注入 dylib）

目标包：`com.chucklefish.stardewvalley` 1.6.15.4（.NET for iOS + MonoGame，thin arm64）。

## 一、状态：哪些是真验证过的，哪些没有

**本机（Linux）实际跑过、可复现的：**

| 项目 | 结果 |
| --- | --- |
| 包已解密 | `cryptid=0`，主程序 thin arm64，59,527,024 字节 |
| load commands 空间 | 50 条命令占 6064 字节，`__text` 从文件 0x4000 开始 → **有 10288 字节空闲**，塞一条 LC_LOAD_DYLIB（80 字节）绰绰有余 |
| 注入脚本 | 在真实 IPA 上实跑：写入 LC_LOAD_DYLIB → `Frameworks/libstardewcheat.dylib` → 重打包 → 结构校验通过（命令数 +1、命令不越界、所有 `__TEXT` 段偏移未变、包内仅新增 1 个文件）；重复注入会识别"已存在" |
| 元数据名字 | 用自写 ECMA-335 解析器直接从 `StardewValley.dll` 读出，见下表 |
| 方法体 | 30055 个方法中 23624 个 RVA 全部等于 `0x2050`（同一个 `ret` 桩）；`Farmer.get_Money / set_Money / get__money / set__money / addUnearnedMoney` 全指向它 |

**没有验证的（只能靠 CI 和真机）：**

- workflow 能不能编译通过 —— 这台机器没有 macOS / iPhoneOS SDK，**一行都没编译过**，结果以 Actions 真实日志为准。
- dylib 在真机上有没有效果 —— 没有任何真机运行数据，本文不写"已验证"。

### 关键阻断：这个包拿不到 `mono_*` 符号

实测主程序：

- 导出表（export trie）共 **285** 项，全是 `_AppleCryptoNative_*` / `_xamarin_*` / libSystem 之类，**没有任何 `mono_` 前缀**；
- `LC_SYMTAB` 共 **898** 个符号，同样 **0 个 `mono_`**。

结论：`dlsym(RTLD_DEFAULT, "mono_get_root_domain")` 会返回 NULL，符号表扫描也扫不到。
代码里做了三级兜底（dlsym → 所有镜像 LC_SYMTAB 扫描 → `offsets.json`），前两级对本包无效；未做兜底时面板会直接写 **"Mono: 未找到（符号被剥离）"**，两个功能都保持灰色不可用（不崩、不装作能用）。

可行的三条出路（按成本排序）：

1. **offsets.json**：用 IDA / Hopper / Frida 在真机或 Mac 上找到 `mono_get_root_domain`、`mono_image_loaded`、`mono_class_from_name`、`mono_class_get_field_from_name`、`mono_field_get_value`、`mono_field_set_value` 的地址，写到
   `/var/mobile/Documents/StardewCheat/offsets.json`（或 App 沙盒 `Documents/StardewCheat/offsets.json`）：
   ```json
   {
     "mono_get_root_domain": "0x1001a2b3c",
     "mono_image_loaded": "0x1001a2d40",
     "mono_class_from_name": "0x1001a3000",
     "mono_class_get_field_from_name": "0x1001a3100",
     "mono_field_get_value": "0x1001a3200",
     "mono_field_set_value": "0x1001a3300"
   }
   ```
   值是主程序的**虚拟地址**，代码会自动加 `_dyld_get_image_vmaddr_slide(0)`。
2. 换一个没剥符号的包体（自己从 App Store 下载、自己解密的那份，若符号还在，前两级兜底即可命中）。
3. 后续再补：从 AOT 数据 / `MonoAotFileInfo` 反推，不做在这次范围内。

## 二、功能设计（按字段直写，不依赖被剥离的 IL）

字段名全部来自 `StardewValley.dll` 元数据（不是猜的）：

| 用途 | 位置 | 类型 |
| --- | --- | --- |
| 玩家实例 | `StardewValley.Game1._player` | `Farmer`（静态） |
| 游戏时间 | `StardewValley.Game1.gameTimeInterval` | `int`（静态） |
| 队伍 | `Farmer.teamRoot` → `NetFieldBase<T,…>.value` | `NetRoot<FarmerTeam>` → `FarmerTeam` |
| 金钱 | `FarmerTeam.money` | `Netcode.NetIntDelta` |
| 金钱数值 | `NetIntDelta.networkValue`，或其父类 `NetFieldBase<,>.value` | `int` |

1. **冻结游戏时间（主推，最稳）**
   主线程 `NSTimer` 每 0.1s 把静态字段 `Game1.gameTimeInterval` 写 0，游戏就攒不到 7000ms，时间不推进。不碰代码页、不需要 hook；第一次触发会回读并打日志自检。
2. **金钱（次选，两段式）**
   先试 `Farmer.Money` 的 AOT 编译代码（`mono_property_get_set_method` + `mono_compile_method`，地址若不是 `ret` 桩就直接调用，能触发游戏自身结算）；拿不到就退回字段链直写 `NetIntDelta` 的 int 字段，写完**回读比对**，不一致就报"不可用"。
3. **实验项（默认关闭，代码里显式标注）**
   面板里的 `Hook Money setter(实验)`：用 Dobby inline hook 挂 `Farmer::set_Money`，**只有**能拿到非 `ret` 桩的真实地址时才会挂；非越狱/TrollStore 环境改不了 `__TEXT` 页，DobbyHook 会失败并在日志里说明原因，功能自动降级。

UI 全部在主线程（`dispatch_async(dispatch_get_main_queue())` + `NSTimer` 主 runloop），一个可拖动悬浮球 `SC` → 点开面板：时间冻结开关、金钱显示与 `+1000`、重新检测、实验 hook 开关、滚动日志。

## 三、目录

```
StardewCheat/
├─ .github/workflows/build.yml   # macOS runner，系统 Xcode 的 iPhoneOS SDK 直接编 dylib
├─ build.sh                      # 本地/CI 共用；先编 Dobby 静态库，再编 + 链接 dylib
├─ src/
│  ├─ SCEntry.m                  # constructor 入口
│  ├─ SCMenu.m                   # 悬浮球 + 面板（主线程）
│  ├─ SCMono.h/.m                # mono API 按名字解析（dlsym → 符号表 → offsets.json）、字段/方法辅助
│  ├─ SCHook.h/.m                # Dobby 封装
│  ├─ SCFeatures.h/.m            # 金钱 / 时间冻结 / 实验 hook
│  └─ SCLog.h/.m                 # NSLog + 面板日志
├─ tools/inject.py               # 注入 + 结构校验 + 重打包（纯 Python，无 apt 依赖）
└─ third_party/dobby/            # 源码内置（Apache-2.0），commit 5dfc854，不走 CocoaPods、不联网
```

## 四、构建

- **CI**：push 到 GitHub → `Actions → build → build-dylib` → artifact `libstardewcheat`（内含 `libstardewcheat.dylib`）。
  - 直接 `xcrun --sdk iphoneos --show-sdk-path` 拿 SDK，`clang -arch arm64 -dynamiclib` 编，不生成/不依赖 Xcode 工程。
  - Dobby 用仓库内源码 `cmake -DCMAKE_SYSTEM_NAME=iOS` 编成 `libdobby.a` 再链接。
  - install name 固定为 `@executable_path/Frameworks/libstardewcheat.dylib`。
- **本地（需要 macOS + Xcode）**：`./build.sh`，产物 `build/out/libstardewcheat.dylib`。

## 五、注入（本地，不依赖 apt）

```bash
python3 tools/inject.py \
  --ipa StardewValley.ipa \
  --dylib build/out/libstardewcheat.dylib \
  -o StardewValley-cheat.ipa

# 只校验结构
python3 tools/inject.py --check-only StardewValley-cheat.ipa
```

脚本做的事：解包 → 按 `CFBundleExecutable` 找主程序 → dylib 放进 `Frameworks/` → 在 load commands 尾部空闲区写 `LC_LOAD_DYLIB`（不改任何段数据、不改文件大小）→ 若本机有 `ldid`/`codesign` 自动重签 → 按 `Payload/` 结构重打包 → 结构校验（命令自洽、不越界、段偏移、签名 blob 边界、dylib 的 `LC_ID_DYLIB` 与 CPU 类型）。

**必须重签**：注入改的是主程序头部，原来的签名必然失效。本机没有 `ldid`/`codesign` 时脚本会明确提示，用你惯用的签名工具（Sideloadly / Azule / Esign / TrollStore+ldid）重签后再装。

## 六、真机怎么看结果

1. 装好后打开游戏，Console.app 里过滤 `StardewCheat`（或 `libstardewcheat`）。
2. 期望顺序：`libstardewcheat 已加载 (pid …)` → `Mono 符号解析: x/15 命中…` → 若缺必需符号会直接打出 `缺少符号: mono_get_root_domain（必需）` 和结论行。
3. 面板上：`Mono: 已就绪/未找到`；`重新检测` 可重跑解析；每次加钱/冻结都会写日志。
4. 按当前包的现实预期：**大概率显示"未找到（符号被剥离）"，功能不可用**——这不是 bug，读第一节。

## 七、已知风险

- 符号缺失（见第一节），是本版本最大不确定性，不是代码 bug。
- 非越狱环境下 inline hook 基本挂不上（`__TEXT` 不可写 / 分配可执行页失败），已全部降级处理。
- 字段名基于 1.6.15；换版本先重跑元数据确认 `gameTimeInterval`/`_player`/`teamRoot`/`networkValue` 是否还在。
- `mono_*` 调用全部放主线程，避免运行时非线程安全。
- 直接写 `NetIntDelta` 字段不会走网络同步：单人/本地存档够用，联机别用。

## 八、推到 GitHub（本机没有可用凭据，所以我没推）

仓库已在本地初始化并提交好（工作区干净）。任选一种上传：

```bash
cd StardewCheat
git remote add origin https://github.com/<你的账号>/<仓库名>.git
git branch -M main
git push -u origin main
```

- 账号密码处填 GitHub **Personal Access Token**（`repo` 权限），别把 token 写进任何文件；仓库里 `.gitignore` 已排除 `build/`、`*.dylib`、`*.ipa`。
- 或者：`gh auth login` → `gh repo create <仓库名> --public --source . --push`。
- 推上去后 `Actions → build → build-dylib` 会自动跑，产物在 run 页面的 Artifacts 里（`libstardewcheat.dylib`）。第一次大概率会在 Dobby 或 SDK 参数上报错，把日志贴回来就行。

