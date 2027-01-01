import { describe, expect, it } from "vitest";
import type { Source } from "../data/sources.ts";
import { labById } from "../data/labs.ts";
import { sources } from "../data/sources.ts";
import { isAiRelated } from "../data/terms.ts";
import type { FeedItem } from "./aggregate.ts";
import { HF_MIN_LIKES, hfEntries, labModels, mergeItems, MODELS_PER_LAB, normalizeEntries, normalizeHnHits, withPrefix } from "./aggregate.ts";
import { extractBlocks, parseBlock, parseFeed, trimHeavyFields } from "./parse.ts";
import { capPerSource, dayLabel, frontPage, groupByDay, labItems, labPage, laneItems, topicItems, topicModelsAndNews } from "./select.ts";
import { tagLabs, tagTopics } from "./tagging.ts";
import { cleanText, cleanTitle, escapeXml, makeExcerpt, normalizeTitle, parseDate } from "./text.ts";
import { canonicalUrl, hostAllowed, resolveUrl } from "./url.ts";

const NOW = new Date("2026-11-22T12:00:00Z");

const source = (over: Partial<Source> = {}): Source => ({
  id: "test",
  name: "Test Source",
  lane: "official",
  site: "https://example.com/blog/",
  feed: "https://example.com/feed.xml",
  kind: "rss",
  hosts: ["example.com"],
  description: "A test source.",
  verified: "2026-11-22",
  ...over,
});

const item = (over: Partial<FeedItem> = {}): FeedItem => ({
  id: "x",
  title: "A headline about something",
  url: "https://example.com/a",
  source: "test",
  sourceName: "Test Source",
  lane: "press",
  published: "2026-11-22T10:00:00.000Z",
  topics: [],
  labs: [],
  ...over,
});

// ── The ten worked examples from docs/SPEC.md §3 ────────────────────────────

describe("spec worked examples", () => {
  it("1. canonicalUrl strips www, tracking parameters, fragment and trailing slash", () => {
    expect(canonicalUrl("https://WWW.Example.com/a/b/?utm_source=x&id=2&ref=hn#top")).toBe("https://example.com/a/b?id=2");
  });

  it("2. cleanText decodes entities and removes tags", () => {
    expect(cleanText("<p>Hello&nbsp;<b>world</b> &amp; &#8220;friends&#8221;</p>")).toBe("Hello world & “friends”");
  });

  it("3. excerpt is at most 200 characters, ends with an ellipsis and does not cut a word", () => {
    const text = Array.from({ length: 52 }, (_, i) => `w${String(i).padStart(3, "0")}x`).join(" "); // 5-letter words, 311 chars
    const excerpt = makeExcerpt(text, "Unrelated title")!;
    expect(excerpt.length).toBeLessThanOrEqual(200);
    expect(excerpt.endsWith("…")).toBe(true);
    expect(excerpt.slice(0, -1).split(" ").every((w) => /^w\d{3}x$/.test(w))).toBe(true);
  });

  it("4. tags an OpenAI model release", () => {
    const text = "OpenAI releases GPT-5.5 with a 1M-token context window";
    expect(tagLabs(text)).toEqual(["openai"]);
    expect(tagTopics(text)).toContain("models");
  });

  it("5. tags two labs, compute and business", () => {
    const text = "Nvidia and xAI plan a $10 billion data center in Memphis";
    expect(tagLabs(text).sort()).toEqual(["nvidia", "xai"]);
    expect(tagTopics(text)).toEqual(expect.arrayContaining(["compute", "business"]));
  });

  it("6. tags policy and no labs", () => {
    const text = "EU delays AI Act enforcement after industry lobbying";
    expect(tagTopics(text)).toContain("policy");
    expect(tagLabs(text)).toEqual([]);
  });

  it("7. the AI filter drops unrelated stories and keeps related ones", () => {
    expect(isAiRelated("Apple unveils a thinner iPad")).toBe(false);
    expect(isAiRelated("Chatbot maker fined over AI training data")).toBe(true);
  });

  it("8. merges duplicate titles and folds Hacker News into the original item", () => {
    const a = item({ id: "a", title: "Introducing Gemma 4", url: "https://deepmind.google/blog/gemma-4/", source: "google-deepmind", lane: "official", published: "2026-11-20T15:00:00.000Z" });
    const b = item({ id: "b", title: "Introducing Gemma 4", url: "https://blog.google/technology/ai/gemma-4/", source: "google-ai", lane: "official", published: "2026-11-20T16:00:00.000Z" });
    const merged = mergeItems([b, a]);
    expect(merged).toHaveLength(1);
    expect(merged[0].id).toBe("a"); // the earlier one

    const story = item({ id: "s", title: "A new CPU designed by AI", url: "https://example.com/cpu?utm_source=rss", lane: "press" });
    const hn = item({ id: "h", title: "A new CPU, designed by AI (example.com)", url: "https://www.example.com/cpu/", source: "hacker-news", lane: "community", hn: { points: 412, url: "https://news.ycombinator.com/item?id=1" } });
    const folded = mergeItems([hn, story]);
    expect(folded).toHaveLength(1);
    expect(folded[0].lane).toBe("press");
    expect(folded[0].hn).toEqual({ points: 412, url: "https://news.ycombinator.com/item?id=1" });
  });

  it("9. host check keeps links on the source's domain and drops others", () => {
    const anthropic = sources.find((s) => s.id === "anthropic")!;
    const entries = [
      { title: "Kept post", link: "https://www.anthropic.com/news/x", date: "Sat, 21 Nov 2026 10:00:00 +0000" },
      { title: "Dropped post", link: "https://example.org/x", date: "Sat, 21 Nov 2026 11:00:00 +0000" },
    ];
    expect(normalizeEntries(anthropic, entries, NOW).map((i) => i.title)).toEqual(["Kept post"]);
    expect(hostAllowed("https://docs.anthropic.com/x", ["anthropic.com"])).toBe(true);
    expect(hostAllowed("https://notanthropic.com/x", ["anthropic.com"])).toBe(false);
  });

  it("10. groups items by UTC day", () => {
    const groups = groupByDay([item({ id: "1", published: "2026-11-22T01:00:00.000Z" }), item({ id: "2", published: "2026-11-21T23:00:00.000Z" })]);
    expect(groups.map((g) => g.day)).toEqual(["2026-11-22", "2026-11-21"]);
  });
});

// ── Text ────────────────────────────────────────────────────────────────────

describe("text", () => {
  it("handles double-escaped HTML, CDATA-style markup and numeric entities", () => {
    expect(cleanText("&lt;p&gt;Fish &amp;amp; chips&lt;/p&gt;")).toBe("Fish & chips");
    expect(cleanText("Caf&#233; &#x2014; done")).toBe("Café — done");
    expect(cleanText("AT&amp;T and R&D")).toBe("AT&T and R&D");
    expect(cleanText("<script>alert(1)</script>Safe <img src=x onerror=y> text")).toBe("Safe text");
    expect(cleanText(undefined)).toBe("");
  });

  it("caps long titles", () => {
    const long = "word ".repeat(80);
    expect(cleanTitle(long).length).toBeLessThanOrEqual(200);
    expect(cleanTitle(long).endsWith("…")).toBe(true);
  });

  it("drops excerpts that are short, repeat the title or are boilerplate", () => {
    expect(makeExcerpt("Too short.", "Title")).toBeUndefined();
    expect(makeExcerpt("An Important Announcement About Models", "An important announcement about models")).toBeUndefined();
    const wp = "We trained a model that does a specific thing very well indeed. The post Big News appeared first on Example Blog.";
    expect(makeExcerpt(wp, "Big News")).toBe("We trained a model that does a specific thing very well indeed.");
    expect(makeExcerpt("", "Title")).toBeUndefined();
  });

  it("parses RFC 822 and ISO dates and treats missing timezones as UTC", () => {
    expect(parseDate("Sat, 21 Nov 2026 10:00:00 +0000")?.toISOString()).toBe("2026-11-21T10:00:00.000Z");
    expect(parseDate("Sat, 21 Nov 2026 10:00:00 GMT")?.toISOString()).toBe("2026-11-21T10:00:00.000Z");
    expect(parseDate("Sat, 21 Nov 2026 10:00:00")?.toISOString()).toBe("2026-11-21T10:00:00.000Z");
    expect(parseDate("2026-11-21T10:00:00")?.toISOString()).toBe("2026-11-21T10:00:00.000Z");
    expect(parseDate("2026-11-21T10:00:00-05:00")?.toISOString()).toBe("2026-11-21T15:00:00.000Z");
    expect(parseDate("2026-11-21")?.toISOString()).toBe("2026-11-21T00:00:00.000Z");
    expect(parseDate("not a date")).toBeUndefined();
    expect(parseDate("")).toBeUndefined();
  });

  it("normalises titles for comparison and escapes XML", () => {
    expect(normalizeTitle("  Introducing: Gemma 4!  ")).toBe("introducing gemma 4");
    expect(escapeXml(`a & b < c > "d" 'e'`)).toBe("a &amp; b &lt; c &gt; &quot;d&quot; &apos;e&apos;");
  });
});

// ── URLs ────────────────────────────────────────────────────────────────────

describe("url", () => {
  it("resolves relative links and rejects non-http schemes", () => {
    expect(resolveUrl("/blog/post", "https://example.com/feed.xml")).toBe("https://example.com/blog/post");
    expect(resolveUrl("javascript:alert(1)")).toBeUndefined();
    expect(resolveUrl("mailto:a@b.c")).toBeUndefined();
    expect(resolveUrl("")).toBeUndefined();
    expect(resolveUrl("not a url")).toBeUndefined();
  });

  it("treats http/https, www and trailing slashes as the same page", () => {
    expect(canonicalUrl("http://www.example.com/a/")).toBe(canonicalUrl("https://example.com/a"));
    expect(canonicalUrl("https://example.com/")).toBe("https://example.com");
    expect(canonicalUrl("not a url")).toBe("not a url");
  });
});

// ── Parsing ─────────────────────────────────────────────────────────────────

const RSS = `<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Feed</title>
<item><title><![CDATA[First &amp; <em>foremost</em>]]></title><link>https://example.com/first?utm_source=rss</link><pubDate>Sat, 21 Nov 2026 10:00:00 +0000</pubDate><description><![CDATA[<p>The first post explains a thing in enough detail to be useful to a reader.</p>]]></description></item>
<item><title>Second &amp; last</title><link>/second</link><dc:date>2026-11-20T08:00:00Z</dc:date><description>&lt;p&gt;Escaped summary that is long enough to be shown as an excerpt here.&lt;/p&gt;</description></item>
<item><title>No date</title><link>https://example.com/nodate</link></item>
<item><title>Guid only</title><guid isPermaLink="true">https://example.com/guid</guid><pubDate>Thu, 19 Nov 2026 08:00:00 GMT</pubDate></item>
<item><title>Too old</title><link>https://example.com/old</link><pubDate>Thu, 01 Jan 2026 08:00:00 GMT</pubDate></item>
<item><title>From the future</title><link>https://example.com/future</link><pubDate>Thu, 31 Dec 2026 08:00:00 GMT</pubDate></item>
<item><title>Elsewhere</title><link>https://other.example.org/x</link><pubDate>Thu, 19 Nov 2026 09:00:00 GMT</pubDate></item>
</channel></rss>`;

const ATOM = `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Releases</title>
<entry><id>tag:github.com,2008:Repository/1/v1.2.3</id><updated>2026-11-21T09:00:00Z</updated><link rel="alternate" type="text/html" href="https://github.com/acme/tool/releases/tag/v1.2.3"/><title>v1.2.3</title><content type="html">&lt;h2&gt;What's Changed&lt;/h2&gt;</content></entry>
<entry><id>x</id><published>2026-11-20T09:00:00Z</published><link rel="self" href="https://github.com/acme/tool/releases.atom"/><link href="https://github.com/acme/tool/releases/tag/v1.2.3-rc.1"/><title type="html">v1.2.3-rc.1</title></entry>
</feed>`;

describe("parse", () => {
  it("reads RSS items with CDATA, entities, relative links, dc:date and guid links", () => {
    const entries = parseFeed(RSS);
    expect(entries).toHaveLength(7);
    expect(entries[0]).toMatchObject({ link: "https://example.com/first?utm_source=rss", date: "Sat, 21 Nov 2026 10:00:00 +0000" });
    expect(entries[1]).toMatchObject({ link: "/second", date: "2026-11-20T08:00:00Z" });
    expect(entries[3].link).toBe("https://example.com/guid");
  });

  it("normalises RSS entries: cleans, resolves, checks hosts and dates, sorts newest first", () => {
    const items = normalizeEntries(source(), parseFeed(RSS), NOW);
    expect(items.map((i) => i.title)).toEqual(["First & foremost", "Second & last", "Guid only"]);
    expect(items[0].excerpt).toBe("The first post explains a thing in enough detail to be useful to a reader.");
    expect(items[1].url).toBe("https://example.com/second");
    expect(items[1].excerpt).toBe("Escaped summary that is long enough to be shown as an excerpt here.");
    expect(items[0].published).toBe("2026-11-21T10:00:00.000Z");
  });

  it("reads Atom entries, prefers the alternate link, prefixes release titles and skips pre-releases", () => {
    const gh = source({ hosts: ["github.com"], lane: "releases", titlePrefix: "Tool", exclude: "[-.]rc\\.?\\d*\\b|beta" });
    const items = normalizeEntries(gh, parseFeed(ATOM), NOW);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ title: "Tool v1.2.3", url: "https://github.com/acme/tool/releases/tag/v1.2.3", lane: "releases" });
    expect(items[0].topics).toContain("open-source");
  });

  it("adds the source's lab and applies the AI filter", () => {
    const lab = normalizeEntries(source({ lab: "openai" }), [{ title: "Company update", link: "https://example.com/u", date: "2026-11-21T10:00:00Z" }], NOW);
    expect(lab[0].labs).toEqual(["openai"]);
    const filtered = normalizeEntries(
      source({ filter: "ai" }),
      [
        { title: "Apple unveils a thinner iPad", link: "https://example.com/1", date: "2026-11-21T10:00:00Z" },
        { title: "Chatbot maker fined over AI training data", link: "https://example.com/2", date: "2026-11-21T11:00:00Z" },
      ],
      NOW,
    );
    expect(filtered.map((i) => i.url)).toEqual(["https://example.com/2"]);
  });

  it("returns the first and last entries of very long feeds and survives junk", () => {
    const many = Array.from({ length: 80 }, (_, i) => `<item><title>t${i}</title></item>`).join("");
    const blocks = extractBlocks(many, 25);
    expect(blocks).toHaveLength(50);
    expect(blocks[0]).toContain("t0<");
    expect(blocks[49]).toContain("t79<");
    expect(parseFeed("")).toEqual([]);
    expect(parseFeed("<html><body>Not a feed</body></html>")).toEqual([]);
    expect(parseBlock("<item><title>unclosed")).toBeDefined();
  });

  it("shortens huge body fields without breaking the block", () => {
    const big = `<item><title>T</title><content:encoded><![CDATA[${"<p>word</p>".repeat(2000)}]]></content:encoded><description>${"&lt;p&gt;x&lt;/p&gt; ".repeat(600)}</description></item>`;
    const trimmed = trimHeavyFields(big);
    expect(trimmed.length).toBeLessThan(6000);
    expect(parseBlock(big)?.title).toBe("T");
    expect(parseBlock(big)?.summary).toBeTruthy();
  });

  it("builds release titles without repeating words", () => {
    expect(withPrefix("v0.12.3", "Ollama")).toBe("Ollama v0.12.3");
    expect(withPrefix("Agents SDK v1.0.0", "OpenAI Agents SDK")).toBe("OpenAI Agents SDK v1.0.0");
    expect(withPrefix("langchain-openai==1.8.5", "LangChain")).toBe("langchain-openai==1.8.5");
  });
});

// ── Hacker News ─────────────────────────────────────────────────────────────

describe("hacker news", () => {
  const hn = sources.find((s) => s.id === "hacker-news")!;
  it("keeps AI stories, links to the story and to the discussion", () => {
    const items = normalizeHnHits(
      hn,
      [
        { objectID: "1", title: "LLM assisted reverse engineering", url: "https://example.com/re", points: 316, created_at: "2026-11-18T22:29:13Z" },
        { objectID: "2", title: "PostgreSQL 19 released", url: "https://example.com/pg", points: 900, created_at: "2026-11-18T20:00:00Z" },
        { objectID: "3", title: "Ask HN: How do you use Claude at work?", url: null, points: 200, created_at: "2026-11-18T19:00:00Z" },
      ],
      NOW,
    );
    expect(items.map((i) => i.title)).toEqual(["LLM assisted reverse engineering", "Ask HN: How do you use Claude at work?"]);
    expect(items[0].hn).toEqual({ points: 316, url: "https://news.ycombinator.com/item?id=1" });
    expect(items[1].url).toBe("https://news.ycombinator.com/item?id=3");
    expect(items[1].labs).toContain("anthropic");
  });
});

// ── Tagging edge cases ──────────────────────────────────────────────────────

describe("tagging", () => {
  it("does not confuse ordinary words with labs or terms", () => {
    expect(tagLabs("A meta-analysis of prompting studies")).toEqual([]);
    expect(tagLabs("Meta releases Llama 5 weights")).toEqual(["meta"]);
    expect(tagLabs("LlamaIndex adds a new retriever")).toEqual([]);
    expect(tagLabs("How to bake an apple pie")).toEqual([]);
    expect(isAiRelated("The air in Spain")).toBe(false);
    expect(isAiRelated("Paint the walls a new colour")).toBe(false);
    expect(isAiRelated("Fine-tuning a small language model on a laptop")).toBe(true);
  });

  it("tags the remaining topics", () => {
    expect(tagTopics("Anthropic ships Claude Code plugins for MCP servers")).toContain("agents");
    expect(tagTopics("Run Llama locally with Ollama and GGUF quantization")).toContain("open-source");
    expect(tagTopics("New jailbreak bypasses guardrails in three chatbots")).toContain("safety");
    expect(tagTopics("Startup raises $40M Series B at a $1.2 billion valuation")).toContain("business");
    expect(tagTopics("A quiet week")).toEqual([]);
  });
});

// ── Selection ───────────────────────────────────────────────────────────────

describe("select", () => {
  const many = Array.from({ length: 30 }, (_, i) =>
    item({ id: `m${i}`, url: `https://example.com/${i}`, source: "techcrunch-ai", published: new Date(NOW.getTime() - i * 3_600_000).toISOString() }),
  );

  it("caps items per source and respects a source's own cap", () => {
    expect(capPerSource(many)).toHaveLength(8);
    const aws = many.map((i) => ({ ...i, source: "aws-ml" }));
    expect(capPerSource(aws)).toHaveLength(3);
    expect(laneItems(aws.map((i) => ({ ...i, lane: "official" as const })), "official")).toHaveLength(6);
  });

  it("front page keeps only the last seven days", () => {
    const old = item({ id: "old", source: "wired-ai", published: "2026-11-10T10:00:00.000Z" });
    const recent = item({ id: "new", source: "wired-ai", published: "2026-11-21T10:00:00.000Z" });
    expect(frontPage([recent, old], NOW).map((i) => i.id)).toEqual(["new"]);
    expect(frontPage([], NOW)).toEqual([]);
  });

  it("splits a lab's own posts from coverage, and filters by topic", () => {
    const own = item({ id: "own", source: "openai", lane: "official", labs: ["openai"], topics: ["models"] });
    const cov = item({ id: "cov", source: "wired-ai", labs: ["openai", "anthropic"], topics: ["business"] });
    const other = item({ id: "other", source: "wired-ai", labs: [] });
    const result = labItems([own, cov, other], "openai");
    expect(result.own.map((i) => i.id)).toEqual(["own"]);
    expect(result.coverage.map((i) => i.id)).toEqual(["cov"]);
    expect(labItems([own, cov, other], "deepseek")).toEqual({ own: [], coverage: [] });
    expect(topicItems([own, cov, other], "models").map((i) => i.id)).toEqual(["own"]);
  });

  it("labels days, adding the year only when it differs", () => {
    expect(dayLabel("2026-11-22", NOW)).toBe("Sunday, 22 November");
    expect(dayLabel("2025-12-31", NOW)).toBe("Wednesday, 31 December 2025");
  });
});

// ── New models from Hugging Face ────────────────────────────────────────────

describe("Hugging Face models", () => {
  const tencent = sources.find((s) => s.id === "hf-tencent")!;
  const model = (name: string, likes = 500, createdAt = "2026-11-20T12:27:00.000Z") => ({ id: `tencent/${name}`, likes, createdAt });
  const listed = (...models: ReturnType<typeof model>[]) => normalizeEntries(tencent, hfEntries(models), NOW);

  it("lists a model under its maker's name, linked to its own page and filed as a Chinese model", () => {
    const [item] = listed(model("Hy4.1-flash"));
    expect(item).toMatchObject({
      title: "Tencent Hy4.1-flash",
      url: "https://huggingface.co/tencent/Hy4.1-flash",
      published: "2026-11-20T12:27:00.000Z",
      lane: "releases",
    });
    expect(item.topics).toEqual(expect.arrayContaining(["models", "chinese-ai", "open-source"]));
    expect(new Set(item.topics).size).toBe(item.topics.length);
  });

  it("leaves out converted copies and models few people have liked", () => {
    const copies = ["GGUF", "INT4", "FP8", "BF16", "AWQ", "GPTQ-Int8", "MLX-4bit", "Base", "DSpine2-b8"].map((v) => model(`Hy4.1-flash-${v}`));
    expect(listed(...copies)).toEqual([]);
    expect(listed(model("Hy4.1-flash", HF_MIN_LIKES - 1))).toEqual([]);
    expect(listed(model("Hy4.1-flash", HF_MIN_LIKES))).toHaveLength(1);
  });

  it("are listed apart from the headlines on their topic page, without a cap", () => {
    const models = listed(...["A", "B", "C", "D", "E", "F"].map((name) => model(`Hy4-${name}`)));
    const headline = item({ topics: ["chinese-ai"], title: "Tencent releases Hy4" });
    const split = topicModelsAndNews([...models, headline, item({ url: "https://example.com/b" })], "chinese-ai");
    expect(split.models).toHaveLength(6);
    expect(split.news).toEqual([headline]);
  });

  it("keeps real models whose names only resemble a converted copy", () => {
    const names = ["Hy-MT3-30B-A3B", "Database-7B", "Step-5", "WeMM-Video-35BA3B"];
    expect(listed(...names.map((name) => model(name)))).toHaveLength(names.length);
  });
});

describe("a lab's models from the past year", () => {
  const moonshot = sources.find((s) => s.id === "hf-moonshotai")!;
  const model = (name: string, createdAt: string, likes = 500) => ({ id: `moonshotai/${name}`, likes, createdAt });

  it("reaches back a year, under the models' own names, while the feed keeps to 30 days", () => {
    const models = [model("Kimi-K3.2", "2026-11-10T08:00:00Z"), model("Kimi-K3", "2026-06-13T08:00:00Z"), model("Kimi-K2", "2025-07-11T08:00:00Z")];
    expect(labModels(moonshot, models, NOW)).toEqual([
      { lab: "moonshot", name: "Kimi-K3.2", url: "https://huggingface.co/moonshotai/Kimi-K3.2", created: "2026-11-10" },
      { lab: "moonshot", name: "Kimi-K3", url: "https://huggingface.co/moonshotai/Kimi-K3", created: "2026-06-13" },
    ]);
    expect(normalizeEntries(moonshot, hfEntries(models), NOW).map((i) => i.title)).toEqual(["Moonshot AI Kimi-K3.2"]);
  });

  it("applies the same likes and name rules, and stops at the limit", () => {
    const day = (n: number) => new Date(NOW.getTime() - n * 86_400_000).toISOString();
    expect(labModels(moonshot, [model("Kimi-K3-GGUF", day(1)), model("Kimi-K3", day(1), HF_MIN_LIKES - 1)], NOW)).toEqual([]);
    expect(labModels(moonshot, Array.from({ length: 20 }, (_, n) => model(`Kimi-${n}`, day(n + 1))), NOW)).toHaveLength(MODELS_PER_LAB);
  });

  it("does not list a recent model twice on the lab's page", () => {
    const recent = item({ source: "hf-qwen", lane: "releases", labs: ["alibaba"], url: "https://huggingface.co/Qwen/Qwen4" });
    const post = item({ source: "qwen-research", labs: ["alibaba"], url: "https://qwen.ai/blog?id=qwen4" });
    const press = item({ source: "wired-ai", labs: ["alibaba"], url: "https://example.com/qwen" });
    const models = [{ lab: "alibaba", name: "Qwen4", url: recent.url, created: "2026-11-20" }];
    expect(labPage({ items: [recent, post, press], models }, "alibaba")).toEqual({ models, own: [post], coverage: [press] });
    // Without the list (an old saved copy, say) the recent model still shows, as one of the lab's own items.
    expect(labPage({ items: [recent, post], models: [] }, "alibaba").own).toEqual([recent, post]);
  });

  it("has a lab page for every organisation read from Hugging Face", () => {
    for (const s of sources.filter((s) => s.kind === "hf")) expect(labById[s.lab ?? ""], s.id).toBeDefined();
  });
});

describe("lab names in headlines", () => {
  it.each([
    ["Qwen4-Max: Your New Teammate Has Arrived", ["alibaba"]],
    ["Moonshot launches Kimi K3.2 Flash", ["moonshot"]],
    ["GLM-5.4 is now available", ["zai"]],
    ["Tencent open-sources Hy4 for translation", ["tencent"]],
    ["Baidu, Tencent, Alibaba and ByteDance pull back", ["alibaba", "tencent", "baidu", "bytedance"]],
    ["StepFun Step 5 API", ["stepfun"]],
    ["Xiaomi's MiMo learns to talk", ["xiaomi"]],
    ["Ant Group's Ling-3.3 is out", ["ant-group"]],
    ["SenseTime updates SenseNova", ["sensetime"]],
    ["MiniCPM5-2B runs on a phone", ["openbmb"]],
  ])("files %j under %j", (title, labs) => {
    expect(tagLabs(title)).toEqual(labs);
  });

  it.each([
    "Kimi Räikkönen returns to rallying",
    "A moonshot project for cheaper chips",
    "The minimax algorithm explained",
    "Step 5: seed the database",
    "Ernie and Bert walk into a lab",
    "Ant colony optimisation, revisited",
  ])("files %j under no lab", (title) => {
    expect(tagLabs(title)).toEqual([]);
  });
});

describe("names of Chinese models", () => {
  it.each(["Zhipu's GLM-5.4 tops a coding leaderboard", "MiniMax M4 is out", "Kimi K3.2 Flash", "Qwen4 Max", "Tencent releases Hy4.1 flash model", "ERNIE 5.5"])(
    "files %j as a Chinese model release",
    (title) => {
      expect(tagTopics(title)).toEqual(expect.arrayContaining(["models", "chinese-ai"]));
    },
  );

  it.each(["Qwen4 is here", "GLM 5.4 on a laptop", "MiniMax M4", "Kimi K3 thinking"])("keeps %j from a general source", (title) => {
    expect(isAiRelated(title)).toBe(true);
  });

  it("does not mistake other uses of the same words", () => {
    expect(isAiRelated("Kimi Räikkönen returns to rallying")).toBe(false);
    expect(tagTopics("Chinese New Year travel sets a record")).toEqual([]);
    expect(tagTopics("OpenAI releases GPT-5.5")).not.toContain("chinese-ai");
  });
});

// ── Source list sanity ──────────────────────────────────────────────────────

describe("sources", () => {
  it("has unique ids, valid URLs and well-formed patterns", () => {
    const ids = sources.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of sources) {
      expect(() => new URL(s.feed)).not.toThrow();
      expect(() => new URL(s.site)).not.toThrow();
      expect(s.description.length).toBeGreaterThan(20);
      if (s.exclude) expect(() => new RegExp(s.exclude!, "i")).not.toThrow();
      if (s.kind !== "hn") expect(s.hosts.length).toBeGreaterThan(0);
    }
  });
});
