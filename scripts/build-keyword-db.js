#!/usr/bin/env node
// Rebuilds research/europe/keyword-master-database.csv and top-100-keywords.md from the seed list below.
//
//   node scripts/build-keyword-db.js
//
// Scores follow .claude/skills/europe-chess-growth/references/keyword-research.md:
//   intent /25 · relevance /25 · opportunity /20 · conversion /20 · geo /10  (total /100)
// Search Volume and Difficulty are "unavailable" until a tool export supplies them; they are never estimated.
// Opportunity defaults to 10 ("unvalidated"). Raise/lower it only from an observed SERP or exported data.
// Re-runs: edit SEEDS, or add validated data in OVERRIDES (keyed "keyword|country").

const fs = require('fs')
const path = require('path')

// [keyword, country, language, intent, competition(observed), I, R, C, G, targetPage, action]
const T = 'transactional', C = 'commercial', L = 'local-commercial', I = 'informational'
const UK = '/online-chess-classes-uk/', DE = '/online-chess-classes-germany/', NL = '/online-chess-classes-netherlands/',
  IE = '/online-chess-classes-ireland/', EU = '/online-chess-classes-europe/', ONL = '/online-chess-classes/', PR = '/pricing/'
const OBS_MKT = 'SERP unverified; marketplaces (Lichess coaches, Apprentus, Preply, Fiverr) appear for individual-tutor terms'
const OBS_UK = 'UK-specific academies observed (e.g. UK Junior Chess Academy, Kingdom of Chess list-pages); unverified difficulty'
const OBS_NONE = 'No diaspora-specific academy page observed in a limited search; unverified'
const UNV = 'unverified'

const SEEDS = [
  // A. Direct purchase
  ['online chess classes for kids', 'Global/EN', 'en', T, OBS_MKT, 22, 23, 17, 4, ONL, 'Optimise existing page; track in GSC'],
  ['online chess coaching for children', 'Global/EN', 'en', T, OBS_MKT, 22, 24, 17, 4, ONL, 'Optimise existing page'],
  ['chess classes for kids in UK', 'United Kingdom', 'en', T, OBS_UK, 23, 24, 17, 10, UK, 'Strengthen UK page'],
  ['online chess academy Germany', 'Germany', 'en', T, UNV, 22, 24, 16, 10, DE, 'Differentiate Germany page'],
  ['chess tutor for kids Netherlands', 'Netherlands', 'en', T, OBS_MKT, 22, 22, 16, 10, NL, 'Differentiate Netherlands page'],
  ['Indian chess coach in Europe', 'Europe', 'en', C, OBS_NONE, 19, 25, 17, 8, EU, 'Reframe Europe hub'],
  ['online chess lessons for children Switzerland', 'Switzerland', 'en', T, UNV, 22, 22, 15, 10, EU, 'Decide: hub section vs new page after GSC evidence'],
  ['private chess coaching for kids Ireland', 'Ireland', 'en', T, UNV, 23, 22, 16, 10, IE, 'Differentiate Ireland page'],
  ['online chess lessons for kids France', 'France', 'en', T, UNV, 22, 22, 15, 10, EU, 'Evidence-gate a France page'],
  ['online chess classes for kids Ireland', 'Ireland', 'en', T, UNV, 23, 24, 17, 10, IE, 'Differentiate Ireland page'],
  // B. Diaspora
  ['chess classes for Indian kids in Germany', 'Germany', 'en', C, OBS_NONE, 20, 25, 18, 10, DE, 'Add Indian-community angle (verify claims first)'],
  ['online chess coaching for Indian children in UK', 'United Kingdom', 'en', C, OBS_NONE, 20, 25, 18, 10, UK, 'Add diaspora section to UK page'],
  ['chess classes for NRI kids', 'Europe', 'en', C, OBS_NONE, 19, 25, 17, 6, EU, 'New blog/hub content'],
  ['Indian chess teacher in Netherlands', 'Netherlands', 'en', C, OBS_NONE, 19, 24, 16, 10, NL, 'Differentiate Netherlands page'],
  ['online chess classes for Indian families in Europe', 'Europe', 'en', C, OBS_NONE, 20, 25, 18, 8, EU, 'Reframe Europe hub'],
  ['chess coaching for expat children', 'Europe', 'en', C, UNV, 19, 21, 15, 6, EU, 'Hub FAQ + blog'],
  ['online chess classes for NRI children', 'Europe', 'en', C, OBS_NONE, 19, 25, 17, 6, EU, 'New blog'],
  ['Tamil chess classes online for kids', 'Europe', 'en', C, UNV, 18, 22, 16, 5, EU, 'Only if Tamil-language teaching is real; verify'],
  ['Indian chess coach online for kids abroad', 'Europe', 'en', C, OBS_NONE, 19, 25, 17, 6, EU, 'New blog'],
  // C. Country/city (UK)
  ['chess coach for children London', 'United Kingdom', 'en', L, 'local tutors/clubs/marketplaces dominate (unverified)', 21, 20, 15, 10, UK, 'UK page: London section exists; monitor'],
  ['Indian chess classes UK', 'United Kingdom', 'en', C, OBS_NONE, 19, 24, 17, 10, UK, 'Add diaspora section'],
  ['online chess classes for kids UK', 'United Kingdom', 'en', T, OBS_UK, 23, 24, 17, 10, UK, 'Primary UK target'],
  ['online chess lessons for kids UK', 'United Kingdom', 'en', T, OBS_UK, 23, 24, 17, 10, UK, 'Primary UK target (page H1 wording)'],
  ['chess lessons for children Birmingham', 'United Kingdom', 'en', L, UNV, 20, 18, 14, 9, UK, 'Mentioned on UK page; monitor'],
  ['chess lessons for children Manchester', 'United Kingdom', 'en', L, UNV, 20, 18, 14, 9, UK, 'Mentioned on UK page; monitor'],
  ['chess lessons for children Leicester', 'United Kingdom', 'en', L, UNV, 20, 20, 15, 9, UK, 'Leicester has a large Indian community: verify with ONS before leaning on it'],
  ['how much do chess lessons cost UK', 'United Kingdom', 'en', C, 'Darklight has a post (cost-in-the-uk); marketplaces compete', 17, 22, 14, 10, '/blog/how-much-do-chess-lessons-cost-in-the-uk/', 'Refresh with author + updated date'],
  ['ECF rating for children', 'United Kingdom', 'en', I, 'Darklight has ECF ratings post', 12, 20, 10, 10, '/blog/ecf-ratings-explained-how-your-child-gets-a-chess-rating/', 'Refresh; link to UK page'],
  ['UK Chess Challenge parents guide', 'United Kingdom', 'en', I, 'Darklight has a post', 12, 18, 10, 10, '/blog/uk-chess-challenge-parents-guide-megafinals-gigafinals-terafinal/', 'Refresh yearly'],
  ['chess classes for kids Scotland', 'United Kingdom', 'en', T, UNV, 21, 20, 14, 9, UK, 'Add short section (Scottish Chess Association)'],
  // Germany
  ['online chess classes for kids Germany', 'Germany', 'en', T, UNV, 23, 24, 17, 10, DE, 'Primary Germany target'],
  ['chess coaching for Indian kids Germany', 'Germany', 'en', C, OBS_NONE, 20, 25, 18, 10, DE, 'Diaspora section'],
  ['chess tutor Berlin', 'Germany', 'en', L, 'marketplaces + local tutors (unverified)', 20, 18, 14, 9, DE, 'Low priority: local-intent, we are online'],
  ['Schachunterricht online für Kinder', 'Germany', 'de', T, UNV, 22, 15, 12, 10, DE, 'Test only if German-speaking demand evidenced; coaches teach in English'],
  ['English chess lessons for kids Germany', 'Germany', 'en', T, UNV, 22, 23, 16, 10, DE, 'Matches page H1 ("in English")'],
  ['DWZ rating for children', 'Germany', 'en', I, UNV, 12, 18, 9, 10, DE, 'Blog candidate'],
  // Netherlands
  ['online chess coaching Netherlands', 'Netherlands', 'en', T, OBS_MKT, 22, 23, 16, 10, NL, 'Primary NL target'],
  ['chess classes for children Amsterdam', 'Netherlands', 'en', L, 'marketplaces + local (unverified)', 20, 18, 14, 9, NL, 'Low-priority local term'],
  ['schaaklessen voor kinderen online', 'Netherlands', 'nl', T, UNV, 22, 14, 12, 10, NL, 'Test only with evidence; Dutch-language competition likely strong'],
  ['KNSB rating junior', 'Netherlands', 'en', I, UNV, 11, 17, 8, 10, NL, 'Blog candidate'],
  // Switzerland
  ['online chess classes Switzerland', 'Switzerland', 'en', T, UNV, 22, 22, 15, 10, EU, 'Hub section for now'],
  ['chess coaching for kids Zurich', 'Switzerland', 'en', L, UNV, 20, 18, 13, 9, EU, 'Evidence-gate'],
  ['chess lessons Geneva', 'Switzerland', 'en', L, UNV, 19, 17, 12, 9, EU, 'Evidence-gate'],
  ['Indian chess coach Switzerland', 'Switzerland', 'en', C, OBS_NONE, 19, 24, 16, 10, EU, 'Hub section'],
  // France
  ['chess classes for children Paris', 'France', 'en', L, UNV, 20, 18, 13, 9, EU, 'Evidence-gate'],
  ['cours d\'échecs en ligne pour enfants', 'France', 'fr', T, UNV, 22, 14, 12, 10, EU, 'Test only with evidence'],
  ['Indian chess coach France', 'France', 'en', C, OBS_NONE, 19, 24, 16, 10, EU, 'Hub section'],
  // Ireland
  ['chess coaching Dublin', 'Ireland', 'en', L, UNV, 20, 18, 14, 9, IE, 'Dublin already named on Ireland page; monitor'],
  ['chess classes for kids Cork', 'Ireland', 'en', L, UNV, 19, 17, 13, 9, IE, 'Monitor'],
  ['Irish Chess Union junior rating', 'Ireland', 'en', I, UNV, 11, 17, 8, 10, IE, 'Blog candidate'],
  // Tier 2 (English only)
  ['online chess classes for kids Sweden', 'Sweden', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention; no page yet'],
  ['online chess lessons for children Belgium', 'Belgium', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub section exists (thin)'],
  ['online chess classes for kids Norway', 'Norway', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub section exists (thin)'],
  ['online chess classes for kids Italy', 'Italy', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention; Italy has a large Indian community (verify source)'],
  ['online chess classes for kids Spain', 'Spain', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention'],
  ['online chess classes for kids Austria', 'Austria', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention'],
  ['online chess classes for kids Denmark', 'Denmark', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention'],
  ['online chess classes for kids Finland', 'Finland', 'en', T, UNV, 22, 22, 15, 9, EU, 'Hub mention'],
  // D. Informational
  ['what is the right age to start chess', 'Global/EN', 'en', I, 'Darklight post exists (what-age-should-a-child-start...)', 12, 22, 11, 5, '/blog/what-age-should-a-child-start-chess-lessons/', 'Refresh: answer-first, author, sources'],
  ['is chess good for children\'s brain development', 'Global/EN', 'en', I, 'research-heavy SERP likely (unverified)', 10, 18, 9, 5, '(new blog)', 'Write with accurate, balanced citations'],
  ['how many chess classes per week for a child', 'Global/EN', 'en', I, UNV, 11, 22, 11, 5, '(new blog)', 'Write; links to /courses/'],
  ['how can beginners learn chess', 'Global/EN', 'en', I, 'very competitive generic SERP (unverified)', 9, 16, 8, 3, '/chess-classes-for-beginners/', 'Low priority'],
  ['how to improve a child\'s chess rating', 'Global/EN', 'en', I, UNV, 11, 22, 11, 5, '(new blog)', 'Write; link to tournament coaching'],
  ['is online chess coaching effective for children', 'Global/EN', 'en', I, 'Darklight post exists (are-online-chess-classes-effective)', 13, 24, 13, 5, '/blog/are-online-chess-classes-effective/', 'Refresh with evidence'],
  ['how to prepare children for chess tournaments', 'Global/EN', 'en', I, UNV, 11, 21, 11, 5, '/tournament-chess-coaching/', 'New blog + link'],
  ['how to choose a chess coach for your child', 'Global/EN', 'en', C, 'Darklight post exists (how-to-choose-an-online-chess-coach)', 15, 24, 14, 5, '/blog/how-to-choose-an-online-chess-coach/', 'Refresh'],
  ['private vs group chess lessons', 'Global/EN', 'en', C, 'Darklight post exists', 14, 22, 13, 5, '/blog/private-vs-group-chess-lessons/', 'Refresh'],
  ['how children abroad can play chess tournaments online', 'Europe', 'en', I, UNV, 11, 22, 12, 6, '(new blog)', 'Write'],
  // E. Long-tail / GEO-style
  ['best online chess academy for Indian kids in Europe', 'Europe', 'en', C, OBS_NONE, 20, 25, 18, 8, EU, 'GEO query-panel item; hub FAQ'],
  ['where can NRI parents find online chess classes', 'Europe', 'en', I, OBS_NONE, 14, 25, 15, 6, EU, 'GEO/AEO FAQ'],
  ['online chess classes for kids evening time zone CET', 'Europe', 'en', C, UNV, 18, 22, 15, 7, '/class-timings/', 'Link from country pages'],
  ['chess lessons for kids after school online UK time', 'United Kingdom', 'en', C, UNV, 18, 22, 15, 9, UK, 'Time-zone section; monitor'],
  ['chess classes for 6 year old online', 'Global/EN', 'en', T, UNV, 20, 22, 17, 4, '/chess-classes-for-young-kids/', 'Optimise existing'],
  ['chess classes for beginners kids online', 'Global/EN', 'en', T, UNV, 21, 23, 17, 4, '/chess-classes-for-beginners/', 'Optimise existing'],
  ['one to one chess coaching for kids online', 'Global/EN', 'en', T, OBS_MKT, 22, 22, 17, 4, '/one-to-one-chess-coaching/', 'Optimise existing'],
  ['homeschool chess classes online', 'Global/EN', 'en', T, UNV, 20, 20, 15, 4, '/homeschool-chess-classes/', 'Optimise existing'],
  ['chess tournament coaching for kids online', 'Global/EN', 'en', T, UNV, 21, 21, 15, 4, '/tournament-chess-coaching/', 'Optimise existing'],
  ['free chess assessment for kids', 'Global/EN', 'en', T, UNV, 20, 22, 18, 4, '/contact/', 'Check page wording; GSC'],
  ['chess classes for kids price Europe', 'Europe', 'en', C, UNV, 17, 20, 14, 7, PR, 'Pricing clarity (₹ vs £/€)'],
]

// Validated data goes here (never invent). Example:
//   'online chess classes for kids UK|United Kingdom': { volume: 320, difficulty: 41, opportunity: 14, note: 'Ahrefs export 2026-12-20' }
const OVERRIDES = {}

const esc = (v) => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
const header = ['Keyword', 'Country', 'Language', 'Search Volume', 'Difficulty', 'Intent', 'Competition', 'Priority Score', 'Target Page', 'Recommended Action']

const rows = SEEDS.map(([kw, country, lang, intent, comp, i, r, c, g, page, action]) => {
  const o = OVERRIDES[`${kw}|${country}`] || {}
  const opp = o.opportunity ?? 10
  const score = i + r + opp + c + g
  return {
    kw, country, lang, intent, comp,
    volume: o.volume ?? 'unavailable', difficulty: o.difficulty ?? 'unavailable',
    score, page, action: o.note ? `${action} [${o.note}]` : action,
    breakdown: `intent ${i}/25, relevance ${r}/25, opportunity ${opp}/20${o.opportunity === undefined ? ' (unvalidated)' : ''}, conversion ${c}/20, geo ${g}/10`,
    validated: o.volume !== undefined,
  }
}).sort((a, b) => b.score - a.score)

const dir = path.join('research', 'europe')
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(
  path.join(dir, 'keyword-master-database.csv'),
  [header.join(','), ...rows.map((r) => [r.kw, r.country, r.lang, r.volume, r.difficulty, r.intent, r.comp, r.score, r.page, r.action].map(esc).join(','))].join('\n') + '\n'
)

const md = [
  '# Top keywords by priority score',
  '',
  `Generated ${new Date().toISOString().slice(0, 10)} by \`scripts/build-keyword-db.js\` from ${rows.length} keywords. Source of truth: \`keyword-master-database.csv\`.`,
  '',
  '> **Data quality.** All keywords are **seed, unvalidated** unless flagged "validated". Search volume and difficulty are `unavailable`: no keyword-tool export has been supplied, and none is estimated. Opportunity defaults to 10/20 until a SERP check or export says otherwise, so scores currently rank **intent, relevance, conversion and geography only**.',
  `> The brief asks for a top 100. A truthful database currently holds ${rows.length}; it grows as Search Console queries and tool exports arrive (add them to \`SEEDS\`/\`OVERRIDES\`).`,
  '',
  '| # | Keyword | Country | Intent | Score | Target page | Action | Data |',
  '|---|---|---|---|---|---|---|---|',
  ...rows.slice(0, 100).map((r, n) => `| ${n + 1} | ${r.kw} | ${r.country} | ${r.intent} | ${r.score} | ${r.page} | ${r.action} | ${r.validated ? 'validated' : 'seed'} |`),
  '',
].join('\n')
fs.writeFileSync(path.join(dir, 'top-100-keywords.md'), md)
console.log(`Wrote ${rows.length} keywords → research/europe/keyword-master-database.csv, top-100-keywords.md`)
