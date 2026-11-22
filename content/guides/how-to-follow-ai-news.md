---
title: "How to follow AI news without drowning"
description: "A 15-minute routine for keeping up with AI, the six kinds of source and how far to trust each, and five questions to ask of any headline."
summary: "A 15-minute routine, the six kinds of source and how far to trust each, and five questions to ask of any headline."
category: "Start here"
order: 1
published: 2026-11-22
updated: 2026-11-22
faq:
  - q: "How often does the AGI Fans feed update?"
    a: "About once an hour. Every page shows when it was last refreshed and how many of its sources answered."
  - q: "Is there one source that is enough on its own?"
    a: "No single source is. The closest thing is a pairing: the labs’ own announcements for what happened, and one independent analyst you trust for what it means."
  - q: "Do I need to be on social media to keep up?"
    a: "No. Almost everything that matters is published on a blog, a paper server or a code repository first, and those have feeds. Social media adds speed and gossip, and takes a lot of attention in exchange."
---

You do not need to read everything, and nobody who looks well informed does. A workable routine is one pass a day over headlines from primary sources, one or two long pieces of analysis a week, and a habit of checking the original announcement before believing a claim about it. That takes about fifteen minutes a day. The rest of this guide is how to do it.

## Why keeping up feels impossible

Three things make AI news harder to follow than most beats.

**Volume.** Dozens of labs, hundreds of startups, thousands of papers a month. A single week can bring several model releases, each with its own benchmark table.

**Incentives.** A launch post is written by the people selling the product. Press coverage on launch day is often a rewrite of that post, because reporters got it under embargo and have had no time to test anything. Social media rewards whoever sounds most certain.

**Vocabulary.** Headlines assume you know what a context window is, what SWE-bench measures and why "open weights" is not the same as "open source". If you do not, every story reads as either magic or noise. The [guides](/guides) and the [glossary](/glossary) on this site exist to fix that part.

## Know what kind of source you are reading

The most useful habit is to notice *who* is talking before you take in what they say. This site sorts every source into six lanes for that reason.

| Lane | What it is good for | What to watch for |
|---|---|---|
| [Official](/official) | What was actually announced, in the lab's own words | It is marketing. The lab picks its own comparisons |
| [Research](/research) | The evidence: papers and the posts that explain them | One paper is one result. Wait for others to reproduce it |
| [Press](/press) | What the labs did not announce: money, lawsuits, leaks, policy | Launch-day stories often repeat the press release |
| [Analysis](/analysis) | What it means, from people who follow the field closely | Every writer has a known point of view. Read more than one |
| [Releases](/releases) | Software that shipped, with version numbers | Dry by design. The detail is in the release notes |
| [Community](/community) | What working developers found worth arguing about | Popularity, not verification |

No lane is the trustworthy one. They answer different questions. "Did this happen?" is a question for Official and Releases. "Is it as good as they say?" is a question for Research and Analysis, usually a few days later.

## A 15-minute routine

1. **Scan the headlines once a day.** Open the [front page](/) and read down the day. You are looking for the two or three things that are actually new, not reading articles yet. If you were here yesterday, the page marks what has appeared since.
2. **Open at most three.** Choose the ones you would be embarrassed not to know about tomorrow.
3. **For anything that claims a big step, go to the source.** If the press says a lab released something remarkable, find the lab's own post in the [Official lane](/official) or on the [lab's page](/labs). Check what was released, to whom, and what was measured. [How to read a model release](/guides/how-to-read-a-model-release) lists what to look for.
4. **Once a week, read one long piece of analysis.** The writers in the [Analysis lane](/analysis) do the work of connecting the week's events. One good roundup replaces a hundred headlines.
5. **Once a month, look at one topic end to end.** Pick [safety](/topics/safety), [chips](/topics/compute) or whatever you have been ignoring, and read a month of headlines in one sitting. Trends that are invisible day to day are obvious at that distance.

That is the whole routine. Missing a day costs nothing: anything important will still be on the page tomorrow, with better coverage.

## Five questions for any AI headline

1. **Who is the source?** A lab about its own product, a reporter with named sources, a researcher about their own paper, or someone repeating one of those?
2. **Is it available, or only announced?** "Released", "in preview", "due later this year", "in a paper" and "reportedly planning" are five different things. Many announcements describe something you cannot use yet.
3. **What was measured, and by whom?** A benchmark score from the lab's own launch post is a claim. The same score reproduced by an outside group is evidence. [AI benchmarks explained](/guides/ai-benchmarks-explained) covers what the common scores do and do not show.
4. **Compared with what?** "Best ever" against the lab's own previous model is not "best available". Look for which competitors are missing from the chart.
5. **Who benefits if I believe this?** This applies to the sceptics as much as to the enthusiasts. Criticism is a business too.

## Words that should slow you down

Some words appear in AI headlines far more often than the events they describe:

- **"Breakthrough", "game-changing", "revolutionary".** Ask what can be done today that could not be done last month.
- **"Human-level", "AGI", "superintelligence".** These have no agreed definition. [What is AGI?](/guides/what-is-agi) sets out the ones the labs use.
- **"State of the art".** On which test, measured by whom?
- **"Could", "may", "reportedly", "sources say".** Not yet facts.
- **"X is dead."** It never is.

## Build your own feed

If you would rather read in your own app, almost every source here has an RSS feed, and the full list is free to take. The [sources page](/sources) shows each feed address and offers them all as one OPML file that any feed reader can import. [AI news RSS feeds that work](/guides/ai-news-rss-feeds) explains how, and what to do about the labs that publish no feed.

## What you can safely skip

- Screenshots of benchmark charts with no link to where they came from.
- Predictions of the exact month something will arrive.
- Accounts whose only content is "this changes everything".
- Any story you have now seen five times. You know it.

The aim is not to know everything that happened. It is to know what happened that matters, where it came from, and how much of it has been checked.
