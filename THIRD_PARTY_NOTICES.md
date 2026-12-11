# Third-party notices

This package is a migration of skills from <https://github.com/LITMIC188/skills>. The upstream repository does
not publish a root `LICENSE`; most skill directories also do not carry one. Where an
upstream skill ships `LICENSE`, `LICENSE.txt`, or `NOTICE`, the file is copied
unchanged next to `SKILL.md`.

## Upstream skills included (82)

- ai-workflow (6): fmea-analysis, security-audit, systematic-debugging,
  testing-strategy, writing-plans, sdlc-requirements-traceability
- documents (5): docx, knap, mindmap-zh, paper-analysis-assistant, xlsx
- frontend-ui (6): anatomy, frontend-design, react-best-practices, ui-ux-pro-max,
  modern-web-guidance, unslop
- matt-pocock (36): all skills in the category (see `docs/MAPPING.md`)
- nas-zspace (9): backup-auditor, dedup-finder, download-cleaner, file-sorter,
  music-organizer, nas-report, photo-organizer, portfolio-organizer, work-organizer
- obsidian (9): defuddle, excalidraw-diagram, json-canvas, mermaid-visualizer,
  obsidian-bases, obsidian-markdown, obsidian-mind, tutor, tutor-setup
- ocr (2): docling, local-pdf-extraction
- patent (4): patent, read-patent-landscape, patent-claims-analyzer,
  patent-disclosure-skill
- stitch (5): design-md, enhance-prompt, shadcn-ui, site-md, taste-design

## Excluded upstream skills (19)

Not distributed here because they require hardware, credentials, a hosted service, or
Claude-only routing. `zspace-nas-agent-toolkit` is usable but already shipped by DSH,
so it is not re-bundled. See `docs/MAPPING.md` for per-skill reasons.

Four further usable skills were removed at the maintainer's request and are not
distributed here: `prompt-optimizer`, `drawio`, `shadcn`, `webapp-testing`.

## Notes

- The migration adds frontmatter and adaptation notes; the upstream body of the 57
  bundled direct skills is otherwise unchanged. Adapted skills document their changes.
- No legal advice is given. If you redistribute this package, verify each upstream
  skill's terms. Preserve this file and all bundled `LICENSE*` files.

## This repository's code

`index.js`, `scripts/*.mjs`, `package.json`, `cordis.patch.yml`, and the documentation
are MIT-licensed (see `LICENSE`). The MIT license does not override upstream terms for
the migrated skill content.
