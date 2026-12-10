# Draft: fix `/online-chess-classes-europe/` (Option A: true Europe hub)

Status: `needs-approval`. Not published. The live site is a separate project; apply these in its repo.

## Problem (observed 2026-12-10)
H1 says "Europe"; breadcrumb and FAQ heading say "Switzerland"; the page has sections for Switzerland, Belgium and Norway of 1–2 sentences each; no testimonial.

## Changes
| Element | Current | Proposed |
|---|---|---|
| Breadcrumb | Switzerland | Europe |
| FAQ heading | "Questions From Families in Switzerland" | "Questions From Families Across Europe" |
| Cost heading | "…for families in Switzerland?" | "How much do online chess lessons cost for families in Europe?" (keep CHF/NOK figures as indicative, dated) |
| Title | Online Chess Classes for Kids in Europe | Online Chess Classes for Kids in Europe, in English, From Indian Coaches |
| Meta description (≤155) | unknown | "Live online chess classes in English for children across Europe, with evening slots for CET and GMT families. Free assessment. Levels from beginner to master." |
| H1 | Online Chess Classes for Kids Across Europe | keep |
| Country links | none | A "Choose your country" block linking UK, Germany, Netherlands, Ireland pages with one sentence each of what is specific there |
| Switzerland/Belgium/Norway | 1–2 sentences | Keep short; add France, Sweden etc. only as a line "Families in other European countries: same live online classes, same time-zone logic" (no thin per-country sections) |
| New FAQs | n/a | Add the 3 below |

## New FAQs (answers 40–60 words; facts marked [VERIFY] must be confirmed by the academy)
1. **Where can Indian families in Europe find online chess classes?** Darklight Chess Academy teaches children live online, in English, from India-based coaches, with class slots in European evenings and weekends. Families in the UK, Germany, the Netherlands, Ireland, Switzerland and elsewhere in Europe can book a free assessment to find the right level. [VERIFY countries actually served]
2. **Will my child learn with an Indian coach?** Classes are taught by the academy's coaches based in India [VERIFY]. Coach profiles with FIDE links are on the coaches page, so you can check credentials before booking.
3. **What time are classes in Europe?** Europe is roughly 3.5 to 5.5 hours behind India depending on country and daylight saving, so evening and weekend slots work best. The class timings page lists current slots. Exact times are confirmed after the free assessment. [VERIFY wording against /class-timings/]

## Schema
`BreadcrumbList` (Home › Online chess classes › Europe), `FAQPage` for the visible Q&As (no guarantee of rich results). Keep the site-wide `EducationalOrganization` block.

## Acceptance checks
- [ ] No page text still says "Switzerland" where "Europe" is meant.
- [ ] Country links resolve. Canonical points to this URL.
- [ ] Schema validates (Rich Results Test).
- [ ] Mobile layout checked; form unchanged.
