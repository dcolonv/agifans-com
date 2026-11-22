import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

/**
 * Guides are Markdown files in content/guides with frontmatter. The file name is
 * the slug. They are read once, when the module loads (at build time).
 */

export const GUIDE_CATEGORIES = ["Start here", "Reading the news", "Under the hood"] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export type Guide = {
  slug: string;
  title: string;
  /** For search results, 50 to 160 characters, unique. */
  description: string;
  /** One or two sentences for cards on hub pages. */
  summary: string;
  category: GuideCategory;
  /** Order within the category on the hub page. */
  order: number;
  published: string;
  updated: string;
  /** IDs from src/data/affiliates.ts used in the body; triggers the disclosure line. */
  affiliates: string[];
  /** Questions shown at the end of the guide (and as FAQPage structured data). */
  faq: { q: string; a: string }[];
  /** Markdown body. */
  body: string;
  /** Rough reading time in minutes. */
  minutes: number;
};

const DIR = join(process.cwd(), "content", "guides");

function toDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "").slice(0, 10);
}

function load(): Guide[] {
  let files: string[] = [];
  try {
    files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
  } catch {
    return [];
  }
  const guides = files.map((file): Guide => {
    const { data, content } = matter(readFileSync(join(DIR, file), "utf8"));
    const slug = file.replace(/\.md$/, "");
    for (const key of ["title", "description", "summary", "category", "published"]) {
      if (!data[key]) throw new Error(`content/guides/${file}: missing "${key}" in frontmatter`);
    }
    if (!GUIDE_CATEGORIES.includes(data.category)) throw new Error(`content/guides/${file}: unknown category "${data.category}"`);
    const words = content.split(/\s+/).filter(Boolean).length;
    return {
      slug,
      title: String(data.title),
      description: String(data.description),
      summary: String(data.summary),
      category: data.category as GuideCategory,
      order: Number(data.order ?? 99),
      published: toDate(data.published),
      updated: toDate(data.updated ?? data.published),
      affiliates: Array.isArray(data.affiliates) ? data.affiliates.map(String) : [],
      faq: Array.isArray(data.faq) ? data.faq.map((f: { q: unknown; a: unknown }) => ({ q: String(f.q), a: String(f.a) })) : [],
      body: content.trim(),
      minutes: Math.max(1, Math.round(words / 230)),
    };
  });
  return guides.sort(
    (a, b) => GUIDE_CATEGORIES.indexOf(a.category) - GUIDE_CATEGORIES.indexOf(b.category) || a.order - b.order || a.title.localeCompare(b.title),
  );
}

export const guides: Guide[] = load();
export const guideBySlug: Record<string, Guide> = Object.fromEntries(guides.map((g) => [g.slug, g]));

/** Guides for a list of slugs, skipping any that do not exist. */
export function guidesFor(slugs: string[]): Guide[] {
  return slugs.map((slug) => guideBySlug[slug]).filter(Boolean);
}

/** "22 November 2026" for a YYYY-MM-DD date. */
export function formatDate(day: string): string {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [y, m, d] = day.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
