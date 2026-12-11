---
name: patent-claims-analyzer
description: "Automated analysis of patent claims for USPTO compliance with 35 USC 112(b) requirements - antecedent basis, definiteness, claim structure"
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "patent/skills/patent-claims-analyzer/SKILL.md"
  category: "patent"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/patent/skills/patent-claims-analyzer/SKILL.md> · 判定：需适配。

# Patent Claims Analyzer（DSH 版）

## 用途

分析专利权利要求书：独立/从属关系、清楚性、支持性、潜在新颖性线索，输出可复核的表格。**不提供法律结论。**

## 输入

- 权利要求全文（用户粘贴或文件）
- 说明书/摘要（用于支持性检查）
- 可选：对比文件、审查意见

## 工作流

1. **拆分权利要求**：编号、类型（方法/装置/系统/介质）、引用关系。
2. **构建树**：独立权利要求为根，从属权利要求挂到被引用项；检测循环/悬空引用。
3. **逐项检查**：
   - 清楚性：术语是否有定义、相对词（约/优选）是否可量化
   - 支持性：特征是否能在说明书找到对应段落
   - 一致性：引用基础、编号、类型匹配
   - 范围：必要技术特征是否齐全，是否有非必要限定
4. **输出表**：`权利要求 | 类型 | 引用 | 核心特征 | 问题 | 依据（段落/行） | 严重度`
5. **总结**：阻断问题、重要问题、建议修改方向。

## 说明

- 上游引用的 `${CLAUDE_PLUGIN_ROOT}/python/claims_analyzer.py` 在源仓库中缺失；本版改为按上述步骤直接分析，不调用不存在的脚本。
- MPEP/审查指南只作为检查清单引用，不替代专业法律意见。

## 边界

不判断侵权、不预测授权；所有结论附原文依据。
