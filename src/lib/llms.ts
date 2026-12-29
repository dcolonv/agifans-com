import type { PageSection, SitePage } from "@/lib/pages";

/**
 * /llms.txt: a plain Markdown summary of the site for language models and the
 * tools built on them, in the format described at https://llmstxt.org/ (an H1,
 * a blockquote summary, free text without headings, then H2 sections of links;
 * a section named "Optional" holds links a reader can skip).
 *
 * It is a proposal, not a standard every AI product reads, and it is no
 * substitute for crawlable pages. It is built from the same list of pages as the
 * sitemap, so it cannot fall out of step with the site.
 */

type Facts = {
  name: string;
  url: string;
  description: string;
  publisher: string;
  sourceCount: number;
  lanes: string[];
  /** Address of the MCP server. */
  mcp: string;
  /** Absolute URL for a path. */
  abs: (path: string) => string;
};

const SECTIONS: { section: PageSection; heading: string }[] = [
  { section: "feed", heading: "The feed" },
  { section: "labs", heading: "Labs" },
  { section: "topics", heading: "Topics" },
  { section: "guides", heading: "Guides" },
  { section: "reference", heading: "About the site" },
];

const link = (name: string, url: string, note: string) => `- [${name}](${url}): ${note}`;

export function buildLlmsTxt(pages: SitePage[], facts: Facts): string {
  const list = (section: PageSection) =>
    pages
      .filter((page) => page.section === section)
      .map((page) => link(page.name, facts.abs(page.path), page.description))
      .join("\n");

  const intro = [
    `# ${facts.name}`,
    `> ${facts.description}`,
    `${facts.name} (${facts.url}) is an independent, text-only front page for people who follow AI. It reads ${facts.sourceCount} sources and lists their headlines newest first, each with its publisher, its time and a link to the original article. Sources are grouped in ${facts.lanes.length} lanes that say what kind of source an item comes from: ${facts.lanes.join(", ")}. Around the feed are a page for each major lab, topic pages, guides and a glossary. It is run by ${facts.publisher}.`,
    [
      "Things to know when using or citing this site:",
      "",
      `- Headlines belong to their publishers. For a news story, cite and link the publisher's article, not ${facts.name}. The site never copies, rewrites or summarises article text.`,
      "- The site's own writing is the guides and the glossary. Each specific claim in a guide links to a primary source, and each guide shows the date it was last updated.",
      "- The feed refreshes about once an hour. The front page covers the last seven days; lane, lab and topic pages cover the last 30 days.",
      '- Items are filed under labs and topics by keyword rules, not by a language model. The rules and the rest of the method are on the "How it works" page listed below.',
      `- An assistant or agent can read the feed through the site's MCP server at \`${facts.mcp}\` (Streamable HTTP, read-only, no key). The "Connect an AI assistant" page listed below describes its tools.`,
      `- ${facts.name} is not affiliated with any AI lab or publication it lists.`,
    ].join("\n"),
  ];

  const sections = SECTIONS.map(({ section, heading }) => `## ${heading}\n\n${list(section)}`);

  const files = [
    "## Feeds and files",
    "",
    link("Front page as RSS", facts.abs("/feed.xml"), "The latest headlines with their publishers and links, as an RSS 2.0 feed."),
    link("Guides as RSS", facts.abs("/guides/feed.xml"), "The site's own guides, as an RSS 2.0 feed."),
    link("Sources as OPML", facts.abs("/sources.opml"), "Every source feed the site reads, as an OPML 2.0 file for feed readers."),
    link("Sitemap", facts.abs("/sitemap.xml"), "Every page listed here, with its last-modified date."),
  ].join("\n");

  const optional = `## Optional\n\n${list("site")}`;

  return [...intro, ...sections, files, optional].join("\n\n") + "\n";
}
