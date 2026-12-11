#!/usr/bin/env node
/** Rebuild catalog/skills.json from skills/<category>/<name>/SKILL.md. */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CATALOG = join(ROOT, 'catalog/skills.json')
const check = process.argv.includes('--check')

function frontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!match) throw new Error('missing frontmatter')
  const fields = { metadata: {} }
  let section = null
  for (const line of match[1].split(/\r?\n/)) {
    let m = /^([A-Za-z0-9_.-]+):\s*(.*)$/.exec(line)
    if (m) {
      section = m[1]
      let value = m[2].trim()
      if (value.startsWith('"') && value.endsWith('"')) value = JSON.parse(value)
      if (section === 'metadata') fields.metadata = {}
      else fields[section] = value
      continue
    }
    m = /^  ([A-Za-z0-9_.-]+):\s*(.*)$/.exec(line)
    if (m && section === 'metadata') {
      let value = m[2].trim()
      if (value.startsWith('"') && value.endsWith('"')) value = JSON.parse(value)
      fields.metadata[m[1]] = value
    }
  }
  return fields
}

const categories = (await readdir(join(ROOT, 'skills'), { withFileTypes: true }))
  .filter((d) => d.isDirectory()).map((d) => d.name).sort()
const skills = []
for (const category of categories) {
  const names = (await readdir(join(ROOT, 'skills', category), { withFileTypes: true }))
    .filter((d) => d.isDirectory()).map((d) => d.name).sort()
  for (const name of names) {
    const file = join(ROOT, 'skills', category, name, 'SKILL.md')
    const text = await readFile(file, 'utf8')
    const fm = frontmatter(text)
    if (fm.name !== name) throw new Error(`${file}: frontmatter name ${fm.name} != ${name}`)
    if (!fm.description) throw new Error(`${file}: missing description`)
    skills.push({ name, category, path: `skills/${category}/${name}`, description: fm.description, verdict: fm.metadata?.verdict || 'direct' })
  }
}

const doc = { schema: 1, plugin: 'skills-deepseek-harness', skills }
const next = JSON.stringify(doc, null, 2) + '\n'
const prev = await readFile(CATALOG, 'utf8').catch(() => '')
if (check) {
  if (prev !== next) {
    console.error('catalog/skills.json is stale; run: node scripts/build-catalog.mjs')
    process.exit(1)
  }
  console.log(`catalog OK: ${skills.length} skills`)
} else {
  await writeFile(CATALOG, next)
  console.log(`catalog written: ${skills.length} skills`)
}
