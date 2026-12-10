# GEO strategy: generative engine optimisation

Goal: make Darklight easy for AI search (ChatGPT search, Google AI Overviews / AI Mode, Perplexity, Copilot) to understand, trust and cite.

## Levers (all must be genuine)
1. Consistent brand identity: name, description, address/region served, contact, social profiles, identical across site, Google Business-style profiles and directories.
2. Detailed About page and coach bios with verifiable qualifications (titles, ratings, federation profile links). Never invent credentials.
3. Clear course pages: level, age, format, class length, schedule, price or "how pricing works".
4. Original educational content that is worth citing: original resources, curricula, progress frameworks, data from the academy's own (aggregate, anonymised) experience.
5. Real parent testimonials with permission. No fake reviews or manufactured mentions.
6. Third-party mentions earned legitimately (community sites, chess associations, parenting publications). See backlink prospects.
7. Crawlability: AI crawlers (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, etc.) should not be blocked by robots.txt if visibility is wanted. Record the current state in the audit. It's the owner's decision.
8. Structured data and plain, descriptive headings, short answer paragraphs.

## Measuring (no private rankings exist)
- Documented query panel in `research/europe/geo-strategy.md`: a fixed list of ~15 queries (e.g. "best online chess academy for Indian kids in Europe", "online chess coaching for children in Germany", "where can NRI parents find online chess classes", "which online chess academy teaches children in the UK", "how can children learn chess online with an Indian coach").
- Each week test a rotating subset in the AI tools available. Record date, tool, query, whether Darklight appeared, who did, which sources were cited. Mark outcomes as **Measured observations** (single-run, non-deterministic, location-dependent). Don't generalise them to "rankings".
- Referral analytics: GA4 sessions from chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com. The lead `notes` already capture `UTM` and `Heard via` (e.g. `chatgpt.com`, "ChatGPT or another AI assistant"). `scripts/europe-lead-report.js` counts these.

## Output
`research/europe/geo-strategy.md`: current-state findings, gaps, action list, query panel, observation log (append, don't overwrite).
