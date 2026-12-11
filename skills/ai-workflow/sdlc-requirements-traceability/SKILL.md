---
name: sdlc-requirements-traceability
description: "Use to build or audit RTM links across requirements, design, validation, tasks, PRs, commits, releases, and evidence gaps."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "ai-workflow/skills/sdlc-requirements-traceability/SKILL.md"
  category: "ai-workflow"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/ai-workflow/skills/sdlc-requirements-traceability/SKILL.md> · 判定：需适配。

# Requirements Traceability（DSH 版）

## 用途

建立或审计需求追踪矩阵（RTM），把需求、设计、任务、测试、PR/提交与发布证据连成可核对的链。

## 追踪模型

```text
REQ -> TASK -> VAL
ARCH / DOM / DEC -> TASK
ITEM -> TASK / VAL / Q
```

不强制 BRD/URS/PRD/SRS 前缀；小改动可以从 issue、bug、任务 ID 或测试失败建立“追踪种子”。

## 工作流

1. 选择深度：种子级、标准 RTM、审计级。
2. 盘点来源 ID：需求、ADR、SPEC、任务、测试、PR、发布说明。
3. 建表：`ID | 来源 | 需求摘要 | 设计/域 | 任务 | 验证 | 证据 | 状态`。
4. 检测缺口：孤立需求、孤立任务、无验证需求、无证据验证、失效链接。
5. 记录执行证据：命令、退出码、测试报告路径、提交 SHA。
6. 输出 Markdown 矩阵与缺口报告；需要时给下游技能（`to-tickets`、`implement`、`code-review`）交接。

## DSH 映射

- 任务与尝试：`agent_teams_*` 的任务/attempt ID；无团队时用 `todo_write` 的项目条目。
- 证据：`bash` 输出、测试日志文件、`git show`/`git diff`。
- 不再使用 `$codex-next:*` 命令；对应动作改为直接调用 DSH 工具或技能。

## 输出

- `# Requirements Traceability Matrix: <范围>`
- `## 缺口报告`：阻断 / 重要 / 已接受
- `## 证据`：命令、结果、时间
- `## 下一步`

## 边界

证据必须可复现；没有运行过的验证只能标“未执行”，不得写成通过。
