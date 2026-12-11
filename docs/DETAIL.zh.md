# 设计说明

## 1. 为什么做成 bundle

DSH 通过 profile 的 `cordis.patch.yml` 加载插件。bundle 可以在运行时向 `ctx.skills`
注册 provider，使 86 个技能作为同一个版本化单元安装/卸载，技能路径在包内保持稳定。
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

- **直接可用（57）**：正文不动，只归一化 frontmatter。
- **需适配（29）**：顶部加 DSH 适配说明，替换 Claude 工具名，写明依赖与降级；其中 15 个
  按 DSH 能力重写，上游正文保留在 `references/upstream-SKILL.md`。
- **不可使用（19）**：不复制。原因：Stitch MCP（11）、MinerU 服务（2）、
  Claude 专属路由（2）、obsidian-cli/qmd（2）、腾讯云生产运维（1）、
  ZSpace macOS 桌面客户端（1）。另有 1 个可用技能（zspace-nas-agent-toolkit）
  因 DSH 已预置同版本而不重复打包。

## 5. 依赖矩阵（适配技能）

| 技能 | 依赖 | 降级 |
| --- | --- | --- |
| docx / xlsx | DSH office 工具；python-docx/openpyxl/soffice | Python 流程或静态检查 |
| drawio | Node 18+ | 只输出 drawio XML |
| knap | `knap` CLI | Markdown 模板 |
| mindmap-zh | Node + render.mjs | Markmap Markdown |
| paper-analysis | Python + requests/pdfplumber/pptx/tts | 跳过音频/PPT |
| modern-web-guidance | Node 20 + 网络/npx | 内置知识 |
| shadcn / shadcn-ui | Node 20 + shadcn CLI/registry | 只改代码 |
| unslop | 可选 Puppeteer | 读用户截图 |
| webapp-testing | Playwright + 浏览器 | 人工测试计划 |
| defuddle | Node/npx | `web_fetch` |
| docling | docling CLI/uvx + 模型下载 | local-pdf-extraction |
| local-pdf-extraction | pdftotext/PyMuPDF | DSH PDF/office 读取 |

## 6. 安全与副作用

- 加载本身是惰性的：不联网、不读凭据、不连 MCP。
- 技能正文里的命令只在该技能被用户请求时执行；适配说明要求先检查依赖。
- 会变更生产系统的技能（NAS、腾讯云）被刻意排除。
- 源仓库仅通过 `git clone` 读取，未在其上创建分支、标签或提交。

## 7. 校验

`npm run check` = catalog 一致性 + 结构校验 + provider 契约测试。
`node scripts/mock-provider.mjs` 用假的 `ctx.skills` 对全部 86 个技能跑 `list`/`get`。
真实安装可用临时 `DSH_HOME` 做冒烟测试。

## 8. 推送/合并

见报告最后一节。成品发布为新仓库 <https://github.com/LITMIC188/skills-deepseek-harness>，<https://github.com/LITMIC188/skills> 不变。
