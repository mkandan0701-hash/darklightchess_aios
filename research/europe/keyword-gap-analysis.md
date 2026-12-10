# Keyword gap analysis (baseline, 2026-12-10)

**What this can and can't say.** A true gap analysis (competitor ranks, Darklight doesn't) needs ranking data from Search Console + a competitor tool. Neither is available yet, so the **competitor side is unavailable**. What *is* measurable now is the **coverage gap**: seed keyword clusters vs what Darklight's 54 sitemap URLs actually target.

## Coverage map [M: from sitemap + page reads]
| Cluster | Covered by | Gap |
|---|---|---|
| UK commercial ("online chess classes for kids UK") | `/online-chess-classes-uk/` (strong) | Diaspora framing, Scotland/Wales, parent-proof (real UK testimonials beyond one) |
| UK informational | Posts: cost-in-uk, ecf-ratings, uk-chess-challenge | Author/updated date. Link from UK page (the page links "Guides"). |
| Germany commercial | `/online-chess-classes-germany/` (templated) | Unique local content, DWZ explainer post, testimonial |
| Netherlands commercial | `/online-chess-classes-netherlands/` (thinnest) | Same |
| Ireland commercial | `/online-chess-classes-ireland/` | ICU explainer post, own time table (currently identical to UK) |
| Switzerland | Inside `/online-chess-classes-europe/` (mislabelled) | Hub/page decision. Cost post for CH. |
| France | **none** | Evidence-gate; local-language question |
| Belgium, Norway | 1–2 sentences in Europe hub | Mention only |
| Sweden, Italy, Spain, Austria, Denmark, Finland | **none** | Mention only; revisit with GSC data |
| Diaspora ("Indian/NRI kids", "Indian chess coach in <country>") | **no page or post targets it explicitly** (the country pages are generic English) | **Largest content gap.** The brief's core audience. Needs a hub/guide + diaspora sections on country pages (claims must be verifiable) |
| Informational: how many classes/week; brain development; tournament prep abroad; improving a child's rating | Partial (age to start; online effectiveness; choose coach; private vs group) | New posts, listed in the 30-day calendar |
| Non-UK cost posts (DE, NL, CH, IE, FR) | UK, US, Canada exist | Cost posts per Tier 1 country, written with local sourcing |
| Rating-system explainers | ECF (UK), US Chess, CFC | DWZ (DE), KNSB (NL), ICU (IE), Swiss federation, FFE (FR) |

## Competitor-side gap (unavailable → how to get it)
1. Export each competitor's top organic keywords and pages (Ahrefs/Semrush "Organic keywords", filter country UK/DE/NL/CH/FR/IE).
2. Join to `keyword-master-database.csv` on keyword. Rows where a competitor ranks ≤10 and Darklight doesn't appear in the GSC query export are the real gaps.
3. Inspect the ranking competitor page manually: look for weak content (thin, outdated, no local specifics) and record the *angle* only. Never copy text.

## Immediate hypotheses to test (not conclusions)
- H1: diaspora-specific queries ("Indian chess coach in <country>") have less academy competition than generic ones (observed in one limited search).
- H2: non-UK countries lag because their pages are templated/thin.
- H3: informational queries about local rating systems (DWZ, KNSB, ICU) are easier wins than commercial queries and feed the country pages.
