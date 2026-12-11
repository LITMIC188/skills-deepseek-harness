---
name: setup-ts-deep-modules
description: "Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through its entry-point files. User-invoked."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "matt-pocock/skills/setup-ts-deep-modules/SKILL.md"
  category: "matt-pocock"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/matt-pocock/skills/setup-ts-deep-modules/SKILL.md> · 判定：需适配。

# Setup TS Deep Modules（DSH 版）

## 目标

把 TypeScript 仓库的每个 package 配成“深模块”：公开面只有包根入口文件，子目录实现对外不可见，并用 dependency-cruiser 强制。

## 步骤

1. **探测环境**：包管理器、workspace 布局、现有 `dependency-cruiser` 配置、tsconfig 路径别名。
2. **安装**：`dependency-cruiser`（devDependency）。
3. **写配置**：只允许外部导入包根入口（如 `src/packages/<name>/index.ts`）；禁止深入 `lib/`、`internal/`；为每个包生成允许规则。
4. **接入检查**：在 `package.json` 加 `lint:deps`，并加入 CI/`check` 脚本。
5. **搭样例包**：`index.ts` 作为入口，`lib/` 放实现，示范正确/错误导入。
6. **证明规则生效**：故意加一条深层导入，运行检查确认失败，再删除。
7. **写文档**：在 `docs/` 或 `AGENTS.md` 记录约定；引用 `codebase-design` 的术语。

## 参考

- 配置模板：本目录 `dependency-cruiser.config.cjs`
- 包结构说明：本目录 `src/packages/README.md`
- 设计词汇：加载 `codebase-design` 技能

## 边界

不改业务逻辑；只加规则、脚本、样例与文档。规则必须先证明能拦住错误导入。
