# Loom · M0 骨架（ipad-cad）

iPad 优先的触控直接建模 CAD，本仓库只包含 **M0（技术验证）** 里程碑的可运行骨架：
OCCT 7.9 静态库（真机 arm64 + 模拟器 arm64）→ ObjC++ 桥 → SwiftUI 外壳 → Metal 渲染三角化结果，
外加命令式撤销的最薄一层。

设计与计划见 `../ipad-cad-design`（01 计划 / 02 内核 API / 04 触控与布局 / 05 Metal / 06 撤销 / 07 可视化）。

## 目录

```
Loom/
├─ Core/include/cad/         C++ 门面（types/precision/mesh/document/undo/session）
├─ Core/src/                 OCCT 适配（唯一 include OCCT 的地方）+ 会话 + 命令栈
├─ Core/bridge/LCBridge.h/.mm ObjC++ 桥：CAD Error → NSError，模型队列串行化
├─ Core/tests/               宿主内核断言（cmake + ctest）
├─ App/Sources/CADKit/       Swift API（ModelingService actor）、材质库、相机状态
├─ App/Sources/RenderKit/    Metal 渲染器（PBR + 边线 + ID 拾取 + 合成）、触摸路由
├─ App/Sources/UI/           SwiftUI 外壳（04 §9 布局、07 §6 检查器）
├─ App/Sources/Shaders/      Loom.metal
├─ App/Tests/                XCTest：体积/布尔/三角化/撤销
├─ ThirdParty/OCCT/          OCCT 交叉编译脚本（固定 7.9.1）
└─ .github/workflows/        GitHub Actions（macos-15 + ubuntu）
```

## M0 做了什么

| 项 | 状态 |
| --- | --- |
| OCCT 7.9.1 交叉编译（iphoneos / iphonesimulator，arm64，iOS 17） | `ThirdParty/OCCT/build-occt-ios.sh`，CI 合并为 `libocct.a` + `occt.xcframework` |
| 基本体、布尔（并/差/交）、`UnifySameDomain`、`BRepCheck` | `Core/src/occt_kernel.cpp` |
| 三角化（面不焊接、面内平滑法线、边折线、二面角边界标记） | 同上，剖分前 `BRepBuilderAPI_Copy` |
| ObjC++ 桥 + 模型队列 + NSError 映射 | `Core/bridge/LCBridge.mm` |
| 命令式撤销（一次提交 = 一条命令，整表几何快照） | `Core/src/session.cpp`、`undo.cpp`，上限 100 步 |
| Metal：reverse-Z、MSAA、PBR、屏幕空间边线、ID 拾取、合成描边 | `App/Sources/Shaders/Loom.metal`、`RenderKit/Renderer.swift` |
| SwiftUI：项目胶囊 / 提示条 / 左工具列 + 飞出 / 撤销重做 / 轴向标尺 / 视图方块 / 右侧栏 / 336 pt 检查器（材料·环境·相机） | `App/Sources/UI/` |
| 触控：手指单指环绕、双指平移缩放、抬指重锚、笔单击选面 | `RenderKit/CanvasView.swift` |
| 自动化：宿主 ctest + 模拟器 XCTest + 未签名 ipa | `.github/workflows/loom-ios.yml` |

## 明确不在 M0

草图/约束求解（M2）、拉伸与推拉（M2/M3）、圆角倒角抽壳、STEP/IGES 导入导出（M1）、
`.loom` 工程包与 WAL（M4）、HDRI/阴影/OIT/LOD（M5）。
UI 中的材质卡片当前只改渲染外观，尚未写入文档与撤销栈（M1 接入）。
图标为 SF Symbols 占位，M1 换成自绘 24 pt 网格图标。

## 本地能做/不能做

- 可以（Linux/macOS）：`cmake -S Core -B build && cmake --build build && ctest --test-dir build`
- 不可以：本机没有 Xcode/Metal 工具链，iOS 编译与模拟器测试只在 GitHub Actions 的 macOS runner 上跑。

## CI

推送到 `Husk-build` 仓库的 `loom-m0` 分支后自动执行：

1. `kernel-host`（ubuntu）：编 C++ 内核 + 几何断言（体积 72 000 mm³、布尔、三角化、撤销）。
2. `occt`（macos-15，矩阵：真机 / 模拟器）：交叉编译 OCCT 静态库，按脚本哈希缓存。
3. `app`（macos-15）：组 `occt.xcframework` → XcodeGen 生成工程 → 模拟器编译 → 模拟器 XCTest → 真机未签名编译 → `Loom-unsigned.ipa` 产物。

## 许可

OCCT 为 LGPL-2.1 + exception，本仓库静态链接；上架前需补「开源许可」页与可重链接目标文件（见 01 §4.2）。
