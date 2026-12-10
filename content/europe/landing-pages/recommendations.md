# Country landing pages: recommendations (DRAFT, needs approval)

Status: `needs-approval`. Nothing here is published. The live site is a separate project.
Based on `reports/europe/initial-seo-audit.md` (2026-12-10).

## Decision: do NOT create `/europe/chess-classes-<country>/` pages
The site already has `/online-chess-classes-{uk,germany,netherlands,ireland,europe}/`. New `/europe/...` URLs would duplicate them (cannibalisation, split links). **Improve the existing URLs.** Keep one canonical per country.

## Rules for any change
Unique local value per page; real testimonials only with written permission; real coach credentials; every claim verifiable; JSON-LD only for visible content.

## Shared problem to fix first
Identical blocks across all five pages: class-booking paragraph; "online academy vs local club vs marketplace tutor" table; free-assessment text; price lines; coach sentence; the sample time tables (DE = NL; IE = UK). Keep one shared, short "how it works" block, and give each page 3–5 sections that exist **only** for that country.

## Per page
### UK (`/online-chess-classes-uk/`): strengthen
Already best. Add: (1) a section for Indian-origin families (what's different about learning with an Indian coach: pace, discipline, bilingual options. Only claims the academy can back); (2) Scotland/Wales detail (federations named already, expand with links); (3) more real UK parent quotes; (4) link to the three UK posts; (5) update date when edited.
Schema: `EducationalOrganization`/`Organization` (site-wide), `BreadcrumbList`, `FAQPage` (the 3 visible Qs), `Course` only if programme fields are visible.

### Germany (`/online-chess-classes-germany/`): differentiate
Replace the shared time table with a Germany-specific one (CET/CEST, school-day end times, Saturday morning). Add: DWZ/DSB explained in plain English for a parent (own explainer post, link to it); German school-holiday calendar impact; how English-language coaching sits alongside a local Verein; Indian-community angle (the Tamil Sangam partnership is **claimed on the page**. Publish proof or remove). Add a real testimonial.

### Netherlands (`/online-chess-classes-netherlands/`): differentiate (thinnest)
Add: KNSB club/competition structure for juniors; international-school context (many Indian families are on expat/skilled-migrant contracts; avoid generalisations without source); Dutch school hours; own time table; a testimonial.

### Ireland (`/online-chess-classes-ireland/`): differentiate
Own time table (currently the UK's). ICU junior events/ratings detail; school-year dates; Northern Ireland routing note retained.

### `/online-chess-classes-europe/`: fix incoherence
Breadcrumb/FAQ say "Switzerland", H1 says "Europe". Choose one:
- **A (recommended now):** make it a true **Europe hub**: rename breadcrumb + FAQ heading to Europe; link out to UK/DE/NL/IE; keep short per-country notes for CH/BE/NO/FR etc.; add the diaspora FAQ ("Where can NRI parents find online chess classes?").
- **B (later, evidence-gated):** split `/online-chess-classes-switzerland/` only when GSC shows Swiss impressions or enquiries arrive.

### France, Sweden, Belgium, Norway, Italy, Spain, Austria, Denmark, Finland: **not yet**
No page until (a) GSC/lead data shows demand or (b) market research shows an under-served audience, **and** we can write something locally specific. Revisit monthly.

## Conversion fixes (all pages)
Form is long (15 fields, 7 required). Don't change it blindly: first get a baseline conversion rate by page (GA4 event on form submit + lead report). Consider an A/B of a short form (parent name, email, WhatsApp, child age group, country, experience) with the rest asked at demo scheduling. Time-zone helper ("Evening in <city> = X in India") on country pages.

## Draft JSON-LD skeleton (site-wide; fill from real facts, validate before use)
```json
{
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "Organization"],
  "name": "Darklight Chess Academy",
  "url": "https://www.darklightchess.com/",
  "description": "<one factual sentence, same wording as the About page>",
  "areaServed": ["GB", "DE", "NL", "IE", "CH"],
  "sameAs": ["<official Instagram>", "<Facebook>", "<YouTube>", "<LinkedIn>"],
  "contactPoint": [{ "@type": "ContactPoint", "contactType": "customer support", "email": "<public email>", "availableLanguage": ["English"] }],
  "founder": [{ "@type": "Person", "name": "Karuppasamy", "sameAs": "https://ratings.fide.com/profile/45033021" }]
}
```
Do not add `aggregateRating`/`review` markup unless the reviews are real, on-page and from an actual review source.
