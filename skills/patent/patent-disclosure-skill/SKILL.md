---
name: patent-disclosure-skill
description: "中国专利技能：挖掘专利点与编写交底书（发明/实用/外观），把已有交底改写成申请文件四件套，也可按材料交底申请一起做，按著录字段检索公布公告，通俗解读专利，基于已读库打开专利地图，对照审查口径出政策简报，辅助审查答复。| China patents skill: mine patent points and draft disclosures, rewrite an existing disclosure into application documents, or chain disclosure-then-application from inventor materials in one pass (ask when facts are missing; at most three issue-list rounds), search CNIPA bibliographic records, explain patents, open a local patent map from interpreted notes, brief examination-policy changes, and assist office-action responses."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "patent/skills/patent-disclosure-skill/SKILL.md"
  category: "patent"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/patent/skills/patent-disclosure-skill/SKILL.md> · 判定：需适配。

# 中国专利技能（DSH 版）

## 能力总览

覆盖：专利检索、技术交底书打磨、权利要求起草、说明书撰写、审查意见答复要点、附图与摘要整理。

## 路由

| 用户意图 | 使用章节 |
| --- | --- |
| “这个想法能申请吗 / 先检索” | 检索与可专利性初筛 |
| “帮我写交底书” | 技术交底书 |
| “写权利要求 / 说明书” | 撰写 |
| “审查意见怎么答” | 答复要点 |
| “翻译/校对专利” | 语言与格式 |

## 通则

- 先确认：技术领域、要解决的问题、现有方案、你的改进、必要技术特征、实施例、附图。
- 区分“技术特征”与“效果”；每项效果要能落到特征。
- 不臆造实验数据、对比文件或法条；不确定时标注待核实。

## 执行前核对

1. 是否已检索？检索式、数据库、日期。
2. 独立权利要求是否只含必要技术特征？
3. 从属权利要求是否有引用基础？
4. 说明书是否支持每个权利要求？
5. 附图标记是否与说明书一致？

## 资源

- `scripts/`：上游保留的辅助脚本；运行前先读 `scripts/README.md`（若存在）并检查依赖。
- `references/`：模板与检查表；以本文件所在目录为基准。

## 边界

不替代专利代理师；提交前必须由专业人员复核。
