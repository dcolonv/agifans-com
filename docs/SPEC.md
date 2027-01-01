# AGI Fans: specification

**Domain:** agifans.com · **Language:** English · **Launch size:** standard

The idea and the reasons for it are in [IDEA.md](IDEA.md). This document says exactly what gets built.

## 1. Identity

- **Name and wordmark:** "AGI Fans", set in the serif display face next to a small fan-club pin: a round button badge with a star (fans as in a fan club, not the appliance). The whole mark turns once on hover unless the visitor prefers reduced motion. Tagline: "Every AI lab, one feed."
- **Voice:** plain, curious, unhyped. Example: "Anthropic publishes no RSS feed, so its posts reach this page through a community-built one, and only links that point to anthropic.com are kept."
- **Look:** a wire-service front page, dense and text-only, closer to a newspaper's late edition than to a SaaS landing page.
  - Paper `#FAF7F2` (page), Card `#FFFFFF` (raised panels), Ink `#1B1815` (text), Muted `#5F574E` (metadata), Rule `#E3DCD1` (hairlines), Accent `#B93814` (the one strong colour: the pin mark, "new" markers, active tab, link hover).
  - Dark scheme (follows the system setting): Paper `#141210`, Card `#1D1A17`, Ink `#EEE7DC`, Muted `#A89F93`, Rule `#322D28`, Accent `#FF8A5C`.
  - Headlines and long-form text in **Newsreader** (serif); interface text in **IBM Plex Sans**; timestamps, source labels and code in **IBM Plex Mono**. All through `next/font`.
  - No images from other sites. Graphics are inline SVG and CSS.

## 2. Pages

Every URL the site launches with.

| URL | Page | Purpose | Rendering |
|---|---|---|---|
| `/` | Front page | The merged feed from all lanes, grouped by day, with the lane tabs, a headline filter and the "new since your last visit" marker. Side panel: follow a lab, start here, get the feeds | prerendered, feed data cached 1 hour |
| `/official` `/press` `/research` `/analysis` `/releases` `/community` | Lane pages | One lane each, with a paragraph on what the lane is and how to weigh it, excerpts where the lane shows them, and the lane's sources | prerendered, cached 1 hour |
| `/labs` | Labs hub | The 24 labs and companies, with their latest headline | prerendered, cached 1 hour |
| `/labs/[lab]` | Lab page | Short factual profile, where the lab publishes, then, for the Chinese labs, "Models from the lab" (its Hugging Face models from the past year, at most 12), "From the lab" (its own posts) and "Coverage" (everything mentioning it) | prerendered, cached 1 hour |
| `/topics` | Topics hub | The eight topics with a description and current item count | prerendered, cached 1 hour |
| `/topics/[topic]` | Topic page | What the topic covers, the tagging rule in words, the tagged items, related guides | prerendered, cached 1 hour |
| `/sources` | Sources directory | Every source by lane: what it is, site link, feed URL, status at the last refresh. Buttons for the OPML file and the combined feed | prerendered, cached 1 hour |
| `/guides` | Guides hub | The 13 launch guides grouped as Start here, Reading the news, Under the hood | static |
| `/guides/[slug]` | Guide | One article | static |
| `/glossary` | Glossary | About 45 terms, each two or three sentences, linked to guides | static |
| `/about` `/how-it-works` `/contact` `/privacy` `/terms` `/disclosure` | Trust pages | `/how-it-works` is the editorial policy: how the feed is assembled and tagged, how guides are written, corrections | static |
| `/connect` | Connect an assistant | The MCP server's address, set-up steps for the common AI clients (each linked to the vendor's own page), the tools, and what to expect | static |
| `/mcp` | MCP server | The feed as tools for AI assistants (section 3). Answers `POST` only; a browser that opens it is sent to `/connect` | on request, feed data cached 1 hour |
| `/advertise` | Sponsorship | Audience, placements, contact | static |
| `/sierra-agi` | Note on the old site | What agifans.com used to be and where that work lives now; target of the old-URL redirects | static |
| `/feed.xml` | Combined RSS | The front page as an RSS 2.0 feed (headline, link, source) | generated, cached 1 hour |
| `/sources.opml` | OPML | All source feeds as an OPML 2.0 file for feed readers | generated, static |
| `/guides/feed.xml` | Guides RSS | The site's own articles | generated, static |
| `/sitemap.xml` `/robots.txt` `/llms.txt` `/ads.txt` | Machine-readable | `sitemap.xml` and `llms.txt` (a plain-text summary of the site for AI assistants) are generated from one list of pages. `robots.txt` allows every crawler and names the AI ones. `ads.txt` answers 404 until an ad ID is set | generated |

**Navigation:** Feed · Labs · Topics · Guides · Glossary · Sources, and a “Try with AI” button to `/connect` that stays in view on a phone while the links scroll. Feed pages add a row of lane tabs (All, Official, Press, Research, Analysis, Releases, Community) that scrolls sideways on a phone.

**Footer:** Feed (the lanes) · Learn (Guides, Glossary, Labs, Topics) · Site (About, How it works, Sources, Connect an assistant, Advertise, Contact) · Legal (Privacy, Terms, Disclosure) · feed links · a line stating that headlines belong to their publishers and that the site is independent of every lab.

## 3. The core feature

The feed.

- **What the visitor does, step by step:**
  1. Opens the front page and sees today's headlines, newest first, under a date heading, each with its source, lane and time.
  2. On a return visit, sees "N new since your last visit" and a marker on each new headline.
  3. Narrows the list by choosing a lane tab, a lab or a topic, or by typing in the filter box.
  4. Clicks a headline and goes to the publisher's page in a new tab.
- **Inputs:** one text field, "Filter headlines". Any text; matches case-insensitively against headline and source name; every word typed must match. Empty shows everything. No matches shows "No headlines match" with a button to clear. The current filter is mirrored to `?q=` in the address so a filtered view can be shared.
- **Logic:**
  - **Sources** are declared in `src/data/sources.ts`: id, name, lane, home page, feed URL, kind (`rss`, `hn` or `hf`), allowed link hosts, optional `filter: "ai"`, optional per-source `cap`, optional `lab`, optional `topics`, optional `titlePrefix`, a one-sentence description, and the date the feed was last verified by hand.
  - **Fetch:** all sources in parallel, each with an 8 second timeout and a generic feed-reader User-Agent. The body is read as a stream — at most 1.5 MB of the body is read (several feeds carry their whole archive), the `<item>`/`<entry>` blocks are located, and only up to 50 of them (the first and last 25, so oldest-first feeds work too) are parsed; the newest 25 are kept. A source that times out, errors or does not parse is recorded as failed and contributes nothing; it never fails the page.
  - **Normalise each entry:** title (tags stripped, entities decoded, whitespace collapsed, at most 200 characters), link (first `http(s)` link; Atom `rel="alternate"` preferred), published time (`pubDate`, `published`, `updated` or `dc:date`), excerpt (the feed's own summary, cleaned, cut at a word boundary to at most 200 characters with an ellipsis; dropped if under 40 characters or if it repeats the title). Entries without a title, link or parseable date are dropped, as are entries dated more than an hour in the future.
  - **Host check:** an entry is kept only if its link's host equals one of the source's allowed hosts or is a subdomain of one. This is what makes third-party-generated feeds safe to use.
  - **AI filter:** for sources marked `filter: "ai"` (general publications) and for Hacker News, an entry is kept only if its title or excerpt matches the AI term list in `src/data/terms.ts`.
  - **Hacker News:** one call to the public HN Search API for recent stories above 150 points, AI filter on the title. If a story's URL is already in the feed, that item gains "N points on HN" with a link to the discussion instead of appearing twice. Otherwise it becomes a Community item whose headline links to the story and whose discussion link goes to HN.
  - **Hugging Face:** one call per organisation to the public models API (`kind: "hf"`), used for the Chinese labs, most of which have no feed. A model is kept once it has 100 likes; copies converted to another format or precision and base versions are skipped by name. The headline is the model's name with the maker in front, the link is its page, and the time is when that page was created, usually within a week of the launch but sometimes a month off (`docs/LAUNCH.md` has the comparison). The API gives no launch time. The same answer also fills a separate list, `models`, that reaches back a year and is shown only on lab pages, so the feed, its counts and the MCP tools stay at 30 days.
  - **De-duplicate:** by canonical URL (lower-case host, no `www.`, no fragment, no `utm_*`, `ref`, `source`, `fbclid`, `gclid` parameters, no trailing slash), then by identical normalised title. When two entries collide the one from the higher-priority lane wins (Official, Research, Press, Analysis, Releases, Community), then the earlier one.
  - **Tag:** each item gets zero or more topics and labs by the keyword rules in `src/data/topics.ts` and `src/data/labs.ts`, matched against title and excerpt. An item from a lab's own source always carries that lab. Every Releases item carries the open-source topic, and a source can add fixed topics of its own.
  - **Window and caps:** items older than 30 days are dropped. The front page shows the newest 150 items from the last 7 days with at most 8 per source (3 for sources with a lower `cap`, such as release feeds). Lane, lab and topic pages show up to 100 items from the last 30 days, without the per-source cap on a lane page's own sources.
  - **Excerpts** are shown on Official, Research and Analysis items on lane, lab and topic pages. Press, Releases and Community items are always headline-only. The front page is headline-only throughout.
  - **Refresh rule:** the aggregated result is cached for one hour (`'use cache: remote'` with an hourly cache life, one copy shared by all pages). Pages are prerendered and revalidated in the background, so a visitor never waits on source feeds.
- **Outputs:** day headings ("Sunday, 22 November"; days are UTC), rows of headline, source name, lane label, time (UTC in the HTML, rewritten in the browser to a relative time such as "3h ago" with the local date as a tooltip), optional HN points link, optional excerpt. A line under the tabs says when the feed was last refreshed and how many sources answered.
- **Edge cases:**
  - One source down: it drops out, the Sources page shows "no response at last refresh".
  - Everything down, or fewer than 20 items overall: the page shows the saved copy in `src/data/snapshot.json` (written by `pnpm snapshot`, committed) with a notice that live sources could not be reached. The build therefore succeeds with no network.
  - A lab or topic with no items in the window: the page keeps its profile and says "Nothing in the last 30 days", with links to the lab's own site.
  - Feed with HTML in titles, CDATA, numeric entities, relative links, or dates without a timezone (treated as UTC): handled in normalisation and covered by tests.
  - JavaScript disabled: the full list is in the HTML; only the filter, relative times and "new" markers are missing.
- **Worked examples to verify against** (unit tests assert each):
  1. `canonicalUrl("https://WWW.Example.com/a/b/?utm_source=x&id=2&ref=hn#top")` → `https://example.com/a/b?id=2`
  2. `cleanText("<p>Hello&nbsp;<b>world</b> &amp; &#8220;friends&#8221;</p>")` → `Hello world & “friends”`
  3. `excerpt(text of 260 characters made of 5-letter words)` → at most 200 characters, ends with `…`, does not cut a word.
  4. Tagging `"OpenAI releases GPT-5.5 with a 1M-token context window"` → labs `[openai]`, topics include `models`.
  5. Tagging `"Nvidia and xAI plan a $10 billion data center in Memphis"` → labs `[nvidia, xai]`, topics include `compute` and `business`.
  6. Tagging `"EU delays AI Act enforcement after industry lobbying"` → topics include `policy`; no labs.
  7. AI filter: `"Apple unveils a thinner iPad"` → dropped; `"Chatbot maker fined over AI training data"` → kept.
  8. Merge: two entries titled "Introducing Gemma 4" from two Google sources with different URLs → one item (the earlier). A Hacker News story with 412 points whose URL equals an existing item's → no new item; the existing item shows "412 points on HN".
  9. Host check: an entry from the community-built Anthropic feed linking to `https://www.anthropic.com/news/x` is kept; one linking to `https://example.org/x` is dropped.
  10. Day grouping: items at `2026-11-22T01:00Z` and `2026-11-21T23:00Z` → two groups, `2026-11-22` then `2026-11-21`.
- **For AI assistants:** an MCP server at `/mcp` (Streamable HTTP, stateless, no key) with two read-only tools. `get_ai_news` takes `lane`, `lab`, `own_posts`, `topic`, `source`, `query`, `since`, `limit` (25, at most 100) and `offset`; with no filter it returns the front page, with any filter every match from the last 30 days without the per-source cap. `own_posts` uses the same rule as "From the lab" on the lab pages. `list_news_sources` returns the source ids and whether each answered. Both read the same cached feed as the pages, and excerpts follow the same rule: never for Press, Releases or Community. Guides and glossary are not offered.
- **State and sharing:** `?q=<filter text>` on feed pages. The last-visit time is kept in the browser's local storage (`agifans:lastSeen`) and never sent anywhere.

## 4. Data

| Data | Where it comes from | Stored as | Refreshed |
|---|---|---|---|
| Source list (93 sources) | Each feed URL fetched and parsed on 2026-11-22, the Chinese labs and publications on 2026-12-30; see the lanes below | `src/data/sources.ts` | By hand; status shown live on `/sources` |
| Feed items | The sources' RSS/Atom feeds, the HN Search API (`hn.algolia.com/api/v1/search_by_date`) and the Hugging Face models API (`huggingface.co/api/models`), no keys | Not stored; aggregated in memory | Hourly cache |
| Fallback snapshot | `pnpm snapshot` runs the same aggregation and writes the result | `src/data/snapshot.json` | When the command is run |
| Labs (24) | Written for this site from the labs' own pages | `src/data/labs.ts` | By hand |
| Topics (8) and AI terms | Keyword rules written for this site | `src/data/topics.ts`, `src/data/terms.ts` | By hand |
| Glossary | Written for this site, sourced like the guides | `src/data/glossary.ts` | By hand |
| Affiliate registry, sponsors | Verified URLs | `src/data/affiliates.ts`, `src/data/sponsors.ts` | By hand |

**Sources by lane** (final list and URLs live in `src/data/sources.ts`):

- **Official:** OpenAI News, Google DeepMind, Google The Keyword (AI), Anthropic News*, Anthropic Engineering*, Mistral AI, Microsoft Azure AI blog, The Official Microsoft Blog (AI filter), Engineering at Meta (AI filter), Hugging Face, NVIDIA Blog (AI filter), AWS Machine Learning Blog, Together AI, Ollama, Replicate, GitHub Blog AI & ML, Cloudflare Blog AI, Qwen Research, inclusionAI Blog (Ant Group).
- **Research:** Google Research, Microsoft Research, Apple Machine Learning Research, Anthropic Research*, Berkeley AI Research, MIT News (AI), Allen Institute for AI, METR, AI Alignment Forum, Epoch AI, CSET.
- **Press:** TechCrunch AI, The Verge AI, Ars Technica AI, Wired AI, MIT Technology Review AI, The Register AI/ML (AI filter), The Guardian AI, The Decoder, IEEE Spectrum AI, InfoQ AI/ML (AI filter), SiliconANGLE AI, ZDNET (AI filter), 404 Media (AI filter), Quanta Magazine (AI filter), Pandaily (AI filter), TechNode AI (AI filter).
- **Analysis:** Import AI, Interconnects, One Useful Thing, Ahead of AI, AI as Normal Technology, Don't Worry About the Vase, Marcus on AI, Last Week in AI, Understanding AI, Transformer, Exponential View (AI filter), Hyperdimensional, Dwarkesh Podcast, ChinAI, Recode China AI, AI Safety Newsletter, Ben's Bites, Simon Willison, Latent Space, Eugene Yan.
- **Releases** (GitHub release feeds; nightly, alpha, beta and release-candidate builds are skipped): Ollama, Transformers, vLLM, Open WebUI, MLX LM, Claude Code, Codex CLI, Gemini CLI, LangChain, Model Context Protocol, Diffusers, Unsloth, OpenAI Agents SDK. New models from Chinese labs, read from Hugging Face: DeepSeek, Qwen, Moonshot AI, Z.ai, MiniMax, Tencent, Baidu, ByteDance Seed, StepFun, Xiaomi MiMo, Ant Group (inclusionAI), SenseTime, OpenBMB.
- **Community:** Hacker News (stories above 150 points matching the AI terms).

\* Anthropic has no feed of its own. These feeds are generated by the open-source project Olshansk/rss-feeds; the host check restricts them to anthropic.com, and the Sources page says so. The same project's Meta AI and xAI feeds were tried and dropped during the build: both had stopped updating (last entries July and September 2026). Meta is followed through Engineering at Meta, xAI through other sources' coverage.
**Chinese labs (2026-12-30).** Their blogs were tried first. Two advertise a working RSS feed and are read directly: Qwen Research (https://qwen.ai/research/rss, not the old one at qwenlm.github.io, which stopped in September 2025) and the inclusionAI blog. None was found for DeepSeek, Kimi, Z.ai, MiniMax, ByteDance Seed, ERNIE, Hunyuan, MiMo, StepFun, SenseTime or OpenBMB. OpenRouter publishes a list of new models with better launch dates and the API-only ones, but its terms forbid copying its data by script or using it without permission, so it is not used. The labs' own changelogs were checked next. Kimi's (https://platform.kimi.ai/docs/platform-changelog) answers at an RSS address the page does not advertise; it has one entry per month, dated by its last edit (28 December for a model launched on the 22nd), has no launch entry for Kimi K3.1 Pro, and Kimi's platform terms, which cover its documentation and websites, forbid extracting data other than through its APIs. Z.ai's feed stopped on 26 August 2026. MiniMax and DeepSeek give exact dates but no feed, and their terms restrict copying. So these pages are linked from `/topics/chinese-ai` (`launchLists` in `src/data/topics.ts`) and not read. The South China Morning Post's feeds work; its terms were not read, so it was not added.
Five sources could not be fetched from the build machine's network on 2026-11-22 and were checked from Vercel after the first deployment. Simon Willison, Latent Space and Eugene Yan answered and stayed. VentureBeat refused automated requests from both networks and The Gradient returned nothing from the last 30 days, so both were removed.

## 5. Content at launch

| # | Title | URL | The question it answers | Links to | Commercial links |
|---|---|---|---|---|---|
| 1 | How to follow AI news without drowning | `/guides/how-to-follow-ai-news` | What is a sane routine for keeping up, and which kind of source deserves which kind of trust? | Front page, lane pages, `/sources`, guides 12 and 4 | none |
| 2 | What is AGI? The definitions the labs actually use | `/guides/what-is-agi` | What do OpenAI, Google DeepMind and others mean by AGI, and why do the definitions differ? | `/labs`, glossary, guides 3 and 5 | none |
| 3 | What is an LLM? A plain-language explanation | `/guides/what-is-an-llm` | How does a large language model work, in terms a newcomer can follow? | Guides 6, 2 and 13; glossary | none |
| 4 | How to read a model release announcement | `/guides/how-to-read-a-model-release` | Which parts of a launch post matter (benchmarks, context window, price, availability, model card) and which are marketing? | `/topics/models`, guides 5, 6 and 7 | none |
| 5 | AI benchmarks explained: what the scores really measure | `/guides/ai-benchmarks-explained` | What are MMLU, GPQA, SWE-bench Verified, ARC-AGI, Humanity's Last Exam, METR time horizons and arena rankings, and what can't they tell you? | `/topics/models`, guides 4 and 2 | none |
| 6 | Tokens and context windows: what the numbers mean | `/guides/tokens-and-context-windows` | What is a token, what is a context window, and why do they set price and limits? | Guides 3, 4 and 10 | none |
| 7 | Open weights vs open source: what "open" means in AI | `/guides/open-weights-vs-open-source` | What is the difference between open-source, open-weight and closed models, and what do the licences allow? | `/topics/open-source`, `/releases`, guides 8 and 4 | none |
| 8 | How to run an LLM on your own computer | `/guides/run-an-llm-locally` | What do I need to run a model locally, with which tools, and when is renting a GPU the better choice? | `/releases`, `/topics/open-source`, guides 7 and 6 | `runpod`, `amazon-gpu-search` |
| 9 | AI agents and MCP explained | `/guides/ai-agents-and-mcp` | What is an AI agent, what is tool use, and what is the Model Context Protocol? | `/topics/agents`, guides 3 and 10 | none |
| 10 | RAG vs fine-tuning vs long context | `/guides/rag-vs-fine-tuning` | What are the three ways to give a model knowledge it was not trained on, and when is each used? | Guides 6, 9 and 3 | none |
| 11 | AI safety vocabulary: alignment, evals and red teaming | `/guides/ai-safety-vocabulary` | What do the safety terms in the news mean, and what are the labs' published safety frameworks? | `/topics/safety`, `/topics/policy`, guides 2 and 5 | none |
| 12 | AI news RSS feeds that work, and the labs with none | `/guides/ai-news-rss-feeds` | Which AI labs and publications have RSS feeds, what are the URLs, and what to do about the ones without? | `/sources`, `/sources.opml`, `/feed.xml`, guide 1 | none |
| 13 | Where to learn how LLMs work: courses and books | `/guides/learn-how-llms-work` | What are the best free and paid resources to go from reader to understanding the technology? | Guides 3 and 8, glossary | `coursera-*`, `manning-*`, `amazon-*` book links |

Plus the glossary (about 45 terms), twelve lab profiles, seven topic descriptions and six lane descriptions.

**Rules for this site's content:**
- Authoritative sources are primary ones: the lab's own post, model card or documentation; the paper on arXiv; the standard's own site (OSI, modelcontextprotocol.io); the benchmark's own page. Every specific claim (a definition, a date, a number, a quotation) links to one.
- AI moves monthly. Guides explain concepts and methods that stay true, and avoid "the best model is X", current leaderboard positions, prices and context sizes of specific models. Where a number is needed as an example, it is described as an example and dated.
- No claims of hands-on testing, no invented people, no predictions about when AGI arrives presented as fact. Forecasts are attributed to whoever made them.
- The site takes no side between labs. Lab profiles state what a lab makes and where it publishes, nothing evaluative.
- Feed items are never rewritten or summarised. Headline, source, time, link, and for non-press lanes the source's own summary cut to 200 characters.

## 6. Search

- **Queries the site is built to answer:**
  - Front page and lanes: "AI news feed", "LLM news", "AI news aggregator", "AI lab announcements", "open source LLM releases".
  - Lab pages: "<lab> news", "<lab> announcements", "does <lab> have an RSS feed".
  - Sources and guide 12: "AI news RSS feeds", "OpenAI RSS feed", "Anthropic RSS feed", "AI blogs OPML".
  - Guides: "what is AGI", "AGI definition OpenAI", "what is an LLM", "what is a context window", "what is a token in AI", "open weights vs open source", "how to run an LLM locally", "what is MCP", "what is an AI agent", "RAG vs fine-tuning", "what is SWE-bench", "what is ARC-AGI", "how to keep up with AI news", "what is AI alignment", "how to learn LLMs".
  - Glossary: "<term> meaning AI".
- **Structured data by page type:** `WebSite`, `Organization` and `FAQPage` (the visible "About AGI Fans" questions) on the front page; `CollectionPage` and `BreadcrumbList` on lane, lab, topic, hub and sources pages, with the refresh time as `dateModified` where the page shows the feed, an `ItemList` of the site's own sub-pages on the labs, topics and guides hubs, and `FAQPage` for the two visible questions on each lab page; `Article` and `BreadcrumbList` on guides, with `FAQPage` only where a visible questions section exists; `DefinedTermSet` on the glossary; `Organization` and `AboutPage` on the About page. Headlines from other publishers are not marked up. No ratings or reviews anywhere.
- **Redirects from the domain's old URLs** (permanent, to `/sierra-agi`): `/picedit`, `/the-ruby-cast`, `/history`, `/links`, `/files`, `/utilities`, `/welcome`, `/home`, `/projects`, `/projects/*`, `/projects-1`, `/projects-1/*`, `/news`, `/news/*`. The old `/contact` path is now this site's contact page.
- **Unknown addresses** answer 404, including unknown slugs under `/labs/`, `/topics/` and `/guides/` (rewrite pattern from the build guide, generated from the same data files).

## 7. Monetization

- **Affiliate programs:** Coursera (Impact) and Manning for courses and books in guide 13; Amazon Associates for books in guide 13 and a hardware search link in guide 8; Runpod referral link in guide 8. All through `src/data/affiliates.ts` and `<AffiliateLink>`, plain URLs until an ID is set. A disclosure line sits above the first commercial link on those two guides.
- **Ad slots:** `feed-mid` (between the second and third day group on feed pages), `guide-mid` (after the first section of a guide), `guide-end` (after a guide), `sidebar` (front page side panel, desktop only). Reserved height, nothing rendered until `adsenseClient` is set. `ads.txt` follows the same switch.
- **Sponsorship:** `/advertise` offers a labelled sponsor row at the top of the feed, a "supported by" line on guides, and a sponsored guide. `src/data/sponsors.ts` is empty at launch; adding an entry shows the row with `rel="sponsored nofollow"` and a visible "Sponsor" label.
- **Newsletter:** `<NewsletterSignup>` prepared and off; renders when `newsletterFormUrl` is set.
- **Everything is off at launch** and switches on from `src/site.config.ts`.

## 8. Technical

- **Stack:** Next.js (App Router, TypeScript, Tailwind) on Vercel, as scaffolded by `create-next-app`. Version-specific rules come from `node_modules/next/dist/docs/`.
- **Dependencies beyond the scaffold:** `fast-xml-parser` (parses the feed entries), `gray-matter` (guide frontmatter), `react-markdown` and `remark-gfm` (render guides, with tables, into React so commercial links go through `AffiliateLink`), `@vercel/analytics`, `@modelcontextprotocol/server` (the MCP server) and `zod` (its input and output schemas), `vitest` (tests).
- **Rendering and caching:** everything is prerendered. The aggregation function is the only thing that fetches; it is cached for an hour and shared by every feed page, the combined RSS and the Sources status. Guides, glossary and trust pages are fully static. In the browser: the headline filter, relative times, the "new since last visit" marker, the mobile menu.
- **Tests:** URL canonicalisation, text cleaning and excerpts, RSS and Atom entry parsing from fixtures (CDATA, entities, missing dates, relative links), host check, AI filter, tagging rules, de-duplication and HN merge, caps and windows, day grouping, OPML and RSS output. The ten worked examples above are among them.
- **No database, no login, no paid services, no secrets needed to build.**

## 9. Out of scope for launch

- **Story clustering** (grouping several outlets' coverage of one event): needs fuzzy matching that is easy to get wrong; on the roadmap.
- **AI-written summaries or a daily digest:** billed model calls; model features are on-request.
- **Archive pages by date:** the site keeps no history beyond what sources' feeds list; needs storage.
- **arXiv listings:** hundreds of papers a day; useless without ranking.
- **Per-source pages:** they would be dozens of near-identical thin pages; the directory covers them.
- **Model release tracker:** the runner-up concept; needs manual upkeep. Roadmap.
- **Email delivery, accounts, saved items, comments.**

## 10. Done means

- [ ] The core feature works and matches every worked example in section 3
- [ ] Every page in section 2 exists and every article in section 5 is written
- [ ] `lint`, tests and `build` pass
- [ ] `site_check.py` reports no errors locally and on the live site
- [ ] The site has been looked at on desktop and phone widths
- [ ] Live on Vercel, repository connected, domain attached
- [ ] `MONETIZATION.md` and `LAUNCH.md` written
