# 源技能 → 目标插件映射 / Source → target mapping

源仓库：<https://github.com/LITMIC188/skills>（只读模板）。目标插件：`skills-deepseek-harness`。
判定：**直接可用** = 正文与依赖均可在 DSH 直接执行；**需适配** = 已改写宿主概念、工具名、依赖/降级；
**不可使用** = 缺硬件/凭据/托管服务或 Claude 专属路由，不载入；
**已移除** = 原本可适配，但按维护者要求从目标插件中删除。

| 源技能目录 | 目标路径 | 判定 |
| --- | --- | --- |
| `ai-workflow/skills/fmea-analysis` | `skills/ai-workflow/fmea-analysis/` | 直接可用 |
| `ai-workflow/skills/matt-prompt-router` | `skills/ai-workflow/matt-prompt-router/` | 需适配 |
| `ai-workflow/skills/prompt-optimizer` | —（按要求移除） | 已移除 |
| `ai-workflow/skills/sdlc-requirements-traceability` | `skills/ai-workflow/sdlc-requirements-traceability/` | 需适配 |
| `ai-workflow/skills/security-audit` | `skills/ai-workflow/security-audit/` | 直接可用 |
| `ai-workflow/skills/systematic-debugging` | `skills/ai-workflow/systematic-debugging/` | 直接可用 |
| `ai-workflow/skills/task-relay-planner` | —（按要求移除） | 已移除 |
| `ai-workflow/skills/tencent-cloud-server-ops` | —（不载入） | 不可使用 |
| `ai-workflow/skills/testing-strategy` | `skills/ai-workflow/testing-strategy/` | 直接可用 |
| `ai-workflow/skills/writing-plans` | `skills/ai-workflow/writing-plans/` | 直接可用 |
| `documents/skills/docx` | `skills/documents/docx/` | 需适配 |
| `documents/skills/drawio` | —（按要求移除） | 已移除 |
| `documents/skills/knap` | `skills/documents/knap/` | 需适配 |
| `documents/skills/mindmap-zh` | `skills/documents/mindmap-zh/` | 需适配 |
| `documents/skills/paper-analysis-assistant` | `skills/documents/paper-analysis-assistant/` | 需适配 |
| `documents/skills/xlsx` | `skills/documents/xlsx/` | 需适配 |
| `frontend-ui/skills/anatomy` | `skills/frontend-ui/anatomy/` | 直接可用 |
| `frontend-ui/skills/frontend-design` | `skills/frontend-ui/frontend-design/` | 直接可用 |
| `frontend-ui/skills/modern-web-guidance` | `skills/frontend-ui/modern-web-guidance/` | 需适配 |
| `frontend-ui/skills/react-best-practices` | `skills/frontend-ui/react-best-practices/` | 直接可用 |
| `frontend-ui/skills/shadcn` | —（按要求移除） | 已移除 |
| `frontend-ui/skills/ui-ux-pro-max` | `skills/frontend-ui/ui-ux-pro-max/` | 直接可用 |
| `frontend-ui/skills/unslop` | `skills/frontend-ui/unslop/` | 需适配 |
| `frontend-ui/skills/webapp-testing` | —（按要求移除） | 已移除 |
| `matt-pocock/skills/ask-matt` | `skills/matt-pocock/ask-matt/` | 需适配 |
| `matt-pocock/skills/chief-of-staff` | `skills/matt-pocock/chief-of-staff/` | 需适配 |
| `matt-pocock/skills/code-review` | `skills/matt-pocock/code-review/` | 直接可用 |
| `matt-pocock/skills/codebase-design` | `skills/matt-pocock/codebase-design/` | 直接可用 |
| `matt-pocock/skills/diagnosing-bugs` | `skills/matt-pocock/diagnosing-bugs/` | 直接可用 |
| `matt-pocock/skills/domain-modeling` | `skills/matt-pocock/domain-modeling/` | 直接可用 |
| `matt-pocock/skills/grill-me` | `skills/matt-pocock/grill-me/` | 直接可用 |
| `matt-pocock/skills/grill-with-docs` | `skills/matt-pocock/grill-with-docs/` | 直接可用 |
| `matt-pocock/skills/grilling` | `skills/matt-pocock/grilling/` | 直接可用 |
| `matt-pocock/skills/handoff` | `skills/matt-pocock/handoff/` | 直接可用 |
| `matt-pocock/skills/implement-spec` | `skills/matt-pocock/implement-spec/` | 直接可用 |
| `matt-pocock/skills/implement` | `skills/matt-pocock/implement/` | 直接可用 |
| `matt-pocock/skills/improve-codebase-architecture` | `skills/matt-pocock/improve-codebase-architecture/` | 直接可用 |
| `matt-pocock/skills/loop-me` | `skills/matt-pocock/loop-me/` | 直接可用 |
| `matt-pocock/skills/migrate-to-shoehorn` | `skills/matt-pocock/migrate-to-shoehorn/` | 直接可用 |
| `matt-pocock/skills/pr` | `skills/matt-pocock/pr/` | 直接可用 |
| `matt-pocock/skills/prototype` | `skills/matt-pocock/prototype/` | 直接可用 |
| `matt-pocock/skills/research` | `skills/matt-pocock/research/` | 直接可用 |
| `matt-pocock/skills/retro` | `skills/matt-pocock/retro/` | 直接可用 |
| `matt-pocock/skills/scaffold-exercises` | `skills/matt-pocock/scaffold-exercises/` | 直接可用 |
| `matt-pocock/skills/setup-matt-pocock-skills` | `skills/matt-pocock/setup-matt-pocock-skills/` | 需适配 |
| `matt-pocock/skills/setup-pre-commit` | `skills/matt-pocock/setup-pre-commit/` | 需适配 |
| `matt-pocock/skills/setup-ts-deep-modules` | `skills/matt-pocock/setup-ts-deep-modules/` | 需适配 |
| `matt-pocock/skills/tdd` | `skills/matt-pocock/tdd/` | 直接可用 |
| `matt-pocock/skills/teach` | `skills/matt-pocock/teach/` | 直接可用 |
| `matt-pocock/skills/to-questionnaire` | `skills/matt-pocock/to-questionnaire/` | 直接可用 |
| `matt-pocock/skills/to-spec` | `skills/matt-pocock/to-spec/` | 直接可用 |
| `matt-pocock/skills/to-tickets` | `skills/matt-pocock/to-tickets/` | 直接可用 |
| `matt-pocock/skills/triage` | `skills/matt-pocock/triage/` | 直接可用 |
| `matt-pocock/skills/wait-what` | `skills/matt-pocock/wait-what/` | 直接可用 |
| `matt-pocock/skills/wayfinder` | `skills/matt-pocock/wayfinder/` | 直接可用 |
| `matt-pocock/skills/wizard` | `skills/matt-pocock/wizard/` | 直接可用 |
| `matt-pocock/skills/writing-beats` | `skills/matt-pocock/writing-beats/` | 直接可用 |
| `matt-pocock/skills/writing-for-agents` | `skills/matt-pocock/writing-for-agents/` | 直接可用 |
| `matt-pocock/skills/writing-fragments` | `skills/matt-pocock/writing-fragments/` | 直接可用 |
| `matt-pocock/skills/writing-shape` | `skills/matt-pocock/writing-shape/` | 直接可用 |
| `nas-zspace/skills/backup-auditor` | `skills/nas-zspace/backup-auditor/` | 直接可用 |
| `nas-zspace/skills/dedup-finder` | `skills/nas-zspace/dedup-finder/` | 直接可用 |
| `nas-zspace/skills/download-cleaner` | `skills/nas-zspace/download-cleaner/` | 直接可用 |
| `nas-zspace/skills/file-sorter` | `skills/nas-zspace/file-sorter/` | 直接可用 |
| `nas-zspace/skills/music-organizer` | `skills/nas-zspace/music-organizer/` | 直接可用 |
| `nas-zspace/skills/nas-report` | `skills/nas-zspace/nas-report/` | 直接可用 |
| `nas-zspace/skills/photo-organizer` | `skills/nas-zspace/photo-organizer/` | 直接可用 |
| `nas-zspace/skills/portfolio-organizer` | `skills/nas-zspace/portfolio-organizer/` | 直接可用 |
| `nas-zspace/skills/work-organizer` | `skills/nas-zspace/work-organizer/` | 直接可用 |
| `nas-zspace/skills/zspace-nas-agent-toolkit` | —（不重复打包；DSH 已预置） | 直接可用 |
| `nas-zspace/skills/zspace-nas` | —（不载入） | 不可使用 |
| `obsidian/skills/defuddle` | `skills/obsidian/defuddle/` | 需适配 |
| `obsidian/skills/excalidraw-diagram` | `skills/obsidian/excalidraw-diagram/` | 直接可用 |
| `obsidian/skills/json-canvas` | `skills/obsidian/json-canvas/` | 直接可用 |
| `obsidian/skills/mermaid-visualizer` | `skills/obsidian/mermaid-visualizer/` | 直接可用 |
| `obsidian/skills/obsidian-bases` | `skills/obsidian/obsidian-bases/` | 直接可用 |
| `obsidian/skills/obsidian-cli` | `skills/obsidian/obsidian-cli/` | 直接可用 |
| `obsidian/skills/obsidian-markdown` | `skills/obsidian/obsidian-markdown/` | 直接可用 |
| `obsidian/skills/obsidian-mind` | `skills/obsidian/obsidian-mind/` | 需适配 |
| `obsidian/skills/qmd` | `skills/obsidian/qmd/` | 需适配 |
| `obsidian/skills/tutor-setup` | `skills/obsidian/tutor-setup/` | 需适配 |
| `obsidian/skills/tutor` | `skills/obsidian/tutor/` | 直接可用 |
| `ocr/skills/docling` | `skills/ocr/docling/` | 需适配 |
| `ocr/skills/local-pdf-extraction` | `skills/ocr/local-pdf-extraction/` | 需适配 |
| `ocr/skills/mineru-document-explorer` | —（不载入） | 不可使用 |
| `ocr/skills/mineru` | —（按要求移除） | 已移除 |
| `patent/skills/patent-claims-analyzer` | `skills/patent/patent-claims-analyzer/` | 需适配 |
| `patent/skills/patent-disclosure-skill` | `skills/patent/patent-disclosure-skill/` | 需适配 |
| `patent/skills/patent` | `skills/patent/patent/` | 直接可用 |
| `patent/skills/read-patent-landscape` | `skills/patent/read-patent-landscape/` | 直接可用 |
| `stitch/skills/code-to-design` | `skills/stitch/code-to-design/` | 需适配 |
| `stitch/skills/design-md` | `skills/stitch/design-md/` | 需适配 |
| `stitch/skills/enhance-prompt` | `skills/stitch/enhance-prompt/` | 需适配 |
| `stitch/skills/extract-design-md` | `skills/stitch/extract-design-md/` | 需适配 |
| `stitch/skills/extract-static-html` | `skills/stitch/extract-static-html/` | 需适配 |
| `stitch/skills/generate-design` | `skills/stitch/generate-design/` | 需适配 |
| `stitch/skills/manage-design-system` | `skills/stitch/manage-design-system/` | 需适配 |
| `stitch/skills/react-components` | `skills/stitch/react-components/` | 需适配 |
| `stitch/skills/react-native` | `skills/stitch/react-native/` | 需适配 |
| `stitch/skills/react-vite-dashboard` | `skills/stitch/react-vite-dashboard/` | 需适配 |
| `stitch/skills/remotion` | `skills/stitch/remotion/` | 需适配 |
| `stitch/skills/shadcn-ui` | `skills/stitch/shadcn-ui/` | 需适配 |
| `stitch/skills/site-md` | `skills/stitch/site-md/` | 需适配 |
| `stitch/skills/stitch-loop` | `skills/stitch/stitch-loop/` | 需适配 |
| `stitch/skills/taste-design` | `skills/stitch/taste-design/` | 需适配 |
| `stitch/skills/upload-to-stitch` | `skills/stitch/upload-to-stitch/` | 需适配 |

## 本轮新增/变更（0.1.3）

新增 14 个技能，均保持上游 `skills/<分类>/<技能>/` 目录形态，frontmatter 改为 DSH
键，并在 `metadata` 中记录源路径：

| 源技能 | 目标技能 | 处理 |
| --- | --- | --- |
| `ai-workflow/skills/matt-prompt-router` | `skills/ai-workflow/matt-prompt-router/` | 按维护者给的路由逻辑重写；映射到本插件真实技能名 |
| `obsidian/skills/obsidian-cli` | `skills/obsidian/obsidian-cli/` | 直接可用；frontmatter 归一化，正文保留 |
| `obsidian/skills/qmd` | `skills/obsidian/qmd/` | 适配；补 DSH 无 hooks、索引名推导与 CLI/MCP 降级 |
| `stitch/skills/code-to-design` | `skills/stitch/code-to-design/` | 适配；去 `stitch::` 前缀，补 Stitch MCP 依赖说明 |
| `stitch/skills/extract-design-md` | `skills/stitch/extract-design-md/` | 同上 |
| `stitch/skills/extract-static-html` | `skills/stitch/extract-static-html/` | 同上 |
| `stitch/skills/generate-design` | `skills/stitch/generate-design/` | 同上 |
| `stitch/skills/manage-design-system` | `skills/stitch/manage-design-system/` | 同上 |
| `stitch/skills/react-components` | `skills/stitch/react-components/` | 同上 |
| `stitch/skills/react-native` | `skills/stitch/react-native/` | 同上 |
| `stitch/skills/react-vite-dashboard` | `skills/stitch/react-vite-dashboard/` | 同上 |
| `stitch/skills/remotion` | `skills/stitch/remotion/` | 同上 |
| `stitch/skills/stitch-loop` | `skills/stitch/stitch-loop/` | 同上 |
| `stitch/skills/upload-to-stitch` | `skills/stitch/upload-to-stitch/` | 同上；API key 说明改为 DSH 环境变量 |

Stitch 源 frontmatter 的 `name` 带 `stitch::` 前缀；目标目录名与 `name` 统一去掉前缀，
正文中的 `stitch::` 也移除，避免 DSH 技能目录出现非法/不一致名称。

## 目标仓库基础设施

| 文件 | 作用 |
| --- | --- |
| `package.json` | 包元数据 + `dsh.bundle.patch` |
| `cordis.patch.yml` | 向 profile 插入 provider 插件 |
| `index.js` | 注册 `skills` provider，rank 600，`resourceBase` 指向技能目录 |
| `catalog/skills.json` | 构建产物；provider 的唯一索引 |
| `scripts/build-catalog.mjs` | 从 frontmatter 生成 catalog，`--check` 防漂移 |
| `scripts/validate.mjs` | 结构/元数据/计数校验 |
| `scripts/mock-provider.mjs` | 无 DSH 环境下的 provider 契约测试 |
| `docs/DETAIL.zh.md` | 设计、加载链路、依赖矩阵、假设 |
