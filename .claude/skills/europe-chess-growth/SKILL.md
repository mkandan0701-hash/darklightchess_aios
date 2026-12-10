---
name: europe-chess-growth
description: Weekly SEO + AEO + GEO growth engine for Darklight Chess Academy's Europe market (Indian-origin parents). Use for the Europe initial audit, keyword/country/competitor research, SEO/AEO/GEO optimisation drafts, content planning, the weekly report, or the full Monday–Saturday weekly cycle. Invoke as /europe-chess-growth <mode>.
---

# Europe Chess Growth

Builds a sustainable organic enquiry channel from European Indian-diaspora parents for https://darklightchess.com (online chess coaching for children). The long-term target of 10 qualified enquiries/day is a **goal to measure progress against, never a forecast**.

## Modes

Invoke `/europe-chess-growth <mode>`. With no mode, ask which one.

| Mode | What it does | Reads | Writes |
|---|---|---|---|
| `initial-audit` | Audit the public site (technical SEO, schema, meta, forms, country readiness) | `references/seo-strategy.md` | `reports/europe/initial-seo-audit.md` |
| `country-research` | Market analysis per country (Tier 1 then Tier 2) | — | `research/europe/country-market-analysis.md` |
| `keyword-research` | Discover, validate and score keywords | `references/keyword-research.md`, `templates/keyword-report.md` | `research/europe/keyword-master-database.csv`, `top-100-keywords.md` |
| `competitor-analysis` | ≥10 competitors, keyword gaps | `templates/competitor-report.md` | `research/europe/competitor-analysis.md`, `keyword-gap-analysis.md` |
| `seo-optimization` | On-page fixes + country landing page drafts | `references/seo-strategy.md`, `content-guidelines.md` | `content/europe/landing-pages/*` |
| `aeo-optimization` | Question research, FAQ database, answer-first content | `references/aeo-strategy.md` | `research/europe/aeo-opportunities.md`, `content/europe/faq/*` |
| `geo-optimization` | AI-search visibility strategy, documented query tests | `references/geo-strategy.md` | `research/europe/geo-strategy.md` |
| `content-planning` | Weekly/30-day calendar, briefs | `templates/content-brief.md`, `content-guidelines.md` | `content/europe/blog/*` |
| `weekly-report` | Metrics + comparison + next-week plan | `templates/weekly-report.md` | `reports/europe/weekly/YYYY-Www.md` |
| `full-weekly-cycle` | The whole routine in `references/weekly-sop.md` | all | all of the above as needed |

## Before every run (mandatory)

1. List `reports/europe/weekly/` and `research/europe/`. Read the **latest** weekly report and the files the mode will touch. Do not redo research that is already recorded. Extend it, and say what changed since.
2. Check `data/seo/` for fresh Search Console / GA4 CSV exports and run `node scripts/seo-csv-summary.js`. Run `node scripts/europe-lead-report.js` for enquiry/conversion numbers (needs `.env.local`).
3. State today's date and ISO week in the output.

## Hard rules

- **Never fabricate** search volume, keyword difficulty, traffic, backlinks, demographics, rankings, testimonials, reviews, citations, credentials or AI-search rankings. If a metric can't be obtained, write `unavailable` and name what would supply it (Search Console, Ahrefs/Semrush export, etc.).
- Tag every number in reports **Measured** (from a tool/export you ran or read), **Estimated** (with stated method) or **Unavailable**.
- Seed keywords are `seed, unvalidated` until real data exists. The score and its basis are recorded.
- No doorway pages: a country page is only drafted if it has genuinely local value (time zones/class slots, local chess context, local payment/currency, relevant federations). Otherwise record "not yet" with the reason.
- Never copy competitor content. Never buy links, use PBNs or send mass outreach. Never write fake reviews.
- Schema only for content that is really on the page. FAQ schema is not guaranteed to produce rich results. Don't promise it.
- **Drafts only.** Do not publish, send emails, or edit the live site. darklightchess.com is a separate project (not this repo). Page/schema/meta output goes to `content/europe/` for human approval. Low-risk repetitive work (refreshing reports, keyword logs) may run unattended.
- **Privacy.** Lead data is parents' personal data. Reports contain aggregates only. Never write names, emails or phones into `reports/`, `research/` or `content/`, and never commit `data/`.
- Don't touch dashboard app code (`app/`, `lib/`, `middleware.ts`) from this skill.

## Output conventions

- Reports: Markdown, date-stamped, with a "Changes since last run" section.
- Keyword database columns (exact): `Keyword,Country,Language,Search Volume,Difficulty,Intent,Competition,Priority Score,Target Page,Recommended Action`.
- Backlink prospects: `research/europe/backlink-prospects.csv` with `Website,Country,Relevance,Contact Page,Opportunity,Outreach Status`.
- End every run with: completed, pending, blockers.
