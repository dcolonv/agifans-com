/**
 * The registry of every commercial link on the site. Pages never write these
 * URLs themselves: guides use `[text](aff:<id>)` and components use
 * `<AffiliateLink id="…">`, so a product or programme changes in one place.
 *
 * `url` is the plain address, checked on the `verified` date. The tracking part
 * is added by `affiliateUrl()` only when that programme's ID is set in
 * src/site.config.ts; until then readers get the plain link.
 *
 * Amazon entries are search links on purpose: Amazon's pages cannot be fetched
 * for checking, and a search by title keeps working when an edition changes.
 * No prices, ratings or availability are ever printed next to these links.
 */
export type AffiliateProgram = "amazon" | "coursera" | "manning" | "runpod";

export type Affiliate = {
  name: string;
  merchant: string;
  program: AffiliateProgram;
  url: string;
  verified: string;
};

export const affiliates = {
  "coursera-genai-for-everyone": {
    name: "Generative AI for Everyone",
    merchant: "Coursera",
    program: "coursera",
    url: "https://www.coursera.org/learn/generative-ai-for-everyone",
    verified: "2026-11-22",
  },
  "coursera-genai-with-llms": {
    name: "Generative AI with Large Language Models",
    merchant: "Coursera",
    program: "coursera",
    url: "https://www.coursera.org/learn/generative-ai-with-llms",
    verified: "2026-11-22",
  },
  "manning-llm-from-scratch": {
    name: "Build a Large Language Model (From Scratch)",
    merchant: "Manning",
    program: "manning",
    url: "https://www.manning.com/books/build-a-large-language-model-from-scratch",
    verified: "2026-11-22",
  },
  "amazon-llm-from-scratch": {
    name: "Build a Large Language Model (From Scratch) on Amazon",
    merchant: "Amazon",
    program: "amazon",
    url: "https://www.amazon.com/s?k=Build+a+Large+Language+Model+From+Scratch+Raschka",
    verified: "2026-11-22",
  },
  "amazon-hands-on-llms": {
    name: "Hands-On Large Language Models on Amazon",
    merchant: "Amazon",
    program: "amazon",
    url: "https://www.amazon.com/s?k=Hands-On+Large+Language+Models+Alammar+Grootendorst",
    verified: "2026-11-22",
  },
  "amazon-ai-engineering": {
    name: "AI Engineering on Amazon",
    merchant: "Amazon",
    program: "amazon",
    url: "https://www.amazon.com/s?k=AI+Engineering+Chip+Huyen",
    verified: "2026-11-22",
  },
  "amazon-gpu-search": {
    name: "Graphics cards with 16 GB or more of memory on Amazon",
    merchant: "Amazon",
    program: "amazon",
    url: "https://www.amazon.com/s?k=graphics+card+16gb",
    verified: "2026-11-22",
  },
  runpod: {
    name: "Runpod",
    merchant: "Runpod",
    program: "runpod",
    url: "https://www.runpod.io/",
    verified: "2026-11-22",
  },
} as const satisfies Record<string, Affiliate>;

export type AffiliateId = keyof typeof affiliates;

export function isAffiliateId(id: string): id is AffiliateId {
  return id in affiliates;
}
