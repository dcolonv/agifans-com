/**
 * The labs and companies that get their own page. An item is tagged with a lab
 * when it comes from one of the lab's own sources (see `lab` in sources.ts) or
 * when its headline or excerpt matches the lab's keyword rule below.
 *
 * Profiles state what a lab makes and where it publishes. Nothing evaluative,
 * and nothing that changes month to month (no "latest model", prices or rankings).
 *
 * `exact` patterns are case-sensitive, `loose` patterns are not.
 */
export type Lab = {
  id: string;
  name: string;
  /** Page title: "<name> news". */
  title: string;
  description: string;
  profile: string[];
  /** Where the lab publishes. `feed: true` means the address has a working RSS/Atom feed. */
  publishes: { label: string; url: string; feed?: boolean; note?: string }[];
  /** One sentence on how this site gets the lab's own posts. */
  howWeFollow: string;
  exact?: string[];
  loose?: string[];
  guides: string[];
};

export const labs: Lab[] = [
  {
    id: "openai",
    name: "OpenAI",
    title: "OpenAI news",
    description:
      "OpenAI news in one place: the company’s own announcements next to press coverage and analysis of ChatGPT, the GPT models, Sora and Codex. Refreshed hourly.",
    profile: [
      "OpenAI is the San Francisco company behind ChatGPT, the GPT family of models, the Sora video models and the Codex coding agent. It was founded in 2015 as a nonprofit research lab and now also operates a large commercial business selling ChatGPT subscriptions and API access.",
      "Its charter states its mission as ensuring that artificial general intelligence benefits all of humanity, and defines AGI as “highly autonomous systems that outperform humans at most economically valuable work”.",
    ],
    publishes: [
      { label: "OpenAI News", url: "https://openai.com/news/", feed: true },
      { label: "OpenAI Research", url: "https://openai.com/research/index/" },
      { label: "OpenAI Charter", url: "https://openai.com/charter/" },
    ],
    howWeFollow: "OpenAI publishes an official RSS feed, which this page reads directly.",
    exact: ["OpenAI", "ChatGPT", "GPT-?\\d[\\w.-]*", "Sora", "Codex", "Altman"],
    guides: ["what-is-agi", "how-to-read-a-model-release"],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    title: "Anthropic news",
    description:
      "Anthropic and Claude news in one place: the company’s announcements, research and engineering posts next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Anthropic is an AI company based in San Francisco, founded in 2021 by a group of former OpenAI researchers that included siblings Dario and Daniela Amodei. It makes the Claude family of models and the Claude Code coding agent, and describes itself as an AI safety and research company.",
      "It publishes a Responsible Scaling Policy that ties the safeguards it commits to with how capable its models are, and a steady stream of interpretability and alignment research.",
    ],
    publishes: [
      { label: "Anthropic News", url: "https://www.anthropic.com/news", note: "no RSS feed" },
      { label: "Anthropic Research", url: "https://www.anthropic.com/research", note: "no RSS feed" },
      { label: "Anthropic Engineering", url: "https://www.anthropic.com/engineering", note: "no RSS feed" },
      { label: "Claude Code releases on GitHub", url: "https://github.com/anthropics/claude-code/releases", feed: true },
    ],
    howWeFollow:
      "Anthropic has no RSS feed. Its posts reach this page through a community-built feed (Olshansk/rss-feeds), and only links that point to anthropic.com are kept.",
    exact: ["Anthropic", "Claude", "Amodei"],
    guides: ["ai-safety-vocabulary", "ai-agents-and-mcp"],
  },
  {
    id: "google",
    name: "Google DeepMind",
    title: "Google DeepMind and Gemini news",
    description:
      "Google AI news in one place: Google DeepMind, Gemini, Gemma and Google Research announcements next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Google’s AI work is led by Google DeepMind, formed in April 2023 when Google merged DeepMind, the London lab it bought in 2014, with its own Google Brain team. It develops the Gemini models, the open Gemma models, and scientific systems such as AlphaFold.",
      "Google publishes in several places: DeepMind’s blog for models and science, the company blog for product launches, and the Google Research blog for papers.",
    ],
    publishes: [
      { label: "Google DeepMind blog", url: "https://deepmind.google/blog/", feed: true },
      { label: "The Keyword: AI", url: "https://blog.google/technology/ai/", feed: true },
      { label: "Google Research blog", url: "https://research.google/blog/", feed: true },
    ],
    howWeFollow: "Google publishes official RSS feeds for all three blogs, which this page reads directly.",
    exact: ["Google", "DeepMind", "Gemini", "Gemma", "NotebookLM", "AlphaFold", "Alphabet", "Hassabis", "Veo", "Imagen"],
    guides: ["what-is-agi", "how-to-read-a-model-release"],
  },
  {
    id: "meta",
    name: "Meta",
    title: "Meta AI and Llama news",
    description:
      "Meta AI news in one place: Llama model releases and research from Meta next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Meta is best known in AI for the Llama family of models, whose weights it released for others to download and run, and for the Meta AI assistant built into its apps. Its research lab FAIR was founded in 2013 as Facebook AI Research.",
      "Because Llama weights are downloadable, Meta’s releases matter well beyond its own products: much of the open-model ecosystem builds on them.",
    ],
    publishes: [
      { label: "Meta AI blog", url: "https://ai.meta.com/blog/", note: "no RSS feed" },
      { label: "Engineering at Meta", url: "https://engineering.fb.com/", feed: true },
    ],
    howWeFollow:
      "Meta’s AI blog has no RSS feed, so its launch posts are not listed here directly. This page reads the official Engineering at Meta feed, filtered to AI posts, and lists everyone else’s coverage of Meta.",
    exact: ["Meta(?![- ]?(?:learning|data|analysis|prompt|review))", "Llama", "Zuckerberg"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "microsoft",
    name: "Microsoft",
    title: "Microsoft AI and Copilot news",
    description:
      "Microsoft AI news in one place: Copilot, Azure AI and Microsoft Research announcements next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Microsoft builds the Copilot assistants into Windows, Office and GitHub, sells access to models through its Azure cloud, and publishes the Phi family of small open models. It has been a major investor in OpenAI since 2019.",
      "Microsoft Research, founded in 1991, is one of the largest corporate research organisations and publishes widely on machine learning.",
    ],
    publishes: [
      { label: "The Official Microsoft Blog", url: "https://blogs.microsoft.com/", feed: true },
      { label: "Azure blog: AI + machine learning", url: "https://azure.microsoft.com/en-us/blog/category/ai-machine-learning/", feed: true },
      { label: "Microsoft Research blog", url: "https://www.microsoft.com/en-us/research/blog/", feed: true },
    ],
    howWeFollow: "Microsoft publishes official RSS feeds, which this page reads directly; the company blog is filtered to AI posts.",
    exact: ["Microsoft", "Copilot", "Azure", "Nadella", "Phi-\\d"],
    guides: ["ai-agents-and-mcp", "how-to-read-a-model-release"],
  },
  {
    id: "xai",
    name: "xAI",
    title: "xAI and Grok news",
    description:
      "xAI news in one place: Grok model announcements from xAI next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "xAI is the AI company founded by Elon Musk in 2023. It develops the Grok models, which are available in the X app and through an API.",
      "News about xAI tends to be of three kinds: new versions of Grok and how they score, the very large data centers it is building to train them, and its ties to Elon Musk’s other companies, including the X platform that Grok is built into.",
    ],
    publishes: [{ label: "xAI News", url: "https://x.ai/news", note: "no RSS feed" }],
    howWeFollow: "xAI has no RSS feed, so this page lists coverage from other sources that mentions xAI or Grok.",
    exact: ["xAI", "Grok"],
    guides: ["how-to-read-a-model-release", "ai-benchmarks-explained"],
  },
  {
    id: "mistral",
    name: "Mistral AI",
    title: "Mistral AI news",
    description:
      "Mistral AI news in one place: model releases and announcements from the Paris lab next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Mistral AI is a Paris-based lab founded in 2023 by Arthur Mensch, Guillaume Lample and Timothée Lacroix, who previously worked at Google DeepMind and Meta. It releases both open-weight and commercial models and runs the Le Chat assistant.",
      "It is the best-known European developer of frontier models, which makes it a regular subject of stories about AI sovereignty and regulation in Europe.",
    ],
    publishes: [{ label: "Mistral AI News", url: "https://mistral.ai/news", feed: true }],
    howWeFollow: "Mistral publishes an official RSS feed, which this page reads directly.",
    exact: ["Mistral", "Le Chat", "Codestral"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    title: "NVIDIA AI news",
    description:
      "NVIDIA news in one place: AI chip, data center and software announcements from NVIDIA next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "NVIDIA designs the graphics processors (GPUs) that most large AI models are trained and run on, and CUDA, the software platform that lets programs use them. It is headquartered in Santa Clara, California.",
      "Because nearly every lab depends on its hardware, NVIDIA’s product launches, supply and sales figures are read as a gauge of the whole industry.",
    ],
    publishes: [
      { label: "NVIDIA Blog", url: "https://blogs.nvidia.com/", feed: true },
      { label: "NVIDIA Technical Blog", url: "https://developer.nvidia.com/blog/", feed: true },
    ],
    howWeFollow: "NVIDIA publishes an official RSS feed, which this page reads directly and filters to AI posts.",
    exact: ["CUDA", "Jensen Huang"],
    loose: ["nvidia"],
    guides: ["run-an-llm-locally", "tokens-and-context-windows"],
  },
  {
    id: "apple",
    name: "Apple",
    title: "Apple AI news",
    description:
      "Apple AI news in one place: Apple Intelligence, Siri and Apple’s machine learning research next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Apple ships AI features on its devices under the name Apple Intelligence, publishes papers on its Machine Learning Research site, and maintains MLX, an open-source framework for running and training models on Apple silicon.",
      "Its approach leans on running models on the device itself, which is why its chips and its research on small, efficient models get attention.",
    ],
    publishes: [
      { label: "Apple Machine Learning Research", url: "https://machinelearning.apple.com/", feed: true },
      { label: "MLX on GitHub", url: "https://github.com/ml-explore/mlx" },
    ],
    howWeFollow: "Apple publishes an official RSS feed for its machine learning research, which this page reads directly.",
    exact: ["Apple(?! (?:pie|juice|cider|tree|orchard))", "Siri", "MLX", "Tim Cook"],
    guides: ["run-an-llm-locally", "open-weights-vs-open-source"],
  },
  {
    id: "amazon",
    name: "Amazon",
    title: "Amazon and AWS AI news",
    description:
      "Amazon AI news in one place: AWS, Bedrock, Nova and Alexa announcements next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Amazon sells access to many labs' models through Amazon Bedrock on AWS, develops its own Nova models and the Alexa assistant, and has invested billions of dollars in Anthropic.",
      "As one of the largest cloud providers, much of its AI news is about infrastructure: data centers, its own chips, and the terms on which models are offered to businesses.",
    ],
    publishes: [
      { label: "AWS Machine Learning Blog", url: "https://aws.amazon.com/blogs/machine-learning/", feed: true },
      { label: "Amazon Science", url: "https://www.amazon.science/blog" },
    ],
    howWeFollow: "AWS publishes an official RSS feed for its machine learning blog, which this page reads directly.",
    exact: ["Amazon", "AWS", "Bedrock", "Alexa", "SageMaker", "Jassy"],
    guides: ["rag-vs-fine-tuning", "ai-agents-and-mcp"],
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    title: "DeepSeek news",
    description:
      "DeepSeek news in one place: the Chinese lab’s new open-weight models next to press coverage and analysis of them. Refreshed hourly.",
    profile: [
      "DeepSeek is a Chinese AI lab based in Hangzhou. Its open-weight models, in particular the R1 reasoning model released in January 2025, drew worldwide attention for strong results at low cost.",
      "It matters to the wider story for two reasons. Its releases showed that a lab outside the United States could match much of what the leading closed models did, which sharpened the argument over export controls on AI chips. And because its weights are free to download under a permissive licence, they are widely used as a base for other people’s models and for running AI locally.",
      "DeepSeek publishes weights on Hugging Face and code on GitHub rather than running a news blog, so its new models are listed here from its Hugging Face page, next to coverage from other sources.",
    ],
    publishes: [
      { label: "DeepSeek on Hugging Face", url: "https://huggingface.co/deepseek-ai" },
      { label: "DeepSeek on GitHub", url: "https://github.com/deepseek-ai" },
    ],
    howWeFollow: "DeepSeek has no news feed. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    loose: ["deepseek"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "hugging-face",
    name: "Hugging Face",
    title: "Hugging Face news",
    description:
      "Hugging Face news in one place: posts from the model hub’s blog and releases of its libraries next to press coverage. Refreshed hourly.",
    profile: [
      "Hugging Face runs the Hub, the main public repository where open models and datasets are published, and maintains widely used open-source libraries including Transformers and Diffusers.",
      "When a lab releases open weights, the Hub is usually where they appear, which makes Hugging Face the centre of the open-model ecosystem.",
    ],
    publishes: [
      { label: "Hugging Face Blog", url: "https://huggingface.co/blog", feed: true },
      { label: "Transformers releases on GitHub", url: "https://github.com/huggingface/transformers/releases", feed: true },
    ],
    howWeFollow: "Hugging Face publishes an official RSS feed, which this page reads directly.",
    loose: ["hugging ?face"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
];

export const labIds = labs.map((l) => l.id);
export const labById: Record<string, Lab> = Object.fromEntries(labs.map((l) => [l.id, l]));
