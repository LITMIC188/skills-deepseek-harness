#!/usr/bin/env node
/** Structural validation for the bundle. No external dependencies. */
import { access, readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const ok = (msg) => console.log('  ok  ' + msg)
const bad = (msg) => { errors.push(msg); console.error('  FAIL ' + msg) }

const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'))
pkg.name === 'skills-deepseek-harness' ? ok('package name') : bad('unexpected package name')
pkg.dsh?.bundle?.patch === './cordis.patch.yml' ? ok('dsh.bundle.patch') : bad('missing dsh.bundle.patch')
const patch = await readFile(join(ROOT, 'cordis.patch.yml'), 'utf8')
patch.includes('name: skills-deepseek-harness') ? ok('cordis patch registers package') : bad('cordis patch missing package name')
await access(join(ROOT, 'index.js')).then(() => ok('index.js exists'), () => bad('index.js missing'))

const catalog = JSON.parse(await readFile(join(ROOT, 'catalog/skills.json'), 'utf8'))
const names = new Set()
const forbidden = ['allowed-tools', 'tools', 'model', 'disable-model-invocation']
for (const entry of catalog.skills) {
  const file = join(ROOT, entry.path, 'SKILL.md')
  if (names.has(entry.name)) bad('duplicate skill name: ' + entry.name)
  names.add(entry.name)
  let text
  try { text = await readFile(file, 'utf8') } catch { bad('missing ' + entry.path + '/SKILL.md'); continue }
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!match) { bad(entry.name + ': no frontmatter'); continue }
  const lines = match[1].split(/\r?\n/)
  const keys = lines.map((l) => /^([A-Za-z0-9_.-]+):/.exec(l)?.[1]).filter(Boolean)
  const hit = forbidden.filter((k) => keys.includes(k))
  if (hit.length) bad(`${entry.name}: forbidden frontmatter keys ${hit.join(',')}`)
  if (!lines.includes('name: ' + entry.name)) bad(entry.name + ': frontmatter name mismatch')
  if (!/^description: ".*"$/m.test(match[1])) bad(entry.name + ': description must be one JSON-quoted line')
  if (!/^  category: "?/m.test(match[1])) bad(entry.name + ': metadata.category missing')
  if (!/^  verdict: "?/m.test(match[1])) bad(entry.name + ': metadata.verdict missing')
  if (!/^  source_path: "?/m.test(match[1])) bad(entry.name + ': metadata.source_path missing')
  const verdict = /^  verdict: "?([^"\n]+)/m.exec(match[1])?.[1]
  if (verdict && entry.verdict !== verdict) bad(`${entry.name}: catalog verdict ${entry.verdict} != metadata verdict ${verdict}`)
}

const dirs = []
for (const cat of await readdir(join(ROOT, 'skills'), { withFileTypes: true })) {
  if (!cat.isDirectory()) continue
  for (const s of await readdir(join(ROOT, 'skills', cat.name), { withFileTypes: true })) {
    if (s.isDirectory()) dirs.push(`${cat.name}/${s.name}`)
  }
}
const extra = dirs.filter((d) => !catalog.skills.some((s) => `${s.category}/${s.name}` === d))
if (extra.length) bad('directories absent from catalog: ' + extra.join(', '))
else ok('every skill directory is catalogued')

if (catalog.skills.length !== 96) bad(`expected 96 skills, found ${catalog.skills.length}`)
else ok(`skill count ${catalog.skills.length}`)

if (errors.length) {
  console.error(`\n${errors.length} validation error(s)`)
  process.exit(1)
}
console.log(`\nOK: ${catalog.skills.length} skills validated`)
