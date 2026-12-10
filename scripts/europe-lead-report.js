#!/usr/bin/env node
// Aggregate enquiry/conversion report for the Europe SEO programme. READ-ONLY.
//
//   node scripts/europe-lead-report.js            # reads Leads from Supabase (needs .env.local)
//   node scripts/europe-lead-report.js --csv      # reads data/leads.csv instead (offline)
//   node scripts/europe-lead-report.js --since 2026-11-01
//
// The public site packs country / age / experience / UTM into the free-text `notes` field
// ("Country: Germany | Age group: 8 – 12 years | UTM: chatgpt.com | ..."), so this script
// parses them out. Output is AGGREGATES ONLY, written to data/seo/ (gitignored). No names,
// emails or phone numbers are printed or saved.

const fs = require('fs')
const path = require('path')
const { loadEnvLocal, supabaseSelectAll } = require('./_shared')
const { parseCsv } = require('./_csv')

const args = process.argv.slice(2)
const useCsv = args.includes('--csv')
const sinceIdx = args.indexOf('--since')
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null

const EUROPE = new Set([
  'united kingdom', 'uk', 'england', 'scotland', 'wales', 'germany', 'netherlands', 'switzerland', 'france',
  'ireland', 'sweden', 'belgium', 'norway', 'italy', 'spain', 'austria', 'denmark', 'finland',
])
const AI_HOSTS = ['chatgpt.com', 'openai.com', 'perplexity.ai', 'copilot.microsoft.com', 'gemini.google.com', 'claude.ai']

function parseNotes(notes) {
  const out = {}
  for (const part of String(notes || '').split('|')) {
    const i = part.indexOf(':')
    if (i > 0) out[part.slice(0, i).trim().toLowerCase()] = part.slice(i + 1).trim()
  }
  return out
}

const inc = (map, key, n = 1) => { map[key] = (map[key] || 0) + n }

async function loadLeads() {
  if (useCsv) {
    const file = path.join('data', 'leads.csv')
    if (!fs.existsSync(file)) { console.error('❌ data/leads.csv not found'); process.exit(1) }
    return parseCsv(fs.readFileSync(file, 'utf8'))
  }
  const env = loadEnvLocal(['SUPABASE_URL', 'SUPABASE_SECRET_KEY'])
  return supabaseSelectAll(env, 'leads')
}

;(async () => {
  let leads = await loadLeads()
  if (since) leads = leads.filter((l) => String(l.created_at || '') >= since)

  const seen = new Set()
  const byCountry = {}
  const bySource = {}
  const byLanding = {}
  const aiReferrals = {}
  let total = 0, duplicates = 0, invalid = 0

  for (const l of leads) {
    total++
    const n = parseNotes(l.notes)
    const country = n.country || 'Unknown'
    const key = (String(l.phone || '').replace(/\D/g, '').slice(-10)) || String(l.email || '').toLowerCase()
    const c = (byCountry[country] ||= { enquiries: 0, qualified: 0, duplicates: 0, invalid: 0, demoBooked: 0, demoDone: 0, converted: 0, europe: EUROPE.has(country.toLowerCase()) })
    c.enquiries++

    const hasContact = (String(l.phone || '').replace(/\D/g, '').length >= 8) || /@/.test(l.email || '')
    const isDup = key && seen.has(key)
    if (key) seen.add(key)
    if (!hasContact) { c.invalid++; invalid++; continue }
    if (isDup) { c.duplicates++; duplicates++; continue }

    c.qualified++
    const st = String(l.status || '').toLowerCase()
    if (['demo_booked', 'demo scheduled', 'demo_done', 'converted'].includes(st)) c.demoBooked++
    if (['demo_done', 'converted'].includes(st)) c.demoDone++
    if (st === 'converted') c.converted++

    inc(bySource, l.source || 'unknown')
    inc(byLanding, (n.page || 'unknown'))
    const utm = (n.utm || '').toLowerCase()
    const heard = n['heard via'] || ''
    if (AI_HOSTS.some((h) => utm.includes(h)) || /chatgpt|ai assistant|perplexity|copilot|gemini/i.test(heard)) {
      inc(aiReferrals, utm || heard)
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    source: useCsv ? 'data/leads.csv' : 'supabase',
    since: since || null,
    totals: { enquiries: total, duplicates, invalid, qualified: total - duplicates - invalid },
    byCountry, bySource, byLandingPage: byLanding, aiReferrals,
    note: 'Qualified = valid contact, not a duplicate of an earlier lead (same phone/email). Statuses beyond "new" depend on staff updating them in the dashboard.',
  }

  fs.mkdirSync(path.join('data', 'seo'), { recursive: true })
  const out = path.join('data', 'seo', `lead-report-${new Date().toISOString().slice(0, 10)}.json`)
  fs.writeFileSync(out, JSON.stringify(report, null, 2))

  console.log(`Leads (${report.source}${since ? `, since ${since}` : ''}): ${total}  qualified ${report.totals.qualified}  duplicates ${duplicates}  invalid ${invalid}`)
  console.table(Object.fromEntries(Object.entries(byCountry).sort((a, b) => b[1].enquiries - a[1].enquiries)))
  console.log('By landing page:', byLanding)
  console.log('AI-assistant referrals:', Object.keys(aiReferrals).length ? aiReferrals : 'none')
  console.log(`Saved ${out}`)
})().catch((e) => { console.error('❌', e.message); process.exit(1) })
