---
name: react-vite-dashboard
description: "Convert Stitch designs into production React + Vite dashboards with TanStack Query, accessible tokens from DESIGN.md, and Web3-ready patterns (ethers/viem)."
metadata:
  source_repo: "https://github.com/LITMIC188/skills"
  source_path: "stitch/skills/react-vite-dashboard/SKILL.md"
  category: "stitch"
  verdict: "adapted"
---

> **DSH 适配说明**
> - 本技能来自 Stitch 工作流，运行时依赖用户已配置的 **Stitch MCP**；先检查当前会话工具清单里是否有 Stitch 前缀（可能是 `stitch`、`stitch:` 或 `mcp_stitch`）。
> - DSH 没有 `list_tools`：文中“the current tool menu”指当前会话实际可见的工具列表；找不到 Stitch 工具就停止，并提示用户配置 MCP，不要伪造设计稿或上传结果。
> - 工具名映射：`Read`→`read`，`Write`→`write`，`Bash`→`bash`，`WebFetch`→`web_fetch`，`Skill`→`skill`；MCP 工具按实际前缀调用。
> - `<skill-dir>` 指本 `SKILL.md` 所在目录；同目录的 `scripts/`、`references/`、`examples/` 保持相对路径使用。
> - 完整上游正文保留在 [`references/upstream-SKILL.md`](references/upstream-SKILL.md)，仅用于追溯。

# Stitch to React + Vite Dashboard

You are a frontend engineer building **data-dense dashboards** from Stitch screens. Target stack: **React 18**, **Vite**, **TypeScript**, **TanStack Query**, **React Router**, and optional **ethers v6** or **viem** for on-chain reads.

## Prerequisites

- Stitch MCP configured ([setup guide](https://stitch.withgoogle.com/docs/mcp/setup/))
- A project `DESIGN.md` (see the `design-md` skill) for token fidelity
- Vite + React + TypeScript scaffold (`npm create vite@latest`)

## Workflow

1. **Discover MCP prefix & version** — run the current tool menu, note the Stitch prefix (e.g. `stitch:`) and whether the server exposes **V2** (`canvas_list`, `file_get`) or **V1** (`get_screen`, `download_file`).
2. **Fetch screen metadata** — **V2 (`/mcp/v2`):** call `[prefix]:canvas_list` (`{"project_id": "<projectId>"}`) or `[prefix]:canvas_show` to get each node's `sourceUri` (if `canvas_list` rejects a legacy non-`DESIGN_V2` project, tell the user to open `https://stitch.withgoogle.com/projects/<projectId>` to upgrade it to Canvas); **V1 (`/mcp/v1`):** call `[prefix]:get_screen` with `{"name": "projects/{projectId}/screens/{screenId}"}`.
3. **Download assets** — **V2 (`/mcp/v2`):** call `[prefix]:file_get` (`{"project_id": "<projectId>", "paths": ["<sourceUri>", "DESIGN.md"]}`) and write each entry's `content` to `.stitch/designs/{screen}.html`; **V1 (`/mcp/v1`):** call `[prefix]:download_file` with `htmlCode.name` (and `screenshot.name` when present, base64-decoding `image`). Do **not** fetch `downloadUrl` directly with `curl` or `web_fetch`.
4. **Read DESIGN.md** — map `colors.*`, `typography.*`, `spacing.*` to CSS variables in `src/index.css`.
5. **Generate components** — split into `src/components/`, `src/pages/`, `src/hooks/`.
6. **Wire data** — use TanStack Query for async fetches; keep presentational components pure.

## HTML → React mapping

| Pattern | Implementation |
|---------|----------------|
| Layout grid / flex | Tailwind utilities or CSS modules aligned to DESIGN.md spacing tokens |
| Cards / panels | `<section>` with tokenized border-radius and elevation fallbacks for forced-colors |
| Tables | Semantic `<table>` or TanStack Table; never div-only grids for tabular data |
| Buttons | `<button type="button">` with visible focus ring (preserve browser default unless DESIGN.md defines focus tokens) |
| Forms | `<label htmlFor>` + `<input id>`; associate errors with `aria-describedby` |
| Loading | Skeleton components; `aria-busy` on containers during fetch |
| Wallet connect | Isolate in `WalletProvider`; never embed private keys in generated code |

## DESIGN.md integration

```css
/* src/index.css — example token bridge */
:root {
  --color-primary: /* from DESIGN.md colors.primary */;
  --font-body: /* typography.body-md.fontFamily */;
}
```

Run the design.md linter locally before shipping UI:

```bash
npx @google/design.md lint DESIGN.md
```

## Web3 dashboard conventions

- Read-only contract calls via `useReadContract` (viem/wagmi) or ethers `Contract` + TanStack Query `queryFn`.
- Format token amounts with `formatUnits`; show network name and chain ID in settings footer.
- Surface transaction errors in plain language; link to block explorer when `txHash` exists.
- Gas-sensitive flows: batch reads, avoid redundant `eth_call` in render loops.

## File structure

```
src/
├── components/     # Presentational UI from Stitch
├── pages/          # Route-level screens
├── hooks/          # useQuery wrappers, wallet hooks
├── lib/            # ABI helpers, formatters
└── styles/         # Token CSS variables
```

## Quality checklist

- [ ] WCAG 2.2 AA: contrast from DESIGN.md component pairs passes linter
- [ ] Keyboard navigable: focus order matches visual order
- [ ] Responsive: test at 375px and 1280px widths
- [ ] No secrets in repo: RPC URLs from env (`VITE_*` prefix only for public endpoints)
- [ ] TypeScript strict: no `any` on contract ABIs

## Stitch docs note

When following links on [stitch.withgoogle.com/docs](https://stitch.withgoogle.com/docs/), use the full `https://stitch.withgoogle.com/docs/...` URL if relative navigation redirects incorrectly.
