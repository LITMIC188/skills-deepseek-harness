# Third-party notices

This package is a migration of skills from <https://github.com/LITMIC188/skills>. The upstream repository does
not publish a root `LICENSE`; most skill directories also do not carry one. Where an
upstream skill ships `LICENSE`, `LICENSE.txt`, or `NOTICE`, the file is copied
unchanged next to `SKILL.md`.

## Upstream skills included (96)

- ai-workflow (7): fmea-analysis, security-audit, systematic-debugging,
  testing-strategy, writing-plans, sdlc-requirements-traceability,
  matt-prompt-router
- documents (5): docx, knap, mindmap-zh, paper-analysis-assistant, xlsx
- frontend-ui (6): anatomy, frontend-design, react-best-practices, ui-ux-pro-max,
  modern-web-guidance, unslop
- matt-pocock (36): all skills in the category (see `docs/MAPPING.md`)
- nas-zspace (9): backup-auditor, dedup-finder, download-cleaner, file-sorter,
  music-organizer, nas-report, photo-organizer, portfolio-organizer, work-organizer
- obsidian (11): defuddle, excalidraw-diagram, json-canvas, mermaid-visualizer,
  obsidian-bases, obsidian-cli, obsidian-markdown, obsidian-mind, qmd, tutor,
  tutor-setup
- ocr (2): docling, local-pdf-extraction
- patent (4): patent, read-patent-landscape, patent-claims-analyzer,
  patent-disclosure-skill
- stitch (16): design-md, enhance-prompt, shadcn-ui, site-md, taste-design,
  code-to-design, extract-design-md, extract-static-html, generate-design,
  manage-design-system, react-components, react-native, react-vite-dashboard,
  remotion, stitch-loop, upload-to-stitch

## Excluded upstream skills (10)

Three skills are not distributed because they require hardware, credentials, or a
hosted service:

- `ai-workflow/tencent-cloud-server-ops` (production credentials)
- `nas-zspace/zspace-nas` (macOS ZSpace desktop client)
- `ocr/mineru-document-explorer` (hosted MinerU service)

Six usable skills were removed at the maintainer's request and are not distributed:
`prompt-optimizer`, `drawio`, `shadcn`, `webapp-testing`, `task-relay-planner`,
and `mineru`.

One more usable skill, `zspace-nas-agent-toolkit`, is already shipped by DSH and is
therefore not re-bundled. See `docs/MAPPING.md` for per-skill reasons.

## Notes

- The migration adds frontmatter and adaptation notes; the upstream body of the 58
  direct skills is otherwise unchanged (the Obsidian CLI skill keeps a full upstream
  copy for comparison). Adapted skills document their changes.
- Stitch skills are adapted from the upstream Stitch MCP workflow. They require a
  Stitch MCP configured by the user; without it they stop and ask for configuration.
- `matt-prompt-router` is rewritten around the maintainer-provided routing logic and
  only targets skills present in this bundle.
- No legal advice is given. If you redistribute this package, verify each upstream
  skill's terms. Preserve this file and all bundled `LICENSE*` files.

## This repository's code

`index.js`, `scripts/*.mjs`, `package.json`, `cordis.patch.yml`, and the documentation
are MIT-licensed (see `LICENSE`). The MIT license does not override upstream terms for
the migrated skill content.
