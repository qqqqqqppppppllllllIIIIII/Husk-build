# FormaCAD iPad UI 原型（iOS 云打包）

- 来源：CAD 文件/撤销系统高保真交互原型 HTML，原封不动打包进 Capacitor iOS 原生壳。
- Bundle ID：`com.formacad.prototype`；显示名：`FormaCAD`；最低系统：iOS 14.0（支持 iPad 横竖屏）。
- 本工程位于分支 `formacad-ui-ios` 的 `FormaCAD/` 目录，不影响 `main` 及其他分支。

## 云打包产物
GitHub Actions `FormaCAD UI iOS unsigned IPA` 输出未签名 IPA（`FormaCAD-unsigned.ipa`）。
安装方式：TrollStore 直装，或使用 Sideloadly / AltStore 以你自己的 Apple ID 签名后安装到 iPad。

> 打包内嵌了 Material Icons 字体，零外链，iPad 完全离线打开图标与布局不依赖外网。
