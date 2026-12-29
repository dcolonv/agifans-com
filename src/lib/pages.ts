import { labs } from "@/data/labs";
import { lanes } from "@/data/lanes";
import { topics } from "@/data/topics";
import { guides } from "@/lib/guides";
import { site } from "@/site.config";

/**
 * Every indexable page of the site, in one list. The sitemap and /llms.txt are
 * both generated from it, so a page cannot be in one and missing from the other.
 *
 * Lanes, labs, topics and guides come from their data files. The hand-written
 * pages (hubs and trust pages) are declared in HAND_PAGES below, which is also
 * where each of those pages takes its title and description from: add a new
 * top-level page here and build its metadata with `handMeta()` in src/lib/seo.ts.
 */

export type PageSection = "feed" | "labs" | "topics" | "guides" | "reference" | "site";

export type SitePage = {
  /** Path starting with "/". */
  path: string;
  /** Link text for the page in listings such as /llms.txt. */
  name: string;
  /** One line on what the page is: the same text as its meta description. */
  description: string;
  section: PageSection;
  /** "feed" for pages that change at every feed refresh, otherwise the day the page last changed (YYYY-MM-DD). */
  modified: "feed" | string;
};

type HandPage = {
  /** Page title without the site name; the root layout adds " | AGI Fans" unless `absoluteTitle` is set. */
  title: string;
  /** Set when the title already contains the site name, so it is not repeated. */
  absoluteTitle?: boolean;
  name: string;
  description: string;
  section: PageSection;
  /** True for pages that show the feed, so their content changes at every refresh. */
  feed?: boolean;
  /** Day the page's own text last changed, when later than `site.lastReviewed`. */
  updated?: string;
};

export const HAND_PAGES = {
  "/": {
    title: `${site.name}: AI and LLM news, every lab in one feed`,
    absoluteTitle: true,
    name: "Front page: all AI news",
    description: site.description,
    section: "feed",
    feed: true,
  },
  "/labs": {
    title: "AI labs: news by company",
    name: "AI labs: news by company",
    description:
      "Follow one AI lab at a time: OpenAI, Anthropic, Google DeepMind, Meta, Microsoft, xAI, Mistral, NVIDIA and more, each with its own posts next to the coverage.",
    section: "labs",
    feed: true,
  },
  "/topics": {
    title: "AI news by topic",
    name: "AI news by topic",
    description:
      "AI news sorted by subject: model releases, agents and coding tools, open models and local AI, safety, policy and law, chips and compute, business and funding.",
    section: "topics",
    feed: true,
  },
  "/sources": {
    title: "AI news sources: every feed, with RSS and OPML",
    name: "AI news sources and their RSS feeds",
    description:
      "The full list of AI news sources this site reads, with each one's RSS feed address, grouped by kind. Download them all as an OPML file for your own feed reader.",
    section: "reference",
    feed: true,
  },
  "/guides": {
    title: "AI guides: the background behind the headlines",
    name: "All guides",
    description:
      "Plain-language guides to the ideas AI news assumes you know: AGI, LLMs, tokens, benchmarks, open weights, agents, RAG, safety terms and how to follow it all.",
    section: "guides",
  },
  "/glossary": {
    title: "AI glossary: the terms in the headlines",
    name: "AI glossary",
    description:
      "Short, plain definitions of the AI terms that appear in the news: AGI, LLM, token, context window, RAG, MCP, open weights, quantization, alignment and more.",
    section: "reference",
  },
  "/connect": {
    title: "MCP server: AI news for your assistant or agent",
    name: "Connect an AI assistant (MCP server)",
    description:
      "Give Claude, ChatGPT, Codex or any MCP client this AI news feed: a free, read-only MCP server with no account or key. The address, set-up steps and tools.",
    section: "reference",
    updated: "2026-12-29",
  },
  "/about": {
    title: `About ${site.name}: an independent AI news feed`,
    absoluteTitle: true,
    name: `About ${site.name}`,
    description:
      "AGI Fans is an independent AI news feed: headlines from the labs, the press and open source in one place, with guides for newcomers. Who runs it and how.",
    section: "reference",
    updated: "2026-11-25",
  },
  "/how-it-works": {
    title: `How ${site.name} works: sources, feed rules, corrections`,
    absoluteTitle: true,
    name: `How ${site.name} works (editorial policy)`,
    description:
      "How the AGI Fans feed is assembled: how sources are chosen, how items are filtered, tagged and ordered, how the guides are written, and how to report an error.",
    section: "reference",
    updated: "2026-11-25",
  },
  "/contact": {
    title: "Contact",
    name: "Contact",
    description: "How to reach AGI Fans: corrections, source suggestions, requests from publishers, and advertising enquiries.",
    section: "site",
  },
  "/privacy": {
    title: "Privacy policy",
    name: "Privacy policy",
    description:
      "What AGI Fans collects about visitors: cookieless page-view statistics and standard server logs. No accounts, no tracking cookies, no sale of data.",
    section: "site",
  },
  "/terms": {
    title: "Terms of use",
    name: "Terms of use",
    description:
      "The terms for using AGI Fans: what the site provides, who owns the headlines it links to, how you may use its feeds, and the limits of its responsibility.",
    section: "site",
    updated: "2026-12-29",
  },
  "/disclosure": {
    title: `Disclosure: how ${site.name} makes money`,
    absoluteTitle: true,
    name: "Disclosure",
    description:
      "How AGI Fans is funded: which affiliate programmes, advertising and sponsorship are active right now, how paid links are marked, and what money cannot buy here.",
    section: "site",
  },
  "/advertise": {
    title: `Advertise on ${site.name}: sponsor an AI news feed`,
    absoluteTitle: true,
    name: "Advertise",
    description:
      "Sponsor AGI Fans: a labelled sponsor line on an hourly AI news feed read by developers and AI enthusiasts, or support for the guides. Placements and rules.",
    section: "site",
  },
  "/sierra-agi": {
    title: "Looking for the old agifans.com? Sierra AGI and PICEDIT",
    name: "The old agifans.com (Sierra AGI)",
    description:
      "Until 2026 agifans.com was Lance Ewing's site about Sierra's Adventure Game Interpreter and the PICEDIT picture editor. Where that work can be found now.",
    section: "site",
  },
} as const satisfies Record<string, HandPage>;

export type HandPath = keyof typeof HAND_PAGES;

function hand(path: HandPath): SitePage {
  const page: HandPage = HAND_PAGES[path];
  return {
    path,
    name: page.name,
    description: page.description,
    section: page.section,
    modified: page.feed ? "feed" : (page.updated ?? site.lastReviewed),
  };
}

/** The day a hand-written page's text last changed (YYYY-MM-DD). */
export function handUpdated(path: HandPath): string {
  const page: HandPage = HAND_PAGES[path];
  return page.updated ?? site.lastReviewed;
}

/** Every indexable page, in sitemap order. */
export function sitePages(): SitePage[] {
  const newestGuide = guides.reduce((latest, g) => (g.updated > latest ? g.updated : latest), site.lastReviewed);
  return [
    hand("/"),
    ...lanes.map((lane): SitePage => ({ path: `/${lane.id}`, name: lane.title, description: lane.description, section: "feed", modified: "feed" })),
    hand("/labs"),
    ...labs.map((lab): SitePage => ({ path: `/labs/${lab.id}`, name: lab.title, description: lab.description, section: "labs", modified: "feed" })),
    hand("/topics"),
    ...topics.map(
      (topic): SitePage => ({ path: `/topics/${topic.id}`, name: topic.title, description: topic.description, section: "topics", modified: "feed" }),
    ),
    hand("/sources"),
    { ...hand("/guides"), modified: newestGuide },
    ...guides.map(
      (guide): SitePage => ({
        path: `/guides/${guide.slug}`,
        name: guide.title,
        description: guide.description,
        section: "guides",
        modified: guide.updated,
      }),
    ),
    hand("/glossary"),
    hand("/connect"),
    hand("/about"),
    hand("/how-it-works"),
    hand("/contact"),
    hand("/privacy"),
    hand("/terms"),
    hand("/disclosure"),
    hand("/advertise"),
    hand("/sierra-agi"),
  ];
}
