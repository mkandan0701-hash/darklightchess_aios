# GEO strategy: Darklight Chess Academy (baseline, 2026-12-10)

## 1. Current state [M, from the audit]
Strong already:
- robots.txt explicitly **allows** OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Googlebot, Bingbot, Applebot. Nothing blocks AI crawlers.
- Verifiable founder FIDE profile links on `/about/`.
- Country pages are question-led with short answers, "Last updated" dates (UK, DE, NL, IE, Europe), sources cited in the UK cost post (Findtutors, Tutorful, Lichess, ECF).
- Lead form includes "ChatGPT or another AI assistant" as a source, and 2/3 AI-attributed leads exist (none European yet).

Gaps (priority order):
1. **Entity consistency.** Stats differ across pages (home "80+ clients / 70+ active / 25+ coaches / 30+ countries" vs about "500+ taught, 70+ active"). Pick one set, date it, and make it verifiable. AI engines and users both penalise contradictions.
2. **Authors.** Blog byline is the academy. Add named coach authors with Person schema + FIDE links.
3. **Templated country pages** give AI models nothing country-specific to quote. See `content/europe/landing-pages/recommendations.md`.
4. **Third-party corroboration is unknown.** No external mentions were checked. Needs a manual brand search (see §4).
5. **Structured data unknown.** JSON-LD not readable by the fetch tool. Check with the Rich Results Test.
6. **Diaspora framing absent.** The queries that match the brief's audience have no dedicated page.
7. Claims that can't be verified from outside (Tamil Sangam partnership, "institutions partnered", "Olympiad 2021") should have a public proof page or be removed from AI-quotable text.

## 2. Actions (all genuine; nothing manufactured)
| Action | Owner | Status |
|---|---|---|
| Single canonical fact sheet page (founders, coaches with FIDE IDs, founded, locations, formats, prices, countries served, last updated) | owner | draft in `content/europe/` (to write) |
| Named coach bylines + Person schema | owner | pending |
| Per-country unique sections (rating systems, tournaments, school calendar, time zones) | content | pending |
| Original resources worth citing: e.g. a "which rating system applies to my child" explainer by country; anonymised, aggregate student-progress data **only if real and permissioned** | content | pending |
| Real parent testimonials with written permission, for Europe-based families | owner | pending, **cannot be fabricated** |
| Earned mentions: Indian associations, Tamil sangams, expat/parenting sites, chess federations' junior pages | outreach | prospects in `backlink-prospects.csv` |
| Keep robots.txt allowing AI crawlers | owner | already true |

## 3. Query panel (fixed, run weekly on a rotating subset of 5)
1. best online chess academy for Indian kids in Europe
2. best online chess coaching for children in Germany
3. where can NRI parents find online chess classes
4. which online chess academy teaches children in the UK
5. how can children learn chess online with an Indian coach
6. online chess classes in English for kids in the Netherlands
7. chess lessons for children in Ireland online
8. how do I get my child a chess rating in the UK (ECF)
9. what age should a child start chess lessons
10. how much do online chess lessons cost in the UK
11. Darklight Chess Academy (brand query: what do AI tools say about us?)
12. is online chess coaching effective for kids
13. online chess classes for kids Switzerland
14. chess coaching for Indian expat children
15. how can children living abroad play chess tournaments

### Observation log (append-only; single-run, location/personalisation-dependent, **not rankings**)
| Date | Tool | Query | Darklight cited? | Who was cited | Sources shown |
|---|---|---|---|---|---|
| (none recorded yet. Run the panel in each tool from a Europe-located session and record here.) | | | | | |

Tools available to this skill can't reliably emulate ChatGPT/Perplexity/AI Overviews in the user's region. Record results only when actually observed, and say which tool and when.

## 4. Brand-mention check (do once, then monthly)
Search the brand name in quotes + "chess" in Google, Bing, and the AI tools. Record: official profiles (Instagram, Facebook, YouTube, LinkedIn: present on site), directory listings (Google Business Profile for Coimbatore branches, Outschool/class directories mentioned in the form), press, forums. Record only what you find.

## 5. Referral analytics
GA4: filter source/medium for chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai. Leads: `node scripts/europe-lead-report.js` counts `UTM`/`Heard via` AI markers.
