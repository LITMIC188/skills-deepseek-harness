---
name: ask-matt
description: "Ask which skill or flow fits your situation. A router over the skills in this repo."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "matt-pocock/skills/ask-matt/SKILL.md"
  category: "matt-pocock"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/matt-pocock/skills/ask-matt/SKILL.md> · 判定：需适配。

# Ask Matt（DSH 技能路由）

## 用途

用户不知道该用哪个技能时，根据当前处境推荐一条技能路径。本文件只是导航；**推荐前先读目标技能的 SKILL.md**，不要凭摘要断言能力。

## 主流程：想法 → 交付

1. `grill-with-docs`：在有工作目录时通过访谈打磨想法，沉淀 `GLOSSARY.md` 与 ADR。
2. `to-spec`：把结论写成规格。
3. `to-tickets`：拆成可执行工单。
4. `implement` / `implement-spec`：按规格实现。
5. `code-review`：双轴审查（规范 + 规格）。
6. `pr`：写 PR 描述。

## 独立入口

- `grill-me` / `grilling`：无仓库时压力测试想法。
- `diagnosing-bugs`：难 bug 与性能回退。
- `improve-codebase-architecture` / `codebase-design`：模块加深与接口设计。
- `domain-modeling`：术语表与 ADR。
- `tdd` / `prototype`：测试先行与一次性原型。
- `handoff` / `retro` / `triage` / `wayfinder`：交接、复盘、分诊、路线图。
- 写作组：`writing-for-agents`、`writing-shape`、`writing-beats`、`writing-fragments`。

## 使用方式

- 在 DSH 中用 `skill` 工具按技能名加载；没有斜杠命令。
- 一次只加载一个技能；进入下一阶段前卸载/忽略上一阶段约束。
- 读目标技能正文后再回答“它能做什么/能否跳过”。

## 阶段边界

见同目录 `PHASE-BOUNDARIES.md`。跨阶段时显式说明正在切换，避免把两个技能的验收标准混在一起。
