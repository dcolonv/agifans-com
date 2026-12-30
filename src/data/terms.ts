/**
 * The AI term list. It decides which items are kept from general publications
 * (sources with `filter: "ai"`) and from Hacker News. It is a keyword match on
 * the headline and excerpt, not a model, so it will sometimes be wrong; the rule
 * is described to readers on /how-it-works.
 *
 * EXACT terms match with their capitalisation, because in lower case they are
 * ordinary words or fragments ("ai", "rag", "llama", "gemini").
 * LOOSE terms match in any case.
 */
export const AI_TERMS_EXACT = [
  "AI",
  "A\\.I\\.",
  "AGI",
  "ASI",
  "LLMs?",
  "GPTs?",
  "GPT-?[\\w.]+",
  "RAG",
  "MCP",
  "xAI",
  "Llama",
  "Mistral",
  "Grok",
  "Gemini",
  "Gemma",
  "Claude",
  "Copilot",
  "Sora",
  "Codex",
  "Qwen[\\w.]*",
  "Kimi K\\d[\\w.]*",
  "GLM[- ]?\\d[\\w.]*",
  "MiniMax",
  "Hunyuan",
  "Doubao",
  "ERNIE",
  "Zhipu",
  "Moonshot AI",
  "NotebookLM",
];

export const AI_TERMS_LOOSE = [
  "openai",
  "chatgpt",
  "anthropic",
  "deepmind",
  "deepseek",
  "hugging ?face",
  "ollama",
  "llama\\.cpp",
  "chatbots?",
  "machine[- ]learning",
  "deep learning",
  "neural net(?:work)?s?",
  "(?:large )?language models?",
  "generative",
  "artificial (?:general )?intelligence",
  "superintelligen\\w+",
  "agentic",
  "ai agents?",
  "fine-?tun\\w+",
  "diffusion models?",
  "stable diffusion",
  "midjourney",
  "foundation models?",
  "reasoning models?",
  "world models?",
  "prompt (?:injection|engineering)s?",
  "vibe[- ]cod\\w+",
  "text-to-(?:image|video|speech)",
  "transformer (?:model|architecture)s?",
  "open[- ]weights?",
  "model weights",
  "embeddings",
  "vector (?:database|search)",
];

const EXACT_RE = new RegExp(`\\b(?:${AI_TERMS_EXACT.join("|")})\\b`);
const LOOSE_RE = new RegExp(`\\b(?:${AI_TERMS_LOOSE.join("|")})\\b`, "i");

/** True when the text mentions AI by this site's term list. */
export function isAiRelated(text: string): boolean {
  return EXACT_RE.test(text) || LOOSE_RE.test(text);
}
