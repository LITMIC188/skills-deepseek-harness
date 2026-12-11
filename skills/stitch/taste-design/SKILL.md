---
name: taste-design
description: "Encode aesthetic taste into an agent-friendly DESIGN.md with atmosphere, color, typography, components, layout, motion, and anti-patterns. Use when defining or auditing a visual direction."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "stitch/skills/taste-design/SKILL.md"
  category: "stitch"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/stitch/skills/taste-design/SKILL.md> · 判定：需适配。

# Design Taste（DSH 版）

## 用途

把“审美偏好”编码成可复用的设计系统规则，产出 `DESIGN.md` 的品味层：氛围、色彩、字体、Hero、组件、布局、响应式、动效、反模式。**不依赖 Stitch MCP。**

## 分析步骤

1. **氛围**：用 3–5 个形容词定义；给“像什么/不像什么”的参照。
2. **色彩**：主色/中性色/强调色/语义色；给角色而非仅色值；检查对比度。
3. **字体**：字族搭配、字号阶梯、字重、行高；说明可读性取舍。
4. **Hero**：信息层级、视觉焦点、CTA、首屏高度。
5. **组件**：按钮/卡片/输入/导航的形状、间距、状态。
6. **布局**：栅格、留白节奏、容器、断点。
7. **响应式**：移动优先的折叠顺序与触控尺寸。
8. **动效**：时长、缓动、触发；尊重 `prefers-reduced-motion`。
9. **反模式**：列出 AI 常见套路（过度渐变、无意义玻璃态、千篇一律圆角卡片等）并禁用。

## 输出

按 `DESIGN.md` 结构输出，附“依据/待定”标注。

## 边界

品味规则必须可执行、可验收；不把主观偏好伪装成客观事实。
