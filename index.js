/**
 * skills-deepseek-harness — a bundled DSH skill provider.
 *
 * The catalog is generated from each skill's SKILL.md frontmatter by
 * `scripts/build-catalog.mjs`; this module only adapts it to the DSH
 * `skills` service contract (see @deepseek-ai/dsh-skill-badge for the shape).
 */
import { readFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))
const PROVIDER_NAME = 'skills-deepseek-harness'
// Same rank as DSH's bundled skill providers (@deepseek-ai/dsh-skill BUNDLED_SKILL_RANK).
const RANK = 600

const catalog = JSON.parse(await readFile(join(HERE, 'catalog/skills.json'), 'utf8'))
const byName = new Map()

function stripFrontmatter(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
}

const CANDIDATES = catalog.skills.map((entry) => {
  const resourceBase = { kind: 'directory', path: join(HERE, entry.path) }
  const candidate = {
    name: entry.name,
    description: entry.description,
    invocation: { modelInvocable: true, userInvocable: true },
    provider: PROVIDER_NAME,
    source: 'bundled',
    resourceBase,
    rank: RANK,
    locator: pathToFileURL(join(resourceBase.path, 'SKILL.md')),
  }
  byName.set(entry.name, { entry, candidate })
  return candidate
})

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return CANDIDATES
  },
  async get(candidate) {
    const found = byName.get(candidate?.name)
    if (!found) return undefined
    const raw = await readFile(join(found.candidate.resourceBase.path, 'SKILL.md'), 'utf8')
    return {
      name: found.candidate.name,
      description: found.candidate.description,
      invocation: found.candidate.invocation,
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: found.candidate.resourceBase,
      content: stripFrontmatter(raw),
    }
  },
}

/** Cordis plugin name. */
export const name = PROVIDER_NAME
/** Service required by the provider. */
export const inject = ['skills']
/** Register the bundled provider on `ctx.skills`. */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}
