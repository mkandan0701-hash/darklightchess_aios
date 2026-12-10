# SEO strategy (Europe)

## Context
- Site: https://darklightchess.com, a separate project from this repo. Audit via public fetch only unless the user supplies the site repo.
- Audience: Indian-origin parents in Europe, mostly English-language search. Local-language terms matter in DE/NL/FR/IT/ES/SE etc. only where a real, evidenced demand exists.
- Existing lead evidence: the `notes` field on leads records `Country`, `Time zone`, `Landing`, `UTM`, `Heard via`. Use `scripts/europe-lead-report.js` to see which countries/pages actually convert before investing in a country.

## Audit checklist (initial-audit)
Technical: HTTPS, robots.txt, sitemap.xml (+ submitted in GSC?), canonical tags, hreflang need (only if language/region variants exist), 4xx/5xx, redirects, indexability, JS-rendered content visible in raw HTML, Core Web Vitals (Measured only from PageSpeed/CrUX/GSC; otherwise Unavailable), mobile viewport/tap targets.
On-page: title (≤~60 chars) and meta description (≤~155) uniqueness, one H1, heading hierarchy, image alt, internal links with descriptive anchors, thin/duplicate pages.
Schema: what exists (Organization, EducationalOrganization, Course, Person, BreadcrumbList, WebSite, FAQPage); validate; flag anything unsupported by on-page content.
Conversion: demo CTA above the fold, form fields (parent name, email, WhatsApp, child age, country, experience), WhatsApp link, time-zone handling, thank-you page/event for tracking, spam protection.
Tracking: GA4/GSC presence (check page source for tags; verification of GSC itself is Unavailable).
Country readiness: existing `/europe/...` pages, country mentions, time-zone-friendly slots, currency/pricing display.

## Country landing pages
URL pattern `/europe/chess-classes-<country>/`. Build only if the page can carry unique value:
1. Local time zones and concrete class slots that suit them (after-school/evening CET/GMT).
2. Local chess context (national federation, junior ratings/tournaments that online students can enter, school chess culture), cited.
3. Diaspora-specific angle (Indian coaching style, language options, community) without unverifiable claims.
4. Real FAQs from research, not templated.
5. Authorised testimonials and real coach credentials only.
Prioritise by (a) evidence of demand, (b) existing enquiries from that country, (c) competitor weakness. Tier 1: UK, DE, NL, CH, FR, IE.

## On-page rules
Intent-matched H1; keyword once in title/H1/first 100 words naturally; no stuffing; descriptive internal links between country pages, course pages, FAQ and blog; one primary CTA (free demo). Image alt describes the image.

## Measurement
GSC CSVs in `data/seo/` (Performance by query/page/country). Track clicks, impressions, CTR, avg position, by country and page. Compare to last week, last month, and the baseline (first report).
