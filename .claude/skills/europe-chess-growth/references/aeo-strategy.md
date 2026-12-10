# AEO strategy: answer engine optimisation

Goal: be the clear, quotable answer to parents' questions.

## Question sources (record the source for every question)
Google People Also Ask and autocomplete, related searches, Reddit (r/chess, r/parenting, r/ukparents, expat/NRI subreddits), Mumsnet and other parent forums, chess communities (chess.com/lichess forums), Quora-style Q&A. Log the question, source, country, date seen.
If a source can't be accessed with the tools available, say so. Don't invent "People Also Ask" lists.

## FAQ database
Store in `content/europe/faq/faq-database.md` (or CSV): Question | Country relevance | Source | Intent | Answer (draft) | Target page | Status. Cover the informational set: right age to start, brain-development evidence (cite studies honestly, including mixed evidence), classes per week, beginner path, improving rating, effectiveness of online coaching, tournament prep, how to choose a coach, time zones, cost expectations.

## Writing pattern
- Question as heading (H2/H3). Direct answer in the first 40–60 words, then depth: reasoning, steps, caveats, example.
- Claims about benefits must be supportable. Cite research accurately. Avoid "proven to raise IQ".
- Author byline with a real coach profile (Person) and a last-updated date.
- Internal links to the relevant course, country page and demo CTA.

## Structured data (only if the content is on the page)
Organization, EducationalOrganization, WebSite, BreadcrumbList, Article, Person, Course (only for real, defined courses), FAQPage (only for visible Q&A). Validate with Google's Rich Results Test / Schema validator. FAQ rich results are not guaranteed and Google restricts them. Treat FAQ markup as clarity, not a ranking lever.

## Output
`research/europe/aeo-opportunities.md`: question clusters, current coverage on the site, gaps, priority, target page.
