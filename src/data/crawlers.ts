/**
 * The AI crawlers named in /robots.txt, by what each one does. Every name and
 * purpose below was read from the vendor's own documentation (`docs`) on the
 * `verified` date. Vendors rename and add crawlers, so reread those pages before
 * relying on this list, and take new names from them, not from third-party lists.
 *
 * The site allows all of them. A crawler that is not listed here is covered by
 * the `*` rule and is allowed too, so a stale list blocks nobody.
 *
 * - "search": builds the index an AI search product answers from.
 * - "user": fetches a page because a person asked an assistant about it.
 * - "training": collects text that may be used to train AI models. Whether these
 *   stay allowed is `allowAiTraining` in src/site.config.ts.
 */
export type AiCrawler = {
  /** The product token to use in robots.txt. */
  token: string;
  vendor: string;
  purpose: "search" | "user" | "training";
  /** What the vendor says it is for, in a few words. */
  note: string;
  docs: string;
  verified: string;
};

const V = "2026-11-25";
const OPENAI = "https://developers.openai.com/api/docs/bots";
const ANTHROPIC =
  "https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler";
const PERPLEXITY = "https://docs.perplexity.ai/docs/resources/perplexity-crawlers";
const GOOGLE = "https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers";

export const aiCrawlers: AiCrawler[] = [
  { token: "OAI-SearchBot", vendor: "OpenAI", purpose: "search", note: "Surfaces sites in ChatGPT search", docs: OPENAI, verified: V },
  { token: "Claude-SearchBot", vendor: "Anthropic", purpose: "search", note: "Crawls the web to improve Claude's search results", docs: ANTHROPIC, verified: V },
  { token: "PerplexityBot", vendor: "Perplexity", purpose: "search", note: "Surfaces and links sites in Perplexity search results", docs: PERPLEXITY, verified: V },

  { token: "ChatGPT-User", vendor: "OpenAI", purpose: "user", note: "Fetches a page when a ChatGPT user asks about it", docs: OPENAI, verified: V },
  { token: "Claude-User", vendor: "Anthropic", purpose: "user", note: "Fetches a page when a Claude user asks about it", docs: ANTHROPIC, verified: V },
  { token: "Perplexity-User", vendor: "Perplexity", purpose: "user", note: "Fetches a page when a Perplexity user asks about it", docs: PERPLEXITY, verified: V },

  { token: "GPTBot", vendor: "OpenAI", purpose: "training", note: "Crawls content that may be used to train OpenAI's models", docs: OPENAI, verified: V },
  { token: "ClaudeBot", vendor: "Anthropic", purpose: "training", note: "Collects web content that may be used to train Anthropic's models", docs: ANTHROPIC, verified: V },
  {
    token: "Google-Extended",
    vendor: "Google",
    purpose: "training",
    note: "Not a crawler but a control token: whether pages Google has crawled may be used to train Gemini models and to ground answers in the Gemini apps. No effect on Google Search",
    docs: GOOGLE,
    verified: V,
  },
];

type RobotsRule = { userAgent: string | string[]; allow?: string | string[]; disallow?: string | string[] };

/**
 * The rule groups for /robots.txt. A crawler obeys only the most specific group
 * that names it, so every group repeats the paths that are closed to everyone.
 */
export function robotsRules(options: { allowAiTraining: boolean; closedPaths: string[] }): RobotsRule[] {
  const open = { allow: "/", disallow: options.closedPaths };
  const tokens = (...purposes: AiCrawler["purpose"][]) => aiCrawlers.filter((c) => purposes.includes(c.purpose)).map((c) => c.token);
  return [
    { userAgent: "*", ...open },
    { userAgent: tokens("search", "user"), ...open },
    options.allowAiTraining ? { userAgent: tokens("training"), ...open } : { userAgent: tokens("training"), disallow: "/" },
  ];
}
