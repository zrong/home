+++
title = "Spine Skill"
slug = "spineskill"
description = "视频全自动转 Spine，提供原画就能换皮肤"
lang = "zh-cn"
url = "/project/spineskill/"
date = 2026-12-30 22:00:00+08:00
lastmod = "2026-12-31T13:41:41.293000+08:00"
weight = 3
comments = true
joplin_id = "02043708ec0244469af0c33a21100fa1"
source_url = "https://zengrong.net/project/spineskill/"
featureImage = "/spineskill/drone.webp"

[menu.main]
parent = "projects"
weight = 3

[joplin_resources]
":/214b6084a3a845d78c3bf4fab02d0e6a" = "/spineskill/drone.webp"
":/a5ae08b1301147b687f19507d7dac7f5" = "/spineskill/flow.svg"
":/540663945c7d4e9fbe5030efadc2024e" = "/spineskill/baizhi.webp"
":/4fe8ccb6173d4e60879a8deb1a788454" = "/spineskill/wenruan.webp"
":/64efbd45028d47d9a1128af65840ba07" = "/gh_523e8d6424c0_430-b09e2be435.jpg"
+++

上个月我写过一篇付费文章： [体积直降 76%、20 分钟出包：我用 AI 把视频全自动转成了 Spine](https://mp.weixin.qq.com/s/uaMgX8urU_HnRArtyYtIxA)。

付费后的朋友可能发现我的二维码留错了，但没关系，**在公众号菜单中也能找到曾老师的联系方式，** 加入群可以下载 Spine Skill。

现在  Spine Skill 有了新版本，也可以顺利处理人物Spine动画了。 它包含三个工具包。同一段视频，选一次动作，就能分别做成 Spine 和逐帧动画。

来看看《末日公路》人气角色温阮的换装效果：

## 温阮：复用骨架换装

{{< spine-demo case="wenruan" poster="/spineskill/wenruan.webp" alt="温阮的标准服装参考视频、标准服装和夜蝶两套车战小图" >}}

[播放温阮换装对比](/spine-viewer/?case=wenruan)

参考视频只有标准服装。增加了夜蝶服装换装。注意，标准服装是裙装，夜蝶服装是短裤。

两套服装的胜利动作都是 2.5 秒。在手举到最高处暂停，检查手腕、腰部和裙摆。

武器和握法不变时，可以复用原动作。新衣服多一条长飘带，要补骨骼。

在 [148 × 181 的车战图集](/spine-viewer/?case=wenruan&panel=atlas)上点分件，或点下方名称，图集边框和动画高亮会同步切换。勾选「仅显示所选分件」可单独检查。

提示词如下：

> 用 $spine 给温阮换一套衣服。这是标准服装的 Spine 动画和夜蝶的原画，要求保留原来的动作。你先看看哪些部分可以直接复用，哪些需要重新制作。做好后把两套服装放在一起同步播放，方便我检查效果。

本文的动画和视频均来自虎澈游戏互动影游《末日公路》。用微信扫描下方二维码，或在微信小游戏中搜索「末日公路」即可体验。

![末日公路微信二维码](/gh_523e8d6424c0_430-b09e2be435.jpg)

{{< article-toc >}}

## 三个 Skill 的分工

![视频经 video2action 选段，分别交给 video2frame 和 spine，已有序列帧也能交给 spine](/spineskill/flow.svg)

- **video2action** 从一段或多段视频中选出动作，把起止时间、关键姿态、事件和循环方式写入 `actions.json`。这份清单要配合原片使用。
- **video2frame** 负责选帧、定位和设置停留时间，适合手绘特效和夸张形变。
- **spine** 负责拆件、绑定骨骼、调整网格和制作动画。无人机的机身起伏和螺旋桨旋转可以分开调。

虽然 spine 和 video2frame 都依赖 video2action，但使用时只需要指定一个 Skill，它们会自动调用所依赖的 Skill。

| 功能 | 处理内容 | 需要安装的 Skill |
| --- | --- | --- |
| 视频 → Spine | 按视频拆件、绑定骨骼，拟合动作 | video2action + spine |
| 逐帧 → Spine | 用透明序列帧还原动作，保留节奏和锚点 | video2action + spine |
| 视频 → 逐帧 | 配合抽帧和抠图工具，选出透明帧，设置每帧时长 | video2action + video2frame |
| Spine → 换肤 | 用同一角色的新原画换装，复用骨架和动作 | video2action + spine |
| 直接生成 Spine 运行包 | 按确认的分件、骨架和动作数据输出 Spine 3.8 的 JSON、atlas 和 PNG | video2action + spine |
| 视频动作范围分析 | 从一段或多段视频中标出动作起止时间、关键姿态和事件 | video2action |
| 视频动作建议 | 推荐动作时长、循环区间和衔接姿势，指出需要补拍或重做的片段 | video2action |
| 原画 → 动作视频 | 规划动作和时长，确认费用后调用外部视频服务 | video2action |
| 逐帧调整 | 按源帧记录减帧、调整节奏、校准脚底位置 | video2action + video2frame |
| 同步预览与分析 | 对照视频、逐帧和 Spine，检查帧时长、图集分件和动作数据体积 | video2action |


[下载与安装](#下载与安装)

## 白芷：视频转逐帧

下面是《末日公路》角色白芷的逐帧动画的制作范例。

白芷的车战画布为 202 × 248。待机共 12 张图，[每张停留约 208 毫秒](/spine-viewer/?case=baizhi&panel=frames)，一轮 2.5 秒。

{{< spine-demo case="baizhi" poster="/spineskill/baizhi.webp" alt="白芷车战待机视频与透明序列帧" >}}

[播放白芷车战小版本](/spine-viewer/?case=baizhi)

**交给程序时，张数和时长得分开写。** 如果按每秒 12 帧播放，白芷的呼吸速度就变成原来的 2.5 倍。如果这里不确定，可以直接让 Skill 帮你分析或者帮你做决定。

> 用 $video2frame 把这段视频里的待机动作做成逐帧动画，去掉绿幕，要求循环自然，人物不要抖动。你先分析一下视频，建议用多少帧、播放多长时间比较合适。做好后给我看原视频和逐帧动画的对比。

已经抽帧之后，可以让 Skill 接着调整节奏。

> 用 $video2frame 帮我调整一下这个攻击动作。现在蓄力的时间太短了，感觉没什么力量。你看看怎么调整比较好，尽量保留原来的出手速度和收招动作。给我看一下调整前后的对比。

## 无人机：视频转 Spine

下面是《末日公路》中温阮的武器无人机动画的制作范例。

这段三连发约 2.83 秒。改成单发时，可以点[动作分析](/spine-viewer/?case=drone&panel=events)定位第二次蓝光，前后逐帧找起手和收招，给机身留出回到待机姿势的时间。

{{< spine-demo case="drone" poster="/spineskill/drone.webp" alt="左边是无人机的绿幕视频，右边是 Spine 动画" >}}

[播放无人机对比](/spine-viewer/?case=drone)

抽出视频后，可以直接让 Spine Skill 分析动作：

> 用 $spine 帮我把这段无人机视频做成 Spine 动画。视频里有待机、移动和攻击动作。我希望把三连发改成单发，其他动作尽量保持原样。你先分析一下视频，给我一个制作方案，确认后再开始做。

如果只有原画，没有视频，也能让 video2action Skill 帮忙规划动作：

> 用 $video2action 帮我给这张角色原画设计几个游戏动作，包括待机、移动和攻击。你根据角色的造型和特点，建议一下每个动作怎么做、持续多长时间。先给我看看方案和预计费用，确认后再生成视频。

## 已有逐帧转 Spine

曾老师建议先试转身这类遮挡多的动作。藏在身后的胳膊可能要补画，转身幅度大时还得换附件、重做局部骨架。

直接把透明序列和动画配置交给 Spine Skill，让Skill 自己来分析需要补哪些工作。

> 用 $spine 把这套逐帧动画转成 Spine，尽量保留原来的动作和节奏。你先分析一下素材，看看怎么拆件、设计骨骼比较合适。先做一个攻击动作，给我看和原动画的对比，确认效果后再做其他动作。

## 用播放器检查动画

- [无人机选段](/spine-viewer/?case=drone&panel=video)显示原片时间，进度条从选段的 0 秒开始。各栏按动作进度对齐。
- 点[白芷的帧数据](/spine-viewer/?case=baizhi&panel=frames)切换相邻两帧，检查脚底和持枪位置。棋盘格背景便于检查抠图边缘。
- [温阮的动作数据](/spine-viewer/?case=wenruan&panel=motion)按 JSON 实际字节数统计。对照[资源体积](/spine-viewer/?case=wenruan&panel=size)，两套小图的骨架 JSON 都比 PNG 大得多。

点进播放器，空格播放或暂停，左右键逐张切图，Spine 按每秒 24 个采样点步进。按 I 检查资源。「独立打开」可分享案例。

网页是精简版的播放器。Skill 中自带的播放器功能更全面。

## 下载与安装

需要加入胡扯 VIP，请看[这篇公众号付费文章](https://mp.weixin.qq.com/s/uaMgX8urU_HnRArtyYtIxA)，付费后添加曾老师微信拉群。

先装 [video2action](https://zengrong.net/vip/res/149)，再按需下载 [video2frame](https://zengrong.net/vip/res/150) 和 [spine](https://zengrong.net/vip/res/147)。

把各包解压到同一项目的 `.agents/skills/`，确认能直接找到 `.agents/skills/spine/SKILL.md`。

准备 Python 3.13 或更高版本、uv、FFmpeg 和 FFprobe。按各包 README 自检，看到 `ready: true` 后，可用螳螂王范例验证重建、打包和浏览器预览。

## 授权与交付

分析已有视频无需购买视频生成服务。抠图、补画和视频生成工具另配。各包使用范围见随包 LICENSE，使用随包 Spine 运行时须持有效的 Spine Editor 许可证。

需要原生 `.spine` 工程时，单独约定编辑器导入验证。运行文件为 JSON、atlas 和 PNG。最后在目标引擎和手机上检查性能、播放和事件，尤其要核对无人机实际发射的子弹数。
