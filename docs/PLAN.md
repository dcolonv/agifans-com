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
- [x] Guide loading (frontmatter, Markdown rendering), guide template, guides hub
- [x] Guide 1: How to follow AI news without drowning
- [x] Guide 2: What is AGI? The definitions the labs actually use
- [x] Guide 3: What is an LLM? A plain-language explanation
- [x] Guide 4: How to read a model release announcement
- [x] Guide 5: AI benchmarks explained
- [x] Guide 6: Tokens and context windows
- [x] Guide 7: Open weights vs open source
- [x] Guide 8: How to run an LLM on your own computer
- [x] Guide 9: AI agents and MCP explained
- [x] Guide 10: RAG vs fine-tuning vs long context
- [x] Guide 11: AI safety vocabulary
- [x] Guide 12: AI news RSS feeds: the working list
- [x] Guide 13: Where to learn how LLMs work
- [x] Glossary (about 45 terms)
- [x] Internal links between guides, glossary, labs, topics and the feed
- [x] Commit: launch content

## M4 · Monetization plumbing
- [x] Affiliate registry and `AffiliateLink`; disclosure component on guides 8 and 13
- [x] `AdSlot` in the agreed positions, rendering nothing while unconfigured; `ads.txt` route
- [x] Sponsor row from `src/data/sponsors.ts`; `/advertise`; newsletter component (off)
- [x] Commit: monetization ready, switched off

## M5 · Trust and search
- [x] About, How it works, Contact, Privacy, Terms, Disclosure, and the note on the old site (`/sierra-agi`)
- [x] Per-page titles, descriptions, canonicals and share image; sitemap, robots, guides RSS, JSON-LD
- [x] Redirects from the old site's URLs
- [x] Unknown addresses return 404, including an unknown slug under `/labs/`, `/topics/` and `/guides/`
- [x] Analytics component
- [x] Verified in the running app with `next-dev-loop`
- [x] Commit: trust pages and search plumbing

## M6 · Verify
- [x] `lint`, tests, `build` pass; route table has no unintended dynamic pages
- [x] `site_check.py` against the local production server: no errors, warnings resolved or explained
- [x] Interface code reviewed with `web-design-guidelines`; findings fixed
- [x] Site opened with `agent-browser`: feed filtered with real input, desktop and phone sizes, screenshots reviewed, no console errors
- [x] README rewritten for this project
- [x] Commit and push: ready to deploy

## M7 · Publish
- [x] Vercel project created and linked; repository connected
- [x] Production deployment succeeded
- [x] Sources marked † in the spec confirmed from Vercel or removed
- [x] `site_check.py` against the production alias: no errors
- [x] Domain and `www` attached; DNS records obtained
- [x] Web Analytics enabled

## M8 · Hand off
- [x] `docs/MONETIZATION.md`
- [x] `docs/LAUNCH.md` with live URL, DNS records, what to do next, content roadmap
- [x] Final commit pushed; Git-triggered deployment confirmed

## M9 · MCP server (2026-12-29)
- [x] `/mcp`: `get_ai_news` and `list_news_sources`, reading the cached feed; tests for both protocol generations
- [x] `/connect` page; footer, side panel, sitemap and `/llms.txt` entries; Terms mention it
- [x] Checked against a local production build with the official MCP client, Claude Code and `site_check.py`
- [x] Checked on agifans.com after deployment with the official MCP client and Claude Code
- [ ] Tried in claude.ai and ChatGPT (LAUNCH.md, "Not measured yet")
- [x] Entry for the public MCP registry: `server.json` and the ownership file
- [x] Entry published, version 1.0.0, 2026-12-30 (LAUNCH.md, section 9)

## M10 · Chinese AI models (2026-12-30)
- [x] New models from 13 labs through the Hugging Face API, three publications (Pandaily, TechNode AI, Recode China AI), the topic page `/topics/chinese-ai` and links to the labs' own launch lists. Limits of the dates: `docs/LAUNCH.md`; sources tried and left out: `docs/SPEC.md`.
- [x] Deployed 2026-12-30; all 13 Hugging Face sources answered on the live `/sources` page

## M11 · Pages for the Chinese labs (2026-12-30)
- [x] Twelve lab pages: Alibaba (Qwen), Moonshot AI (Kimi), Z.ai (GLM), MiniMax, Tencent, Baidu, ByteDance, StepFun, Xiaomi, Ant Group, SenseTime, OpenBMB
- [x] One-year model list on every lab page read from Hugging Face, DeepSeek included, kept apart from the 30-day feed
- [x] Two official feeds found while checking the labs' sites and added: Qwen Research and the inclusionAI blog
