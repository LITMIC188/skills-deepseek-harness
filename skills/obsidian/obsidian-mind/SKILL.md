---
name: obsidian-mind
description: "Obsidian 长期记忆与个人知识工作流技能（源自 breferrari/obsidian-mind）。当用户希望在 Obsidian 中执行早间启动（standup）、会后头脑转储（dump）、会议记录（meeting）、1:1 准备与记录 （prep-1on1 / capture-1on1）、周复盘（weekly）、收尾归档（wrap-up）、知识库整理与体检 （tidy / vault-audit）、事件记录（incident-capture）或绩效自评/同行评审（self-review / review-brief） 时触发。"
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "obsidian/skills/obsidian-mind/SKILL.md"
  category: "obsidian"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/obsidian/skills/obsidian-mind/SKILL.md> · 判定：需适配。

# Obsidian Mind（DSH 文件系统版）

## 用途

把 Obsidian vault 当作长期记忆：每日笔记、项目索引、复盘与检索。**只用文件系统与 DSH 工具，不依赖 obsidian-cli/qmd。**

## 目录约定

```text
<vault>/
  Daily/YYYY-MM-DD.md
  Projects/<project>.md
  Notes/<topic>.md
  Templates/
  .obsidian/            # 不改配置，除非用户要求
```

## 工作流

1. **定位 vault**：向用户确认路径；用 `glob` 找 `*.md` 与 `.obsidian/`。
2. **读上下文**：先读最近 3 篇 Daily、项目索引和相关主题笔记；用 `grep` 查别名。
3. **写每日笔记**：记录完成、决策、阻塞、链接；使用 `[[wikilink]]`。
4. **更新索引**：在项目页补“最近变更 / 未决问题 / 相关笔记”。
5. **复盘**：每周汇总重复阻塞与可复用决策。
6. **命令模板**：`commands/` 下是上游命令说明；按其中的意图执行，不要假设存在斜杠命令。

## 检索

- 文件名/标题：`glob`、`grep`
- 标签：`grep -r "#tag"`（通过 DSH `grep`）
- 反向链接：`grep -r "\[\[Note Name\]\]"`

## 边界

- 不批量重写用户笔记；改动前备份或先展示 diff。
- 不读取 `.obsidian/workspace*.json` 等含隐私的 UI 状态。
