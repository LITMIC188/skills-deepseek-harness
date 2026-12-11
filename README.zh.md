# skills-deepseek-harness

把 [LITMIC188/skills](https://github.com/LITMIC188/skills) 中可用的技能迁移为 **DSH（DeepSeek Harness）可直接加载的插件包**：
共 **96 个技能**，其中 **58 个直接可用**、**38 个已适配**。源仓库只读，未做任何修改。

## 安装

```bash
# 本地目录
dsh plugin --profile web add /path/to/skills-deepseek-harness

# 或推送后从 GitHub 安装
dsh plugin --profile web add https://github.com/LITMIC188/skills-deepseek-harness.git

# 查看
dsh plugin --profile web list
```

插件包自带一个 `skills` provider（名称 `skills-deepseek-harness`，rank 600），安装后
96 个技能会出现在会话技能目录中，默认同时允许模型调用和用户调用。加载本身不需要
MCP 服务、凭据或 API Key。

## 内容

| 分类 | 载入 | 直接可用 | 已适配 |
| --- | ---: | ---: | ---: |
| ai-workflow | 7 | 5 | 2 |
| documents | 5 | 0 | 5 |
| frontend-ui | 6 | 4 | 2 |
| matt-pocock | 36 | 31 | 5 |
| nas-zspace | 9 | 9 | 0 |
| obsidian | 11 | 7 | 4 |
| ocr | 2 | 0 | 2 |
| patent | 4 | 2 | 2 |
| stitch | 16 | 0 | 16 |
| **合计** | **96** | **58** | **38** |

0.1.3 新增 14 个技能：`matt-prompt-router`、`obsidian-cli`、`qmd`，以及此前排除的
11 个 Stitch 技能（`code-to-design`、`extract-design-md`、`extract-static-html`、
`generate-design`、`manage-design-system`、`react-components`、`react-native`、
`react-vite-dashboard`、`remotion`、`stitch-loop`、`upload-to-stitch`）。

10 个源技能**不载入**：3 个不可使用（腾讯云运维、ZSpace macOS 客户端、MinerU 服务）、
6 个按维护者要求移除（`prompt-optimizer`、`drawio`、`shadcn`、`webapp-testing`、
`task-relay-planner`、`mineru`）、1 个 DSH 已预置（`zspace-nas-agent-toolkit`）。
完整判定与理由见 [`docs/MAPPING.md`](docs/MAPPING.md)。

## 结构

```text
index.js                  # provider：读 catalog，注册 ctx.skills
cordis.patch.yml          # bundle patch：插入 skills-deepseek-harness
catalog/skills.json       # 构建产物：name/category/path/description/verdict
skills/<分类>/<技能>/      # SKILL.md + 上游支持文件
scripts/                  # build-catalog / validate / mock-provider（零依赖）
docs/                     # DETAIL、MAPPING
```

每个技能保持上游 `skills/<分类>/<技能>/SKILL.md` 结构；frontmatter 归一化为 DSH 的
`name`、`description`、`metadata`，并用 `metadata.source_path` 记录来源，便于追溯。

## 校验

```bash
node scripts/build-catalog.mjs --check
node scripts/validate.mjs
node scripts/mock-provider.mjs
# 或
npm run check
```

零 npm 依赖，要求 Node.js 20+。

## 适配规则

- 本迁移中「直接可用」指流程与依赖可在 DSH 原样运行，只归一化 frontmatter 元数据；
  「已适配」指正文带 DSH 说明、工具名映射、依赖/降级，或入口被重写。
- Claude 工具名映射为 DSH 工具：`read`、`write`、`edit`、`bash`、`web_search`、
  `web_fetch`、`subagent`、`skill`；MCP 工具名以用户 DSH profile 实际暴露的前缀为准。
- `matt-prompt-router` 只路由到本插件中真实存在的技能，并显式处理上游名称差异：
  `write-a-prd` → `to-spec`、`prd-to-plan` → `writing-plans` + `to-tickets`、
  `ubiquitous-language` → `domain-modeling`。
- `obsidian-cli` 和 `qmd` 使用用户机器上安装的 Obsidian CLI / QMD CLI；`qmd` 因
  DSH 没有会话钩子，写明手动执行 `qmd --index <name> update`。
- 11 个 Stitch 技能依赖已配置的 Stitch MCP；找不到工具时停止并提示配置，不伪造
  设计稿或上传结果。完整上游正文保留在 `references/upstream-SKILL.md`。
- 27 个适配技能保留上游正文；`obsidian-cli` 也保留一份副本供对照。

## 许可与来源

本仓库的胶水代码（`index.js`、`scripts/`、文档）为 MIT。各迁移技能仍遵循其上游条款，
原有的 `LICENSE`/`LICENSE.txt` 已原样保留。详见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
上游仓库没有根 LICENSE，不能推定所有技能都适用同一个许可。
