# skills-deepseek-harness

把 [LITMIC188/skills](https://github.com/LITMIC188/skills) 中可用的技能迁移为 **DSH（DeepSeek Harness）可直接加载的插件包**：
共 **82 个技能**，其中 **57 个直接可用**、**25 个已适配**。源仓库只读，未做任何修改。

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
82 个技能会出现在会话技能目录中，默认同时允许模型调用和用户调用。加载本身不需要
MCP 服务、凭据或 API Key。

## 内容

| 分类 | 载入 | 直接可用 | 已适配 |
| --- | ---: | ---: | ---: |
| ai-workflow | 6 | 5 | 1 |
| documents | 5 | 0 | 5 |
| frontend-ui | 6 | 4 | 2 |
| matt-pocock | 36 | 31 | 5 |
| nas-zspace | 9 | 9 | 0 |
| obsidian | 9 | 6 | 3 |
| ocr | 2 | 0 | 2 |
| patent | 4 | 2 | 2 |
| stitch | 5 | 0 | 5 |
| **合计** | **82** | **57** | **25** |

24 个源技能**不载入**（11 Stitch MCP、2 MinerU、2 Claude 专属路由、2 obsidian-cli/qmd、1 腾讯云运维、1 ZSpace macOS 客户端、1 个 DSH 已预置的同版本技能、4 个按要求移除）。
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

- Claude 工具名映射为 DSH 工具：`read`、`write`、`edit`、`bash`、`web_search`、
  `web_fetch`、`subagent`、`skill`。
- 依赖 CLI/服务的技能在 `SKILL.md` 顶部写明**依赖**与**降级**。
- 14 个技能按 DSH 能力重写，上游正文保留在 `references/upstream-SKILL.md` 供审计。
- 需要硬件、凭据或托管服务的技能不打包，在 `docs/MAPPING.md` 标为「不可使用」。

## 许可与来源

本仓库的胶水代码（`index.js`、`scripts/`、文档）为 MIT。各迁移技能仍遵循其上游条款，
原有的 `LICENSE`/`LICENSE.txt` 已原样保留。详见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
上游仓库没有根 LICENSE，不能推定所有技能都适用同一个许可。
