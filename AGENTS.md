# home.zengrong.net — 开发文档

zengrong.net 主页。Hugo 静态站点。

站点管理见 `../.agents/skills/mysite/SKILL.md`。用 `just deploy-preview` 预览构建和远端删除清单。单独发布和推送索引分别授权。

## 常用命令

| 命令 | 说明 |
|------|------|
| `just dev` | 本地开发服务器 |
| `just build` | 构建静态文件 |
| `just deploy` | 构建 + rsync 部署到服务器 |
| `just push-index` | 推送搜索索引到 aid（通过 aid CLI） |
| `just deploy-all` | 部署 + 推送索引（一步完成）|

## Joplin 同步

生涯、关于和项目等 `.Content` 驱动的 Markdown 页面通过工作区 `.agents/skills/mysite/workflows/homesite/` 与 Joplin Home 笔记本双向同步。先读取 mysite 的 `SKILL.md`、homesite 的 `workflow.md` 和 frontmatter 约定，使用 `homesite status` / `sync --dry-run` 预检；首次迁移须明确同步方向。

```bash
uv run --project ../.agents/skills/mysite/workflows/homesite/scripts homesite status --page /career/
uv run --project ../.agents/skills/mysite/workflows/homesite/scripts homesite sync --page /career/ --dry-run
```

Home 不使用 Blog 的 postid 和 rspeak 页面模型。同步正文以 Markdown 为准，不把网页容器、段落、列表或样式 HTML 写入 Joplin；生涯标签使用 `layouts/shortcodes/tag.html`，图片统一使用标准 Markdown，`![alt](url)` 的方括号内容即图片 alt。

`homesite` 源码位于 `motoko/skills/mysite/workflows/homesite/`，工作区 `.agents/skills/mysite` 是注册链接。同步不自动部署或更新索引；涉及正文时核对 `lastmod`，发布后另行更新 regional `1` 索引。

顶层 `featureImage` 可指定分享封面。Home 使用站内静态路径，homesite 与 Joplin 的图片资源 ID 双向转换。模板输出绝对地址的 Open Graph 和 Twitter 图片元数据，不在正文前自动插图。

## 环境变量

- 索引推送通过 uv 运行工作区的 aid CLI，使用 `[aid]` 配置，可用 `AID_CONFIG` 指定配置文件。凭据优先级遵循 CLI，默认配置未指定密钥或密钥环境变量时可用 `AID_TOKEN` 或 `AID_API_KEY`。
- 推送前运行 `just push-index --dry-run`，检查 home 分区的 `search:rebuild` 权限和索引条数。

## 配置

- `config.toml` 中 `params.aidBase` 配置 aid 服务地址
- `params.aidRegion` 配置 regional 分区（默认 1）
- 开发环境自动切换到 `http://localhost:8000`（通过 `hugo.IsProduction` 检测）

## 本地测试

测试搜索功能需要先启动 aid 后端：

```bash
# 1. 启动 aid（端口 8000）
cd ../aid && just dev

# 2. 启动 home（端口 1314，避免与 blog 端口冲突）
just dev    # 自动从 localhost:8000 加载 aid API

# 3. 测试检查项
# - Cmd/Ctrl+K 打开搜索弹窗
# - 输入关键词 → 弹窗显示结果
# - "显示更多"链接 → 跳转 /search/ 搜索页
# - 搜索页自动搜索 + 无限滚动
# - 首页最新文章列表加载
# - 关于页留言板功能
# - DevTools Console 无报错
```

## 胡扯VIP

- `/vip/` 是独立功能页：`content/vip/index.md`、`layouts/vip/single.html`、`assets/css/vip.css` 和 `assets/js/vip.js`。页面不加入 Joplin/homesite 同步，不设置 `joplin_id`。`/vip/login-invalid/` 使用 `content/vip-login-invalid.md` 与 `layouts/vip/invalid.html`，直接显示失效原因和重新登录入口，不加载 VIP 业务脚本；它同时设置 `search_exclude` 和 `noindex,nofollow`。
- 主导航中「胡扯VIP」位于「BLOG」之后。页面通过 `search_exclude = true` 排除 `index.json`，但公开 HTML 和 sitemap 保留。
- 邮箱一次性链接、VIP 会话、用户授权、上传和受保护下载均由 aid 的 `/api/vip/*` 提供；Home 只调用 API，请求必须带 `credentials: 'include'`，不得在 HTML/JS 中保存 SMTP 秘密、长期令牌或私有文件路径。
- 资源说明使用 aid 返回的受限 `description_html` 渲染 Markdown，原始 `description` 仅作纯文本回退，不得在 Home 自行解析 Markdown 或注入未经 aid 处理的 HTML。`uploaded_at`（首次上传）与 `updated_at`（当前文件版本上传）按北京时间分别显示为“上传时间”和“更新时间”，格式为 YYYY-MM-DD HH:mm，编辑元数据不改变文件时间；下载次数不在 VIP 前台展示。任何已登录状态都隐藏顶部介绍、三步流程和邮箱验证区；有效 VIP 直接显示账号栏与资源，待授权、停用、过期和未知状态只显示账号及必要的状态原因，不重复显示资源锁定教程。未登录时保留完整引导，底部隐私说明始终折叠保留。
- 会员资源列表默认仅显示一行纯文本摘要，可独立或批量展开。永久链接自动展开并定位目标。短纯文本和空说明省略展开控件。卡片头部常显更新日期、文件大小和格式，展开后在底部显示完整时间。移动端仅保留复制和下载图标，按钮须保留可访问名称。
- 联调需先启动 aid，再运行 Home；除 `just build` 外，还应运行 `node --check assets/js/vip.js` 并验证未登录、待授权、停用、过期、有效 VIP、下载和退出流程，以及暗色和 320/390px 布局。
- aid 与 Home 分别部署；Home 发布不需要把 VIP 页面推入搜索索引。

## 部署

```bash
# 完整部署 + 索引推送
just deploy-all

# 仅部署（不更新索引）
just deploy

# 仅推送索引
just push-index
```

## 中英文页面

中文源稿在 `content/`，英文译文在 `content-english/` 下使用同一相对路径。未译页通过英文 Hugo 内容适配器读取中文原稿，保留英文导航并排除收录。Markdown 中普通 Home 内链随当前语言跳转；需要始终打开中文时，在链接上写 `?lang=zh-cn`。界面英文对照表位于 `data/ui_en.json`。

中文与英文留言共享中文页面路径。搜索索引以中文 slug 合并两种语言的实际内容，英文界面使用译文标题、简介和链接。修改索引后用已授权的 `just push-index` 刷新 Home 分区。翻译与复核流程见 mysite 的 homesite 工作流。

### VIP 永久链接

分享使用 `/vip/res/456` 或 `/vip/?res=456`，英文增加 `/en` 前缀。页面只传正整数 res，邮件消费由 aid 恢复目标，会员授权前不得显示目标元数据。路径入口需要服务器内部重写，示例见 `deploy/vip-routes.caddy`。just deploy 仅同步 public，不会安装该规则。发布前需单独核对服务器配置，验证路径直达、刷新、双语、登录回跳和下载票。

## Spine Skill 项目页

- 独立播放器不走 Hugo 基础模板。仅顶层页面加载 aid 的 `aid-pageview` 和 `aid-messageboard`，使用 Home 分区 `r=1` 和固定 URI `/spine-viewer/`，中英文及所有案例共用。文章 iframe 不加载 aid。播放器的 JS、CSS 版本参数取 aid API 构建产物各自 SHA-256 的前 12 位。
- 本地联调检查每次独立打开各请求一次 PV 和留言列表，文章里的三个 iframe 均不请求。确认手机留言表单单列显示、输入空格、方向键和 I 不触发播放与分析快捷键，仅在隔离环境测试留言提交。
- 中英文文章位于两种语言的 `project/spineskill/index.md`。两种语言均用 `{{< spine-demo case="wenruan" poster="/spineskill/wenruan.webp" alt="温阮换装对比" >}}`，下一段单独保留播放链接。Joplin 中英文原稿在同一位置使用原生 MP4 附件，按下一段播放链接的 case 配对，录屏不进入 Home。独立播放器不属于 homesite 管理的内容路径，同步前预检链接仍为完整网址。正文不写 iframe。分析链接另带 `panel`，英文链接加 `lang=en`。
- `static/spine-viewer/` 是独立的只读展示版。`article.mjs` 处理按需嵌入，`viewer.mjs` 处理同步预览、双语界面和教学标记。`bash scripts/sync-viewer.sh /path/to/video2action/assets/viewer` 从上游 Git 工作区同步渲染、数据测量模块及运行时许可证，记录版本到 `core/revision.txt`。升级后检查差异和本地预览。常规构建不需要上游仓库。
- 仅使用已筛选的演示文件。网页运行所用骨架、图集和视频可被访问者保存。不要拷贝内部 review 清单、调试报告或工程路径。替换资源时同步核对 data.json 中的字节数、源片区间和时长，教学标记按片段内时间核实。
- 验证时执行 `just build`，核对两种语言的项目列表及文章、独立播放器、手机双栏切换、逐帧定位、分件隔离和动作字节统计。白芷仅待机有匹配视频。
