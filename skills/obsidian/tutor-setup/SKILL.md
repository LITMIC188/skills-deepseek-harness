---
name: tutor-setup
description: "Transforms knowledge sources into an Obsidian StudyVault. Two modes: (1) Document Mode — PDF/text/web sources → study notes with practice questions. (2) Codebase Mode — source code project → onboarding vault for new developers. Honor an explicit mode and source; otherwise infer the workflow from the selected source."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "obsidian/skills/tutor-setup/SKILL.md"
  category: "obsidian"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/obsidian/skills/tutor-setup/SKILL.md> · 判定：需适配。

# Tutor Setup（DSH 版）

## 用途

把文档或代码库转成 Obsidian StudyVault：概念笔记、练习题、仪表盘与互链。

## 模式判定

- **Document 模式**：输入是 PDF/Word/Markdown/网页 → 先抽取文本与结构。
- **Codebase 模式**：输入是仓库 → 走 `references/codebase-workflow.md`。

## Document 模式

1. **发现与抽取**：用 DSH 文档读取；扫描版 PDF 用 `docling`/`local-pdf-extraction`（若可用）。
2. **内容分析**：章节、核心概念、先修关系、易错点。
3. **标签标准**：主题/难度/来源三组标签，写入 `references/templates.md` 约定。
4. **Vault 结构**：`00-Dashboard/`、`01-Concepts/`、`02-Practice/`、`03-Sources/`。
5. **仪表盘**：学习路径、进度、待复习。
6. **概念笔记**：定义、直觉、例子、反例、关联、来源页码。
7. **练习题**：每概念 2–5 题，附答案与解释。
8. **互链**：概念间双向链接；来源页回链。
9. **自检**：按 `references/quality-checklist.md` 逐项核对，缺项补全。

## Codebase 模式

按 `references/codebase-workflow.md` 与 `references/codebase-templates.md` 生成模块笔记、调用链与练习。

## 语言

跟随源材料语言；术语首次出现给英文原文。

## 边界

- 不编造页码/引用；抽取失败时标注“未能读取”。
- 不把整本书复制进 vault，只做结构化摘要与练习。
