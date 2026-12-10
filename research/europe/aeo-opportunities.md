# AEO opportunities (baseline, 2026-12-10)

**Source honesty.** Question lists below come from (a) the brief's seed questions, (b) the questions Darklight's own site already answers (FAQ + country pages), and (c) its own lead form ("How did you hear": Google, **ChatGPT or another AI assistant**, etc.). **Not yet collected:** live People Also Ask, autocomplete, Reddit/forum threads. These need browser/SERP access. Log them in `content/europe/faq/faq-database.md` with source and date when gathered. Don't invent them.

## Evidence that AI answers already matter for Darklight [M]
In the 15 leads on file, 2 carry a `chatgpt.com` UTM and 3 say they heard via "ChatGPT or another AI assistant" (`scripts/europe-lead-report.js --csv`). Small sample, but it's the strongest proof the AI-answer channel is live. None were from Europe.

## What exists on the site
- `/faq/`: 26 Q&As, including time-zone ones ("How far is the UK from India?", "How far is Central Europe from India?"). Good raw material.
- Country pages: 3–5 FAQs each; question-style H2s ("What time are classes for students in Germany?"). Good pattern.
- Blog: 14 posts incl. "what age should a child start chess lessons", "are online chess classes effective", "how to choose an online chess coach", "private vs group".
- Schema: **unknown**, JSON-LD couldn't be read in the audit. Verify before adding.

## Priority question clusters
| Cluster | Questions (seed) | Existing answer | Action |
|---|---|---|---|
| Starting | Right age to start chess? | Blog post | Rewrite lead paragraph to a 40–60 word direct answer; add author + updated date + sources |
| Benefits | Is chess good for children's brain development? | none | Write a balanced, cited post. State where evidence is mixed |
| Frequency | How many chess classes per week? | partial (course pages) | New short post + table by level |
| Beginners | How can beginners learn chess? | beginner pages | Low priority (generic SERP) |
| Progress | How to improve a child's rating? | Partly in rating posts | New post per rating system |
| Online | Is online coaching effective for children? | Blog post | Refresh with evidence |
| Tournaments | Preparing for tournaments; how can children abroad play tournaments? | Tournament page; UK Chess Challenge post | New post "how children living abroad can enter tournaments" with ECF/DWZ/KNSB/ICU specifics |
| Choosing | How to choose a chess coach? | Blog post | Refresh. Add verifiable-credentials checklist |
| Diaspora | Where can NRI parents find online chess classes? Best online chess academy for Indian kids in Europe? Chess classes in English for Indian kids in Germany? | **none** | Hub guide + FAQ on Europe page + country sections (see GEO query panel) |
| Local logistics | What time are classes in <country>? Is there a Tamil option? Can my child join a local club too? | Country pages | Keep; make answers country-specific rather than identical |
| Cost | How much do chess lessons cost in <country>? | UK/US/CA posts | Posts for DE, NL, IE, CH |

## Answer format (apply to every item)
Question as H2/H3 → direct answer in 40–60 words → supporting detail → internal link to the relevant course/country page → CTA. Author byline (real coach), last-updated date, sources.

## Schema recommendations (only where the content is visible on the page)
`Organization` + `EducationalOrganization` (site-wide), `WebSite`, `BreadcrumbList` (all pages), `Article` + `Person` (blog), `Course` (the 5 level pages, only if fields like duration/provider are shown), `FAQPage` (pages with visible Q&A; no guarantee of rich results). Validate every block.

## Measurement
Observe, don't claim: (1) GSC queries phrased as questions; (2) whether Darklight appears for panel queries in AI Overviews/ChatGPT/Perplexity (see `geo-strategy.md`); (3) leads with AI referral markers.
