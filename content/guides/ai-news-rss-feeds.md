---
title: "AI news RSS feeds that work, and the labs with none"
description: "Working RSS feed addresses for OpenAI, Google DeepMind, Mistral, Hugging Face and more, which AI labs have no feed, the workarounds, and an OPML file of them all."
summary: "Feed addresses that work, the labs that publish none and what to do about them, and one OPML file with every source this site reads."
category: "Start here"
order: 4
published: 2026-11-22
updated: 2026-12-30
faq:
  - q: "Does Anthropic have an RSS feed?"
    a: "Not an official one. When checked on 22 November 2026, the usual feed addresses on anthropic.com returned “not found”. A community project generates feeds from Anthropic’s news, research and engineering pages, and Anthropic’s GitHub repositories have release feeds."
  - q: "What is an OPML file?"
    a: "A small file that lists feed addresses, grouped into folders. Every feed reader can import one, which adds all the feeds in a single step, and export one, which is how you move between readers."
  - q: "Is RSS still used?"
    a: "Yes. Most blogs, newsletters, news sites, podcasts, GitHub repositories and YouTube channels publish a feed, even when they do not advertise it. It remains the simplest way to follow many sources without an algorithm choosing for you."
---

Most AI news sources publish an RSS feed, and a feed reader turns them into one list you control: no algorithm, no account with each site, nothing missed. The addresses below were all fetched and read on 22 November 2026. If you would rather not add them one by one, [download every source this site reads as a single OPML file](/sources.opml) and import it into any reader.

## The feeds, lab by lab

These are official feeds, published by the organisations themselves.

| Source | Feed address |
|---|---|
| OpenAI News | `https://openai.com/news/rss.xml` |
| Google DeepMind | `https://deepmind.google/blog/rss.xml` |
| Google, The Keyword (AI) | `https://blog.google/technology/ai/rss/` |
| Google Research | `https://research.google/blog/rss/` |
| Mistral AI | `https://mistral.ai/news/rss` |
| Microsoft (company blog) | `https://blogs.microsoft.com/feed/` |
| Microsoft Research | `https://www.microsoft.com/en-us/research/feed/` |
| Hugging Face | `https://huggingface.co/blog/feed.xml` |
| NVIDIA | `https://blogs.nvidia.com/feed/` |
| Apple Machine Learning Research | `https://machinelearning.apple.com/rss.xml` |
| AWS Machine Learning | `https://aws.amazon.com/blogs/machine-learning/feed/` |
| Ollama | `https://ollama.com/blog/rss.xml` |
| Qwen (Alibaba) | `https://qwen.ai/research/rss` |
| inclusionAI (Ant Group) | `https://www.inclusion-ai.org/blog/rss.xml` |

The last two were added and read on 30 December 2026.

The press, the independent writers and the research institutes are on the [sources page](/sources), each with its feed address and whether it answered at the last hourly check. There are more than seventy feeds in all.

## The labs that have no feed

Three major labs publish no RSS feed that could be found. On the date above, the conventional addresses on each site returned "not found":

- **Anthropic.** No feed for its news, research or engineering pages.
- **Meta AI.** No feed for the blog at ai.meta.com. Meta's separate engineering blog does have one.
- **xAI.** No feed for its news page.

Most Chinese labs are in the same position. On 30 December 2026 we found no feed for DeepSeek, MiniMax, ByteDance's Seed team, Baidu's ERNIE blog or StepFun, and none for the Kimi research blog; Qwen and Ant Group's inclusionAI, in the table above, are the exceptions. Their open-weight models can be followed on Hugging Face instead, which is what the [Chinese AI models](/topics/chinese-ai) page does.

Microsoft also retired the feed of its dedicated AI blog, which now answers "gone"; its main company blog feed still works and carries the AI posts.

### What to do about them

**Use a generated feed.** The open-source project [Olshansk/rss-feeds](https://github.com/Olshansk/rss-feeds) builds feeds for blogs that lack one by reading their pages on a schedule. Its Anthropic feeds were current when checked, and this site uses them, accepting only links that point to anthropic.com. Its Meta AI and xAI feeds had stopped updating months earlier, which is the risk with any generated feed: it works until the page it reads changes.

**Follow the code instead.** Every GitHub repository has feeds. Add `/releases.atom` to a repository's address to follow its releases:

```
https://github.com/anthropics/claude-code/releases.atom
https://github.com/ollama/ollama/releases.atom
```

For products that ship through GitHub, this is often the earliest and most precise signal there is. The [Releases lane](/releases) is built from feeds like these.

**Let your reader watch the page.** Several feed readers can monitor a web page that has no feed and notify you when it changes. It is less tidy than a real feed, but it needs nothing from the publisher.

**Rely on coverage.** Anything significant a lab announces is reported within the hour by outlets that do have feeds. The [lab pages](/labs) on this site collect that coverage for each lab.

## Feeds you might not know exist

- **Substack newsletters.** Add `/feed` to the newsletter's address. Most of the writers in the [Analysis lane](/analysis) publish this way.
- **arXiv.** Each subject category has a feed, for example `https://rss.arxiv.org/rss/cs.CL` for computation and language and `https://rss.arxiv.org/rss/cs.AI` for artificial intelligence. Be warned that these list every new paper, which is hundreds a day. arXiv [documents its feeds here](https://info.arxiv.org/help/rss.html).
- **Hacker News, filtered.** The independent service [hnrss](https://hnrss.github.io/) turns Hacker News searches into feeds. `https://hnrss.org/newest?q=LLM&points=100` gives stories mentioning LLM that have passed 100 points.
- **YouTube channels.** Every channel has a feed at `https://www.youtube.com/feeds/videos.xml?channel_id=` followed by the channel's ID.
- **This site.** The front page is available as [one combined feed](/feed.xml), with each item linking straight to the original publisher.

## Choosing a feed reader

Any reader will do; they all import OPML. A few well-established ones, with what each says about itself:

- [NetNewsWire](https://netnewswire.com/): free and open source, for Mac, iPhone and iPad.
- [Inoreader](https://www.inoreader.com/): a web and mobile reader with filtering and rules.
- [Miniflux](https://miniflux.app/): a deliberately minimal reader you can host yourself.
- [FreshRSS](https://freshrss.org/): free and self-hosted.

If you have never used one: install it, import the OPML file, and delete what you do not want. That is the whole setup.

## How to import the OPML file

1. Download [agifans-sources.opml](/sources.opml).
2. In your reader, find **Import** (usually under settings or the File menu) and choose the file.
3. The feeds arrive in six folders matching this site's lanes: Official, Research, Press, Analysis, Releases and Community. Hacker News and the new models on Hugging Face are read through an API, not a feed, so they are not in the file; for Hacker News, use the hnrss address above instead.
4. Prune. Seventy-odd feeds is a lot. Keep the labs you care about, two or three press outlets and a handful of writers.

## Keeping a feed list healthy

Feeds move and die. A few habits help:

- **Check for silence.** A source that has posted nothing in two months has usually changed its address, not stopped publishing.
- **Prefer official feeds** to generated ones where both exist.
- **Do not subscribe to everything.** A reader with two thousand unread items is no better than a social feed.

The [sources page](/sources) shows, for every feed, how many items it returned in the last 30 days, so you can see at a glance which are active. For a routine that makes use of all this in fifteen minutes a day, see [How to follow AI news without drowning](/guides/how-to-follow-ai-news).
