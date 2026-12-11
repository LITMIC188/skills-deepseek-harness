# skills-deepseek-harness

A DSH (DeepSeek Harness) plugin bundle that loads **82 skills** migrated from
[LITMIC188/skills](https://github.com/LITMIC188/skills) — **57 directly usable** and **25 adapted** for DSH.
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
so all 82 skills appear in the session skill catalog with `modelInvocable` and
`userInvocable` enabled. No MCP server, credentials, or API keys are required to load it.

## What is inside

| Category | Loaded | Direct | Adapted |
| --- | ---: | ---: | ---: |
| ai-workflow | 6 | 5 | 1 |
| documents | 5 | 0 | 5 |
| frontend-ui | 6 | 4 | 2 |
| matt-pocock | 36 | 31 | 5 |
| nas-zspace | 9 | 9 | 0 |
| obsidian | 9 | 6 | 3 |
| ocr | 2 | 0 | 2 |
| patent | 4 | 2 | 2 |
| stitch | 5 | 0 | 5 |
| **total** | **82** | **57** | **25** |

24 source skills are deliberately **not** bundled (11 Stitch MCP, 2 MinerU service,
2 Claude-only routing, 2 obsidian-cli/qmd, 1 Tencent Cloud ops, 1 ZSpace macOS client,
1 already shipped by DSH, 4 removed at the maintainer's request). The full verdict table, including reasons, is in
[`docs/MAPPING.md`](docs/MAPPING.md) and in the report that accompanied this push.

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

- Claude tool names are mapped to DSH tools (`read`, `write`, `edit`, `bash`,
  `web_search`, `web_fetch`, `subagent`, `skill`).
- Skills that depend on a CLI or service carry explicit **dependency** and
  **fallback** notes at the top of their `SKILL.md`.
- 14 skills were rewritten around DSH's capabilities and keep the upstream body in
  `references/upstream-SKILL.md` for audit.
- Skills that cannot work without hardware, credentials, or a hosted service are not
  bundled; they are listed in `docs/MAPPING.md` as `不可使用`.

## License and provenance

Our glue code (`index.js`, `scripts/`, docs) is MIT. Each migrated skill remains under
its upstream terms; bundled `LICENSE`/`LICENSE.txt` files are preserved verbatim.
See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). The upstream repository does not
publish a root license, so do not assume one blanket license covers every skill.
