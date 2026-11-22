import { labs } from "../data/labs.ts";
import { topics } from "../data/topics.ts";

/**
 * Keyword tagging of feed items with topics and labs.
 * The rules live in src/data/topics.ts and src/data/labs.ts.
 */

/** Match any alternative as a whole word (works for terms that start or end with punctuation, e.g. "$5 billion"). */
function wordRegex(alternatives: string[], flags = ""): RegExp {
  return new RegExp(`(?<![\\w])(?:${alternatives.join("|")})(?![\\w])`, flags);
}

type Matcher = { id: string; exact?: RegExp; loose?: RegExp; allOf?: RegExp[] };

function matches(m: Matcher, text: string): boolean {
  if (m.exact?.test(text)) return true;
  if (m.loose?.test(text)) return true;
  if (m.allOf && m.allOf.every((re) => re.test(text))) return true;
  return false;
}

const topicMatchers: Matcher[] = topics.map((t) => ({
  id: t.id,
  exact: t.exact?.length ? wordRegex(t.exact) : undefined,
  loose: t.loose?.length ? wordRegex(t.loose, "i") : undefined,
  allOf: t.allOf?.map((group) => wordRegex(group, "i")),
}));

const labMatchers: Matcher[] = labs.map((l) => ({
  id: l.id,
  exact: l.exact?.length ? wordRegex(l.exact) : undefined,
  loose: l.loose?.length ? wordRegex(l.loose, "i") : undefined,
}));

/** Topic ids whose rule matches the text, in the order topics are declared. */
export function tagTopics(text: string): string[] {
  return topicMatchers.filter((m) => matches(m, text)).map((m) => m.id);
}

/** Lab ids whose rule matches the text, in the order labs are declared. */
export function tagLabs(text: string): string[] {
  return labMatchers.filter((m) => matches(m, text)).map((m) => m.id);
}
