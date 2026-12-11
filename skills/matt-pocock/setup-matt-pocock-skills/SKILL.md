---
name: setup-matt-pocock-skills
description: "Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before first use of the other engineering skills."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "matt-pocock/skills/setup-matt-pocock-skills/SKILL.md"
  category: "matt-pocock"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/matt-pocock/skills/setup-matt-pocock-skills/SKILL.md> · 判定：需适配。

# Setup Matt Pocock Skills（DSH 版）

## 用途

为一个仓库做一次性配置，让工程类技能知道：issue 在哪里、分诊标签是什么、领域文档放在哪里。

## 流程

1. **探索**：`git remote -v`、根目录 `AGENTS.md`/`CLAUDE.md`、`GLOSSARY.md`、`docs/adr/`、issue 模板、现有标签。
2. **呈现发现**：列出已存在与缺失的配置，给出建议，等待用户确认。
3. **写配置**：
   - 在 `AGENTS.md` 增加 `## Agent skills` 段，写 issue tracker 类型与位置。
   - 写分诊标签表（五类角色）到 `docs/agents/triage-labels.md`。
   - 写领域文档约定到 `docs/agents/domain.md`（`GLOSSARY.md`、ADR 目录、阅读规则）。
4. **校验**：重新读取文件，确认没有覆盖用户原有内容；用 `git diff` 展示改动。
5. **完成**：告诉用户后续可直接调用 `triage`、`to-tickets`、`implement` 等技能。

## 适配说明

- 不再写入 `~/.claude/skills` 或依赖 Claude 插件清单；配置属于当前仓库。
- 参考模板仍在本目录：`issue-tracker-github.md`、`issue-tracker-gitlab.md`、`issue-tracker-local.md`、`triage-labels.md`、`domain.md`。

## 边界

只改配置文档，不改业务代码；任何覆盖前先征得同意。
