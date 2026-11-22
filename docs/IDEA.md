# AGI Fans: the idea

**Domain:** agifans.com · **Language:** English · **Date:** 2026-11-22

## The concept

AGI Fans is a front page for people who follow the race to AGI: one fast, text-only feed that gathers what the AI labs publish themselves, what the press reports, what researchers and independent writers say about it, and what ships in open source, refreshed every hour and always linking out to the original. Around the feed sit the things a headline assumes you already know: a page per lab, topic pages, a glossary, and plain-language guides to reading model releases, benchmarks and the vocabulary of the field. People come back because it replaces checking twenty sites, and because it shows what is new since their last visit.

The direction (a news feed for AI and LLM news) was set by the owner. The work here was choosing the best version of it.

## Why this domain

"AGI fans" reads as "people who are enthusiastic about artificial general intelligence". A visitor typing it expects a place made for enthusiasts who want to keep up, not a trade publication or a vendor blog. A feed organised around the labs racing toward AGI, with explainers for newcomers, is what that person hoped to find. The `.com` ending sets no market, so the site is in English for an international audience.

**What the domain has been:** From December 2010 until summer 2026 (last archived capture 2026-08-09) agifans.com was a personal Google Sites page by Lance Ewing about a different AGI: Sierra's Adventure Game Interpreter, the engine behind King's Quest and Space Quest. It hosted his PICEDIT picture editor, "The Ruby Cast" demo and release notes. It was a real site, not a parking page, so links from retro-gaming sites still point at it. Today the domain serves a registrar parking redirect (`/lander`).

That history is about an unrelated subject, and the owner's direction is AI news, so the topical value of the old links is not carried over. To stay useful to anyone who arrives through one of them, the old addresses (`/picedit`, `/the-ruby-cast`, `/news/...`, `/history`, `/links`, `/files`, `/utilities`, `/projects/...`) redirect to one short page that says what used to be here and links to where that work lives now. Nothing in the domain's past suggests a search penalty.

## Who it is for

- Enthusiasts, students, developers and curious professionals who want to keep up with AI without living on social media. They arrive wanting to know "what happened today" or "what did OpenAI / Anthropic / Google just ship".
- Newcomers who landed on a headline full of terms they do not know (context window, open weights, SWE-bench, MCP) and need a clear, sourced explanation.
- People building their own reading setup who search for working RSS feeds for AI news and find that several labs have none.

## What gets built

**Core feature:** An aggregated news feed built from 74 public RSS and Atom feeds plus the public Hacker News search API, fetched on the server and cached for an hour. Each entry is a headline, the source name, the time and at most a short excerpt of the source's own summary, linking to the original. Entries are de-duplicated, sorted by time and grouped by day. The feed is organised in six lanes that tell a reader how to weigh what they see: Official (the labs' own announcements), Press, Research, Analysis (independent writers and newsletters), Releases (open-source release notes) and Community (AI stories doing well on Hacker News). Every item is also tagged with topics and with the labs it mentions, by transparent keyword rules, which gives a page per lab ("everything about Anthropic today, official and reported") and a page per topic. In the browser, the feed marks what is new since the visitor's last visit and filters headlines as they type. No model calls, no database, no login.

What makes it better than what exists: most "AI news aggregators" are either general news apps, newsletters that want an email address, or sites that rewrite other people's articles. This one is primary sources first, shows where everything comes from, is readable in ten seconds on a phone, and gives its whole source list away.

**Around it:**
- **Sources directory and feeds (the linkable asset):** every source with its verified feed URL, a one-click OPML file to import the whole list into any feed reader, and a combined RSS feed of the front page. Example: "AI news RSS feeds: the working list, and the labs that have none".
- **Lab pages:** OpenAI, Anthropic, Google DeepMind, Meta, Microsoft, xAI, Mistral, NVIDIA and others, each with a short factual profile, where the lab publishes, and its live news.
- **Guides:** evergreen explainers that make the headlines readable. Examples: "What is AGI? The definitions the labs actually use", "How to read a model release announcement", "AI benchmarks explained", "Open weights vs open source".
- **Glossary:** the terms that appear in headlines, each defined in two or three sentences with a link to a guide.

## How it earns

| Stream | How it works here | Programs or buyers | When it switches on |
|---|---|---|---|
| Ads | One slot between day groups on feed pages, one after the first section of a guide, one at the end. Reserved height, nothing rendered until configured | Google AdSense to start; EthicalAds or Carbon Ads (developer and tech audiences) once traffic qualifies. EthicalAds states it wants developer-focused sites with 50k+ pageviews a month | After traffic and approval; needs Vercel Pro and a consent banner for European visitors first |
| Sponsorship | A labelled "Sponsor" row at the top of the feed, a "supported by" line on guides, a sponsored guide. Sold from `/advertise` | AI tool makers, API and GPU cloud providers, developer tools, course providers: the same companies that sponsor AI newsletters | When there is an audience to show a sponsor |
| Affiliate | Only where a reader is deciding: the "run an LLM locally" guide (GPU cloud, hardware) and the "where to learn" guide (courses, books) | Coursera (Impact network; its page states "up to 45%"), Manning (8%, 30-day cookie per its page), Amazon Associates (books, hardware), Runpod (referral credits; cash programme via PartnerStack after 25 paying referrals) | After each programme approves the site |
| Newsletter | A weekly digest signup, prepared and switched off | Any hosted provider (Buttondown, beehiiv, Kit); sponsorship of the newsletter later | When the owner creates a provider account |

Honest expectation: a news feed earns mainly from ads, sponsorship and a newsletter, and those need an audience first. Affiliate income here is secondary and comes from the guides.

## Why it can get visitors

- **Head terms are taken, specific ones are not.** "AI news" belongs to TechCrunch, The Verge and newsletter brands. But the results for "AI news aggregator" are mostly vendor-written listicles recommending general news apps, and the results for "AI news RSS feeds" are feed-reader marketing pages and GitHub lists. A page that lists working, verified feeds with an OPML download, and explains what to do about labs without one, answers that search better.
- **Lab and topic pages** target "<lab> news" style lookups with something a single outlet cannot offer: the lab's own posts next to everyone's coverage.
- **Guides** answer definitional searches ("what is a context window", "open weights vs open source", "what is SWE-bench") where a clear, sourced, current page can rank and where the reader is one click from the feed.
- **Worth linking to:** the sources directory, the OPML file and the combined feed are things people share in "how I keep up with AI" threads, which is a question asked constantly on Reddit, Hacker News and Product Hunt. Recurring advice in those threads is "one aggregator plus the first-party pages", which is this site's structure.
- **Direct and repeat visits:** a short, memorable name and a "new since your last visit" marker give a reason to bookmark it.

## Concepts considered

| | Chosen: Front page feed with lanes, labs and guides | Model release tracker | Weekly written digest |
|---|---|---|---|
| Usefulness | 4/5 | 4/5 | 4/5 |
| Fit with the name | 5/5 | 3/5 | 4/5 |
| Earning path | 3/5 | 3/5 | 4/5 |
| Reachability | 3/5 | 4/5 | 2/5 |
| Upkeep | 5/5 | 2/5 | 1/5 |
| **Total** | **20** | **16** | **15** |

**Model release tracker:** a hand-curated, sourced database and timeline of every notable model release (date, lab, licence, context window, link to the announcement) with a small feed beside it. A strong linkable asset and less crowded in search. It lost because it only stays good if someone updates it every week, a stale tracker is worse than none, and it is a reference site more than the "updated news" feed that was asked for. A light version is on the roadmap in `LAUNCH.md`, built on top of the feed.

**Weekly written digest:** an editorial "this week in AGI" page plus a newsletter, the model that earns best in this niche through sponsorship. It lost because it needs either a person writing every week or a language model summarising the news. The first breaks the low-upkeep rule; the second is a billed model call, and model-powered features are set to on-request for this run. The newsletter signup is still prepared so this can be added later.

## Assumptions and risks

- **Language and audience:** English, international. Chosen because the name is English and `.com` sets no market.
- **Demand was not measured with keyword tools.** It was judged from search results and from recurring "how do you keep up with AI" threads.
- **Sources can change.** All feeds were fetched and parsed on 2026-11-22. Five could not be reached from the build machine's network and were checked from Vercel after the first deployment: three stayed (Simon Willison, Latent Space, Eugene Yan) and two were dropped (VentureBeat refuses automated requests; The Gradient has published nothing recent). A source that fails simply drops out of the page.
- **Anthropic, Meta AI and xAI publish no RSS feed** (their guessed feed addresses return 404). Anthropic's posts come from a community-maintained feed generator (Olshansk/rss-feeds on GitHub, MIT-licensed, updated daily), labelled as such, and only links pointing to anthropic.com are accepted from it. If that project stops, Anthropic's own posts go quiet until replaced; press coverage is unaffected. The same project's Meta AI and xAI feeds had already stopped updating when checked, so they were left out: those two labs appear through coverage (and, for Meta, its engineering blog).
- **Topic and lab tags are keyword rules, not a model**, so some items will be tagged imperfectly. The rules are documented on the site.
- **Headlines only.** The site shows titles, short excerpts and links, never article text. A publisher who wants to be removed can be dropped by deleting one entry in the sources file.
- **Programme terms** quoted above were read from each programme's own page on 2026-11-22 and can change; `MONETIZATION.md` links to them.
- **Vercel Hobby plan** is for non-commercial use. The site launches with every revenue stream switched off; Pro is needed before any is switched on.
- **Later upgrades left out of a zero-cost launch:** clustering several outlets' coverage of one story, an AI-written daily summary (billed model calls), an archive older than what the sources' feeds still list (needs storage), arXiv paper listings (hundreds a day, needs ranking), email delivery.
