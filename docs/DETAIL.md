# Design detail

## 1. Why a bundle instead of a directory of skills

DSH profiles load plugins through `cordis.patch.yml`. A bundle package can register a
`skills` provider at runtime, so the 82 skills are versioned, installed and
removed together, and the skill paths stay stable inside the package. This mirrors the
source repository's `plugins.json` idea while fitting DSH's loader.

## 2. Loading path

1. `dsh plugin --profile web add <package>` installs the package into the profile and
   applies `dsh.bundle.patch`.
2. The patch inserts the plugin id `skills-deepseek-harness` with the package name.
3. Cordis imports `index.js`, reads `catalog/skills.json`, and calls
   `ctx.skills.registerProvider(() => provider)` (`inject: ['skills']`).
4. `provider.list()` returns one candidate per skill: `name`, `description`,
   `invocation {modelInvocable, userInvocable}`, `source: 'bundled'`, `rank: 600`,
   `resourceBase {kind: 'directory', path}`, `locator` (file URL).
5. `provider.get(candidate)` reads `SKILL.md` from `resourceBase`, strips the
   frontmatter, and returns the body.

No dependency on `@deepseek-ai/dsh-skill` is declared: the only shared constant is
`BUNDLED_SKILL_RANK = 600`, kept as a local literal so the plugin installs without a
peer resolution step.

## 3. Skill format and naming

- `skills/<category>/<skill>/SKILL.md` — directory name must equal frontmatter `name`.
- Frontmatter only uses DSH keys: `name`, `description` (single JSON-quoted line),
  `metadata.{source_repo,source_path,category,verdict,license?,upstream_author?}`.
- Claude-only keys (`allowed-tools`, `tools`, `model`, `disable-model-invocation`) are
  removed; `scripts/validate.mjs` fails if any reappear.
- Support files (`scripts/`, `references/`, `rules/`, assets) stay next to `SKILL.md`,
  so relative links and `<skill-dir>` commands keep working after `cd`.

## 4. Adaptation policy

- **Direct (57)**: body untouched; only frontmatter normalization.
- **Adapted (25)**: a DSH adaptation note at the top; Claude tool names replaced;
  dependency/fallback documented. 14 of them were rewritten around DSH and keep the
  upstream body in `references/upstream-SKILL.md` (sdlc traceability,
  ask-matt, chief-of-staff, setup-matt-pocock-skills, setup-pre-commit,
  setup-ts-deep-modules, obsidian-mind, tutor-setup, patent-claims-analyzer,
  patent-disclosure-skill, design-md, enhance-prompt, site-md, taste-design).
- **Unusable (19)**: not copied. Reasons: Stitch MCP (11), MinerU service (2),
  Claude-only routing (2), obsidian-cli/qmd CLI (2), Tencent Cloud production ops (1),
  ZSpace macOS desktop client (1). One more usable skill (zspace-nas-agent-toolkit)
  is not re-bundled because DSH already ships it.
- **Removed by request (4)**: `prompt-optimizer`, `drawio`, `shadcn`, and
  `webapp-testing` were removed from the bundle at the maintainer's request.

## 5. Dependency matrix (adapted skills)

| Skill | Needs | Fallback |
| --- | --- | --- |
| docx / xlsx | DSH office tools; python-docx/openpyxl/soffice | Python path or static check |
| knap | `knap` CLI | Markdown template |
| mindmap-zh | Node + render.mjs | Markmap Markdown |
| paper-analysis | Python + requests/pdfplumber/pptx/tts | skip audio/PPT |
| modern-web-guidance | Node 20 + network/npx | built-in knowledge |
| shadcn-ui | Node 20 + shadcn CLI/registry | code-level edits only |
| unslop | optional Puppeteer | read user screenshots |
| defuddle | Node/npx | `web_fetch` |
| docling | docling CLI/uvx + model download | local-pdf-extraction |
| local-pdf-extraction | pdftotext/PyMuPDF | DSH PDF/office reader |

## 6. Security and side effects

- Loading the bundle is inert: no network calls, no credential reads, no MCP.
- Any command in a skill body is executed by the agent only when the user asks for that
  skill; the adaptation notes require checking the dependency first.
- Skills that mutate production systems (NAS, Tencent Cloud) are excluded on purpose.
- The source repository was only read via `git clone`; no branch, tag or file was pushed
  there.

## 7. Validation

`npm run check` = catalog freshness + structural validation + provider contract test.
`node scripts/mock-provider.mjs` uses a fake `ctx.skills` and exercises `list`/`get` for
all 82 skills. A real install can be smoke-tested with a temporary `DSH_HOME`.

## 8. Push / merge

See the report's final section. The bundle is published as a new repository at
<https://github.com/LITMIC188/skills-deepseek-harness>; no changes to <https://github.com/LITMIC188/skills>.
