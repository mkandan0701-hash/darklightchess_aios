# Country market analysis: Europe (baseline, 2026-12-10)

**Status: partial, by design.** A first-pass web search could not return census-level figures for most countries, and no keyword-tool data has been supplied. Nothing here is estimated. Every cell is either *sourced* (link), *observed* (what was seen, with limits) or **unavailable** (with the exact source that would fill it). Fill the gaps with `/europe-chess-growth country-research` once the sources below are opened. Don't backfill from memory.

## 1. Where to get the missing numbers (primary sources)
| Metric | Source |
|---|---|
| Overseas Indians (NRIs + PIOs) by country | India MEA, "Population of Overseas Indians": https://www.mea.gov.in/population-of-overseas-indians.htm (annual table; the page returned a spreadsheet link only) |
| UK: Indian-born / Indian ethnic group | ONS Census 2021 (England & Wales), NRS (Scotland), NISRA (N. Ireland) |
| Germany | Destatis (Ausländerstatistik / Mikrozensus, people with Indian citizenship or migration background) |
| Netherlands | CBS StatLine (population by migration background: India) |
| Switzerland | FSO/BFS (permanent resident foreign population by nationality) |
| France | INSEE (immigrants by country of birth) |
| Ireland | CSO Census 2022 (Indian nationality/ethnicity) |
| Tier 2 | SCB (SE), Statbel (BE), SSB (NO), ISTAT (IT), INE (ES), Statistik Austria, Statistics Denmark, Statistics Finland |
| Search demand | Google Search Console (own queries), Keyword Planner, Ahrefs/Semrush export |
| Competitor traffic/backlinks | Ahrefs/Semrush/Similarweb (paid) |

## 2. What was found
- **UK** has the largest Indian-origin population in Europe. Two sources disagree because they count different things: ~896,000 (people **born in India**, Eurostat 2021 per a secondary source) vs ~1,451,862 (2.3% of the population, a broader ethnic-group measure). Use ONS directly before quoting either. Secondary summary: the UK holds roughly three-quarters of the Indian-origin population of Europe (secondary source, unverified).
- **Italy** is described as having the third-largest Indian population in continental Europe (secondary source, unverified).
- Germany, Netherlands, Switzerland, France, Ireland: **no figures retrieved.**
- Caution: MEA "overseas Indians" (NRI + PIO) and national "born in India/nationality" are different definitions. Never mix them in one table.
- Sources seen: MEA population page above; ICMPD infographic on overseas Indians in the EU (https://www.icmpd.org/content/download/47923/file/Infographic%20-%20Data%20on%20overseas%20Indians%20in%20the%20EU.pdf, not yet read in full); Cambridge "India–EU people mobility" chapter.

## 3. Per-country table
Columns: Indian-origin population · Chess-coaching demand · Online competitors observed · Search demand · Parent behaviour. "Observed" = a limited, single web search on 2026-12-10, so a **sample, not a census** of competitors.

| Tier | Country | Indian-origin pop. | Competitors observed | Search demand | Existing Darklight page | Priority signal |
|---|---|---|---|---|---|---|
| 1 | United Kingdom | large (see §2, conflicting) | UK Junior Chess Academy (ECF-linked), Kingdom of Chess (India-based, UK list pages), Royal Chess Coaching Academy, Kaabil Kids, Superior Chess Academy, Brainstrong, marketplaces (Findtutors, Tutorful, Lichess coaches) | **unavailable** | Yes, strongest | Highest. Real existing UK content and testimonial. |
| 1 | Germany | unavailable | Individual coaches on Lichess/Preply/Apprentus/Fiverr (rates seen ~€15–50/h), Brainstrong (lists German students) | **unavailable** | Yes, templated | High, differentiate. |
| 1 | Netherlands | unavailable | Individual tutors on Apprentus/Lichess (English-taught kids' classes seen), Magnus Chess Academy (not location-specific) | **unavailable** | Yes, thinnest | Medium–High, differentiate. |
| 1 | Switzerland | unavailable | Lausanne-area individual tutor listing (English), Chess4Kids Switzerland (dated mention, unverified current) | **unavailable** | Only inside Europe hub | Medium. Decide after GSC evidence. |
| 1 | France | unavailable | Not researched (only English-language search done) | **unavailable** | None | Evidence-gate. |
| 1 | Ireland | unavailable | Not researched | **unavailable** | Yes | Medium. Differentiate. |
| 2 | Sweden, Belgium, Norway, Italy, Spain, Austria, Denmark, Finland | unavailable (Italy: "third largest" claim unverified) | Not researched | **unavailable** | Belgium/Norway get 1–2 sentences on the Europe page | Mention only. No new pages now. |

### What can be said confidently (and what can't)
- The competitive landscape in the observed sample is **marketplace-heavy** (individual tutors) plus **India-based academies** advertising UK/US students. No academy positioned specifically for *Indian-origin families in Europe* was seen in this limited search. This is an **observation, not evidence of a gap**; test with proper SERP checks and a tool export.
- Parent purchasing behaviour, local-language demand and local chess-academy density were **not researched** (no reliable source gathered). Marked unavailable.
- Time-zone fit is a real, checkable advantage: Germany/NL/CH/FR are 3.5–4.5 hours behind India depending on DST, UK 4.5–5.5 hours, so evening European slots map to early-morning/late-evening India coach availability. The site already publishes sample slots.

## 4. Next research actions
1. Open the MEA table and each national statistics source above and fill §3 "Indian-origin pop." with the **definition stated per figure**.
2. Pull 3 months of Search Console country data (needs exports in `data/seo/`) to see where impressions already come from. This is the best demand signal available for free.
3. Run proper SERP checks for the top 20 keywords per Tier 1 country (incognito, country-set), logging who ranks.
4. Repeat competitor sampling in German/Dutch/French only if local-language pages are considered.
