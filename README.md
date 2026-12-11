# skills-deepseek-harness：给第一次用的人

> [English](README.en.md) | **中文**

这是给 DeepSeek Harness（下面简称 DSH）用的一个技能包。装好以后，DSH 会多出 96 个技能（有些要配外部工具，见「哪些技能要外部依赖」）：写代码、查 bug、做 Word/Excel、整理 Obsidian 笔记、收拾 NAS 文件这些活，模型可以自己挑合适的技能来做，你也可以直接输入 `/技能名` 点名。它解决的是“上游技能很多，但 DSH 里不能直接装、也不能直接跑”的问题——从上游 106 个顶级技能里挑出 96 个要装的，改好入口和说明，打成一个插件，一次装完。没装的 10 个里，3 个不可使用、6 个维护者要求移除、1 个 DSH 已预置。

## 先说几个词

| 词 | 大白话解释 |
| --- | --- |
| DSH | DeepSeek Harness，一个能装插件、能调用工具的 AI 客户端/运行时 |
| 技能（skill） | 一份写给模型看的说明书，文件名固定叫 `SKILL.md`。它告诉模型遇到某类任务先做什么、后做什么、用哪些工具 |
| 插件（plugin） | DSH 的安装单位。装上就多出功能，卸了就没了 |
| bundle | 一种插件，一次装一组技能，而不是一个 |
| profile | 一套 DSH 配置，可以理解成“工作区”。安装时要指定装进哪个 profile |
| catalog | 技能清单，就是这个包里的 `catalog/skills.json` |
| frontmatter | `SKILL.md` 开头用 `---` 包起来的那几行元数据（名字、描述等） |
| MCP | Model Context Protocol，一种把外部工具/服务接进 DSH 的协议；配好之后模型才能调用对应工具 |
| Stitch | 一个 AI 设计/界面生成工具；这个包里的 Stitch 技能要通过 MCP 接进来 |

## 这个包装了什么

- **96 个技能，分 9 类**：AI 工作流、文档、前端界面、Matt Pocock 工程习惯、NAS 文件整理、Obsidian、OCR、专利、Stitch 设计。
- **58 个“直接可用” + 38 个“已适配”**。
  - 直接可用：流程和依赖跟上游一致，不需要为 DSH 改写；多数只改了开头的元数据，个别加了一小段入口说明。外部工具仍要按「哪些技能要外部依赖」准备。
  - 已适配：正文里加了 DSH 的说明、把 Claude 的工具名换成 DSH 的、写清依赖缺了怎么降级，或者入口重写了。功能目标不变。
- 上游按顶级技能目录算是 **106 个**，这里装 **96 个**，剩下 10 个没装，原因见「10 个没装进来的技能」。
- 0.1.3 版新增 14 个：`matt-prompt-router`、`obsidian-cli`、`qmd`，加上 11 个 Stitch 技能（在下面的目录清单里能看到）。

## 它是怎么工作的（不用懂代码）

1. 你把包装进某个 profile（见下面「安装」）。
2. 装好后，DSH 会读 `package.json` 里的 `dsh.bundle.patch`，把 `cordis.patch.yml` 那行插件配置叠加进 profile 的插件栈；之后每次启动都按 profile 里的配置把插件 `skills-deepseek-harness` 挂起来。
3. 挂上之后加载 `index.js`。它向 DSH 的技能目录（代码里叫 `ctx.skills`）注册一个 **provider**——你可以把它理解成“报目录的接口”。它把 `catalog/skills.json` 里的 96 条记录整理成技能候选报上去：名字、一句话描述、目录路径、能不能被模型/用户调用。
4. 模型决定要用某个技能时，DSH 再按路径去读 `skills/<分类>/<技能>/SKILL.md` 的正文，去掉开头的 frontmatter，把正文交给模型。
5. 所以：**只改 `SKILL.md` 正文，直接改就行；改 frontmatter 里的 `name`/`description`/`verdict`，或者加/删技能目录，要重新生成 catalog**（见「给维护者/想改的人」）。

> 注意：这个仓库里**没有** `dsh-plugin.yml`，也**没有** `src/provider.js`。实际入口就是上面这三个文件：`package.json`、`cordis.patch.yml`、`index.js`。在别的文档里看到那两个名字，以这里为准。

目录长这样：

```text
skills-deepseek-harness/
├─ package.json              # 包信息 + DSH 入口
├─ cordis.patch.yml          # 告诉 DSH 怎么挂这个插件
├─ index.js                  # provider：读清单、注册技能
├─ catalog/skills.json       # 96 个技能的清单（脚本生成，别手改）
├─ skills/<分类>/<技能>/      # 每个技能的 SKILL.md 和附件
├─ scripts/                  # 生成/校验脚本，零依赖
├─ docs/                     # DETAIL（设计说明）、MAPPING（逐个技能判定）
├─ assets/                   # 图标
├─ README.md（中文）/ README.en.md（English）
├─ CHANGELOG.md
└─ THIRD_PARTY_NOTICES.md
```

## 技能都在哪个目录

每个技能都在 `skills/<分类>/<技能名>/` 下面，入口文件是 `SKILL.md`，目录名必须和技能名一模一样。

| 分类 | 目录 | 数量（直接 + 适配） | 这个分类大概是干嘛的 | 可以先试 |
| --- | --- | ---: | --- | --- |
| ai-workflow | `skills/ai-workflow/` | 7（5 + 2） | 需求、计划、测试、审计、排障这类“做事流程” | `systematic-debugging`、`writing-plans` |
| documents | `skills/documents/` | 5（0 + 5） | Word、Excel、论文、思维导图这些文档活 | `docx`、`xlsx` |
| frontend-ui | `skills/frontend-ui/` | 6（4 + 2） | 前端界面、React 写法、设计品味 | `frontend-design`、`react-best-practices` |
| matt-pocock | `skills/matt-pocock/` | 36（31 + 5） | 一整箱工程习惯：审代码、TDD、写规格、拆票、复盘 | `code-review`、`tdd`、`to-spec` |
| nas-zspace | `skills/nas-zspace/` | 9（9 + 0） | 整理 NAS 上的文件、照片、音乐、备份（不挑品牌） | `file-sorter`、`photo-organizer` |
| obsidian | `skills/obsidian/` | 11（7 + 4） | Obsidian 笔记、画布、图谱、搜索 | `obsidian-cli`、`obsidian-markdown` |
| ocr | `skills/ocr/` | 2（0 + 2） | 从 PDF、扫描件里抠文字和结构 | `local-pdf-extraction` |
| patent | `skills/patent/` | 4（2 + 2） | 专利检索、权利要求分析、交底书 | `patent`、`patent-disclosure-skill` |
| stitch | `skills/stitch/` | 16（0 + 16） | 用 Stitch 出设计稿、转 React/Remotion 代码 | `generate-design`、`upload-to-stitch` |
| **合计** | `skills/` | **96（58 + 38）** | | |

<details>
<summary><strong>展开全部 96 个技能目录</strong>（按分类，点一下展开）</summary>

### ai-workflow（7 个）

- `skills/ai-workflow/fmea-analysis/` — 直接可用
- `skills/ai-workflow/matt-prompt-router/` — 已适配
- `skills/ai-workflow/sdlc-requirements-traceability/` — 已适配
- `skills/ai-workflow/security-audit/` — 直接可用
- `skills/ai-workflow/systematic-debugging/` — 直接可用
- `skills/ai-workflow/testing-strategy/` — 直接可用
- `skills/ai-workflow/writing-plans/` — 直接可用

### documents（5 个）

- `skills/documents/docx/` — 已适配
- `skills/documents/knap/` — 已适配
- `skills/documents/mindmap-zh/` — 已适配
- `skills/documents/paper-analysis-assistant/` — 已适配
- `skills/documents/xlsx/` — 已适配

### frontend-ui（6 个）

- `skills/frontend-ui/anatomy/` — 直接可用
- `skills/frontend-ui/frontend-design/` — 直接可用
- `skills/frontend-ui/modern-web-guidance/` — 已适配
- `skills/frontend-ui/react-best-practices/` — 直接可用
- `skills/frontend-ui/ui-ux-pro-max/` — 直接可用
- `skills/frontend-ui/unslop/` — 已适配

### matt-pocock（36 个）

- `skills/matt-pocock/ask-matt/` — 已适配
- `skills/matt-pocock/chief-of-staff/` — 已适配
- `skills/matt-pocock/code-review/` — 直接可用
- `skills/matt-pocock/codebase-design/` — 直接可用
- `skills/matt-pocock/diagnosing-bugs/` — 直接可用
- `skills/matt-pocock/domain-modeling/` — 直接可用
- `skills/matt-pocock/grill-me/` — 直接可用
- `skills/matt-pocock/grill-with-docs/` — 直接可用
- `skills/matt-pocock/grilling/` — 直接可用
- `skills/matt-pocock/handoff/` — 直接可用
- `skills/matt-pocock/implement/` — 直接可用
- `skills/matt-pocock/implement-spec/` — 直接可用
- `skills/matt-pocock/improve-codebase-architecture/` — 直接可用
- `skills/matt-pocock/loop-me/` — 直接可用
- `skills/matt-pocock/migrate-to-shoehorn/` — 直接可用
- `skills/matt-pocock/pr/` — 直接可用
- `skills/matt-pocock/prototype/` — 直接可用
- `skills/matt-pocock/research/` — 直接可用
- `skills/matt-pocock/retro/` — 直接可用
- `skills/matt-pocock/scaffold-exercises/` — 直接可用
- `skills/matt-pocock/setup-matt-pocock-skills/` — 已适配
- `skills/matt-pocock/setup-pre-commit/` — 已适配
- `skills/matt-pocock/setup-ts-deep-modules/` — 已适配
- `skills/matt-pocock/tdd/` — 直接可用
- `skills/matt-pocock/teach/` — 直接可用
- `skills/matt-pocock/to-questionnaire/` — 直接可用
- `skills/matt-pocock/to-spec/` — 直接可用
- `skills/matt-pocock/to-tickets/` — 直接可用
- `skills/matt-pocock/triage/` — 直接可用
- `skills/matt-pocock/wait-what/` — 直接可用
- `skills/matt-pocock/wayfinder/` — 直接可用
- `skills/matt-pocock/wizard/` — 直接可用
- `skills/matt-pocock/writing-beats/` — 直接可用
- `skills/matt-pocock/writing-for-agents/` — 直接可用
- `skills/matt-pocock/writing-fragments/` — 直接可用
- `skills/matt-pocock/writing-shape/` — 直接可用

### nas-zspace（9 个）

- `skills/nas-zspace/backup-auditor/` — 直接可用
- `skills/nas-zspace/dedup-finder/` — 直接可用
- `skills/nas-zspace/download-cleaner/` — 直接可用
- `skills/nas-zspace/file-sorter/` — 直接可用
- `skills/nas-zspace/music-organizer/` — 直接可用
- `skills/nas-zspace/nas-report/` — 直接可用
- `skills/nas-zspace/photo-organizer/` — 直接可用
- `skills/nas-zspace/portfolio-organizer/` — 直接可用
- `skills/nas-zspace/work-organizer/` — 直接可用

### obsidian（11 个）

- `skills/obsidian/defuddle/` — 已适配
- `skills/obsidian/excalidraw-diagram/` — 直接可用
- `skills/obsidian/json-canvas/` — 直接可用
- `skills/obsidian/mermaid-visualizer/` — 直接可用
- `skills/obsidian/obsidian-bases/` — 直接可用
- `skills/obsidian/obsidian-cli/` — 直接可用
- `skills/obsidian/obsidian-markdown/` — 直接可用
- `skills/obsidian/obsidian-mind/` — 已适配
- `skills/obsidian/qmd/` — 已适配
- `skills/obsidian/tutor/` — 直接可用
- `skills/obsidian/tutor-setup/` — 已适配

### ocr（2 个）

- `skills/ocr/docling/` — 已适配
- `skills/ocr/local-pdf-extraction/` — 已适配

### patent（4 个）

- `skills/patent/patent/` — 直接可用
- `skills/patent/patent-claims-analyzer/` — 已适配
- `skills/patent/patent-disclosure-skill/` — 已适配
- `skills/patent/read-patent-landscape/` — 直接可用

### stitch（16 个）

- `skills/stitch/code-to-design/` — 已适配
- `skills/stitch/design-md/` — 已适配
- `skills/stitch/enhance-prompt/` — 已适配
- `skills/stitch/extract-design-md/` — 已适配
- `skills/stitch/extract-static-html/` — 已适配
- `skills/stitch/generate-design/` — 已适配
- `skills/stitch/manage-design-system/` — 已适配
- `skills/stitch/react-components/` — 已适配
- `skills/stitch/react-native/` — 已适配
- `skills/stitch/react-vite-dashboard/` — 已适配
- `skills/stitch/remotion/` — 已适配
- `skills/stitch/shadcn-ui/` — 已适配
- `skills/stitch/site-md/` — 已适配
- `skills/stitch/stitch-loop/` — 已适配
- `skills/stitch/taste-design/` — 已适配
- `skills/stitch/upload-to-stitch/` — 已适配

</details>

> 小提醒：顶级技能目录是 96 个，但 `SKILL.md` 一共有 104 个。因为 `skills/patent/patent-disclosure-skill/` 下面还带了 8 个子技能（`patent-application`、`patent-disclosure`、`patent-docket`、`patent-exam-policy`、`patent-map`、`patent-oa`、`patent-reader`、`patent-search`），它们属主技能的一部分，不单独算一个顶级技能。

## 日常怎么用

### 让它自己挑（自动触发）

正常说话就行。DSH 会把每个技能的名字和一句话描述放在模型眼前，模型觉得对得上就会自己调用。比如：

- “这段代码帮我审一下” → 可能用 `code-review`
- “这个 bug 查了两小时没头绪” → 可能用 `diagnosing-bugs`
- “帮我把这次需求拆成 ticket” → 可能用 `to-tickets`

模型只看得到名字和描述，看不到正文。所以描述写得清不清楚，直接影响它能不能想到这个技能。

### 直接点名

- 在 Web 或 TUI 的输入框里打 `/`，会弹出技能菜单，上下选一个。
- 也可以直接打 `/技能名`。名字要和目录名完全一致：小写、连字符，例如 `/code-review`、`/qmd`、`/to-spec`。
- 这个包的 96 个技能都同时允许“模型调用”和“用户调用”，所以都能用 `/` 点名。你也可以把它理解成：替模型调了一次 `skill` 工具，把对应的 `SKILL.md` 正文加载进当前会话。
- 聊天里出现技能名时，点它，右侧会打开对应的 `SKILL.md`，能看到它到底让模型做什么。

### 看有哪些技能

- 最快：上面的分类表，或者展开那份 96 个的清单。
- 在仓库里：`ls skills/`，或者直接打开 `catalog/skills.json`。
- 装好之后：文件在 `<DSH_HOME>/profiles/<profile>/node_modules/skills-deepseek-harness/`。Windows 默认在 `C:\Users\<你的用户名>\.dsh\profiles\web\...`。

### 没触发怎么办

1. 直接点名：`/技能名`。
2. 或者说“用 code-review 技能看这段改动”。
3. 还不行，就打开它的 `SKILL.md` 看看描述，换个说法；描述里通常会写“什么时候用”。

## 安装

### 0. 先确认环境

```bash
dsh --version    # 能打印版本就行
node --version   # 需要 20 或更高
```

插件本身零 npm 依赖，不用先跑 `npm install`。

### 1. 从 GitHub 装

```bash
dsh plugin --profile web add https://github.com/LITMIC188/skills-deepseek-harness.git
```

`web` 是 profile 名。如果你在桌面客户端里，profile 名通常是 `desktop`；换成你实际在用的那个。不确定就先按 `web` 试。

> 如果这个地址打不开（例如本机访问 `codeload.github.com` 时 TLS 握手失败），就用下面的本地目录方式，或者换成你自己的 fork 地址。

### 2. 从本地目录装

先 `cd` 到仓库的**上一级**目录（也就是能看见 `skills-deepseek-harness` 这个文件夹的位置）：

```bash
cd /path/to
dsh plugin --profile web add ./skills-deepseek-harness
```

也可以写绝对路径：

```bash
dsh plugin --profile web add /path/to/skills-deepseek-harness
```

Windows 下路径有空格或反斜杠时，用引号包起来更稳：

```bash
dsh plugin --profile web add "D:/code/skills-deepseek-harness"
```

`--profile` 不能省，格式是 `dsh plugin --profile <名字> add <包>`。

### 3. 验证装上了没

```bash
dsh plugin --profile web list
```

输出里应该能看到 `skills-deepseek-harness` 这个名字（本地安装会显示 `@link:...`，从 GitHub 安装会显示版本号或 git 地址）。看不到就检查：profile 名对不对、路径有没有写错、命令有没有在正确的目录下跑。

### 4. 让它生效

装完**完全退出 DSH 客户端再打开**（只关窗口不算退出，开新会话也不够——插件是启动时加载的）。DSH 启动时会读 profile，96 个技能就进技能目录了。

如果 `/` 菜单里还是没有：先确认第 3 步的 `list` 里有这个包；再确认 profile 没写错；还不行就检查装到的目录对不对（`<DSH_HOME>/profiles/<profile>/node_modules/skills-deepseek-harness/`）。

## 哪些技能要外部依赖

大部分技能只读文件、跑脚本，装上就能用。下面这些要额外准备东西。缺依赖时，技能一般会先告诉你缺什么，再按表里的办法降级；**不会凭空编一个结果**。

| 技能 | 要先准备什么 | 没准备会怎样 | 怎么办 |
| --- | --- | --- | --- |
| `obsidian-cli` | Obsidian 正在运行，`obsidian` 命令在 PATH 里 | 命令跑不了，技能会停下让你装/启用 CLI，不会假装写进笔记 | 按 Obsidian CLI 的说明安装；重开终端后敲 `obsidian` 能看到帮助 |
| `qmd` | qmd CLI 1.x，或者 qmd MCP 服务 | 索引更新不了。DSH 没有会话钩子，索引本来就要手动更新 | 终端敲 `qmd` 确认能用；改完笔记跑 `qmd --index <索引名> update`；没有索引就直接用 grep/read 搜文件 |
| `defuddle` | Node.js 18+；技能内 `scripts/extract.mjs`，依赖按 `package.json` 用 `npm ci` 准备（不要跑未固定版本的 `npx`） | 提取不了网页正文 | 直接用 DSH `web_fetch` 抓正文，或按技能说明在本地准备固定版本运行时 |
| 11 个 Stitch 技能：`code-to-design`、`extract-design-md`、`extract-static-html`、`generate-design`、`manage-design-system`、`react-components`、`react-native`、`react-vite-dashboard`、`remotion`、`stitch-loop`、`upload-to-stitch` | 配好的 Stitch MCP（V1、V2 都行） | 找不到 Stitch 工具（前缀可能是 `stitch`、`stitch:` 或 `mcp_stitch`）就停下，让你先配 MCP；不会编设计稿、不会假上传 | 在 DSH 里加 Stitch MCP，重开会话再试 |
| `modern-web-guidance` | Node.js 20+ 和网络；首次 `npx -y modern-web-guidance@latest` 会下载包 | 查不到最新 Web 基线 | 离线时改用内置的 Web 平台知识回答，并说明未查询最新基线 |
| `unslop` | 正文与 `references/*.md` 可离线用；截图脚本可选 Node + Puppeteer | 截图脚本跑不了，文字处理不受影响 | 不跑截图，或按技能说明装 Node/Puppeteer |
| `ui-ux-pro-max` | Python 3（只用标准库） | 搜索脚本跑不了，仍可用技能里的快速参考 | 装 Python 3；不想装就跳过 CLI 搜索，直接看快速参考 |
| NAS 9 个技能：`backup-auditor`、`dedup-finder`、`download-cleaner`、`file-sorter`、`music-organizer`、`nas-report`、`photo-organizer`、`portfolio-organizer`、`work-organizer` | NAS 共享已经挂到本机（SMB/NFS），并且有读写权限；Python 3.9+（只用标准库） | 路径不存在就直接报错；不会去猜你的 NAS 地址 | 先把共享挂上（Windows 映射网络驱动器，macOS 用“连接服务器”），再把挂载后的本地路径给它；删除、移动这类写操作它会先问你 |
| `docx` / `xlsx` | DSH 的 office 工具；`python-docx`、`openpyxl`；渲染/转 PDF 还要 LibreOffice | 能读能改，但渲染、转 PDF 可能失败 | 按 `office` 技能的提示装依赖；只改文字通常不用 LibreOffice |
| `knap` | knap CLI | 生成/校验不了文档 | 先装 knap；没有它时技能会退化成普通 Markdown 渲染，也可以改用 `docx` |
| `mindmap-zh` | Node.js 18+；要跑 `npm install` 装 `render.mjs` 的依赖 | 渲染不出图 | 在技能目录里 `npm install`，再按 `SKILL.md` 的命令跑 `skills/documents/mindmap-zh/scripts/render.mjs` |
| `docling` | docling CLI 或 `uvx`；第一次要下模型 | 解析不了 PDF | 敲 `docling --help` 确认；没装按上游说明装 |
| `local-pdf-extraction` | `pdftotext`（poppler）或 PyMuPDF | 提不出文字或结构 | 装 poppler 或 `pip install pymupdf` |
| `paper-analysis-assistant` | Python 3.10+，以及 `requirements.txt` 里的包（`requests`、`pdfplumber`、`python-pptx`、`pyttsx3` 等） | 缺 TTS/PPT 依赖时会跳过音频和 PPT，保留文字分析和 HTML 报告 | 按技能目录里的 `requirements.txt` 装 |

Stitch 分类里另外 5 个（`design-md`、`enhance-prompt`、`site-md`、`taste-design`、`shadcn-ui`）**不依赖** Stitch MCP。其中 `shadcn-ui` 要 Node 20 和网络（会调 `npx shadcn@latest`）；组件检索可选 shadcn MCP，没有时走 CLI；离线时它只输出代码和命令，不硬拉包。

上面 11 个 Stitch 技能里，`extract-static-html` 还会用 `npx tsx` + Puppeteer 抽页面，`remotion`/`stitch-loop` 会用 `npx` 起服务或渲染；所以除了 MCP，还要有可用的 Node.js 环境。

`patent-disclosure-skill` 里的 `patent-oa` 子技能还要按 `skills/patent/patent-disclosure-skill/skills/patent-oa/tools/requirements-oa.txt` 装 Python 包；不装只影响审查意见答复部分，专利申请、检索等其余部分不受影响。同一目录下的 `patent-map` 子技能另有可选的 `skills/patent/patent-disclosure-skill/skills/patent-map/tools/requirements.txt`（地形图向量和本地页用）；不装也能开图，地形会退回 IPC 簇。

## 10 个没装进来的技能

上游一共 106 个（按顶级目录算），这里装 96 个。剩下 10 个分三种情况：

| 技能 | 情况 | 为什么 |
| --- | --- | --- |
| `tencent-cloud-server-ops` | 不可使用 | 要生产环境的腾讯云凭据，误操作代价太大 |
| `zspace-nas` | 不可使用 | 依赖 macOS 版极空间桌面客户端，DSH 里跑不起来 |
| `mineru-document-explorer` | 不可使用 | 依赖 MinerU 托管服务，本地没有对等能力 |
| `prompt-optimizer` | 维护者要求移除 | 明确不要 |
| `drawio` | 维护者要求移除 | 明确不要 |
| `shadcn` | 维护者要求移除 | 明确不要（注意：`shadcn-ui` 是另一个技能，在 Stitch 分类里，仍然可用） |
| `webapp-testing` | 维护者要求移除 | 明确不要 |
| `task-relay-planner` | 维护者要求移除 | 明确不要 |
| `mineru` | 维护者要求移除 | 明确不要 |
| `zspace-nas-agent-toolkit` | DSH 已自带 | 同一个技能 DSH 预装了，再打包会出现两份 |

6 个“移除”里，有 4 个其实适配过（`prompt-optimizer`、`drawio`、`shadcn`、`webapp-testing`），后来按维护者要求拿掉了；另外 2 个（`task-relay-planner`、`mineru`）本来就用不了。逐个理由和判定见 [`docs/MAPPING.md`](docs/MAPPING.md)。

## 常见问题

**装了但 `/` 菜单里没有？**
按顺序查：`dsh plugin --profile web list` 里有没有这个包 → profile 名有没有写错 → 完全退出客户端重开。

**输入 `/code-review` 没反应？**
名字要完全一致：小写、连字符，不能写中文名。最稳的是打 `/` 从菜单里选。

**模型死活不用技能？**
直接点名；或者说“用 xxx 技能”。模型只根据名字和描述判断，描述不贴你的说法时它可能想不到。

**技能正文是英文，我能用中文提要求吗？**
能。正文是给模型看的，你正常说中文就行。少数适配过的技能里加了中文说明。

**会不会乱改我的文件？**
技能只按正文里的步骤做事。写文件、删文件这类操作，有的会先问你，有的不会。重要目录先备份，或者先让它只读扫描。

**我想改一个技能？**
直接改 `skills/<分类>/<技能>/SKILL.md`。只改正文不用重建清单；加/删技能目录后要重新生成 catalog（见「给维护者/想改的人」）。

**这个包会自己联网、要 API Key 吗？**
加载本身不要，也不需要 MCP、凭据或 API Key。只有用到外部服务的技能（Stitch、qmd、docling 等）才需要各自的配置。

## 给维护者/想改的人

```bash
npm run build     # 重新生成 catalog/skills.json
npm run check     # 三件事：清单是不是最新、技能格式合不合法、mock provider 能不能报出 96 个
```

- 数字口径：**96 = 58 直接 + 38 适配**；顶级技能目录 96 个，`SKILL.md` 共 104 个（8 个子技能在 `patent-disclosure-skill` 下面）。
- 58 个“直接可用”里，55 个正文和上游逐字一致；另外 3 个（`grill-me`、`grill-with-docs`、`obsidian-cli`）只加了一小段入口/运行说明。
- 38 个“已适配”的说明形式不统一：有的写 `> **DSH 适配说明**`，有的写 `> 上游原文保留在 …` 再加一行来源和判定。别按一种格式去搜。
- 适配过的技能一般把上游原文留在 `references/upstream-SKILL.md`，方便对照；`obsidian-cli` 虽然算“直接可用”，也留了一份。
- 改技能入口时注意工具名：Claude 的 `Read`/`Write`/`Bash` 等要换成 DSH 的 `read`、`write`、`bash` 等；MCP 工具名以用户 profile 实际暴露的前缀为准。
- 设计细节看 [`docs/DETAIL.zh.md`](docs/DETAIL.zh.md)；每个技能的来源、判定、理由看 [`docs/MAPPING.md`](docs/MAPPING.md)。

## 许可与来源

本仓库的胶水代码（`index.js`、`scripts/`、文档）是 MIT。迁移过来的技能仍遵循各自的上游条款，原有的 `LICENSE` / `LICENSE.txt` 都原样留着。详见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。上游仓库没有根 LICENSE，不能推定所有技能都适用同一个许可。迁移过程中源仓库只读，没有改动。
