# Changelog

## 0.1.3 — 2026-12-11

- Add `matt-prompt-router`, rewritten around the maintainer-provided routing logic and
  mapped to skills that actually exist in this bundle.
- Add `obsidian-cli` (direct; tested with the installed Obsidian CLI) and `qmd`
  (adapted; manual index update because DSH has no session hooks).
- Bundle the eleven Stitch MCP skills that were previously excluded: `code-to-design`,
  `extract-design-md`, `extract-static-html`, `generate-design`,
  `manage-design-system`, `react-components`, `react-native`, `react-vite-dashboard`,
  `remotion`, `stitch-loop`, `upload-to-stitch`. They stop and ask for a Stitch MCP
  instead of fabricating output.
- Remove `task-relay-planner` and `mineru` at the maintainer's request.
- The bundle now loads 96 skills (58 direct, 38 adapted); 3 source skills remain
  unusable and 1 is already shipped by DSH.

## 0.1.2 — 2026-12-11

- Remove `prompt-optimizer`, `drawio`, `shadcn`, and `webapp-testing` at the
  maintainer's request. The bundle now loads 82 skills (57 direct, 25 adapted).
- Keep all four rows in `docs/MAPPING.md` as `已移除` for auditability.

## 0.1.1 — 2026-12-11

- Add nine NAS file-organization skills (pure-stdlib, read-only scanners) → 86 bundled skills.
- Correct ZSpace classification: `zspace-nas-agent-toolkit` is usable and already shipped by
  DSH, so it is not re-bundled; only the macOS-only `zspace-nas` remains excluded.

## 0.1.0 — 2026-12-11

- Initial migration from <https://github.com/LITMIC188/skills>.
- 86 skills loaded as one DSH bundle provider (`skills-deepseek-harness`, rank 600).
- 57 direct, 29 adapted, 19 excluded with documented reasons.
- Add catalog build/validation and a provider contract test.
