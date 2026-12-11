# 设计说明

## 1. 为什么做成 bundle

DSH 通过 profile 的 `cordis.patch.yml` 加载插件。bundle 可以在运行时向 `ctx.skills`
注册 provider，使 96 个技能作为同一个版本化单元安装/卸载，技能路径在包内保持稳定。
这对应源仓库 `plugins.json` 的组织方式，同时符合 DSH 的加载器契约。

## 2. 加载链路

1. `dsh plugin --profile web add <包>` 把包安装进 profile，并应用 `dsh.bundle.patch`。
2. patch 插入插件行：id `skills-deepseek-harness`，name 为包名。
3. Cordis 导入 `index.js`，读取 `catalog/skills.json`，执行
   `ctx.skills.registerProvider(() => provider)`（`inject: ['skills']`）。
4. `provider.list()` 为每个技能返回 candidate：`name`、`description`、
   `invocation {modelInvocable, userInvocable}`、`source: 'bundled'`、`rank: 600`、
   `resourceBase {kind: 'directory', path}`、`locator`（文件 URL）。
5. `provider.get(candidate)` 从 `resourceBase` 读 `SKILL.md`，去掉 frontmatter，返回正文。

未声明 `@deepseek-ai/dsh-skill` 依赖：唯一共享常量 `BUNDLED_SKILL_RANK = 600` 写成局部常量，
避免安装时额外的 peer 解析。

## 3. 技能格式与命名

- `skills/<分类>/<技能>/SKILL.md`：目录名必须等于 frontmatter `name`。
- frontmatter 只保留 DSH 键：`name`、`description`（单行 JSON 引号）、
  `metadata.{source_repo,source_path,category,verdict,license?,upstream_author?}`。
- 删除 Claude 专属键（`allowed-tools`、`tools`、`model`、`disable-model-invocation`），
  `scripts/validate.mjs` 会拒绝它们重新出现。
- `scripts/`、`references/`、`rules/`、资源文件与 `SKILL.md` 同级保留，`cd` 后相对路径可用。

## 4. 适配策略

- **直接可用（58）**：正文不动，只归一化 frontmatter。`obsidian-cli` 归为直接可用，
  因为 Obsidian CLI 原样可跑；它仍保留一份上游正文供对照。
- **需适配（38）**：顶部加 DSH 适配说明，替换 Claude 工具名，写明依赖与降级；其中
  27 个按 DSH 能力重写，上游正文保留在 `references/upstream-SKILL.md`，完整名单见
  `docs/MAPPING.md`。
- **不可使用（3）**：不复制。`tencent-cloud-server-ops` 需要生产凭据，
  `zspace-nas` 需要 macOS ZSpace 桌面客户端，`mineru-document-explorer` 需要
  MinerU 托管服务。另有 1 个可用技能（`zspace-nas-agent-toolkit`）因 DSH 已预置
  同版本而不重复打包。
- **按要求移除（6）**：`prompt-optimizer`、`drawio`、`shadcn`、`webapp-testing`、
  `task-relay-planner`、`mineru` 已按维护者要求从插件包移除，映射表保留为「已移除」。
- **本轮新增 Stitch（11）**：11 个 Stitch MCP 技能以「已适配」载入；需要用户配置
  好 Stitch MCP，找不到工具时停止并提示，不伪造设计稿或上传结果。
- **本轮新增 Obsidian（2）**：`obsidian-cli` 直接可用（已实测本机 CLI）；`qmd` 需适配，
  因为 DSH 没有会话钩子，索引名也可能要从用户 vault 推导。

## 5. 依赖矩阵（适配技能）

| 技能 | 依赖 | 降级 |
| --- | --- | --- |
| docx / xlsx | DSH office 工具；python-docx/openpyxl/soffice | Python 流程或静态检查 |
| knap | `knap` CLI | Markdown 模板 |
| mindmap-zh | Node + render.mjs | Markmap Markdown |
| paper-analysis | Python + requests/pdfplumber/pptx/tts | 跳过音频/PPT |
| modern-web-guidance | Node 20 + 网络/npx | 内置知识 |
| shadcn-ui | Node 20 + shadcn CLI/registry | 只改代码 |
| unslop | 可选 Puppeteer | 读用户截图 |
| defuddle | Node/npx | `web_fetch` |
| docling | docling CLI/uvx + 模型下载 | local-pdf-extraction |
| local-pdf-extraction | pdftotext/PyMuPDF | DSH PDF/office 读取 |
| obsidian-cli | Obsidian 正在运行 + `obsidian` CLI | 报告缺少 CLI |
| qmd | `qmd` CLI 1.x 或 qmd MCP | CLI + 手动 `update`；grep/read |
| 11 个 Stitch 技能 | Stitch MCP（V1 或 V2） | 停止并请用户配置 |

## 6. 安全与副作用

- 加载本身是惰性的：不联网、不读凭据、不连 MCP。
- 技能正文里的命令只在该技能被用户请求时执行；适配说明要求先检查依赖。
- 会变更生产系统的技能（NAS、腾讯云）被刻意排除。
- 源仓库仅通过 `git clone` 读取，未在其上创建分支、标签或提交。

## 7. 校验

`npm run check` = catalog 一致性 + 结构校验 + provider 契约测试。
`node scripts/mock-provider.mjs` 用假的 `ctx.skills` 对全部 96 个技能跑 `list`/`get`。
真实安装可用临时 `DSH_HOME` 做冒烟测试。

## 8. 推送/合并

见报告最后一节。成品发布为新仓库 <https://github.com/LITMIC188/skills-deepseek-harness>，<https://github.com/LITMIC188/skills> 不变。
