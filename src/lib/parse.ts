import { XMLParser } from "fast-xml-parser";

/**
 * Feed parsing. Instead of parsing a whole document (several sources ship their
 * entire archive, megabytes of it), this finds the <item>/<entry> blocks with a
 * regular expression and parses only the few that are needed.
 */

export type RawEntry = {
  title?: string;
  link?: string;
  date?: string;
  summary?: string;
};

const BLOCK_RE = /<(item|entry)(?=[\s>])[\s\S]*?<\/\1>/g;
const HEAVY_RE = /<(content:encoded|content|description|summary)(\s[^>]*)?>([\s\S]*?)<\/\1>/g;
const HEAVY_LIMIT = 2500;
const HEAVY_KEEP = 2000;

// Entities are decoded later by cleanText(); leaving them alone here avoids the
// parser's entity-expansion limits on long escaped-HTML descriptions.
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true,
  processEntities: false,
});

/**
 * The entry blocks of a feed, as raw strings. When a feed has more than
 * 2 × limit entries, the first and last `limit` are returned, so feeds listed
 * oldest-first still yield their newest entries.
 */
export function extractBlocks(xml: string, limit = 25): string[] {
  const blocks = xml.match(BLOCK_RE) ?? [];
  if (blocks.length <= limit * 2) return blocks;
  return [...blocks.slice(0, limit), ...blocks.slice(-limit)];
}

/** Shorten very long body fields before parsing; only the first couple of sentences are ever used. */
export function trimHeavyFields(block: string): string {
  return block.replace(HEAVY_RE, (whole, tag: string, attrs: string | undefined, inner: string) => {
    if (inner.length <= HEAVY_LIMIT) return whole;
    const open = `<${tag}${attrs ?? ""}>`;
    const close = `</${tag}>`;
    const trimmed = inner.trimStart();
    if (trimmed.startsWith("<![CDATA[")) {
      const body = trimmed.slice(9).split("]]>")[0].slice(0, HEAVY_KEEP).replace(/\]+$/, "");
      return `${open}<![CDATA[${body}]]>${close}`;
    }
    if (inner.includes("<")) {
      // Nested markup (Atom xhtml content): keep text only, re-escaped.
      const text = inner
        .replace(/<[^>]*>/g, " ")
        .slice(0, HEAVY_KEEP)
        .replace(/&[^;\s]*$/, "")
        .replace(/</g, "&lt;");
      return `${open}${text}${close}`;
    }
    return `${open}${inner.slice(0, HEAVY_KEEP).replace(/&[^;\s]*$/, "")}${close}`;
  });
}

type Node = string | number | { [key: string]: unknown } | Node[] | undefined | null;

function textOf(node: Node): string | undefined {
  if (node === undefined || node === null) return undefined;
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return textOf(node[0]);
  const text = (node as Record<string, unknown>)["#text"];
  if (typeof text === "string") return text;
  if (typeof text === "number") return String(text);
  return undefined;
}

function first(record: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = textOf(record[key] as Node);
    if (value && value.trim()) return value;
  }
  return undefined;
}

function pickLink(record: Record<string, unknown>): string | undefined {
  const candidates = [record.link, record["atom:link"]];
  for (const candidate of candidates) {
    if (candidate === undefined || candidate === null) continue;
    const list = Array.isArray(candidate) ? candidate : [candidate];
    // Atom: <link href="…" rel="alternate">. Prefer alternate (or no rel) over self/enclosure/replies.
    let fallback: string | undefined;
    for (const entry of list) {
      if (typeof entry === "string") {
        if (entry.trim()) return entry.trim();
        continue;
      }
      if (entry && typeof entry === "object") {
        const obj = entry as Record<string, unknown>;
        const href = typeof obj["@_href"] === "string" ? (obj["@_href"] as string) : undefined;
        const rel = typeof obj["@_rel"] === "string" ? (obj["@_rel"] as string) : "alternate";
        if (href && rel === "alternate") return href;
        if (href && !fallback && rel !== "self" && rel !== "enclosure" && rel !== "replies") fallback = href;
        const text = textOf(obj as Node);
        if (!href && text && text.trim()) return text.trim();
      }
    }
    if (fallback) return fallback;
  }
  // RSS without <link>: a permalink guid, or an id that is a URL.
  const guid = record.guid as Node;
  const guidText = textOf(guid);
  if (guidText && /^https?:\/\//i.test(guidText.trim())) {
    const isPermalink = typeof guid === "object" && guid !== null && !Array.isArray(guid) ? (guid as Record<string, unknown>)["@_isPermaLink"] : undefined;
    if (isPermalink !== "false") return guidText.trim();
  }
  const id = textOf(record.id as Node);
  if (id && /^https?:\/\//i.test(id.trim())) return id.trim();
  return undefined;
}

/** Parse one <item> or <entry> block. Returns undefined when it cannot be parsed. */
export function parseBlock(block: string): RawEntry | undefined {
  let parsed: Record<string, unknown>;
  try {
    parsed = parser.parse(trimHeavyFields(block)) as Record<string, unknown>;
  } catch {
    return undefined;
  }
  const record = (parsed.item ?? parsed.entry) as Record<string, unknown> | undefined;
  if (!record || typeof record !== "object") return undefined;
  return {
    title: first(record, ["title"]),
    link: pickLink(record),
    date: first(record, ["pubDate", "published", "updated", "dc:date", "date"]),
    summary: first(record, ["description", "summary", "content:encoded", "content"]),
  };
}

/** All usable entries of a feed document (at most 2 × limit). */
export function parseFeed(xml: string, limit = 25): RawEntry[] {
  const entries: RawEntry[] = [];
  for (const block of extractBlocks(xml, limit)) {
    const entry = parseBlock(block);
    if (entry) entries.push(entry);
  }
  return entries;
}
