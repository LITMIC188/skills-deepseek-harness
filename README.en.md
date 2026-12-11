# skills-deepseek-harness

> [中文](README.md) | **English**

A DSH (DeepSeek Harness) plugin bundle that loads **96 skills** migrated from
[LITMIC188/skills](https://github.com/LITMIC188/skills) — **58 directly usable** and **38 adapted** for DSH.
The source repository is never modified; it is the upstream template.

## Install

```bash
# from a local checkout
dsh plugin --profile web add /path/to/skills-deepseek-harness

# or straight from GitHub (after the push lands)
dsh plugin --profile web add https://github.com/LITMIC188/skills-deepseek-harness.git

# verify
dsh plugin --profile web list
```

The bundle self-registers one `skills` provider (`skills-deepseek-harness`, rank 600),
so all 96 skills appear in the session skill catalog with `modelInvocable` and
`userInvocable` enabled. No MCP server, credentials, or API keys are required to load it.

## What is inside

| Category | Loaded | Direct | Adapted |
| --- | ---: | ---: | ---: |
| ai-workflow | 7 | 5 | 2 |
| documents | 5 | 0 | 5 |
| frontend-ui | 6 | 4 | 2 |
| matt-pocock | 36 | 31 | 5 |
| nas-zspace | 9 | 9 | 0 |
| obsidian | 11 | 7 | 4 |
| ocr | 2 | 0 | 2 |
| patent | 4 | 2 | 2 |
| stitch | 16 | 0 | 16 |
| **total** | **96** | **58** | **38** |

14 skills were added in 0.1.3: `matt-prompt-router`, `obsidian-cli`, `qmd`, and the
eleven Stitch skills that were previously excluded (`code-to-design`,
`extract-design-md`, `extract-static-html`, `generate-design`,
`manage-design-system`, `react-components`, `react-native`, `react-vite-dashboard`,
`remotion`, `stitch-loop`, `upload-to-stitch`).

10 source skills are deliberately **not** bundled: 3 unusable (Tencent Cloud ops,
ZSpace macOS client, MinerU service), 6 removed at the maintainer's request
(`prompt-optimizer`, `drawio`, `shadcn`, `webapp-testing`, `task-relay-planner`,
`mineru`), and 1 already shipped by DSH (`zspace-nas-agent-toolkit`). The full
verdict table, including reasons, is in [`docs/MAPPING.md`](docs/MAPPING.md).

## Layout

```text
index.js                  # provider: reads catalog, registers ctx.skills
cordis.patch.yml          # bundle patch: insert `skills-deepseek-harness`
catalog/skills.json       # generated index (name/category/path/description/verdict)
skills/<category>/<name>/ # SKILL.md + upstream support files
scripts/                  # build-catalog / validate / mock-provider (no deps)
docs/                     # DETAIL.md, DETAIL.zh.md, MAPPING.md
```

Each skill keeps the upstream `skills/<category>/<name>/SKILL.md` layout. Its
frontmatter is normalized to the DSH keys (`name`, `description`, `metadata`) and the
path is recorded in `metadata.source_path` for traceability.

## Validate

```bash
node scripts/build-catalog.mjs --check
node scripts/validate.mjs
node scripts/mock-provider.mjs
# or
npm run check
```

There are no npm dependencies. Node.js 20+ is required.

## Adaptation rules

- For this migration, "direct" means the skill's procedure and dependencies can run on
  DSH unchanged; only frontmatter metadata was normalized. "Adapted" means the body
  carries a DSH note, tool-name mapping, dependency/fallback, or a rewritten entry.
- Claude tool names are mapped to DSH tools (`read`, `write`, `edit`, `bash`,
  `web_search`, `web_fetch`, `subagent`, `skill`). MCP tool names keep the prefix the
  user's DSH profile actually exposes.
- `matt-prompt-router` routes to skills that exist in this bundle. Upstream Matt names
  are mapped explicitly: `write-a-prd` → `to-spec`, `prd-to-plan` →
  `writing-plans` + `to-tickets`, `ubiquitous-language` → `domain-modeling`.
- `obsidian-cli` and `qmd` use the Obsidian CLI / QMD CLI installed on the user's
  machine. `qmd` documents a manual index update because DSH has no session hooks.
- The eleven Stitch skills require a configured Stitch MCP. They stop and ask for it
  instead of fabricating a design; the upstream body is preserved for audit.
- 27 adapted skills keep the upstream body in `references/upstream-SKILL.md`;
  `obsidian-cli` keeps a copy as well for comparison.

## License and provenance

Our glue code (`index.js`, `scripts/`, docs) is MIT. Each migrated skill remains under
its upstream terms; bundled `LICENSE`/`LICENSE.txt` files are preserved verbatim.
See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). The upstream repository does not
publish a root license, so do not assume one blanket license covers every skill.
