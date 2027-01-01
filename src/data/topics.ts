/**
 * Topics. An item gets a topic when its headline or excerpt matches the topic's
 * keyword rule. The rule is deliberately simple and is described in words on the
 * topic page (`rule`), so a reader can see why something is or is not listed.
 *
 * `exact` patterns are case-sensitive, `loose` patterns are not. `allOf` lists
 * groups that must each match (used where one word alone is too vague).
 */
export type TopicId = "models" | "chinese-ai" | "agents" | "open-source" | "safety" | "policy" | "compute" | "business";

export type Topic = {
  id: TopicId;
  name: string;
  title: string;
  description: string;
  about: string[];
  /** The tagging rule in plain words, shown on the page. */
  rule: string;
  exact?: string[];
  loose?: string[];
  allOf?: string[][];
  /** List the models read from Hugging Face on their own, above the headlines. */
  modelsFirst?: boolean;
  /** Pages where the companies list their launches themselves. Linked for the exact dates, never read by the feed. */
  launchLists?: { name: string; url: string; note: string }[];
  /** Slugs of guides that explain this topic. */
  guides: string[];
};

export const topics: Topic[] = [
  {
    id: "models",
    name: "Models & releases",
    title: "AI model releases and benchmarks",
    description:
      "New AI models and model updates as they are announced: GPT, Claude, Gemini, Llama, Mistral and others, plus the benchmark results and comparisons that follow.",
    about: [
      "Model launches are the heartbeat of AI news. This page collects announcements of new and updated models, the benchmark claims made for them, and the coverage and independent testing that follow in the days after.",
      "A launch post is written by the people selling the model. Before taking a headline number at face value, it helps to know what the benchmark measures and what the post leaves out.",
    ],
    rule: "Tagged when a headline names a model family with a version (for example GPT-5, Claude 4, Gemini 3, Qwen3 or GLM-5), mentions benchmarks, leaderboards, model cards or context windows, or pairs the word “model” or “LLM” with a release word such as launches, releases, introduces or unveils. New models on the Hugging Face pages this site reads are included.",
    exact: [
      "(?:GPT|Claude|Gemini|Gemma|Llama|Qwen|Grok|Phi|Nova|Mistral|DeepSeek|Sonnet|Opus|Haiku|Codestral|Kimi|GLM|MiniMax|Hunyuan|Hy|ERNIE|Doubao|MiMo|Veo|Sora|Imagen)[- ]?(?:\\d|[A-Z]\\d)",
    ],
    loose: ["benchmarks?", "leaderboards?", "model cards?", "system cards?", "context windows?", "state[- ]of[- ]the[- ]art"],
    allOf: [
      ["models?", "LLMs?"],
      [
        "releas\\w+",
        "launch\\w*",
        "introduc\\w+",
        "unveil\\w*",
        "announc\\w+",
        "debut\\w*",
        "ships?",
        "shipped",
        "rolls? out",
        "rolling out",
        "preview",
        "open-?sourc\\w+",
        "new",
      ],
    ],
    guides: ["how-to-read-a-model-release", "ai-benchmarks-explained", "tokens-and-context-windows"],
  },
  {
    id: "chinese-ai",
    name: "Chinese AI models",
    title: "Chinese AI models: launches and news",
    description:
      "New models from China’s AI labs as they come out: DeepSeek, Qwen, Kimi, GLM, MiniMax, Hunyuan, ERNIE and others, with press coverage and analysis.",
    about: [
      "What China’s AI labs are launching, and when. New open-weight models come from the labs’ own pages on Hugging Face, where they publish them. Models offered only through an app or an API are not there; those show up in the headlines, through the press or the lab’s own blog where it has a feed.",
      "A model’s date is the day its Hugging Face page was created, which is not always launch day. We compared 21 models with the dates their labs give: 17 were within a week, and the other four ranged from 33 days early to 22 days late. A page created more than 30 days before launch is missed here, but the lab’s own page still lists the model. Converted copies are left out, and a model is listed once 100 people have liked it.",
    ],
    rule: "Tagged when a headline names a Chinese lab or its models (DeepSeek, Alibaba and Qwen, Moonshot AI and Kimi, Z.ai or Zhipu and GLM, MiniMax, Tencent and Hunyuan, ByteDance, Doubao and Seedance, Baidu and ERNIE, StepFun, Xiaomi’s MiMo, SenseTime), or says “Chinese” next to AI, models or labs. Every model read from a Chinese lab’s Hugging Face page is included.",
    exact: [
      "Qwen[\\w.]*",
      "Alibaba",
      "Moonshot AI",
      "Kimi K\\d[\\w.]*",
      "Zhipu",
      "Z\\.ai",
      "GLM[- ]?\\d[\\w.]*",
      "MiniMax",
      "Tencent",
      "Hunyuan",
      "ByteDance",
      "Doubao",
      "Seedance",
      "Baidu",
      "ERNIE",
      "StepFun",
      "MiMo",
      "SenseTime",
      "SenseNova",
    ],
    modelsFirst: true,
    launchLists: [
      { name: "Qwen: research blog", url: "https://qwen.ai/research", note: "Qwen’s models and papers, each with its date." },
      { name: "Kimi: research blog", url: "https://www.kimi.com/en/blog/", note: "Moonshot AI’s models, each with its launch day." },
      { name: "Kimi: platform changelog", url: "https://platform.kimi.ai/docs/platform-changelog", note: "Models and API changes, by month." },
      { name: "MiniMax: model releases", url: "https://platform.minimax.io/docs/release-notes/models", note: "Text, video, image and audio models, by date." },
      { name: "DeepSeek: change log", url: "https://api-docs.deepseek.com/updates/", note: "Model and API updates, by date." },
    ],
    loose: ["deepseek", "chinese (?:AI|LLMs?|models?|labs?|open[- ](?:weights?|source|models?))"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release", "run-an-llm-locally"],
  },
  {
    id: "agents",
    name: "Agents & coding tools",
    title: "AI agents and coding tools news",
    description:
      "News on AI agents, the Model Context Protocol, computer use and AI coding tools such as Claude Code, Codex, Copilot and Cursor.",
    about: [
      "An agent is a model that is given tools and allowed to take several steps on its own toward a goal. This page follows agent products and frameworks, the Model Context Protocol that connects models to tools, and the coding assistants where agents are furthest along.",
    ],
    rule: "Tagged when a headline mentions agents or agentic systems, MCP or the Model Context Protocol, computer use, tool or function calling, vibe coding, coding assistants, or a named coding tool (Claude Code, Codex, Copilot, Cursor, Windsurf, Devin, Gemini CLI).",
    exact: ["MCP", "Codex", "Cursor", "Windsurf", "Devin", "Copilot", "Claude Code", "Gemini CLI"],
    loose: [
      "agents?",
      "agentic",
      "multi-agent",
      "model context protocol",
      "computer use",
      "coding (?:assistant|agent|tool|model)s?",
      "vibe[- ]cod\\w+",
      "tool (?:use|calling)",
      "function calling",
    ],
    guides: ["ai-agents-and-mcp", "rag-vs-fine-tuning"],
  },
  {
    id: "open-source",
    name: "Open models & local AI",
    title: "Open-source and local AI news",
    description:
      "Open-weight and open-source AI: new open models, licences, and the tools for running LLMs on your own hardware such as Ollama, llama.cpp, vLLM and MLX.",
    about: [
      "Models whose weights you can download, and the software for running them yourself. This page follows open releases from labs such as Meta, Mistral, Google and DeepSeek, the arguments about what “open” should mean, and the local tooling that makes these models usable.",
    ],
    rule: "Tagged when a headline mentions open source, open weights or open models, Hugging Face, local or on-device inference, quantization, fine-tuning or LoRA, permissive licences, or tools such as Ollama, llama.cpp, vLLM, LM Studio and MLX. Everything in the Releases lane is included.",
    exact: ["GGUF", "MLX", "LoRA", "vLLM", "LM Studio"],
    loose: [
      "open[- ]sourc\\w+",
      "open[- ]weights?",
      "open models?",
      "hugging ?face",
      "ollama",
      "llama\\.cpp",
      "quantiz\\w+",
      "self-host\\w*",
      "on-device",
      "run(?:s|ning)? locally",
      "local (?:LLMs?|models?|AI|inference)",
      "apache 2\\.0",
      "MIT licen[sc]e",
      "fine-?tun\\w+",
    ],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "safety",
    name: "Safety & alignment",
    title: "AI safety and alignment news",
    description:
      "AI safety and alignment news: evaluations, interpretability, red teaming, jailbreaks, misuse, and the safety frameworks the labs publish.",
    about: [
      "Work on making AI systems do what their developers and users intend, and on finding out when they do not. This page follows safety research and evaluations, incidents and jailbreaks, and the commitments labs make about testing models before release.",
    ],
    rule: "Tagged when a headline mentions safety, alignment or misalignment, interpretability, jailbreaks, red teaming, evaluations, guardrails or safeguards, deception or scheming, hallucinations, prompt injection, misuse, superintelligence or existential risk, or the labs’ safety frameworks.",
    loose: [
      "safety",
      "alignment",
      "misalign\\w+",
      "interpretab\\w+",
      "jailbreak\\w*",
      "red[- ]team\\w*",
      "existential risk",
      "x-risk",
      "superintelligen\\w+",
      "guardrails?",
      "safeguards?",
      "decepti\\w+",
      "scheming",
      "sabotage",
      "bioweapons?",
      "biosecurity",
      "sycophan\\w+",
      "model welfare",
      "responsible scaling",
      "preparedness framework",
      "frontier safety",
      "misuse",
      "hallucinat\\w+",
      "prompt injections?",
      "evals?",
      "evaluations?",
    ],
    guides: ["ai-safety-vocabulary", "ai-benchmarks-explained"],
  },
  {
    id: "policy",
    name: "Policy & law",
    title: "AI policy, regulation and legal news",
    description:
      "AI regulation and law: the EU AI Act, US federal and state rules, copyright and other lawsuits, export controls and government policy on AI.",
    about: [
      "What governments and courts are doing about AI. This page follows legislation and regulation, copyright and liability lawsuits, export controls on chips, and the lobbying around all of it.",
    ],
    rule: "Tagged when a headline mentions regulation or legislation, the AI Act, executive orders, lawsuits and court rulings, copyright, antitrust, export controls, privacy law, governance, or bodies such as Congress, the Senate, the White House, parliaments and the FTC.",
    exact: ["FTC", "DOJ", "GDPR", "AI Act", "White House", "Senate", "Congress", "Parliament"],
    loose: [
      "regulat\\w+",
      "legislat\\w+",
      "executive orders?",
      "lawsuits?",
      "sues?",
      "sued",
      "suing",
      "courts?",
      "judges?",
      "ruling",
      "copyright\\w*",
      "antitrust",
      "senators?",
      "lawmakers?",
      "export controls?",
      "governance",
      "treaty",
      "subpoena\\w*",
      "settlement",
      "policy",
      "policies",
    ],
    guides: ["ai-safety-vocabulary", "open-weights-vs-open-source"],
  },
  {
    id: "compute",
    name: "Chips & compute",
    title: "AI chips, data centers and compute news",
    description:
      "The hardware behind AI: GPUs and custom chips, NVIDIA, AMD and TSMC, data center build-outs, and the energy they need.",
    about: [
      "Training and running large models takes enormous amounts of specialised hardware and electricity. This page follows chips, the companies that design and manufacture them, the data centers being built to house them, and the power deals behind those.",
    ],
    rule: "Tagged when a headline mentions chips, GPUs or other accelerators, semiconductors, data centers, compute, supercomputers, gigawatts or power supply, or companies such as NVIDIA, AMD, Intel and TSMC.",
    exact: ["TSMC", "AMD", "Intel", "GW", "HBM", "Blackwell", "Stargate"],
    loose: [
      "chips?",
      "GPUs?",
      "TPUs?",
      "data ?cent(?:er|re)s?",
      "nvidia",
      "semiconductors?",
      "compute",
      "gigawatts?",
      "megawatts?",
      "power grid",
      "nuclear",
      "supercomputers?",
      "foundr(?:y|ies)",
      "accelerators?",
      "energy",
    ],
    guides: ["run-an-llm-locally", "tokens-and-context-windows"],
  },
  {
    id: "business",
    name: "Business & funding",
    title: "AI business and funding news",
    description:
      "The money side of AI: funding rounds, valuations, acquisitions, revenue, partnerships and layoffs at the labs and the startups around them.",
    about: [
      "Who is raising, buying, partnering and spending. This page follows funding rounds and valuations, acquisitions, revenue figures and the commercial deals between labs, cloud providers and customers.",
    ],
    rule: "Tagged when a headline mentions funding or raising money, valuations, acquisitions and mergers, IPOs, revenue, earnings or profit, investment, startups, partnerships, layoffs, or a dollar amount in millions or billions.",
    exact: ["IPO", "Series [A-F]"],
    loose: [
      "funding",
      "rais(?:es|ed|ing)",
      "valuation",
      "valued",
      "acqui(?:re|res|red|ring|sition|sitions)",
      "revenue",
      "billion",
      "\\$\\d[\\d.,]*\\s?(?:[bm]|bn|billion|million)",
      "invest(?:s|ed|ing|ment|ments|or|ors)",
      "layoffs?",
      "earnings",
      "startups?",
      "profit\\w*",
      "merger",
      "stake",
      "shares",
      "stock",
      "partnership",
      "partners with",
    ],
    guides: ["how-to-follow-ai-news"],
  },
];

export const topicIds = topics.map((t) => t.id);
export const topicById: Record<string, Topic> = Object.fromEntries(topics.map((t) => [t.id, t]));
