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

AGI Fans is a front page for people who follow AI: one text-only feed that gathers what the labs publish themselves, what the press reports, new research, independent analysis, open-source releases and what developers are discussing. It reads 93 sources, refreshes about once an hour, and links every headline straight to the original. In the browser it filters headlines as you type and marks what is new since your last visit. Around the feed are 13 guides, a 49-term glossary, and a full list of sources that anyone can download as an OPML file.

| Section | Pages |
|---|---|
| Feed | `/` and six lanes: `/official` `/research` `/press` `/analysis` `/releases` `/community` |
| Labs | `/labs` and 24 lab pages (`/labs/openai`, `/labs/anthropic`, `/labs/alibaba` for Qwen, `/labs/moonshot` for Kimi, …) |
| Topics | `/topics` and 8 topic pages (`/topics/models`, `/topics/chinese-ai`, …) |
| Sources | `/sources`, `/sources.opml`, `/feed.xml` |
| For AI assistants | `/mcp` (MCP server, added 2026-12-29), explained at `/connect` |
| For crawlers | `/sitemap.xml`, `/robots.txt`, `/llms.txt` |
| Guides | 13 at `/guides`, with their own feed at `/guides/feed.xml` |
| Glossary | `/glossary` |
| Trust pages | About, How it works, Contact, Privacy, Terms, Disclosure, Advertise |
| Old site | `/sierra-agi`, where the domain's previous addresses redirect |

## 3. Changing the site

- **Settings, name, links, IDs:** `src/site.config.ts`
- **Guides:** add a Markdown file in `content/guides/`; it appears in the hub, sitemap, `llms.txt` and guides feed
- **A new top-level page, or the title and description of a hub or trust page:** `src/lib/pages.ts`. The sitemap and `/llms.txt` are both built from that list
- **Which AI crawlers `robots.txt` names, and whether training crawlers are allowed:** `src/data/crawlers.ts` and `allowAiTraining` in `src/site.config.ts` (section 6)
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
- [ ] Work through "Not measured yet" in section 6: the search and AI-search checks that need a live domain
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

- **Dates of Chinese models are approximate.** They come from Hugging Face, which gives the day a model's page was created, not the day it was launched. Compared on 2026-12-30 for 21 models from Moonshot AI, MiniMax, Z.ai and DeepSeek whose launch day the lab gives, 17 were within a week. The rest: Kimi K3 33 days early, Kimi K2.5 26 days early, Kimi K3.1 Pro 9 days late, MiniMax M2.7 22 days late. A page created more than 30 days before launch falls outside the feed's window, so Kimi K3 would never have been listed as a new model; the lab's own page lists it, because that list reaches back a year. Models that are not on Hugging Face appear only through the press, or through the lab's blog for Qwen and Ant Group: on that day Kimi K3.2 Flash, and MiniMax M4, which MiniMax calls open-weight but had not put there.
- **Hugging Face limits anonymous reads** to 500 in five minutes per address; the feed makes 13 an hour. Vercel's addresses are shared, so if the labs show "No response" on `/sources`, that is the first thing to suspect.

**About the build**

- **Affiliate link formats for Coursera and Manning could not be tested** without accounts. After setting an ID, click a link and compare it with one generated by the programme's dashboard. See `MONETIZATION.md`.
- **Amazon links are search links**, because Amazon's pages cannot be fetched to verify a product page.
- **One read of the sources serves every page.** At launch each of the 31 feed routes (front page, lanes, labs, topics, sources, sitemap, RSS) re-read all the sources when its hour was up and someone visited, about two seconds of CPU each time. Crawlers visit every page, so this went past the free plan's four hours of Active CPU a month (alert on 2026-12-04). The aggregation is now cached once for all pages with `'use cache: remote'` (Vercel's Runtime Cache; free on Hobby up to 1M read and 200K write units a month, a unit being 8 KB, and the stored feed is gzipped to about 16 units). The first page to refresh in an hour reads the sources; the others reuse that copy, so a rarely visited page can show a copy up to about two hours old. Each page still prints when its data was fetched. If CPU is still tight, raise `revalidate` in the `feed` profile in `next.config.ts`.
- **The MCP server has no rate limit.** `/mcp` is open to anyone, runs on every request and cannot be cached by the CDN. In a local test a call reused the cached feed and cost about 15 ms of CPU. On Vercel a new server instance also has to start and read the feed from the Runtime Cache (about 16 read units), so expect more than that and check the project's usage after a week. If it climbs, add a rate-limit rule for `/mcp` in the project's Firewall settings. Web Analytics does not count these requests; they show in the project's logs and usage.
- **Analytics.** Vercel Web Analytics is enabled and the script loads on the live site. Whether views reach the dashboard could not be checked from here; look at the project's Analytics tab after a few visits.
- **Outbound links.** The checker confirmed that none of the site's outbound links are dead. About 90 could not be verified automatically because those sites refuse automated checks (OpenAI, Anthropic's docs, Amazon and others). Most of those were fetched one at a time with a browser-like request while the guides were written; Amazon's search pages could not be fetched at all.
- **When developing:** restart `pnpm dev` after adding a guide, or it answers 404 until you do. The production build is not affected.
- **Tooling:** the installed Vercel CLI is 28.2.5, which is too old for current commands; the run used `npx vercel@latest`. Update with `npm i -g vercel@latest`. Nothing was installed on this machine during the run (the `agent-browser` CLI was already present).
- Agent skills for this project are in `.claude/skills/` and recorded in `skills-lock.json`; on a fresh clone restore them with `npx skills experimental_install`. Three were added for the search audit: `seo`, `seo-audit` and `seo-geo`. The figures in `seo-geo` ("+40% visibility" and the like) come from one 2023 study and from unsourced claims; treat it as a checklist, not as measurements

## 6. Search audit

On 2026-11-25 the site was audited for search engines and for AI search (ChatGPT search, Perplexity, Google's AI answers, Claude), against a local production build and, for crawler access, the live `vercel.app` address. The `seo`, `seo-audit` and `seo-geo` agent skills were the checklists. The site had passed the crawler check at launch, so this pass looked at what that check cannot judge.

### Scores

Lighthouse 13.6, local production build, before → after:

| Page | SEO | Agentic browsing |
|---|---|---|
| `/` | 100 → 100 | 100 → 100 |
| `/official` (a lane) | 100 → 100 | 100 → 100 |
| `/labs/openai` (a lab) | 100 → 100 | 100 → 100 |
| `/guides/what-is-agi` (a guide) | 100 → 100 | 100 → 100 |

- "Agentic browsing" is a category this Lighthouse version added: whether an assistant can read the page's structure, and whether `/llms.txt` is well formed. Its `llms.txt` check was "not applicable" before (no file) and passes now.
- Site checker (`site_check.py`): 52 pages, 0 errors, 0 warnings, before and after. Unknown addresses under `/labs/`, `/topics/` and `/guides/` answer 404 on the first request.
- A lab run of the other Lighthouse categories on the front page and one guide: performance 95 and 100, accessibility 100, best practices 96. The one failed check is the analytics script, which only exists on Vercel.
- These scores say the technical checks pass. They do not predict rankings or citations, and they were not repeated on the live address because these changes were not deployed when they were measured.

### What was fixed

Thirteen findings, none of them blocking.

Search:

1. **Titles that named the site twice.** Five pages rendered as "About AGI Fans | AGI Fans" and similar. Hub and trust pages now take their title from one list (`src/lib/pages.ts`), which knows when to leave the suffix off.
2. **Hub headings that said nothing.** The `h1` of five hubs was a bare "Topics", "Guides", "Sources", "Glossary", "The labs". Each now names its subject, as its title does ("AI news by topic", "AI glossary").
3. **The sources page title** carried none of the words people search with. It is now "AI news sources: every feed, with RSS and OPML". The guide keeps "AI news RSS feeds"; the two link to each other.
4. **Two pages that looked like one.** The Releases lane was titled "Open-source AI releases", which read like the open-models topic page. It is now "Open-source AI tool releases", which is what it lists.
5. **Lane pages linked nowhere useful.** They are linked from every page and passed nothing on. Each now links to the two guides that help with it and to the nearest topic pages.
6. **A front page with one paragraph of its own.** Feed pages are mostly other sites' headlines, which search engines treat as thin unless the page adds something. The front page now ends with a short "About AGI Fans" section: what it is, how often it updates, where headlines come from, that nothing is rewritten, who runs it.
7. **A doubled full stop** on three lab cards ("...in Anthropic..").
8. **Structured data with gaps.** The publisher is now one `Organization` that points to the editorial policy, the corrections section and the disclosure page, and it is on the About page too. Hub pages list their own sub-pages. Pages that show the feed carry the refresh time. Other publishers' headlines are still not marked up as this site's articles, on purpose.

AI search:

9. **No `/llms.txt`.** There is one now: a plain-text summary of the site for AI assistants, with how to cite it (link the publisher for a news story, this site for a guide) and every page with a one-line description. It is generated from the same list as the sitemap, so the two cannot drift, and it is linked from the footer. It is a proposal, not a standard that every AI product reads; it is cheap, and no substitute for pages a crawler can read.
10. **`robots.txt` said nothing about AI crawlers.** It still allows everything, and now names the nine AI crawlers in their own groups (next part).
11. **Lab pages did not answer the question people bring to them.** "Does Anthropic have an RSS feed?" is now asked and answered in a sentence on each lab page, from the same data the page is built from.
12. **Nothing said how sources are chosen.** The How it works page now does.
13. **Five guides, small edits.** Headings became the question asked ("What is a token?", "What is MCP?", "When will AGI arrive?"), the benchmark guide's sub-headings name their benchmarks, and the safety vocabulary guide opens with definitions. No facts were added or changed.

### Your decision: crawlers that collect training data

`robots.txt` names three kinds of AI crawler, taken from OpenAI's, Anthropic's, Perplexity's and Google's own documentation on 2026-11-25 (links in `src/data/crawlers.ts`; the names change, so reread those pages before relying on the list):

| Kind | Names | What blocking would do |
|---|---|---|
| Search | `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` | Take the site out of answers in ChatGPT search, Claude and Perplexity, or make it rarer there |
| Fetching a page a person asked about | `ChatGPT-User`, `Claude-User`, `Perplexity-User` | Stop an assistant opening a page for its user. OpenAI and Perplexity say these may not follow `robots.txt` at all |
| Training | `GPTBot`, `ClaudeBot`, `Google-Extended` | Ask that the site's text is not used to train models |

All nine are allowed, and nothing else is blocked either. Whether to keep the training group allowed is yours to decide, and it is one line: `allowAiTraining` in `src/site.config.ts`. Set it to `false` and `robots.txt` disallows those three and nobody else.

- Blocking the training group does not remove the site from Google Search, ChatGPT search, Claude or Perplexity. Those use the other names.
- One exception, from Google's page: `Google-Extended` also covers grounding in the Gemini apps, so blocking it can take the site out of answers there.
- What is at stake is small: the site's own text is 13 guides and a glossary. The headlines belong to their publishers.
- `robots.txt` is a request. The companies named say they honour it; others may not.

### Looked at and left alone

- **Outbound links** stay ordinary followed links to the publishers (that is the honest signal for an aggregator), feed addresses on the sources page stay `nofollow`, and affiliate links keep `sponsored nofollow`.
- **No duplicate addresses.** There is no pagination and no date archive. The headline filter adds `?q=`, and every page's canonical ignores it.
- **`/sierra-agi` stays indexable**, because the old site's addresses redirect to it.
- **Microsoft's crawler gets a different response.** Next.js sends `bingbot` (and a few others) a fully rendered page instead of the cached one. The content is the same; it is the framework's doing and was left as it is.
- **Nothing was invented to satisfy a checklist.** The skills ask for named authors with credentials, expert quotes, statistics, ratings and review markup. The site has none of these, so none were added. The gap is real: a named publisher (`publisherName`) and a person who has read the guides are the two things that would most raise trust, and only you can supply them.
- **Not added:** Markdown copies of each page (the `llms.txt` proposal suggests them). The pages are plain server-rendered HTML, so they are not needed. Tools for agents to call were also left out of this audit; they were added on 2026-12-29 as the MCP server at `/mcp`.

### Not measured yet

A new site has no data for most of what an audit asks. These are not passes; they are tasks for after DNS is pointed and the changes are deployed.

- [ ] **The MCP server in claude.ai and ChatGPT.** Add `https://agifans.com/mcp` in each, following `/connect`, and correct the steps there if a screen differs. Both need your login. On 2026-12-29 the live server was checked with Claude Code and the official MCP client only.
- [ ] **Deploy, then repeat the checks on agifans.com:** `python3 <skill-dir>/scripts/site_check.py https://agifans.com --external`, and Lighthouse's SEO category on the front page and one guide.
- [ ] **Crawler access on the real domain.** `curl -s -o /dev/null -w '%{http_code}\n' -A "Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)" https://agifans.com/` should print 200. All nine names got 200 and the full HTML on the `vercel.app` address on 2026-11-25. That test fakes the name from one machine; it cannot see a rule that checks where a crawler comes from. If Vercel's firewall or bot protection is ever switched on for the project, check that it does not block these crawlers, because a firewall overrides `robots.txt`.
- [ ] **Google Search Console** (after adding the site, section 4): submit the sitemap, then request indexing once for the front page and three or four guides. Asking again does not speed it up.
- [ ] **Bing Webmaster Tools:** add the site and submit `https://agifans.com/sitemap.xml` (it can import from Search Console). Bing keeps its own index, separate from Google's, and Microsoft's Copilot answers from it.
- [ ] **Three to four weeks later, indexing:** in Search Console's Pages report, compare indexed pages with the 53 in the sitemap. Watch the lane, lab and topic pages: if they sit under "Crawled, currently not indexed", Google finds them too thin, and the fix is more text of the site's own on those pages, not more headlines. Search `site:agifans.com` on Google and on Bing as a quick look.
- [ ] **Structured data, by eye:** paste one address of each kind (front page, a lab page, a guide, the glossary) into https://search.google.com/test/rich-results and https://validator.schema.org/ and read the warnings.
- [ ] **Speed for real visitors:** https://pagespeed.web.dev/ shows field data only once there is traffic. Until then the lab numbers above are all there is.
- [ ] **Rankings:** once Search Console shows impressions, look for queries where a page sits at positions 8 to 20 and improve that page (the method is in `.claude/skills/seo-audit/references/rankings-push.md`). Change one thing, wait three to four weeks, then judge.
- [ ] **Links:** none yet. The sources page, the OPML file and the RSS guide are what people link to in "how I keep up with AI" threads.
- [ ] **AI answers, by hand, once a month.** Ask each question below in ChatGPT (with search), Perplexity, Google (the AI answer above the results), Claude (with web search) and Copilot. Write down the date, whether agifans.com was cited, which page, and anything said about the site that is wrong. The same question can get a different answer the next time, so one answer proves little; compare month with month.
  1. What is AGI Fans?
  2. Does Anthropic have an RSS feed?
  3. Where can I get an OPML file of AI news feeds?
  4. What is the difference between open weights and open source in AI?
  5. What is a context window?
  6. What is SWE-bench Verified?
  7. How do OpenAI and Google DeepMind define AGI?
  8. What is MCP in AI?
  9. RAG or fine-tuning: when is each one used?
  10. Is there an AI news feed that shows what the labs publish themselves?
- [ ] **Visits from AI products:** in Vercel Analytics, look at referrers for `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `claude.ai` and `copilot.microsoft.com`.

## 7. Content roadmap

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

Also: grow the glossary toward 100 terms, and add labs (Perplexity, Cohere and others) as entries in `src/data/labs.ts`.

## 8. Feature roadmap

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

## 9. Listing in the MCP registry

The public registry (https://registry.modelcontextprotocol.io) is where some AI apps and directories look for MCP servers. The entry is `server.json`, **published as version 1.0.0 on 2026-12-30**: https://registry.modelcontextprotocol.io/v0.1/servers/com.agifans%2Fai-news/versions/latest

- **The name `com.agifans/ai-news` is proven through the domain.** `public/.well-known/mcp-registry-auth` holds the public half of a key; the private half is on the Mac that made it, in `~/.config/mcp-publisher/agifans.com.pem`. Never commit that one. If it is lost, make a new pair and replace the public file.
- **Publishing cannot be undone.** A published version cannot be edited, its text is released into the public domain (CC0), and a deleted entry is hidden from the default list but can still be read through the registry's API.
- **The entry does not link the GitHub repository**, because the site does not either. To add it: `"repository": { "url": "https://github.com/dcolonv/agifans-com", "source": "github" }`.

To publish a new version, raise `version` in `server.json` and in `src/lib/mcp.ts` (a test compares them) and deploy. Then, from the repository (if the login says "timestamp outside valid window", the computer's clock is more than 15 seconds off, which can happen even with automatic time switched on: `sntp time.apple.com` prints the difference in seconds; if the login answers 401 although the first command below prints 200, check whether Vercel's firewall or bot protection turns away requests from Google Cloud, where the registry runs):

```bash
brew install mcp-publisher

# has to print the "v=MCPv1; ..." line, then 200
curl -s -w '%{http_code}\n' -H 'Accept: text/plain' -A 'mcp-registry/1.0' https://agifans.com/.well-known/mcp-registry-auth

# the login lasts five minutes
MCP_PRIVATE_KEY="$(openssl pkey -in ~/.config/mcp-publisher/agifans.com.pem -noout -text | sed -n '/priv:/,/pub:/p' | sed '1d;$d' | tr -d ' :\n')" \
  mcp-publisher login http --domain agifans.com
mcp-publisher validate server.json --online
mcp-publisher publish server.json
```
