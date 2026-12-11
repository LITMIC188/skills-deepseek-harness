---
name: prompt-optimizer
description: "Diagnose a draft prompt, fill missing context, and rewrite it for DSH using only available DSH skills and tools; advisory only, never executes the task. Use when the user asks to optimize, improve, or rewrite a prompt."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "ai-workflow/skills/prompt-optimizer/SKILL.md"
  category: "ai-workflow"
  verdict: "adapted"
  upstream_author: "YannJY02"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/ai-workflow/skills/prompt-optimizer/SKILL.md> · 判定：需适配。

# Prompt Optimizer（DSH 版）

## 用途

诊断用户的草稿 prompt，补足缺失上下文，改写为可以直接交给 DSH 执行的高质量 prompt。本技能只做咨询，不执行原任务。

## 工作流

1. **读取草稿**：保留用户原意；若草稿指向仓库，先用 `read`/`grep`/`glob` 核实真实路径与技术栈。
2. **诊断六个维度**：目标、受众、输入、输出格式、约束、验收标准；逐项标注“明确 / 缺失 / 矛盾”。
3. **匹配 DSH 能力**：只从本插件 `catalog/skills.json`、当前会话可用技能和 DSH 工具（`read`、`write`、`edit`、`grep`、`glob`、`bash`、`web_search`、`web_fetch`、`subagent`、`skill`、`todo_write`、`office_*`、`agent_teams_*`）中选择。**不得引用 ECC、Claude 子代理类型或不存在的斜杠命令。**
4. **生成两版**：完整版（含背景、约束、步骤、验收）与精简版（可直接粘贴的一段话）。
5. **解释改动**：说明每处增强解决了什么失败模式。

## 输出格式

- 诊断表：维度 / 现状 / 风险 / 建议
- 推荐组件：技能名或工具名 + 为什么
- 优化后的 Prompt：完整版与精简版
- 改写理由：不超过 8 条

## 边界

- 不虚构仓库文件、API 或测试结果；缺少信息时列出待确认问题。
- 用户要求“直接做任务”时停止本技能，转入实际执行。
