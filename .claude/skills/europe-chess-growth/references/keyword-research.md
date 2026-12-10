# Keyword research

## Categories
A. Direct purchase (online chess classes/coaching/tutor for kids + country/city).
B. Indian diaspora (Indian/NRI/expat kids, Indian coach, families in <country>).
C. Country/city clusters for all 14 countries (Tier 1: UK, DE, NL, CH, FR, IE; Tier 2: SE, BE, NO, IT, ES, AT, DK, FI). Local-language variants only where evidence supports them.
D. Informational (age to start, brain development, classes per week, beginners, rating, online effectiveness, tournaments).
E. Long-tail (commercial/transactional/local/parent/online/diaspora intent).

The examples in the brief are **seeds**. Discover real variants from autocomplete, related searches, PAA, GSC queries (`data/seo/`), competitor pages and lead notes. Validate before scoring.

## Data sources and honesty
- Search volume / difficulty: only from a tool or export the user provides (GSC impressions are real but are *Darklight's* demand, not market volume; Google Keyword Planner, Ahrefs, Semrush CSVs). Otherwise `unavailable`.
- "Competition" may be qualitative (observed SERP: who ranks: directories, big platforms, local clubs, weak pages), recorded as an observation.
- Never estimate numeric volumes from intuition.

## Scoring (1–100)
| Factor | Max | Notes |
|---|---|---|
| Search intent | 25 | transactional 21–25, commercial 15–20, local-service 15–20, informational 5–12 |
| Relevance to Darklight | 25 | online + children + diaspora/coaching match |
| Ranking opportunity | 20 | weak SERP/low authority competitors high. Unknown → score 10 and say "unvalidated" |
| Conversion potential | 20 | parent decision-maker, ready to book a demo |
| Geographic relevance | 10 | target country/city, English or evidenced local language |
Record the sub-scores in the notes column or a companion file. Priority Score = the sum.

## CSV schema (exact)
`Keyword,Country,Language,Search Volume,Difficulty,Intent,Competition,Priority Score,Target Page,Recommended Action`
Use `unavailable` for unknown Search Volume/Difficulty. Quote fields containing commas. Dedupe on (Keyword, Country, Language).

## Re-runs
On repeat runs: load the existing CSV, only add new keywords, update values where fresh data exists (add a note with date), retire none silently. Report additions/changes.

## top-100-keywords.md
Top 100 by Priority Score with target page, action, and a data-quality flag (validated / seed).
