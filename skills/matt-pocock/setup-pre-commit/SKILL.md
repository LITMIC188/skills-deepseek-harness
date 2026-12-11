---
name: setup-pre-commit
description: "Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-commit hooks, set up Husky, configure lint-staged, or add commit-time formatting/typechecking/testing."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "matt-pocock/skills/setup-pre-commit/SKILL.md"
  category: "matt-pocock"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/matt-pocock/skills/setup-pre-commit/SKILL.md> · 判定：需适配。

# Setup Pre-Commit Hooks（DSH 版）

## 目标

在当前仓库配置 Husky + lint-staged（Prettier）+ 类型检查 + 测试。

## 步骤

1. **识别包管理器**：看 `package-lock.json` / `pnpm-lock.yaml` / `yarn.lock` / `bun.lockb`；默认 npm。
2. **安装**：把 `husky lint-staged prettier` 装为 devDependencies。
3. **初始化 Husky**：`npx husky init`（会创建 `.husky/` 并写 `prepare` 脚本）。
4. **写 `.husky/pre-commit`**：
   ```sh
   npx lint-staged
   npm run typecheck
   npm run test
   ```
   按包管理器替换 `npm`。
5. **写 `.lintstagedrc`**：对常见代码/样式/文档类型跑 Prettier。
6. **补 `.prettierrc`**（若缺失）与 `.prettierignore`。
7. **验证**：暂存一个文件后执行 `npx lint-staged`；再跑 `npm run typecheck` 与 `npm run test`。
8. **提交**：只提交配置与脚本，提交信息说明目的。

## 注意

- 仓库没有 `typecheck`/`test` 脚本时先补脚本或从 hook 中删掉对应行，不要留下必然失败的命令。
- 不覆盖已有 hook；先读后改，冲突时向用户确认。
