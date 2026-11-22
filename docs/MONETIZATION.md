# AGI Fans: turning it into income

Everything below is built and switched off. Each stream turns on by filling in a value in `src/site.config.ts` and pushing; Vercel redeploys by itself.

A new site earns very little until it has visitors, and visitors from search usually take a few months to arrive. A news feed earns mainly from advertising, sponsorship and a newsletter, which all need an audience first. Affiliate income here is secondary and comes from two guides. The order below reflects that.

## Before switching anything on

- [ ] **Vercel plan.** This project is on Vercel's free Hobby plan, which is for non-commercial use. Upgrade the team to Pro before enabling any item below. A site with every stream off is fine on Hobby.
- [ ] Read the Privacy, Terms and Disclosure pages and adjust them to your situation. They are sensible starting points, not legal advice. Terms has no governing-law clause and names no legal entity; add both if you want them.
- [ ] Make sure the contact address on the site (`hello@agifans.com`) reaches you. The mailbox does not exist yet. To use a different address, change `contactEmail` in `src/site.config.ts`.
- [ ] Read the 13 guides before promoting the site. They were checked against their sources when written, but nobody has read them by hand.

The Disclosure and Privacy pages read the same settings, so they update themselves when a stream is switched on: the Disclosure page lists the programmes that are active, and Amazon's required sentence appears only once an Amazon tag is set.

## 1. Affiliate programs (do first: approval is quick and links already exist)

Terms below were read from each programme's own page on 2026-11-22 and can change.

| Program | Covers | Join at | Commission / cookie | Goes in `site.config.ts` as |
|---|---|---|---|---|
| Coursera (Impact network) | Two courses in the learning guide | https://www.coursera.org/about/affiliates | "Up to 45%" per Coursera's page; cookie length: check on signup | `monetization.courseraDeepLinkPrefix` |
| Manning Publications | One book in the learning guide | https://www.manning.com/affiliate-program | 8% of the sale, 30-day cookie, per Manning's page | `monetization.manningAffiliateId` |
| Amazon Associates | Three book links, one hardware search link | https://affiliate-program.amazon.com/ | By product category, see Amazon's rate table after joining; cookie length: check on signup | `monetization.amazonTag` |
| Runpod referral | One link in the local-LLM guide | https://docs.runpod.io/accounts-billing/referrals (your link is in the Runpod console) | Paid in Runpod credits: 5% of referred Serverless spend and 3% of Pod spend for 6 months. A cash programme (10%, through PartnerStack) opens after 25 paying referrals, per Runpod's docs | `monetization.runpodReferralCode` |

What each value is:

- `amazonTag`: your tracking ID, for example `agifans-20`. Added to Amazon links as `?tag=`.
- `courseraDeepLinkPrefix`: in Impact, create a deep link to any Coursera course and copy everything before `?u=`. The site appends `?u=` and the course address.
- `manningAffiliateId`: your affiliate ID from Manning's affiliate panel. Added as `?a_aid=`.
- `runpodReferralCode`: the value after `?ref=` in your referral link.

**Check after setting each one:** open the guide, click a link, and confirm the address looks like the links your dashboard generates. The Coursera and Manning formats above follow how those networks normally build links and could not be tested without an account. If one differs, the fix is a single line in `src/lib/affiliate.ts`.

Links are already on these pages, pointing at the plain pages until an ID is set:

| Page | Links |
|---|---|
| `/guides/learn-how-llms-work` | `coursera-genai-for-everyone`, `coursera-genai-with-llms`, `manning-llm-from-scratch`, `amazon-llm-from-scratch`, `amazon-hands-on-llms`, `amazon-ai-engineering` |
| `/guides/run-an-llm-locally` | `runpod`, `amazon-gpu-search` |

To add or change a product, edit `src/data/affiliates.ts`. Every commercial link on the site comes from that file, and guides use them as `[link text](aff:<id>)`.

Amazon notes:

- The required sentence "As an Amazon Associate I earn from qualifying purchases." appears in the on-page disclosure and on the Disclosure page as soon as `amazonTag` is set, and not before.
- The Amazon links are search links by title, not product pages, because Amazon's pages could not be fetched to verify them. Once you have an account, you can replace them in `src/data/affiliates.ts` with product links from SiteStripe.
- No prices or availability are printed anywhere, as the programme requires.
- Amazon closes accounts that make no sales in the first 180 days, so join when the site has some traffic.

## 2. Display ads (do when the site has steady traffic)

- Ad slots exist at four positions: `feed-mid` (after the second day of headlines on the front page, lane pages and topic pages), `guide-mid` (after the first section of a guide), `guide-end` (after a guide) and `sidebar` (front page, desktop only). They render nothing until configured, and reserve their height when on.
- Apply to Google AdSense once there is consistent traffic and the content has been live a few weeks. Reviewers look for original content and the About, Contact and Privacy pages, which are in place. The guides, glossary and lab profiles are the original content; a reviewer who sees only the feed may consider the site an aggregator, so make sure the guides are indexed first.
- Set `monetization.adsenseClient` to your publisher ID (`ca-pub-…`). The ad script loads and `/ads.txt` starts serving the correct line automatically. Then create ad units in AdSense and put each unit's ID in `monetization.adsenseSlots` for the position you want. A position with no ID stays empty.
- Later, with a developer-heavy audience, EthicalAds (https://www.ethicalads.io/publishers/, which says it looks for developer-focused sites with 50k+ pageviews a month) or Carbon Ads (https://www.carbonads.net/) may pay better and need no consent banner. Either would need its own small component in place of the AdSense one in `src/components/AdSlot.tsx`.
- [ ] **Before ads go live for visitors in the EU, UK or Switzerland**, add a consent banner from a Google-certified provider and update the Privacy page. This is not built yet because nothing on the site needs consent today.

## 3. Sponsorship

- `/advertise` describes the audience and what a sponsor can buy: a labelled sponsor line at the top of the front page, a "Supported by" line on every guide, or a sponsored guide.
- A sponsor is added as one entry in `src/data/sponsors.ts` (name, one sentence, link, start and end dates). It appears and disappears by date, is always labelled, and its link is always `rel="sponsored nofollow"`. Unlabelled paid links are what get sites removed from search, so the components do not offer that.
- `/advertise` deliberately quotes no traffic numbers. Send real figures from Vercel Analytics when someone asks.
- Worth pitching to, once there is traffic to show: GPU cloud and inference providers, model API companies, developer tools for building with LLMs, course and book publishers, and other AI newsletters (a swap costs nothing). These are the same companies that sponsor AI newsletters.

## 4. Newsletter

Prepared and off. Create an account with an email provider (Buttondown, beehiiv and Kit all offer a hosted signup page), put that page's address in `monetization.newsletterFormUrl`, and a signup block appears at the top of the front page's side panel. The site never stores an email address itself.

A newsletter needs something to send. The simplest honest version is a weekly email of the ten headlines you found most important, with a line on each. That is manual work, about half an hour a week. An automated summary would need model calls, which are billed; see the feature roadmap in `LAUNCH.md`.

## 5. Links from other sites

The parts of this site most likely to be linked to are the sources directory (`/sources`), the OPML file (`/sources.opml`), the combined feed (`/feed.xml`) and the guide "AI news RSS feeds that work, and the labs with none". Ways to help that along:

- **Answer the question where it is asked.** "How do you keep up with AI?" comes up constantly on Hacker News, Reddit (r/LocalLLaMA, r/MachineLearning, r/rss) and Product Hunt. When it does, the OPML file is a useful answer. Post it as that, once, where it fits.
- **Tell the sources.** The independent writers in the Analysis lane and the maintainers of the generated-feed project are easy to reach. A short note saying they are listed, with the offer to change or remove the entry, is polite and sometimes earns a mention.
- **Offer the list to collections.** Curated lists of RSS feeds and AI resources on GitHub accept additions. The OPML file and the sources page are a fit.

Do not buy links or trade them. It is the fastest way to lose the search traffic everything else depends on.

## What will move the numbers

1. **More guides that answer definitional searches.** The roadmap in `LAUNCH.md` lists the next ones. Each is a page that can rank by itself and sends readers to the feed. Guides are also what an ad network reviews.
2. **More lab pages.** "<lab> news" searches are specific and the pages build themselves from the feed. Adding a lab is one entry in `src/data/labs.ts`.
3. **Search Console.** Add the site as soon as DNS is live, submit the sitemap, and watch which guide and lab pages get impressions first. Write the next guides around the queries that show up there.
