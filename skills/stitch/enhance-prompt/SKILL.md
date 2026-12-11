---
name: enhance-prompt
description: "Turn a vague UI request into a structured, implementation-ready prompt aligned with an existing DESIGN.md. Use when the user wants a better prompt for a page, component, or redesign."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "stitch/skills/enhance-prompt/SKILL.md"
  category: "stitch"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/stitch/skills/enhance-prompt/SKILL.md> · 判定：需适配。

# Enhance Prompt（DSH 版）

## 用途

把模糊的 UI 需求改写成结构化、可执行的设计/实现提示词。**不依赖 Stitch MCP。**

## 输入评估

先判断：是新页面、改版、单组件，还是风格微调；缺哪些信息（受众、品牌、技术栈、约束）。

## 增强管线

1. **读取 DESIGN.md**（若存在）：颜色/字体/间距/组件规则必须与其一致。
2. **补 UI/UX 关键词**：布局、层级、密度、交互状态、无障碍。
3. **明确氛围**：3–5 个形容词 + 反例（不要什么）。
4. **结构化页面**：导航、Hero、内容区、次要区、页脚；每区给目的与内容。
5. **颜色格式**：给出语义角色与具体值；避免“高级感”这类不可执行描述。
6. **输出两版**：
   - 完整版：背景、目标、结构、视觉、交互、响应式、验收
   - 精简版：一段可直接粘贴的提示词

## 质量检查

- 每个形容词都能落到具体视觉决策
- 状态覆盖：hover/focus/active/disabled/loading/empty/error
- 响应式断点明确
- 不引入与 DESIGN.md 冲突的 token

## 边界

不虚构品牌资产；缺图时说明占位策略。
