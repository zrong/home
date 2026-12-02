+++
title = "PicTile"
description = "原生 macOS 轻量级截屏、贴图、离线 OCR、看图、标注、拼图与拼贴一体工具。纯本地离线运行，无需辅助功能权限。"
date = 2026-11-29 00:00:00+08:00
weight = 1
url = "/project/pictile/"
comments = true
commentsTitle = "反馈与评论"
joplin_id = "ae02390ceeb94c46acc991eb9ac5b531"
source_url = "https://zengrong.net/project/pictile/"
lastmod = "2026-12-01T22:28:57.853000+08:00"
lang = "zh-cn"

[menu.main]
parent = "projects"
weight = 1

[product]
icon = "/pictile-icon.png"
tagline = "原生 macOS 轻量级截屏、看图、标注、拼图与拼贴一体工具"
version = "26.49.2"
size = "4.5 MiB ZIP"
system = "macOS 15.0+ · Apple Silicon"
feature_grid = true
badges = [
    "macOS 15.0+",
    "Apple Silicon",
    "纯本地离线",
    "免费使用",
]
aid_download_id = "148"
aid_download_r = 1
download_label = "免费下载 PicTile"
download_pending_label = "安装包整理中 · 即将开放下载"
quick_links = [
    { label = "核心功能", href = "#核心功能" },
    { label = "使用技巧", href = "#使用技巧tips-and-tricks" },
    { label = "常见问题", href = "#常见问题faq" },
    { label = "更新日志", href = "#更新日志release-notes" },
    { label = "反馈建议", href = "#comments" },
]

[joplin_resources]
":/fdae86c35ba84b80b462d80d06408f2c" = "/pictile-feat-lightweight.svg"
":/9f818150466148329d66c214bfd18b23" = "/pictile-feat-capture.svg"
":/73f6d4edc1884eeba4dc619e665dccb8" = "/pictile-feat-ocr.svg"
":/458133ff71d741b5945cfe5b221efa40" = "/pictile-feat-pin.svg"
":/efd51bca5a4043e7b153b9d903ed34af" = "/pictile-feat-annotate.svg"
":/503b478f7ad242b0a98bc806db5f3bcb" = "/pictile-feat-ruler.svg"
":/2307ca7e2e964ec8a7d06d21e6855a58" = "/pictile-feat-browse.svg"
":/abb74a948ae745c2806502100cff5b96" = "/pictile-feat-collage.svg"
":/d49b8066bcd94446aefc778f129f1cb0" = "/pictile-feat-export.svg"
":/b8a5280fe6c747908ce6c151f0a0456a" = "/pictile/intro.mp4"
":/458e7532654f43aba013f21159a752e9" = "/pictile-feat-chat-privacy.svg"
":/429b9137652c4277940ae32360ba3e11" = "/pictile/intro-v2.mp4"
":/fff8342f30354c8696b1be2f9dc871ed" = "/pictile/intro-v3-zh.mp4"
+++

{{< article-toc >}}

将日常高频的截屏、贴图、离线 OCR、看图、标注、拼图与拼贴收进一个原生 macOS 工具——纯本地离线运行，零账号、不联网、无需「辅助功能」权限。

{{< video src="/pictile/intro-v3-zh.mp4" >}}

## 核心功能

### 轻量原生，纯本地离线

![轻量原生](/pictile-feat-lightweight.svg)

基于 Swift 6 与系统原生框架构建，专为 Apple Silicon 优化。纯本地处理、不联网、支持明暗外观与 macOS 26+ 液态玻璃。

### 区域与窗口截屏

![区域与窗口截屏](/pictile-feat-capture.svg)

按 `⇧⌘1` 冻结多屏框选，内置 `11×11` 像素放大镜；按 `Space` 切换窗口捕获，支持有无阴影样式及延时截屏。在选区内上下滚动，可将聊天记录或长网页接成一张图。

### 聊天截图模糊

![头像已打码的聊天气泡](/pictile-feat-chat-privacy.svg)

分享聊天记录前，PicTile 可以在本机找出头像、昵称和会话标题，包括桌面聊天侧栏里的身份信息。默认用深灰色块遮挡，也可换成马赛克、高斯模糊或智能擦除。应用后，每个遮挡框都能单独调整，按一次 `⌘Z` 可撤销整批。

### 离线文字识别 OCR

![离线文字识别](/pictile-feat-ocr.svg)

按 `⇧⌘2` 框选任意区域，基于 Apple Vision 100% 本地识别简繁中文与英文并写入剪贴板，轻松提取不可复制的文字。

### 悬浮置顶贴图

![悬浮置顶贴图](/pictile-feat-pin.svg)

按 `⌘P` 将图像钉在所有窗口最前方，支持多张并存、滚轮或双指缩放（`25%–400%`）及 `⌥ + 滚轮` 调透明度，双击即回编辑。

### 非破坏性像素标注

![非破坏性像素标注](/pictile-feat-annotate.svg)

内置箭头、文字与序号指向气泡、荧光高亮、马赛克与智能擦除、放大镜、聚光灯及可逆渐变背景框，标注随时可二次编辑。

### 智能标尺与实时取色

![智能标尺与实时取色](/pictile-feat-ruler.svg)

按 `2` / `3` 开启横纵边缘吸附标尺测量像素间距（支持 `1x px / 2x pt`）；悬停画布按 `Tab` 一键复制 7 种格式像素色值。

### 极速看图与几何编辑

![极速看图与几何编辑](/pictile-feat-browse.svg)

`⌘1` 全宽缩略图网格、`Space` 大图、`Enter` 纯黑全屏并支持 GIF 动图；`⌘2` 提供裁剪、圆切、校直、旋转与多算法缩放。

### 多图拼接与 78 套拼贴

![多图拼接与拼贴](/pictile-feat-collage.svg)

`⌘3` 拼图支持向下、向右与网格拼接及拖拽排序；`⌘4` 拼贴内置 2–9 图共 78 套常规与异形模板，格线与顶点可直接拖调比例。

### 多格式高压缩导出

![多格式高压缩导出](/pictile-feat-export.svg)

支持 `PNG`、`WebP`、`AVIF`、`HEIC`、`JPEG`、`TIFF` 导出，内置 PNGQuant 压缩与实时体积对比；`⌘S` 原位覆盖仍保留 `⌘Z` 撤销栈。

## 使用技巧（Tips and Tricks）

### 框选截屏时的快捷微调

拖拽选区时按住 `Space` 平移位置、`Shift` 锁定正方形、`Option` 中心对称缩放；松手后可用方向键以 `1pt`（配合 `Shift` 为 `10pt`）微调，按住 `Z` 可临时放大指针附近的画面，用滚轮调节倍率，松开后回到原比例。

### 截取整段聊天或长网页

按 `⇧⌘1` 框选聊天记录或网页正文，在选区内上下滚动。回看已截内容时，预览框会跟随当前位置，滚过边界才会延长截图。按 `Esc` 暂停、`C` 继续、`⌘C` 复制整张长图，或按 `Enter` 送入编辑器。

### 分享聊天截图前遮住头像和昵称

在编辑器按 `B`，打开「聊天截图隐私」。只想处理部分对话时，可先按 `V` 框选扫描范围。检查已遮挡的区域，点击虚线框确认候选项，也可以拖动补框。要遮住反复出现的头像或文字，点「查找相同项」并选一个样本，确认匹配后再应用。

### 悬停窗口单键直达动作

按 `⇧⌘1` 进入截屏后按 `Space` 切换窗口模式，光标悬停在目标窗口上直接按 `C` 复制、`P` 贴图、`T` 离线 OCR 或 `S` 快速保存。

### 悬停画布一键取色

编辑模式下按住 `Option` 显示像素放大镜，按 `Tab` 复制当前色值；点击底栏可在 `HEX`、`RGB`、`HSL`、`SwiftUI` 等 7 种格式间切换。

### 弧线箭头与指向气泡

用箭头（`A`）或直线（`L`）画好后拖中点即可拉出弧线；选中文字（`T`）拖橙色手柄，或按住拖拽创建序号（`C`），都能直接拉出指向尖角。

### 几何变换合层后仍可撤回标注

裁剪或旋转会自动合层，但双层历史栈保留了完整快照，按一次 `⌘Z` 即可退回至变换前继续编辑矢量标注。

### 从标题栏直接拖出无损 PNG

按住主窗口顶栏 `PicTile` 旁的拖出按钮（或贴图右上角悬停按钮），无需先保存文件，直接把无损 PNG 拖进微信、飞书或文档。

### 浏览模式随手筛选并批量拼图

在浏览（`⌘1`）中用 `H/J/K/L` 或方向键移动焦点、按 `X` 勾选（进大图或全屏同样可用），退回网格后一键送入拼图或拼贴。

### `Esc` 秒隐藏保活与 `⌥⌘Q` 退出

开启菜单栏常驻后，按 `Esc` 立即隐藏保活。通用设置中的「关闭(Esc)时复制到剪贴板」默认开启，关闭编辑器时会复制完整画布。再次按 `⌥⌘P` 零延迟唤醒；彻底退出请按 `⌥⌘Q`。

## 常见问题（FAQ）

### PicTile 免费吗？会联网或上传图片吗？

完全免费，且 100% 本地离线运行。没有账号、统计或云端接口，你的截图和 OCR 内容只留在你的 Mac 本机。

### 首次打开提示“无法验证开发者”怎么办？

当前版本使用本地自签名证书（未公证），首次打开会被 macOS Gatekeeper 拦截，任选其一放行一次即可：

- **系统设置**：将 `PicTile.app` 拖入 `/Applications` 并双击一次，弹窗点「完成」，随后打开 **系统设置 → 隐私与安全性**，在底部点击「仍要打开」。
- **终端命令**：

```bash
xattr -cr /Applications/PicTile.app
open /Applications/PicTile.app
```

> 若系统提示签名校验失败，可补执行 `codesign --force --deep --sign - /Applications/PicTile.app`。

### 需要哪些系统权限？更新后录屏权限失效怎么处理？

仅截屏与离线 OCR 需要 **「系统设置 → 隐私与安全性 → 录屏与系统录音」** 权限，看图、编辑、拼图、拼贴无需额外权限，全局热键也**不需要「辅助功能」权限**。

若覆盖更新后已勾选仍提示无权限，在终端执行以下命令重置缓存并重新勾选一次即可：

```bash
tccutil reset ScreenCapture net.zengrong.pictile
```

### 支持哪些 macOS 版本和芯片？

需要 **macOS 15.0+** 与 **Apple Silicon（M1 及以上 `arm64` 芯片）**，在 **macOS 26+** 自动启用原生液态玻璃外观。暂不支持 Intel Mac。

### `⌘S` 保存和 `⌘E` 导出有什么区别？

打开本地图片编辑后按 `⌘S` 会按原格式覆盖原图且**保留 `⌘Z` 撤销历史**（剪贴板或截屏图会自动打开导出窗）；按 `⌘E` 可自选目录、文件名与 6 种格式压缩参数。

### 如何预览设计稿、游戏纹理或多页 PDF？

在浏览模式打开 PSD 可看合成图，打开 DDS、KTX/KTX2、ASTC、PKM 或 PVR 等游戏纹理可看最高分辨率的二维图面。PDF 在缩略图网格中显示首页；进入大图或全屏后，用页码两侧的按钮翻页，左右方向键仍用于切换文件。复制、编辑或导出时使用当前页。

### 如何切换中英文界面？

在「设置 → 通用 → 界面语言」中选择简体中文、English 或跟随系统，点「退出并重启应用」使更改生效。

### 遇到 Bug 或有建议在哪里反馈？

直接在下方[反馈与评论](#comments)留言即可，顺手附上 **设置（`⌘,`）→ 关于** 里的版本号与 Commit 哈希会更方便定位。

## 更新日志（Release Notes）

### v26.49.2 (2026-11-30)

- **滚动截图**支持向上、向下接续同一张长图。即使选区包含固定侧栏或输入框，也会按滚动正文拼接。
- **聊天截图脱敏**可在本机定位身份信息，逐框确认或补画遮挡，也可按样本查找重复项。应用后每个框仍可调整，整批遮挡可一次撤销。
- **文件预览**新增 PSD 合成图、静态 SVG、TGA、静态 JXL 和多页 PDF。翻到需要的 PDF 页面即可复制、编辑或导出当前页。游戏纹理支持 DDS、KTX/KTX2、ASTC、PKM、PVR，以及 DDS 或 KTX 1 封装的 ATC。
- **关闭时复制**可在通用设置中开关，适用于截屏选区、贴图、编辑器、长图预览、拼图和拼贴。

### v26.48.1 (2026-11-29)

首个公开里程碑版本：

- **截屏、贴图与 OCR**：多屏冻结框选、窗口捕获、Apple Vision 本地离线中英文 OCR、多张置顶贴图与免辅助功能权限全局热键。
- **浏览与编辑（`⌘1` / `⌘2`）**：全宽缩略图网格、纯黑全屏与 GIF 动图；13 类非破坏性标注、智能像素标尺、7 格式取色、5 项几何变换与双层历史栈。
- **拼图与拼贴（`⌘3` / `⌘4`）**：多方向拼接与拖拽排序；内置 2–9 图共 78 套常规与异形拼贴模板，格线与顶点可实时调比例。
- **导出与外观**：6 种导出格式（集成 `libwebp` 与内置 `pngquant`）、四页固定设置窗与 UTS #35 命名模板，支持明暗主题及 macOS 26+ 原生液态玻璃。

<!-- 版本演示视频或下载预留位（填入地址或 aid 下载 ID 并取消注释）：
{{< video src="" loop="true" title="v26.48.1 演示" >}}
{{< download >}}
-->
