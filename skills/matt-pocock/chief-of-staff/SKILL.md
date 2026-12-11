---
name: chief-of-staff
description: "Pursue a long-running goal in a single session by co-ordinating subagents."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "matt-pocock/skills/chief-of-staff/SKILL.md"
  category: "matt-pocock"
  verdict: "adapted"
---

> 上游原文保留在 `references/upstream-SKILL.md`，仅供追溯；本文件是 DSH 可执行入口。
> 源：<https://github.com/LITMIC188/skills/blob/main/matt-pocock/skills/chief-of-staff/SKILL.md> · 判定：需适配。

# Chief of Staff（DSH 版）

## 用途

在单个长会话中围绕一个长期目标协调子代理与计划，保护主上下文，兼顾战术执行与战略改进。

## 原则

- 你是该目标的直接责任人（DRI），可以比常规任务想得更长期。
- 所有重活优先交给 `subagent`；主会话只保留决策、接口与验收。
- 子代理之间通过**上下文指针**沟通：研究笔记路径、提交 SHA、任务 ID，而不是复制大段内容。
- 战略轨道：每个任务结束后问“下一个任务的环境能否被这次改动改善？”

## 执行

1. 写一页目标章程：成功标准、非目标、约束、风险。
2. 建任务图：用 `todo_write` 或 `agent_teams_*`；每个任务有验收与证据。
3. 派发：`subagent` 并行处理独立工作；需要持续协作时用 AgentTeams。
4. 周期检查：只读关键产物与测试结果，不重复子代理已做的工作。
5. 收尾：汇总证据、未决问题、下一步。

## 定时任务

DSH 有 `schedule_create`，但**只有用户明确要求**时才创建定时任务；不要自行安排后台循环。

## 边界

- 不把子代理的报告当作用户确认。
- 不隐藏失败；失败任务进入修复循环并记录原因。
