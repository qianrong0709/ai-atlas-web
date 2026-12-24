import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'
import assert from 'node:assert/strict'

const source = readFileSync('index.html', 'utf8')
const { data, ui } = JSON.parse(readFileSync('locales/en.json', 'utf8'))
const pattern = /const rows\s*=\s*(\[.*?\])\s*,\s*logos\s*=/
const raw = source.match(pattern)
assert.ok(raw, 'Missing inline rows array')
const rows = JSON.parse(raw[1])
const fields = ['n','o','b','t','s','h','kind','f','status','aa','bench']
const hasHan = /[\u3400-\u9fff]/u
const translations = { ...data, ...ui }
const escapeRegex = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const textPattern = new RegExp(Object.keys(translations).sort((a,b)=>b.length-a.length).map(escapeRegex).join('|'), 'g')
const translateUI = html => html.replace(textPattern, t => translations[t])

const missing = new Set()
const localized = rows.map(row => {
  const result = { ...row }
  const original = []
  for (const key of fields) {
    const value = row[key]
    if (typeof value !== 'string' || !hasHan.test(value)) continue
    if (!(value in data)) { missing.add(value); continue }
    result[key] = data[value]
    original.push(value)
  }
  if (row.n !== result.n) result.cn = row.n
  if (original.length) result.zh = original.join(' ')
  return result
})
assert.equal(missing.size, 0, 'Missing English data translations:\n'+[...missing].join('\n'))
// Preserve cardinality of every relationship/filter field; translations must not
// accidentally combine separate metadata labels.
for (const field of ['n','o','b','t','kind','f']) {
  const distinct = a => new Set(a.map(r=>r[field])).size
  assert.equal(distinct(localized), distinct(rows), 'English collision in '+field)
}
const serialize = x => JSON.stringify(x).replace(/</g, '\\u003c')
let english = translateUI(source.slice(0,raw.index))+
  'const rows = '+serialize(localized)+', logos ='+
  translateUI(source.slice(raw.index+raw[0].length))
english = english.replace('<html lang="zh-CN">','<html lang="en">')
  .replace('<a id="language" href="en.html" hreflang="en" lang="en" aria-label="English">English</a>',
    '<a id="language" href="index.html" hreflang="zh-CN" lang="zh-CN" aria-label="中文">中文</a>')
assert.ok(english.includes('hreflang="zh-CN"'))
for (const [, script] of english.matchAll(/<script>([\s\S]*?)<\/script>/gi)) new Script(script)
if (process.argv.includes('--check')) {
  assert.equal(readFileSync('en.html','utf8'),english, 'English page is out of date. Run node scripts/build-locales.mjs')
} else { writeFileSync('en.html',english) }
console.log('English locale:', localized.length, 'entries; source records unchanged')
