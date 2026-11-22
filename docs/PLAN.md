# AGI Fans: execution plan

Built from [SPEC.md](SPEC.md). Each milestone ends with the site building, a commit, and a push. Tick items as they are finished; this file is how an interrupted run knows where to pick up.

## M0 · Scaffold
- [x] Scaffold with `npx create-next-app@latest` into the repository; untouched scaffold builds
- [x] Install the companion skills (`install_skills.py`); `skills-lock.json` present
- [x] Read the bundled framework docs listed in the build guide, then the React companion skills
- [x] `agent-browser` CLI available; `next dev` running and `next-dev-loop` preflight passes
- [x] `src/site.config.ts` with name, `https://agifans.com`, language, nav, empty monetization IDs
- [x] Remove scaffold leftovers; `CLAUDE.md` with project conventions
- [x] Commit: scaffold

## M1 · Identity and layout
- [x] Theme tokens (paper, ink, accent, light and dark) and fonts (Newsreader, IBM Plex Sans, IBM Plex Mono)
- [x] Header with fan wordmark and nav, mobile menu, footer, page container, prose styles
- [x] Favicon, app icon, Open Graph image
- [x] Commit: layout and identity

## M2 · Core feature: the feed
- [x] `src/data/sources.ts`, `terms.ts`, `topics.ts`, `labs.ts` (source list, AI terms, tagging rules)
- [x] `src/lib/` pure logic: text cleaning, URL canonicalisation, entry extraction and parsing, host check, AI filter, tagging, de-duplication, HN merge, caps, day grouping
- [x] Tests covering the ten worked examples in the spec and the edge cases
- [x] Every source checked through the project's own parser; dead or empty ones fixed or dropped
- [x] Cached aggregation with per-source timeout, failure isolation and snapshot fallback; `pnpm snapshot`
- [x] Front page: day groups, lane tabs, refresh line, side panel
- [x] Client tools: headline filter with `?q=`, relative times, new-since-last-visit marker
- [x] Lane pages (official, press, research, analysis, releases, community) with excerpts
- [x] Labs hub and lab pages; topics hub and topic pages
- [x] Sources directory with live status; `/sources.opml`; `/feed.xml`
- [x] Verified in the running app with `next-dev-loop`, and by hand against the worked examples
- [x] Commit: feed works

## M3 · Content
- [ ] Guide loading (frontmatter, Markdown rendering), guide template, guides hub
- [ ] Guide 1: How to follow AI news without drowning
- [ ] Guide 2: What is AGI? The definitions the labs actually use
- [ ] Guide 3: What is an LLM? A plain-language explanation
- [ ] Guide 4: How to read a model release announcement
- [ ] Guide 5: AI benchmarks explained
- [ ] Guide 6: Tokens and context windows
- [ ] Guide 7: Open weights vs open source
- [ ] Guide 8: How to run an LLM on your own computer
- [ ] Guide 9: AI agents and MCP explained
- [ ] Guide 10: RAG vs fine-tuning vs long context
- [ ] Guide 11: AI safety vocabulary
- [ ] Guide 12: AI news RSS feeds: the working list
- [ ] Guide 13: Where to learn how LLMs work
- [ ] Glossary (about 45 terms)
- [ ] Internal links between guides, glossary, labs, topics and the feed
- [ ] Commit: launch content

## M4 · Monetization plumbing
- [ ] Affiliate registry and `AffiliateLink`; disclosure component on guides 8 and 13
- [ ] `AdSlot` in the agreed positions, rendering nothing while unconfigured; `ads.txt` route
- [ ] Sponsor row from `src/data/sponsors.ts`; `/advertise`; newsletter component (off)
- [ ] Commit: monetization ready, switched off

## M5 · Trust and search
- [ ] About, How it works, Contact, Privacy, Terms, Disclosure, and the note on the old site (`/sierra-agi`)
- [ ] Per-page titles, descriptions, canonicals and share image; sitemap, robots, guides RSS, JSON-LD
- [ ] Redirects from the old site's URLs
- [ ] Unknown addresses return 404, including an unknown slug under `/labs/`, `/topics/` and `/guides/`
- [ ] Analytics component
- [ ] Verified in the running app with `next-dev-loop`
- [ ] Commit: trust pages and search plumbing

## M6 · Verify
- [ ] `lint`, tests, `build` pass; route table has no unintended dynamic pages
- [ ] `site_check.py` against the local production server: no errors, warnings resolved or explained
- [ ] Interface code reviewed with `web-design-guidelines`; findings fixed
- [ ] Site opened with `agent-browser`: feed filtered with real input, desktop and phone sizes, screenshots reviewed, no console errors
- [ ] README rewritten for this project
- [ ] Commit and push: ready to deploy

## M7 · Publish
- [ ] Vercel project created and linked; repository connected
- [ ] Production deployment succeeded
- [ ] Sources marked † in the spec confirmed from Vercel or removed
- [ ] `site_check.py` against the production alias: no errors
- [ ] Domain and `www` attached; DNS records obtained
- [ ] Web Analytics enabled

## M8 · Hand off
- [ ] `docs/MONETIZATION.md`
- [ ] `docs/LAUNCH.md` with live URL, DNS records, what to do next, content roadmap
- [ ] Final commit pushed; Git-triggered deployment confirmed
