#!/usr/bin/env node
/** Exercise the provider with a minimal fake `ctx` — no DSH install needed. */
import { apply } from '../index.js'

const registered = []
apply({ skills: { registerProvider: (factory) => registered.push(factory) } })
if (registered.length !== 1) throw new Error('apply() must register exactly one provider')

const provider = registered[0]()
if (provider.name !== 'skills-deepseek-harness') throw new Error('provider name mismatch')
const list = await provider.list()
if (!Array.isArray(list) || list.length === 0) throw new Error('empty skill list')

for (const candidate of list) {
  if (!candidate.name || !candidate.description) throw new Error('candidate missing name/description')
  if (candidate.resourceBase?.kind !== 'directory') throw new Error(candidate.name + ': bad resourceBase')
  const got = await provider.get(candidate)
  if (!got?.content || got.content.trim().length < 50) throw new Error(candidate.name + ': empty content')
  if (got.content.startsWith('---')) throw new Error(candidate.name + ': frontmatter leaked into content')
}
const missing = await provider.get({ name: 'no-such-skill' })
if (missing !== undefined) throw new Error('unknown candidate must return undefined')
console.log(`OK: provider lists ${list.length} skills and returns content for each`)
