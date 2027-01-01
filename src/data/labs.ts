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
  /** The lab's best-known model family, added in lists of labs when readers know it better than the company. */
  knownFor?: string;
  /** Page title: "<name> news". */
  title: string;
  description: string;
  profile: string[];
  /** Where the lab publishes. `feed: true` means the address has a working RSS/Atom feed. */
  publishes: { label: string; url: string; feed?: boolean; note?: string }[];
  /** How this site gets the lab's own posts. The page puts it after "Yes.", "Partly." or "No." to the question whether the lab has an RSS feed. */
  howWeFollow: string;
  /** The lab has a feed that this site does not read, so the page must not say it has none. */
  unreadFeed?: boolean;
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
    id: "alibaba",
    name: "Alibaba",
    knownFor: "Qwen",
    title: "Qwen and Alibaba AI news",
    description:
      "Qwen news in one place: new models and posts from Alibaba’s Qwen team next to press coverage and analysis of them. Refreshed hourly.",
    profile: [
      "Qwen is the family of general-purpose AI models made by Alibaba, the Chinese technology company. It covers language models, models that also read images and video, speech recognition and image generation.",
      "Many Qwen models are published with open weights, in sizes from small enough for a laptop to very large; others are offered only through Alibaba’s own services. Because the weights are easy to get, other developers often build on them, so the name also turns up in releases by other people.",
    ],
    publishes: [
      { label: "Qwen Research", url: "https://qwen.ai/research", feed: true },
      { label: "Qwen on Hugging Face", url: "https://huggingface.co/Qwen" },
      { label: "Qwen on GitHub", url: "https://github.com/QwenLM" },
    ],
    howWeFollow: "The Qwen team’s blog has an official RSS feed, which this page reads directly. Its open-weight models come from its Hugging Face page.",
    exact: ["Qwen[\\w.]*", "Alibaba", "Tongyi"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "moonshot",
    name: "Moonshot AI",
    knownFor: "Kimi",
    title: "Kimi and Moonshot AI news",
    description:
      "Kimi news in one place: Moonshot AI’s open-weight models from the past year next to press coverage and analysis of them. Refreshed hourly.",
    profile: [
      "Moonshot AI is the Chinese company behind Kimi, which is both an AI assistant and the family of models it runs on. It also makes the Kimi Code coding agent and sells access to its models through an API.",
      "It describes its mission as seeking “the optimal conversion from energy to intelligence”. It publishes the weights of many Kimi models on Hugging Face; some models are offered only through its app and API, and those reach this page through press coverage.",
    ],
    publishes: [
      { label: "Kimi research blog", url: "https://www.kimi.com/en/blog/", note: "no RSS feed" },
      { label: "Kimi platform changelog", url: "https://platform.kimi.ai/docs/platform-changelog" },
      { label: "Moonshot AI on Hugging Face", url: "https://huggingface.co/moonshotai" },
      { label: "Moonshot AI on GitHub", url: "https://github.com/MoonshotAI" },
    ],
    unreadFeed: true,
    howWeFollow:
      "We found no RSS feed for the Kimi research blog. The changelog of its developer platform has one, but it holds a single entry per month without launch days, so this page does not read it. New models come from Moonshot AI’s Hugging Face page.",
    exact: ["Moonshot AI", "Kimi K\\d[\\w.]*", "Kimi (?:Code|Work|Researcher|Linear|Audio|VL)"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release"],
  },
  {
    id: "zai",
    name: "Z.ai",
    knownFor: "GLM",
    title: "GLM and Z.ai news",
    description:
      "GLM news in one place: open-weight models from Z.ai, also known as Zhipu AI, next to press coverage and analysis of them. Refreshed hourly.",
    profile: [
      "Z.ai, also known as Zhipu AI, is the Chinese company that makes the GLM models. Its earlier ChatGLM models carry the same name.",
      "Besides language models it has published models for images, video, speech and reading documents, and the CodeGeeX models for programming. The weights are on Hugging Face, and the same models are sold through its API and a coding plan.",
    ],
    publishes: [
      { label: "Z.ai release notes", url: "https://docs.z.ai/release-notes/new-released" },
      { label: "Z.ai on Hugging Face", url: "https://huggingface.co/zai-org" },
      { label: "Z.ai on GitHub", url: "https://github.com/zai-org" },
    ],
    unreadFeed: true,
    howWeFollow:
      "Z.ai’s developer release notes have an RSS feed, but when we checked on 30 December 2026 its newest entry was from August, so this page does not read it. New models come from Z.ai’s Hugging Face page.",
    exact: ["Z\\.ai", "Zhipu", "GLM[- ]?\\d[\\w.]*", "ChatGLM[\\w.-]*", "CodeGeeX"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release"],
  },
  {
    id: "minimax",
    name: "MiniMax",
    title: "MiniMax AI news",
    description:
      "MiniMax news in one place: the Chinese company’s open-weight models from the past year next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "MiniMax is a Chinese AI company that makes its own models for text, video, images, speech and music, including the Hailuo video models. It states its mission as “Intelligence with Everyone”.",
      "It offers them through its own apps and an API for developers, and publishes the weights of some of them on Hugging Face.",
    ],
    publishes: [
      { label: "MiniMax Research", url: "https://www.minimax.io/blog", note: "no RSS feed" },
      { label: "MiniMax model releases", url: "https://platform.minimax.io/docs/release-notes/models", note: "no RSS feed" },
      { label: "MiniMax on Hugging Face", url: "https://huggingface.co/MiniMaxAI" },
      { label: "MiniMax on GitHub", url: "https://github.com/MiniMax-AI" },
    ],
    howWeFollow: "We found no RSS feed on MiniMax’s site. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["MiniMax", "Hailuo"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release"],
  },
  {
    id: "tencent",
    name: "Tencent",
    knownFor: "Hunyuan",
    title: "Tencent AI and Hunyuan news",
    description:
      "Tencent AI news in one place: the Hunyuan (Hy) models and other open-weight releases next to press coverage and analysis. Refreshed hourly.",
    profile: [
      "Tencent is the Chinese technology company behind the messaging app WeChat. It was founded in 1998 and has its headquarters in Shenzhen.",
      "Its main family of AI models is called Hunyuan, often shortened to Hy. Several teams inside the company publish on the same Hugging Face page, so the list also holds models for translation, video, documents and other tasks.",
    ],
    publishes: [
      { label: "Tencent on Hugging Face", url: "https://huggingface.co/tencent" },
      { label: "Tencent Hunyuan on GitHub", url: "https://github.com/Tencent-Hunyuan" },
    ],
    howWeFollow: "We found no RSS feed for Tencent’s AI work. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["Tencent", "Hunyuan", "Hy\\d(?:\\.\\d)?"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "baidu",
    name: "Baidu",
    knownFor: "ERNIE",
    title: "Baidu AI and ERNIE news",
    description:
      "Baidu AI news in one place: the ERNIE models and other open-weight releases next to press coverage and analysis of the company. Refreshed hourly.",
    profile: [
      "Baidu is the Chinese technology company that makes the ERNIE models, which work with text, images, audio and video. It also maintains PaddlePaddle, an open-source framework for training and running models.",
      "It publishes the weights of some ERNIE models on Hugging Face, along with smaller models for jobs such as reading documents and making images.",
    ],
    publishes: [
      { label: "ERNIE blog", url: "https://ernie.baidu.com/blog/", note: "no RSS feed" },
      { label: "Baidu on Hugging Face", url: "https://huggingface.co/baidu" },
      { label: "ERNIE on GitHub", url: "https://github.com/PaddlePaddle/ERNIE" },
    ],
    howWeFollow: "We found no RSS feed on the ERNIE blog. This page reads Baidu’s new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["Baidu", "ERNIE", "Kunlunxin", "PaddlePaddle", "PaddleOCR"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release"],
  },
  {
    id: "bytedance",
    name: "ByteDance",
    knownFor: "Seed",
    title: "ByteDance AI and Seed news",
    description:
      "ByteDance AI news in one place: Seed, Seedance and Doubao in press coverage and analysis, plus the open models from its research team. Refreshed hourly.",
    profile: [
      "ByteDance is the Chinese technology company behind TikTok. Its AI research team, Seed, was established in 2023 and works in China, Singapore, the United States and other places.",
      "Seed makes language models, the Seedance video models, the Seedream image models, and models for audio and 3D. Few of them are published as open weights, so most ByteDance news on this page is coverage by others.",
    ],
    publishes: [
      { label: "ByteDance Seed blog", url: "https://seed.bytedance.com/en/blog", note: "no RSS feed" },
      { label: "ByteDance Seed on Hugging Face", url: "https://huggingface.co/ByteDance-Seed" },
      { label: "ByteDance Seed on GitHub", url: "https://github.com/ByteDance-Seed" },
    ],
    howWeFollow: "We found no RSS feed on the Seed team’s site. This page reads its open models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["ByteDance", "Doubao", "Seedance", "Seedream"],
    guides: ["how-to-read-a-model-release", "ai-benchmarks-explained"],
  },
  {
    id: "stepfun",
    name: "StepFun",
    title: "StepFun AI news",
    description:
      "StepFun news in one place: the Chinese lab’s open-weight Step models from the past year next to coverage that mentions them. Refreshed hourly.",
    profile: [
      "StepFun is a Chinese AI company founded in April 2023. It trains its own models, named Step, for text, images and audio.",
      "It publishes the weights of several Step models on Hugging Face and offers them to developers through an API. It gets less English-language coverage than the larger Chinese labs, so this page is often short.",
    ],
    publishes: [
      { label: "StepFun", url: "https://www.stepfun.com/", note: "in Chinese, no RSS feed" },
      { label: "StepFun on Hugging Face", url: "https://huggingface.co/stepfun-ai" },
      { label: "StepFun on GitHub", url: "https://github.com/stepfun-ai" },
    ],
    howWeFollow: "We found no RSS feed on StepFun’s site. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["StepFun"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "xiaomi",
    name: "Xiaomi",
    knownFor: "MiMo",
    title: "Xiaomi AI and MiMo news",
    description:
      "Xiaomi AI news in one place: the open-weight MiMo models from the past year next to press coverage of the company’s AI work. Refreshed hourly.",
    profile: [
      "Xiaomi is a Chinese maker of smartphones, electric cars and connected home devices, founded in 2010. Its family of AI models is called MiMo.",
      "MiMo includes language models and models for speech, published with open weights on Hugging Face. Coverage of Xiaomi is mostly about its devices; this page lists what the AI press and technology press write about it.",
    ],
    publishes: [
      { label: "Xiaomi MiMo", url: "https://mimo.xiaomi.com/", note: "no RSS feed" },
      { label: "Xiaomi MiMo on Hugging Face", url: "https://huggingface.co/XiaomiMiMo" },
      { label: "Xiaomi MiMo on GitHub", url: "https://github.com/XiaomiMiMo" },
    ],
    howWeFollow: "We found no RSS feed on the MiMo site. This page reads its new models from its Hugging Face page and lists coverage that mentions Xiaomi.",
    exact: ["Xiaomi", "MiMo"],
    guides: ["open-weights-vs-open-source", "run-an-llm-locally"],
  },
  {
    id: "ant-group",
    name: "Ant Group",
    knownFor: "Ling",
    title: "Ant Group AI and Ling news",
    description:
      "Ant Group AI news in one place: posts and open models from its inclusionAI project, such as Ling and Ming, next to press coverage. Refreshed hourly.",
    profile: [
      "Ant Group is a Chinese technology company. It publishes its open AI work under the name inclusionAI, which it describes as the home of its artificial general intelligence (AGI) initiative.",
      "The project’s model families include Ling, Ming and LLaDA, and it says all its models are released under the MIT or Apache licences. It publishes often, so its list of models fills up quickly.",
    ],
    publishes: [
      { label: "inclusionAI blog", url: "https://www.inclusion-ai.org/blog", feed: true },
      { label: "inclusionAI on Hugging Face", url: "https://huggingface.co/inclusionAI" },
      { label: "inclusionAI on GitHub", url: "https://github.com/inclusionAI" },
    ],
    howWeFollow: "The inclusionAI blog has an official RSS feed, which this page reads directly. New models come from its Hugging Face page.",
    exact: ["Ant Group", "Ant Digital", "Ant Ling", "inclusionAI", "LLaDA[\\w.]*", "Ling-\\d[\\w.]*"],
    guides: ["open-weights-vs-open-source", "ai-agents-and-mcp"],
  },
  {
    id: "sensetime",
    name: "SenseTime",
    knownFor: "SenseNova",
    title: "SenseTime and SenseNova news",
    description:
      "SenseTime news in one place: the company’s open-weight SenseNova models from the past year next to coverage that mentions them. Refreshed hourly.",
    profile: [
      "SenseTime is a Chinese AI software company founded in 2014. Its business spans computer vision and generative AI, and its family of models is called SenseNova.",
      "SenseNova includes models that both read and create images, and models for agents. It publishes the weights of several on Hugging Face and offers others through its own platform.",
    ],
    publishes: [
      { label: "SenseTime news", url: "https://www.sensetime.com/en/news", note: "no RSS feed" },
      { label: "SenseNova on Hugging Face", url: "https://huggingface.co/sensenova" },
      { label: "SenseNova on GitHub", url: "https://github.com/OpenSenseNova" },
    ],
    howWeFollow: "We found no RSS feed on SenseTime’s site. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["SenseTime", "SenseNova"],
    guides: ["open-weights-vs-open-source", "how-to-read-a-model-release"],
  },
  {
    id: "openbmb",
    name: "OpenBMB",
    knownFor: "MiniCPM",
    title: "OpenBMB and MiniCPM news",
    description:
      "OpenBMB news in one place: the open-weight MiniCPM models from the past year next to coverage that mentions them. Refreshed hourly.",
    profile: [
      "OpenBMB, short for Open Lab for Big Model Base, is a Chinese open-source community that builds AI models and the tools around them. It is best known for MiniCPM, a family of small models.",
      "It describes its models as efficient ones “that run everywhere, from cloud to device”. Beside MiniCPM it publishes the VoxCPM speech models, the AgentCPM agent models and UltraRAG, a toolkit for retrieval.",
    ],
    publishes: [
      { label: "OpenBMB", url: "https://openbmb.cn/en/", note: "no RSS feed" },
      { label: "OpenBMB on Hugging Face", url: "https://huggingface.co/openbmb" },
      { label: "OpenBMB on GitHub", url: "https://github.com/OpenBMB" },
    ],
    howWeFollow: "We found no RSS feed on OpenBMB’s site. This page reads its new models from its Hugging Face page and lists coverage that mentions it.",
    exact: ["OpenBMB", "MiniCPM[\\w.-]*", "VoxCPM[\\w.-]*", "UltraRAG"],
    guides: ["run-an-llm-locally", "open-weights-vs-open-source"],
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

/** "Moonshot AI (Kimi)": a lab's name in a list, where a reader may be looking for the model. */
export const labLabel = (lab: Lab) => (lab.knownFor ? `${lab.name} (${lab.knownFor})` : lab.name);

export const labIds = labs.map((l) => l.id);
export const labById: Record<string, Lab> = Object.fromEntries(labs.map((l) => [l.id, l]));
