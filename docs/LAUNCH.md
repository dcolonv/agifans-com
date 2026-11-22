# AGI Fans: launch notes

**Live now:** https://agifans-com.vercel.app
**Will be at:** https://agifans.com once DNS is pointed
**Repository:** https://github.com/dcolonv/agifans-com
**Vercel project:** agifans-com (team david-colns-projects)
**Launched:** 2026-11-22

## 1. Point the domain (the one step left)

At the DNS provider for agifans.com (its nameservers are GoDaddy's, `ns13`/`ns14.domaincontrol.com`), set:

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `0fbad801982cdcb6.vercel-dns-017.com` |

Remove any existing `A`, `AAAA` or `CNAME` records on those two names first. The domain currently shows GoDaddy's parked page, which is what those existing records do. Vercel issues the certificate by itself within minutes of the change; `www` redirects to the bare domain.

Both names are already attached to the Vercel project and verified. No extra verification record is needed.

## 2. What was built

AGI Fans is a front page for people who follow AI: one text-only feed that gathers what the labs publish themselves, what the press reports, new research, independent analysis, open-source releases and what developers are discussing. It reads 75 sources, refreshes about once an hour, and links every headline straight to the original. In the browser it filters headlines as you type and marks what is new since your last visit. Around the feed are 13 guides, a 49-term glossary, and a full list of sources that anyone can download as an OPML file.

| Section | Pages |
|---|---|
| Feed | `/` and six lanes: `/official` `/research` `/press` `/analysis` `/releases` `/community` |
| Labs | `/labs` and 12 lab pages (`/labs/openai`, `/labs/anthropic`, `/labs/google`, …) |
| Topics | `/topics` and 7 topic pages (`/topics/models`, `/topics/agents`, …) |
| Sources | `/sources`, `/sources.opml`, `/feed.xml` |
| Guides | 13 at `/guides`, with their own feed at `/guides/feed.xml` |
| Glossary | `/glossary` |
| Trust pages | About, How it works, Contact, Privacy, Terms, Disclosure, Advertise |
| Old site | `/sierra-agi`, where the domain's previous addresses redirect |

## 3. Changing the site

- **Settings, name, links, IDs:** `src/site.config.ts`
- **Guides:** add a Markdown file in `content/guides/`; it appears in the hub, sitemap and guides feed
- **Feed sources:** `src/data/sources.ts`. After adding one run `pnpm sources:check <id>` to see what it returns, then `pnpm snapshot`
- **Topic and lab keyword rules, lab profiles:** `src/data/topics.ts`, `src/data/labs.ts`, `src/data/terms.ts`
- **Glossary:** `src/data/glossary.ts`
- **Commercial links:** `src/data/affiliates.ts`. **Sponsors:** `src/data/sponsors.ts`
- Push to `main` and Vercel deploys. This was confirmed: the last commits of the build deployed by themselves.
- Run locally: `pnpm install`, `pnpm dev`. Check before pushing: `pnpm lint && pnpm test && pnpm build`.

## 4. After DNS is live

- [ ] Open https://agifans.com and https://www.agifans.com and confirm both work
- [ ] Create the mailbox `hello@agifans.com` (or change `contactEmail` in `src/site.config.ts`)
- [ ] Add the site to Google Search Console (choose "Domain", verify with the DNS record it gives you) and submit `https://agifans.com/sitemap.xml`
- [ ] Do the same in Bing Webmaster Tools; it can import from Search Console
- [ ] Read the guides, then follow [MONETIZATION.md](MONETIZATION.md)

## 5. Things to know

**Needs you**

- **The guides have not been read by a person.** They were written with AI assistance and every specific claim was checked against the source it links to on 2026-11-22. Read them before promoting the site. AI moves fast; the guides avoid naming current models, prices and rankings for that reason, but they will still need a look every few months.
- **The contact mailbox does not exist yet.** The site shows `hello@agifans.com`.
- **No publisher name is set.** The About page says the site is run by "an independent publisher". Set `publisherName` in `src/site.config.ts` to change that.
- **Privacy, Terms and Disclosure are starting points, not legal advice.** Terms has no governing-law clause and names no company.
- **Vercel Hobby plan.** Fine while every revenue stream is off. Upgrade to Pro before switching one on.

**About the domain**

- agifans.com was, from 2010 to summer 2026, Lance Ewing's site about Sierra's Adventure Game Interpreter (PICEDIT, The Ruby Cast). Links from retro-gaming sites still point at it. Its old addresses redirect to `/sierra-agi`, a short page that says what was there and links to where that work lives now. That page names the previous owner, as the archived site did; edit or remove `src/app/sierra-agi/page.tsx` and the redirects in `next.config.ts` if you would rather not have it. Nothing in the domain's history suggests a search penalty, but the old links are about a different subject and will not help the new site rank.

**About the sources**

- **Press outlets' RSS terms were not reviewed one by one.** The site shows their headline and a link, nothing else, which is ordinary aggregator practice, but some publishers' terms describe their feeds as for personal use. If a publisher objects, delete its entry in `src/data/sources.ts`. Two outlets were left out for this reason during research (The New York Times and BBC).
- **Anthropic has no feed.** Its posts come from a community project (Olshansk/rss-feeds on GitHub). The site only accepts links to anthropic.com from it. If that project stops, Anthropic's own posts go quiet on the site until the source is replaced; coverage of Anthropic is unaffected. The same project's Meta AI and xAI feeds had already stopped, so those were not used.
- **Dropped during the build:** VentureBeat (refuses automated requests), The Gradient (nothing published recently), Meta AI and xAI (no working feed), an AI News site that only answered to a browser-like identity.
- **Three sources cannot be reached from this machine's network** (Simon Willison, Latent Space, Eugene Yan; a routing problem with one Cloudflare address range). They work from Vercel, which was confirmed on the live site. Locally, `pnpm sources:check` reports them as failed and `pnpm snapshot` leaves them out; that is expected.
- **Topic and lab filing is by keyword**, so some items land in the wrong place. The rules are in `src/data/topics.ts` and `src/data/labs.ts`, and each topic page states its rule.
- **The feed reader identifies itself generically** (`feedUserAgent` in `src/site.config.ts`). If a publisher asks who is fetching, put the site's name and address there.
- **Hacker News titles are filtered for a short list of profanities** to keep the page suitable for ad networks. The list is in the last entry of `src/data/sources.ts`.

**About the build**

- **Affiliate link formats for Coursera and Manning could not be tested** without accounts. After setting an ID, click a link and compare it with one generated by the programme's dashboard. See `MONETIZATION.md`.
- **Amazon links are search links**, because Amazon's pages cannot be fetched to verify a product page.
- **Each page refreshes separately.** About 30 pages each re-read the sources when their hour is up and someone visits. That is well within what the sources and Vercel's free plan handle. If traffic grows a lot, caching the feed once for all pages (`'use cache: remote'`) is the upgrade; it uses Vercel's runtime cache, which may be billed.
- **Analytics.** Vercel Web Analytics is enabled and the script loads on the live site. Whether views reach the dashboard could not be checked from here; look at the project's Analytics tab after a few visits.
- **Outbound links.** The checker confirmed that none of the site's outbound links are dead. About 90 could not be verified automatically because those sites refuse automated checks (OpenAI, Anthropic's docs, Amazon and others). Most of those were fetched one at a time with a browser-like request while the guides were written; Amazon's search pages could not be fetched at all.
- **When developing:** restart `pnpm dev` after adding a guide, or it answers 404 until you do. The production build is not affected.
- **Tooling:** the installed Vercel CLI is 28.2.5, which is too old for current commands; the run used `npx vercel@latest`. Update with `npm i -g vercel@latest`. Nothing was installed on this machine during the run (the `agent-browser` CLI was already present).
- Agent skills for this project are in `.claude/skills/` and recorded in `skills-lock.json`; on a fresh clone restore them with `npx skills experimental_install`

## 6. Content roadmap

The next guides worth writing, in order of expected value. All follow the rules in `docs/SPEC.md` §5: explain what stays true, link every claim to a primary source, name no "best" model.

| # | Title | The question it answers | Why now |
|---|---|---|---|
| 1 | AI model names decoded | What do mini, pro, flash, opus, sonnet, haiku and "thinking" in a model name mean? | Every launch headline assumes it; steady search demand |
| 2 | What is a reasoning model? | What does it mean when a model "thinks", and what does thinking effort cost? | Now a standard feature that launch posts quote without explaining |
| 3 | Prompt injection explained | How can a web page hijack an AI agent, and what protects against it? | Agents are the biggest topic in the feed; security stories are frequent |
| 4 | The EU AI Act for non-lawyers | What applies to AI models, and from which dates? | The Act became applicable in August 2026; the policy topic page needs a companion |
| 5 | How AI models are trained | What happens between raw text and a chatbot, and why does it cost so much? | Connects the compute and business topics to the basics |
| 6 | AI chips explained | Why GPUs, what NVIDIA sells, and what the alternatives are | The compute topic is one of the busiest; no guide covers it yet |
| 7 | Embeddings and vector databases | How does search by meaning work? | Follow-on from the RAG guide; common developer search |
| 8 | How to test a model on your own work | How do I build a small private benchmark? | Practical sequel to the benchmarks guide |
| 9 | Fine-tuning an open model with LoRA | What do I need, and what are the steps? | Sequel to the local-LLM guide; natural place for GPU rental links |
| 10 | How much memory do I need to run an LLM? | How do model size, quantization and context translate into GB? | High purchase intent; fits hardware links, but every figure must be sourced |
| 11 | Hugging Face explained | What is the Hub, and how do I read a model page? | Most open releases link there; newcomers find it confusing |
| 12 | AI coding agents: how they work | What do Claude Code, Codex and Gemini CLI actually do, from their own docs? | The Releases lane tracks them; describe, do not rank |
| 13 | Multimodal models explained | How do models handle images, audio and video? | Frequent in launch posts |
| 14 | How to read an AI paper | How does a non-researcher get the point of an arXiv paper? | Companion to the Research lane |
| 15 | Distillation and small models | Why are small models getting good, and what is distillation? | Recurring news theme (cost, on-device AI) |
| 16 | AI and copyright: the cases to know | What are the main lawsuits about, and where do they stand? | Strong search interest, but needs updating as cases move |
| 17 | Who forecasts what about AGI | Which named forecasts exist, and what did each actually say? | Fits the name of the site; attribute everything, predict nothing |
| 18 | The independent AI writers worth reading | Who is in the Analysis lane, and what is each one's point of view? | Built from the source list; gives the writers a reason to link back |

Also: grow the glossary toward 100 terms, and add labs (Perplexity, Cohere, Alibaba's Qwen team and others) as entries in `src/data/labs.ts`.

## 7. Feature roadmap

- **Story clustering.** Group several outlets' coverage of one event under one headline ("also covered by…"). The most useful upgrade to the feed, and the hardest to get right without a model.
- **Per-lane and per-lab RSS feeds.** Cheap to add on top of `/feed.xml`.
- **Model release tracker.** The runner-up concept: a sourced table of notable model releases. Needs manual upkeep unless it is derived from the feed.
- **Weekly digest and newsletter.** The signup block is ready (`newsletterFormUrl`). Writing it is manual, or needs model calls.
- **AI-written daily summary.** Model calls are billed per use and were out of scope for this run (model features are set to on-request). If added, cap the cost and label it as machine-written.
- **Archive by date.** The site keeps nothing older than what the sources' feeds still list. An archive needs storage (a database or blob store), which has a running cost.
- **Research papers lane.** arXiv lists hundreds of papers a day; it needs a ranking signal to be useful.
- **Shared feed cache** with `'use cache: remote'`, if traffic makes per-page refreshes wasteful.
- **Consent banner**, required before ads are shown to visitors in the EU, UK or Switzerland.
- **A light/dark switch.** The site follows the system setting today.
