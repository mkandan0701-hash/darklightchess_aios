# Initial SEO audit: darklightchess.com (Europe focus)

Date: 2026-12-10 (ISO week 2026-W50) · Method: public page fetches (converted to text) + this repo's lead data. This is the **baseline** report.
Tags: **[M]** measured/observed · **[U]** unavailable (what's needed to get it) · **[E]** estimate.

> **Limit of this audit.** The fetch tool returns page text, not raw HTML. `<head>` data (meta description, canonical, viewport, hreflang, Open Graph, JSON-LD), analytics tags, raw `alt` attributes, the form's endpoint, and Core Web Vitals could **not** be read. They are listed under *Needs a human check* with the exact tool to use. Nothing below is guessed.

## 1. Headline finding
The brief assumed Europe pages did not exist. They do. The site already has country pages, a 14-post blog, a FAQ, a pricing page, explicit AI-crawler access and a sitemap. So the work is **improving and differentiating what exists**, not building `/europe/chess-classes-<country>/` pages. Creating those would duplicate live pages (`/online-chess-classes-uk/` etc.) and risk cannibalisation. The recommended URL pattern is therefore the **existing** one.

Second headline: **no Europe enquiries yet.** In this repo's lead data (15 leads, 2026-10-18 to 2026-11-15) the countries are India 4, UAE 1, Kuwait 1, USA 1, Canada 1, unknown 7 (older leads predate the Country field). **UK/DE/NL/CH/FR/IE: 0.** [M, `scripts/europe-lead-report.js --csv`]. The Europe pages went live around 2026-11-05, so this is a baseline, not a verdict.

## 2. What exists [M]
| Area | Finding |
|---|---|
| robots.txt | 200. `User-agent: *` Allow `/`. Named allow blocks for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot. No Disallow. CCBot unlisted (falls under `*`: allowed). Sitemap declared. **Good for GEO.** |
| Sitemap | `/sitemap.xml` → **404**. Real index at `https://www.darklightchess.com/sitemap-index.xml` (declared in robots) → `sitemap-0.xml`, **54 URLs**. |
| Host consistency | Pages fetched on apex `darklightchess.com`; sitemap/robots point to `www.`. **[U]** whether apex 301s to www and canonicals agree. Check. |
| Country pages | `/online-chess-classes-{uk, germany, netherlands, ireland, europe}/` plus usa, canada, india, australia, uae, qatar, saudi-arabia, kuwait-bahrain-oman. All "Last updated 5 Nov 2026" (Europe set). |
| Blog | 14 posts. UK-specific: cost-in-the-uk, ecf-ratings-explained, uk-chess-challenge guide. No Germany/NL/FR/CH/IE-specific posts. |
| FAQ page | 26 Q&As incl. time-zone questions (UK, Central Europe). |
| Pricing | `/pricing/` exists. Lessons "from ₹1,000/hour", about £9 / €10 shown as indicative. |
| Coaches | FIDE profile links for the two founders on `/about/` (verifiable). Coach achievements stated on pages. |
| Testimonials | Homepage: 3 (Fatima A. UAE, Raj Patel London, Preeti Sharma Delhi). Only the UK page carries a Europe testimonial. **Authorisation unverified.** |
| Conversion | Same long form on every page. WhatsApp links (+91 83001 55259) on pages and floating button. Honeypot field present. Consent checkbox present. "We'll get back to you within 24 hours." |
| Enquiry field "How did you hear" | Includes "ChatGPT or another AI assistant". Already in lead notes. |

## 3. Issues and opportunities (ranked)

| # | Issue | Evidence | Impact | Effort | Draft/Action |
|---|---|---|---|---|---|
| 1 | **Country pages are templated.** Identical paragraphs across UK/DE/NL/IE/Europe: class-booking paragraph, "online academy vs local club vs marketplace tutor" table, price lines, free-assessment text, the coach sentence, form. Germany and Netherlands share the same sample time table. Ireland re-uses the UK table. | Page comparison [M] | High: thin-duplicate risk, weak local differentiation | Med | Differentiate per `content/europe/landing-pages/` recommendations. Don't add pages. |
| 2 | **`/online-chess-classes-europe/` is incoherent.** Breadcrumb and FAQ heading say "Switzerland", H1 says "Europe", and it covers CH/BE/NO in 1–2 sentences each. | Page text [M] | High: serves neither Switzerland nor Europe queries | Low–Med | Either make it a true Europe hub, or split a real `/online-chess-classes-switzerland/` once there's evidence. See §5. |
| 3 | Germany/NL/Ireland/Europe have **no testimonial**; only UK has one. | [M] | Med | Low (needs real, authorised testimonials) | Request from real parents. No fabrication. |
| 4 | **No France page** (Tier 1) and none for Sweden/Belgium/Norway/Italy/Spain/Austria/Denmark/Finland. | Sitemap [M] | Med | Med | Evidence-gate each new page. Not before market research shows demand. |
| 5 | Blog is UK/US/Canada-centred. No Germany, Netherlands, Switzerland, France, Ireland-specific guidance (rating systems: DWZ, KNSB, ICU, Swiss federation; costs; tournaments). | Sitemap [M] | Med | Med | Content calendar. |
| 6 | Blog posts have **no named author** (byline = academy) and the one read has no "updated" date. Weak E-E-A-T and GEO signal. | Blog UK cost post [M] | Med | Low | Add coach author + Person schema + updated dates. |
| 7 | Price shown in ₹ with rounded £/€ approximations; Swiss/Norway figures are approximations too. Parents may find this unclear. | [M] | Low–Med | Low | Consider clear "from £/€ per hour" with date of conversion. Decision for owner. |
| 8 | Stats inconsistent: Home "70+ active students / 25+ coaches / 30+ countries / 80+ clients", About "500+ taught to date; 70+ active". | [M] | Low | Low | Align wording. Unsupported-claim risk (see §6). |
| 9 | Floating/form WhatsApp prefilled text exists. Phone is Indian-format only. | [M] | Low | Low | Fine. Consider time-zone-aware "when to call". |
| 10 | Form is long (15 fields, 7 required) vs the brief's 6-field spec. Time zone/mode/course are valuable but add friction. | [M] | Med | Low | A/B only with a tracking baseline. Don't change blindly. |
| 11 | Home page text ends with "Loading…". Might be a JS-rendered section. | [M] | Unknown | Low | Verify in browser/`view-source`. |
| 12 | Brand/entity: social icons have no visible text. | [M] | Low | Low | Ensure accessible labels. |

## 4. Needs a human check [U]
Run these, then save the exports in `data/seo/` for the weekly report:
| Item | How |
|---|---|
| Meta description, canonical, viewport, hreflang, OG tags, `<title>` | `view-source:` on 6 key pages, or Screaming Frog (free ≤500 URLs) |
| JSON-LD present? Which types? Valid? | Google Rich Results Test + validator.schema.org on home, one country page, one blog post, FAQ |
| GA4 / GTM tag presence and consent behaviour | View source, GA4 DebugView, Tag Assistant |
| Search Console property, coverage, sitemap submitted (the 404 `/sitemap.xml` should not be what's submitted) | GSC → Sitemaps; export Performance (queries/pages/countries) |
| Core Web Vitals / mobile | PageSpeed Insights (mobile) for home + `/online-chess-classes-uk/`; GSC CWV report |
| Apex ↔ www canonicalisation | `curl -I https://darklightchess.com/` |
| Form endpoint and success tracking | Browser dev tools → Network. Should POST to the dashboard's `lead-capture` webhook. Confirm a thank-you event exists |
| hreflang need | Only if language/region variants are added. Probably not needed for English-only pages |

## 5. Country pages: recommendation summary
(Full detail goes in `content/europe/landing-pages/` once drafted. Pending: market research confirms demand.)

| Country | Existing page | Verdict |
|---|---|---|
| UK | `/online-chess-classes-uk/` (best) | Keep. Strengthen: add more UK-specific proof (real UK parent testimonials, ECF/Chess Challenge/London Junior detail already present), add Scotland/Wales detail. Link from the cost + ECF posts. |
| Germany | exists | Differentiate: DWZ/DSB, school/holiday calendars, German-language-speaking parents' needs, real Tamil-community angle (the Erlangen & Herzogenaurach Tamil Sangam partnership is **claimed on page; verify before reusing**). Replace shared time table. |
| Netherlands | exists | Thinnest local content. Differentiate: KNSB/club structure detail, Dutch school day, Expat/Indian community context. |
| Ireland | exists | Re-uses UK time table. Differentiate: ICU events/ratings, school calendar, Northern Ireland routing. |
| Switzerland | none (under `/europe/`) | Decide after demand evidence. Don't dilute the Europe hub. |
| France | none | Evidence-gate (check GSC + market research). |
| Tier 2 | none | No new pages now. Mention inside a corrected Europe hub; revisit monthly. |

## 6. Claims to verify before further promotion [M, unverified]
Treat as the owner's to substantiate. This audit can't confirm them: "30+ countries", "25+ coaches", "500+ taught", "FIDE-rated coaches & certified trainers", the Erlangen/Herzogenaurach Tamil Sangam partnership, "Institutions we've partnered with", "Olympiad in Greece 2021" and "Asian silver medalist" coach claims (FIDE profile pages exist for founders; verify the others), and the three homepage testimonials' permission.

## 7. Tracking gap (conversion)
- Lead `notes` already carry Country, Time zone, Age group, Experience, Heard via, Page, Landing and UTM, which is enough to build country/page/AI-referral reporting *today* via `scripts/europe-lead-report.js`. They are parsed from free text, so brittle. Recommended follow-up (needs approval, touches schema + webhook): structured `country`, `child_age_group`, `landing_page`, `utm_source` columns.
- "Qualified enquiry" is defined in the weekly template. Duplicates and invalid contacts are excluded automatically.
- Demo attendance and enrolment need staff to keep lead `status` updated in the dashboard (the schedule-demo route writes `'Demo Scheduled'`, which the funnel doesn't count. See CLAUDE.md §9). Fixing that is out of scope here but affects the funnel report.

## 8. Next steps
1. Owner runs the §4 checks and drops GSC exports into `data/seo/`.
2. `/europe-chess-growth country-research` → `research/europe/country-market-analysis.md`.
3. `/europe-chess-growth keyword-research` (seed list is built; volumes need a tool export).
4. Draft differentiated country-page changes (UK first), for approval.
