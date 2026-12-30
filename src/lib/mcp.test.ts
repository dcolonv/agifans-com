import { describe, expect, it, vi } from "vitest";
import { labs } from "@/data/labs";
import { laneById, laneIds } from "@/data/lanes";
import snapshot from "@/data/snapshot.json";
import { sources } from "@/data/sources";
import { topics } from "@/data/topics";
import type { FeedData, FeedItem } from "@/lib/aggregate";
import type { Feed } from "@/lib/feed";
import { DEFAULT_LIMIT, findNews, MAX_LIMIT, MCP_PATH, newsMcpHandler, toNewsItem } from "@/lib/mcp";
import { frontPage, labItems } from "@/lib/select";
import { absoluteUrl, site } from "@/site.config";
import registryEntry from "../../server.json";

/** The MCP server: which items a call returns, and the HTTP endpoint as a client sees it. */

const feed: Feed = { ...(snapshot as unknown as FeedData), fromSnapshot: false };

const loadFeed = vi.fn(async () => feed);
const handler = newsMcpHandler(loadFeed);

const MODERN = "2026-07-28";
const LEGACY = "2025-06-18";

type Reply = { result?: Record<string, unknown>; error?: { code: number; message: string } };

/** One JSON-RPC request, sent the way a client of the current protocol does. */
async function rpc(method: string, params: Record<string, unknown> = {}): Promise<Reply> {
  const response = await handler.fetch(
    new Request("https://agifans.com/mcp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "MCP-Protocol-Version": MODERN,
        "Mcp-Method": method,
        ...(typeof params.name === "string" ? { "Mcp-Name": params.name } : {}),
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method,
        params: {
          ...params,
          _meta: {
            "io.modelcontextprotocol/protocolVersion": MODERN,
            "io.modelcontextprotocol/clientInfo": { name: "test", version: "1" },
            "io.modelcontextprotocol/clientCapabilities": {},
          },
        },
      }),
    }),
  );
  return (await response.json()) as Reply;
}

type ToolResult = { isError?: boolean; content: { type: string; text: string }[]; structuredContent?: Record<string, unknown> };
type News = { refreshed_at: string; live: boolean; total: number; next_offset: number | null; items: Record<string, unknown>[] };

async function call(name: string, args: Record<string, unknown> = {}): Promise<ToolResult> {
  const reply = await rpc("tools/call", { name, arguments: args });
  expect(reply.error).toBeUndefined();
  return reply.result as unknown as ToolResult;
}

async function news(args: Record<string, unknown> = {}): Promise<News> {
  const result = await call("get_ai_news", args);
  expect(result.isError, result.content?.[0]?.text).toBeFalsy();
  return result.structuredContent as unknown as News;
}

/**
 * One item per lane, all naming Anthropic and all with an excerpt, so these tests
 * do not depend on what the saved copy of the feed happens to hold.
 */
const oneOfEach: Feed = {
  ...feed,
  items: (
    [
      ["official", "aws-ml"],
      ["research", "anthropic-research"],
      ["press", "techcrunch-ai"],
      ["analysis", "import-ai"],
      ["releases", "gh-claude-code"],
      ["community", "hacker-news"],
    ] as const
  ).map(([lane, source]) => ({
    id: lane,
    title: `Claude in the ${lane} lane`,
    url: `https://example.com/${lane}`,
    source,
    sourceName: source,
    lane,
    published: feed.fetchedAt,
    excerpt: "The publisher's own summary of the story.",
    topics: [],
    labs: ["anthropic"],
  })),
};

describe("choosing items", () => {
  it("is the front page when nothing is asked for", () => {
    expect(findNews(feed, {})).toEqual(frontPage(feed.items, new Date(feed.fetchedAt)));
    expect(findNews(feed, { query: "  " })).toEqual(findNews(feed, {}));
  });

  it("returns every match, uncapped, when a filter is given", () => {
    for (const lane of laneIds) {
      expect(findNews(feed, { lane })).toEqual(feed.items.filter((i) => i.lane === lane));
    }
    expect(findNews(feed, { lab: "openai" })).toEqual(feed.items.filter((i) => i.labs.includes("openai")));
    expect(findNews(feed, { topic: "policy" })).toEqual(feed.items.filter((i) => i.topics.includes("policy")));
    expect(findNews(feed, { source: "openai" })).toEqual(feed.items.filter((i) => i.source === "openai"));
  });

  it("combines filters", () => {
    expect(findNews(oneOfEach, { lane: "press", lab: "anthropic", query: "claude" }).map((i) => i.id)).toEqual(["press"]);
    expect(findNews(oneOfEach, { lane: "press", lab: "openai" })).toEqual([]);
  });

  it("tells a lab's own posts from posts about it, as the lab pages do", () => {
    const ids = (items: FeedItem[]) => items.slice(0, 30).map((i) => i.id);
    for (const { id: lab } of labs) {
      expect(ids(findNews(feed, { lab, ownPosts: true })), lab).toEqual(ids(labItems(feed.items, lab).own));
    }
    // The official lane is not a stand-in: it also holds other companies' posts that name the lab.
    expect(findNews(oneOfEach, { lab: "anthropic", lane: "official" }).map((i) => i.source)).toEqual(["aws-ml"]);
    expect(findNews(oneOfEach, { lab: "anthropic", ownPosts: true }).map((i) => i.source)).toEqual(["anthropic-research"]);
    // Without a lab it means any lab's own posts, and false means no filter at all.
    expect(findNews(feed, { ownPosts: true })).toEqual(feed.items.filter((i) => sources.find((s) => s.id === i.source)?.lab));
    expect(findNews(feed, { ownPosts: false })).toEqual(findNews(feed, {}));
  });

  it("matches every word of a query against the headline and the source name", () => {
    const item = { ...feed.items[0], title: "EU delays AI Act enforcement", sourceName: "The Guardian" };
    const one: Feed = { ...feed, items: [item] };
    expect(findNews(one, { query: "act eu" })).toHaveLength(1);
    expect(findNews(one, { query: "guardian enforcement" })).toHaveLength(1);
    expect(findNews(one, { query: "act congress" })).toHaveLength(0);
  });

  it("keeps items published exactly at `since`", () => {
    const since = new Date(feed.items[10].published);
    const found = findNews(feed, { since });
    expect(found).toContain(feed.items[10]);
    expect(found.every((i) => i.published >= since.toISOString())).toBe(true);
  });
});

describe("what an item carries", () => {
  it("shows an excerpt only in the lanes where the site does", () => {
    for (const item of oneOfEach.items) {
      expect("excerpt" in toNewsItem(item), item.lane).toBe(laneById[item.lane].showExcerpts);
    }
  });

  it("never sends a press, release or community excerpt over the wire", async () => {
    loadFeed.mockResolvedValueOnce(oneOfEach);
    const { items } = await news({ query: "claude" });
    expect(items.filter((i) => "excerpt" in i).map((i) => i.lane)).toEqual(["official", "research", "analysis"]);
  });
});

describe("get_ai_news", () => {
  it("returns the newest items with the publisher's link and the refresh time", async () => {
    const result = await news();
    expect(result.items).toHaveLength(DEFAULT_LIMIT);
    expect(result.refreshed_at).toBe(feed.fetchedAt);
    expect(result.live).toBe(true);
    expect(result.items[0]).toMatchObject({ title: feed.items[0].title, url: feed.items[0].url, source: feed.items[0].sourceName });
  });

  it("pages through all matches without gaps or repeats", async () => {
    const urls: unknown[] = [];
    let offset: number | null = 0;
    while (offset !== null) {
      const page: News = await news({ lane: "press", limit: 50, offset });
      urls.push(...page.items.map((i) => i.url));
      offset = page.next_offset;
    }
    expect(urls).toEqual(feed.items.filter((i) => i.lane === "press").map((i) => i.url));
  });

  it("reads a bare date as UTC and says what is wrong with a bad one", async () => {
    const day = feed.items[0].published.slice(0, 10);
    const { total } = await news({ since: day });
    expect(total).toBe(feed.items.filter((i) => i.published >= `${day}T00:00:00.000Z`).length);
    const bad = await call("get_ai_news", { since: "last tuesday" });
    expect(bad.isError).toBe(true);
    expect(bad.content[0].text).toContain("ISO 8601");
  });

  it("points to list_news_sources when a source id is unknown", async () => {
    const result = await call("get_ai_news", { source: "nytimes" });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("list_news_sources");
  });

  it("treats empty strings as fields left out", async () => {
    expect(await news({ source: "", query: "", since: "" })).toEqual(await news());
  });

  it("refuses an unknown lab and a limit over the maximum", async () => {
    expect((await call("get_ai_news", { lab: "nope" })).isError).toBe(true);
    expect((await call("get_ai_news", { limit: MAX_LIMIT + 1 })).isError).toBe(true);
  });

  it("says so when the saved copy is served", async () => {
    loadFeed.mockResolvedValueOnce({ ...feed, fromSnapshot: true });
    expect((await news()).live).toBe(false);
  });

  it("repeats the result as JSON text for clients that read only text", async () => {
    const result = await call("get_ai_news", { limit: 2 });
    expect(JSON.parse(result.content[0].text)).toEqual(result.structuredContent);
  });
});

describe("list_news_sources", () => {
  it("lists every source, or one lane of them, with ids get_ai_news accepts", async () => {
    const all = (await call("list_news_sources")).structuredContent as { sources: { id: string; lane: string }[] };
    expect(all.sources.map((s) => s.id)).toEqual(sources.map((s) => s.id));
    const press = (await call("list_news_sources", { lane: "press" })).structuredContent as { sources: { id: string; lane: string }[] };
    expect(press.sources.every((s) => s.lane === "press")).toBe(true);
    await news({ source: press.sources[0].id });
  });
});

describe("the endpoint", () => {
  it("lists two read-only tools whose filters name every lane, lab and topic, without reading the feed", async () => {
    loadFeed.mockClear();
    const { result } = await rpc("tools/list");
    const tools = result!.tools as { name: string; annotations: { readOnlyHint: boolean }; inputSchema: { properties: Record<string, { enum?: string[] }> } }[];
    expect(tools.map((t) => t.name)).toEqual(["get_ai_news", "list_news_sources"]);
    expect(tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
    const { lane, lab, topic } = tools[0].inputSchema.properties;
    expect(lane.enum).toEqual(laneIds);
    expect(lab.enum).toEqual(labs.map((l) => l.id));
    expect(topic.enum).toEqual(topics.map((t) => t.id));
    expect(loadFeed).not.toHaveBeenCalled();
  });

  it("answers clients of the 2025 protocol", async () => {
    const response = await handler.fetch(
      new Request("https://agifans.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: { protocolVersion: LEGACY, capabilities: {}, clientInfo: { name: "test", version: "1" } },
        }),
      }),
    );
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).toContain(`"protocolVersion":"${LEGACY}"`);
    expect(text).toContain("Cite and link the publisher");
  });

  it("is what server.json, its entry in the public MCP registry, describes", async () => {
    // The registry only accepts names under a domain the publisher controls, written backwards.
    expect(registryEntry.name.split("/")[0]).toBe(site.domain.split(".").reverse().join("."));
    expect(registryEntry.remotes).toEqual([{ type: "streamable-http", url: absoluteUrl(MCP_PATH) }]);
    expect(registryEntry.websiteUrl).toBe(absoluteUrl("/connect"));
    expect(registryEntry.description.length).toBeLessThanOrEqual(100);

    const { result } = await rpc("server/discover");
    expect(JSON.stringify(result)).toContain(`"version":"${registryEntry.version}"`);
  });

  it("does not open a stream for subscriptions", async () => {
    const { error } = await rpc("subscriptions/listen", { notifications: { toolsListChanged: true } });
    expect(error?.message).toContain("Subscription limit reached");
  });

  it("refuses a body far larger than any real call", async () => {
    const response = await handler.fetch(
      new Request("https://agifans.com/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping", params: { pad: "x".repeat(70_000) } }),
      }),
    );
    expect(response.status).toBe(413);
  });
});
