/**
 * Text helpers for feed content. Pure functions, no dependencies.
 */

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  laquo: "«",
  raquo: "»",
  copy: "©",
  reg: "®",
  trade: "™",
  deg: "°",
  middot: "·",
  bull: "•",
  times: "×",
  eacute: "é",
  egrave: "è",
  agrave: "à",
  aacute: "á",
  ccedil: "ç",
  ouml: "ö",
  uuml: "ü",
  auml: "ä",
  ntilde: "ñ",
  euro: "€",
  pound: "£",
};

/** Decode numeric and common named HTML/XML entities. Unknown entities are left as they are. */
export function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (match, body: string) => {
    if (body[0] === "#") {
      const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return match;
      }
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? match;
  });
}

function stripTags(input: string): string {
  return input
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/?[a-z][^>]*>/gi, " ");
}

/**
 * Turn feed markup into plain text: entities decoded, tags removed, whitespace collapsed.
 * Feeds escape HTML in different ways (CDATA, single or double entity encoding),
 * so this decodes, strips, and decodes once more.
 */
export function cleanText(input: string | undefined | null): string {
  if (!input) return "";
  let text = stripTags(decodeEntities(String(input)));
  text = stripTags(decodeEntities(text));
  return text.replace(/\s+/g, " ").trim();
}

/** Title for display: cleaned and capped. */
export function cleanTitle(input: string | undefined | null, max = 200): string {
  const text = cleanText(input);
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** Lower-case, punctuation-free form used to compare titles. */
export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const BOILERPLATE = [
  /\s*The post .{1,200} (?:appeared first on|first appeared on) .{1,120}$/i,
  /\s*(?:Continue reading|Read more|Read the full (?:story|article|post))\s*(?:…|\.\.\.|→|»)?\s*$/i,
  /\s*\[(?:…|\.\.\.|&hellip;)\]\s*$/,
];

/**
 * A short excerpt of the source's own summary: at most `max` characters, cut at a
 * word boundary with an ellipsis. Returns undefined when there is nothing useful
 * (too short, or it only repeats the title).
 */
export function makeExcerpt(summary: string | undefined | null, title: string, max = 200): string | undefined {
  let text = cleanText(summary);
  for (const pattern of BOILERPLATE) text = text.replace(pattern, "");
  text = text.trim();
  if (text.length < 40) return undefined;

  const normTitle = normalizeTitle(title);
  const normText = normalizeTitle(text);
  if (!normText || normText === normTitle) return undefined;
  if (normTitle.length >= 20 && normText.startsWith(normTitle) && normText.length - normTitle.length < 40) return undefined;

  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/**
 * Parse a feed date. Dates without a timezone are treated as UTC.
 * Returns undefined when the string is not a date.
 */
export function parseDate(input: string | undefined | null): Date | undefined {
  if (!input) return undefined;
  let s = String(input).trim();
  if (!s) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s = `${s}T00:00:00Z`;
  else if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(s)) s = `${s.replace(" ", "T")}Z`;
  else if (!/^\d{4}-\d{2}-\d{2}T/.test(s) && !/(?:GMT|UTC|UT|Z|[+-]\d{2}:?\d{2}|\b[ECMP][SD]T)\s*$/i.test(s)) s = `${s} GMT`;
  const time = Date.parse(s);
  return Number.isNaN(time) ? undefined : new Date(time);
}

/** Small stable hash (FNV-1a, 32 bit) as base36, used for item ids. */
export function hashString(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

/** Escape text for use inside XML (RSS, OPML). */
export function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    // Characters that are not allowed in XML 1.0 at all.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
}
