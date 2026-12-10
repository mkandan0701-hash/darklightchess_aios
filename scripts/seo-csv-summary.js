#!/usr/bin/env node
// Summarise Google Search Console / GA4 CSV exports dropped into data/seo/. READ-ONLY, no deps.
//
//   node scripts/seo-csv-summary.js [dir]        (default dir: data/seo)
//
// Recognised files (case-insensitive; Search Console "Performance" export names or your own):
//   *queries*.csv   columns: Top queries | Query, Clicks, Impressions, CTR, Position
//   *pages*.csv     columns: Top pages | Page,  Clicks, Impressions, CTR, Position
//   *countries*.csv columns: Country, Clicks, Impressions, CTR, Position
// Anything missing is reported as "unavailable" (never an error, never estimated).
// Output is also saved to <dir>/summary-YYYY-MM-DD.json.

const fs = require('fs')
const path = require('path')
const { parseCsv } = require('./_csv')

const dir = process.argv[2] || path.join('data', 'seo')
const num = (v) => Number(String(v ?? '').replace(/[%,]/g, '')) || 0
const pick = (row, ...names) => {
  for (const k of Object.keys(row)) if (names.includes(k.toLowerCase())) return row[k]
  return ''
}

function load(kind) {
  if (!fs.existsSync(dir)) return null
  const f = fs.readdirSync(dir).filter((n) => /\.csv$/i.test(n) && n.toLowerCase().includes(kind)).sort().pop()
  if (!f) return null
  const rows = parseCsv(fs.readFileSync(path.join(dir, f), 'utf8'))
  return { file: f, rows }
}

function summarise(kind, labelNames) {
  const d = load(kind)
  if (!d) return { status: 'unavailable', hint: `drop a Search Console ${kind === 'quer' ? 'queries' : kind === 'page' ? 'pages' : 'countries'} CSV export into ${dir}/` }
  const items = d.rows.map((r) => ({
    label: pick(r, ...labelNames),
    clicks: num(pick(r, 'clicks')),
    impressions: num(pick(r, 'impressions')),
    ctr: pick(r, 'ctr'),
    position: num(pick(r, 'position', 'average position')),
  }))
  const clicks = items.reduce((s, i) => s + i.clicks, 0)
  const impressions = items.reduce((s, i) => s + i.impressions, 0)
  const weighted = items.reduce((s, i) => s + i.position * i.impressions, 0)
  return {
    status: 'measured',
    file: d.file,
    rows: items.length,
    clicks,
    impressions,
    ctr: impressions ? `${((clicks / impressions) * 100).toFixed(2)}%` : 'n/a',
    avgPosition: impressions ? Number((weighted / impressions).toFixed(1)) : 'n/a',
    top20: items.sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 20),
  }
}

const result = {
  generatedAt: new Date().toISOString(),
  queries: summarise('quer', ['top queries', 'query']),
  pages: summarise('page', ['top pages', 'page']),
  countries: summarise('countr', ['country']),
}

for (const [k, v] of Object.entries(result)) {
  if (k === 'generatedAt') continue
  if (v.status === 'unavailable') console.log(`${k}: unavailable (${v.hint})`)
  else console.log(`${k}: ${v.file} → ${v.clicks} clicks, ${v.impressions} impressions, CTR ${v.ctr}, avg position ${v.avgPosition}`)
}

if (fs.existsSync(dir)) {
  const out = path.join(dir, `summary-${new Date().toISOString().slice(0, 10)}.json`)
  fs.writeFileSync(out, JSON.stringify(result, null, 2))
  console.log(`Saved ${out}`)
}
