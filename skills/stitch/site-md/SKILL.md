---
name: site-md
description: "Generate SITE.md (identity, visual language, architecture, sitemap, roadmap) for an existing site or repo. Use when documenting a site structure and next steps."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "stitch/skills/site-md/SKILL.md"
  category: "stitch"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/stitch/skills/site-md/SKILL.md> · 判定：需适配。

# SITE.md（DSH 版）

## 用途

为现有站点/项目生成 `SITE.md`：身份、视觉语言、信息架构、路由与路线图。**不依赖 Stitch MCP。**

## 工作流

1. **核心身份**：一句话定位、目标用户、主要转化动作。
2. **视觉语言**：引用 `DESIGN.md` 的 token；没有则先做轻量提取。
3. **架构与文件结构**：框架、路由、页面目录、共享组件、内容来源。
4. **实时站点地图**：从路由/文件生成页面清单，标注状态（已上线/草稿/计划）。
5. **路线图**：近期、后续、暂不做；每项写验收。
6. **校验**：所有路由都能在代码中找到；死链标注。

## 输出结构

```markdown
# SITE: <name>
## 1. Core Identity
## 2. Visual Language
## 3. Architecture & File Structure
## 4. Live Sitemap
## 5. Roadmap
```

## 边界

只描述现状与计划，不把未实现页面写成已上线。
