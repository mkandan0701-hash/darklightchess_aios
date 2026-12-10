# Weekly SOP (`full-weekly-cycle`)

First: read the latest `reports/europe/weekly/*.md` and note last week's "Next week's action plan". Run `node scripts/seo-csv-summary.js` and `node scripts/europe-lead-report.js`. Skip any step whose inputs haven't changed, and say so. Don't repeat research already logged.

The skill runs the whole cycle in one invocation (one session). The day labels are the logical order and the cadence a human or schedule follows when the days are split across sessions. The user may invoke individual modes on each day.

## Monday: discover
1. Keyword ranking opportunities (GSC queries at positions ~8–30, high impressions, low CTR).
2. Search Console review (clicks, impressions, CTR, position; by country/page).
3. New keywords → append to the master CSV.
4. New competitor pages (re-check the competitor list; note only what changed).
5. Country-wise traffic.
6. New AEO questions (log with source).
7. Test a rotating subset of the GEO query panel; log observations.
8. Content gaps.
9. Generate the weekly content plan.
10. Prioritise website improvements (impact × effort, max 5).

## Tuesday
Draft and optimise one SEO article. Improve one landing page (draft diff for approval).

## Wednesday
Draft another SEO article. Update FAQ content. Propose internal links (source page → target page, anchor text).

## Thursday
Backlink research (append to `backlink-prospects.csv`). Personalised outreach drafts (never sent by the skill). Community partnership ideas.

## Friday
AEO/GEO review. Technical SEO re-check (robots, sitemap, canonicals, broken links, CWV from exports). Structured-data updates (drafts, validated).

## Saturday
Analytics + conversion review (`europe-lead-report`). Country comparison. Generate `reports/europe/weekly/YYYY-Www.md` from the template. Set next week's priorities.

## Monthly (first Saturday of the month)
Roll up four weeks into `reports/europe/monthly/YYYY-MM.md`. Compare to the previous month and baseline. Re-score keywords. Review which countries justify (or don't) a dedicated page.

## Approval gate
Anything public-facing (pages, schema, meta, articles, outreach) is left in `content/europe/` with status `needs-approval`. Only the user publishes.

## Scheduling
Default (recommended): **run it locally** each Monday. The cycle needs `.env.local` (Supabase) and the gitignored `data/` exports, which cloud runs can't see.
1. Friday/Sunday: export Search Console (Queries, Pages, Countries, last 28 days) and GA4 (country, landing page, source) as CSV into `data/seo/`.
2. Monday: open Claude Code in this repo and run `/europe-chess-growth full-weekly-cycle`.
3. Review drafts in `content/europe/` and the report in `reports/europe/weekly/`; approve or amend.
Optional reminders: `/loop 7d /europe-chess-growth weekly-report` (while a session is open), or `/schedule` a weekly cloud routine for the **public-web-only** steps (competitor/page checks, GEO panel, content briefs). A cloud run can't read `data/` or Supabase, so its report must mark metrics unavailable.
Individual modes can be run on their SOP day (e.g. `/europe-chess-growth content-planning` on Tuesday).

## Closing
End with: completed / pending / blockers.
