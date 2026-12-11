---
name: design-md
description: "Extract an executable DESIGN.md design system from existing code, screenshots, or design references without a hosted design service. Use when documenting or generating UI design tokens and rules."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "stitch/skills/design-md/SKILL.md"
  category: "stitch"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/stitch/skills/design-md/SKILL.md> · 判定：需适配。

# DESIGN.md（DSH 版）

## 用途

从现有代码、截图或设计稿提取一份可执行的 `DESIGN.md`，作为 UI 生成/改版的单一设计事实源。**不依赖 Stitch MCP。**

## 输入

- 仓库中的 Tailwind/CSS/主题文件、组件
- 截图（用户提供或本地图片）
- 可选：品牌指南

## 工作流

1. **收集证据**：读 `tailwind.config.*`、`globals.css`、主题 token、代表性组件；列出现有颜色/字号/圆角/阴影。
2. **提取身份**：产品气质（3–5 个形容词）、受众、密度、明暗模式。
3. **颜色**：语义角色（background/foreground/primary/muted/border/destructive…），给 OKLCH/HEX 与用途。
4. **字体**：字族、字号阶梯、字重、行高、字距。
5. **形状与深度**：圆角阶梯、边框、阴影、层级。
6. **组件**：按钮/输入/卡片/导航/弹层的规格与状态。
7. **布局**：栅格、断点、间距节奏、容器宽度。
8. **反模式**：本项目明确不要的视觉套路。
9. **校验**：每个 token 都能在代码或截图中找到依据；无法确认的标“待定”。

## 输出结构

```markdown
# Design System: <Project>
## 1. Visual Theme & Atmosphere
## 2. Color Palette & Roles
## 3. Typography Rules
## 4. Component Stylings
## 5. Layout Principles
## 6. Motion & Interaction
## 7. Anti-Patterns
```

## 边界

只记录事实与可执行规则；不把个人偏好写成项目规范。
