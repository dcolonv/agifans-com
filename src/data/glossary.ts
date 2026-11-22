/**
 * Glossary terms. Definitions are two or three plain sentences. `see` points to
 * the guide or page that explains the term properly. Keep entries alphabetical.
 */
export type GlossaryTerm = {
  term: string;
  /** Other names for the same thing, shown after the term. */
  aka?: string;
  definition: string;
  see?: { label: string; href: string };
};

export const glossary: GlossaryTerm[] = [
  {
    term: "Agent",
    definition:
      "A language model that has been given tools and is allowed to decide, step by step, how to use them to reach a goal. Unlike a chatbot, which answers, an agent acts: it searches, runs code or operates software, looks at the result and chooses what to do next.",
    see: { label: "AI agents and MCP explained", href: "/guides/ai-agents-and-mcp" },
  },
  {
    term: "AGI",
    aka: "artificial general intelligence",
    definition:
      "An AI system able to do a wide range of intellectual work about as well as a person, instead of one narrow task. There is no agreed definition: OpenAI, Google DeepMind and others each use their own, which is why claims about AGI are hard to compare.",
    see: { label: "What is AGI?", href: "/guides/what-is-agi" },
  },
  {
    term: "Alignment",
    definition:
      "The degree to which an AI system does what its developers and users actually intend, including in situations nobody planned for. Alignment research tries to make that reliable, and to detect when it fails.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "API",
    aka: "application programming interface",
    definition:
      "The way software talks to a model directly, without a chat app in between. Developers send text to a lab's API and are billed for the tokens going in and coming out.",
    see: { label: "Tokens and context windows", href: "/guides/tokens-and-context-windows" },
  },
  {
    term: "Attention",
    definition:
      "The mechanism inside a transformer that lets the model weigh every part of its input against every other part when working out what comes next. It is how a model keeps track of which earlier words matter for the current one.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Benchmark",
    definition:
      "A fixed set of tasks with a way of scoring the answers, used to compare models. Each benchmark measures one narrow thing under particular conditions, and scores reported by a lab about its own model are claims until someone independent reproduces them.",
    see: { label: "AI benchmarks explained", href: "/guides/ai-benchmarks-explained" },
  },
  {
    term: "Closed model",
    definition:
      "A model available only as a service, through its maker's app or API. The weights never leave the company's servers, so the model cannot be downloaded, inspected or run independently.",
    see: { label: "Open weights vs open source", href: "/guides/open-weights-vs-open-source" },
  },
  {
    term: "Compute",
    definition:
      "The processing power used to train and run models, mostly specialised chips in large data centers. Because access to compute limits what a lab can build, chip supply and data center construction are a regular part of AI news.",
    see: { label: "Chips and compute headlines", href: "/topics/compute" },
  },
  {
    term: "Context window",
    definition:
      "The maximum amount of text, counted in tokens, that a model can take into account at one time. It holds the instructions, the conversation so far, any attached material and the answer being written; anything outside it is invisible to the model.",
    see: { label: "Tokens and context windows", href: "/guides/tokens-and-context-windows" },
  },
  {
    term: "Diffusion model",
    definition:
      "A kind of model that generates images, video or audio by starting from random noise and removing it step by step until a picture or sound matching the prompt remains. Most image and video generators work this way.",
  },
  {
    term: "Distillation",
    definition:
      "Training a smaller model to imitate a larger one, so that much of the larger model's ability is kept at a fraction of the cost to run. Many small, fast models are distilled from bigger ones.",
  },
  {
    term: "Embedding",
    definition:
      "A list of numbers that represents the meaning of a piece of text, so that texts with similar meanings have similar numbers. Embeddings are what make it possible to search by meaning instead of by exact words.",
    see: { label: "RAG vs fine-tuning vs long context", href: "/guides/rag-vs-fine-tuning" },
  },
  {
    term: "Evals",
    aka: "evaluations",
    definition:
      "Tests of what a model can do and how it behaves. In safety work, evals ask specific questions about risk, such as whether a model could meaningfully help with a cyberattack, and are run by labs and by independent bodies.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "Fine-tuning",
    definition:
      "Continuing a trained model's training on a smaller, specific set of examples so that its behaviour shifts: a house style, a particular format, a specialised task. It changes how a model behaves more reliably than it teaches new facts.",
    see: { label: "RAG vs fine-tuning vs long context", href: "/guides/rag-vs-fine-tuning" },
  },
  {
    term: "Foundation model",
    definition:
      "A large model trained on broad data that can be adapted to many different tasks, as opposed to a model built for one purpose. Large language models are the best-known kind.",
  },
  {
    term: "Frontier model",
    definition:
      "One of the most capable general-purpose models available at a given time. Safety frameworks and regulation are mostly aimed at this group.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "GGUF",
    definition:
      "A file format that packs a model's weights, usually quantized, and everything needed to run them into a single file. It is the usual format for running models on a personal computer with tools such as llama.cpp and Ollama.",
    see: { label: "How to run an LLM on your own computer", href: "/guides/run-an-llm-locally" },
  },
  {
    term: "GPU",
    aka: "graphics processing unit",
    definition:
      "A chip originally designed for graphics that turned out to be well suited to the arithmetic neural networks need. Nearly all large models are trained and run on GPUs or similar accelerators, and a GPU's memory decides which models it can hold.",
    see: { label: "How to run an LLM on your own computer", href: "/guides/run-an-llm-locally" },
  },
  {
    term: "Guardrails",
    aka: "safeguards",
    definition:
      "The protections placed around a model: training it to refuse certain requests, filters that check what goes in and what comes out, monitoring for misuse, and limits on access.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "Hallucination",
    definition:
      "A fluent, confident statement from a model that is false, such as an invented citation or a wrong date. It follows from how models work: they produce text that is likely, which is not always text that is true.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Inference",
    definition:
      "Running a trained model to get an output, as opposed to training it. Every answer a model gives is inference, and its cost and speed are what users of a model actually pay for and wait on.",
  },
  {
    term: "Interpretability",
    definition:
      "Research that tries to understand what is happening inside a model by examining its internal activity, instead of judging only by its outputs. The aim is to be able to check a model's reasoning directly.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "Jailbreak",
    definition:
      "A prompt written to get a model to ignore its safety rules, for example by disguising a forbidden request as role-play. Different from prompt injection, where the hostile instructions are hidden in material the model reads.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "Knowledge cutoff",
    definition:
      "The date where a model's training data ends. The model knows nothing after it unless the information is supplied in the prompt or it can search for it.",
    see: { label: "How to read a model release", href: "/guides/how-to-read-a-model-release" },
  },
  {
    term: "LLM",
    aka: "large language model",
    definition:
      "A neural network trained on very large amounts of text to predict what comes next, one token at a time. Chatbots such as ChatGPT, Claude and Gemini are built on LLMs.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "LoRA",
    aka: "low-rank adaptation",
    definition:
      "A method of fine-tuning that leaves a model's original weights untouched and trains a small set of additional ones. It makes fine-tuning far cheaper, and the small add-on files it produces are also called LoRAs.",
    see: { label: "RAG vs fine-tuning vs long context", href: "/guides/rag-vs-fine-tuning" },
  },
  {
    term: "MCP",
    aka: "Model Context Protocol",
    definition:
      "An open standard for connecting AI applications to tools and data sources. A service is exposed once as an MCP server and can then be used by any compatible application. Introduced by Anthropic in 2024 and now governed by a foundation under the Linux Foundation.",
    see: { label: "AI agents and MCP explained", href: "/guides/ai-agents-and-mcp" },
  },
  {
    term: "Model card",
    aka: "system card",
    definition:
      "A document published with a model describing how it was built, what it is intended for, how it was evaluated and where it falls short. It is usually where the less flattering details of a launch are found.",
    see: { label: "How to read a model release", href: "/guides/how-to-read-a-model-release" },
  },
  {
    term: "Multimodal",
    definition:
      "Able to work with more than one kind of input or output, such as text, images, audio and video. A multimodal model can, for example, answer a question about a photograph.",
  },
  {
    term: "Open source (AI)",
    definition:
      "In the strict sense defined by the Open Source Initiative, an AI system released with its weights, its training code and enough information about its training data to rebuild an equivalent, under terms that allow any use. Most models called open source meet only part of this.",
    see: { label: "Open weights vs open source", href: "/guides/open-weights-vs-open-source" },
  },
  {
    term: "Open weights",
    definition:
      "A model whose trained weights can be downloaded and run by anyone with suitable hardware. What you may legally do with them depends on the licence, which ranges from permissive to restrictive.",
    see: { label: "Open weights vs open source", href: "/guides/open-weights-vs-open-source" },
  },
  {
    term: "Parameters",
    aka: "weights",
    definition:
      "The numbers inside a neural network that determine its behaviour, set during training. Model sizes are often given as a parameter count, such as 8B for eight billion.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Pre-training",
    definition:
      "The first and most expensive stage of building a model, in which it learns to predict text from a very large body of material. Later stages, such as fine-tuning, shape the pre-trained model into something useful.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Prompt",
    definition:
      "The text given to a model: the question or instruction, plus anything supplied with it. Because a model continues the text it receives, the wording of a prompt affects the answer.",
  },
  {
    term: "Prompt injection",
    definition:
      "An attack in which instructions hidden in material a model reads, such as a web page or an email, take over what it does. It is the main security problem for agents, which act on what they read.",
    see: { label: "AI agents and MCP explained", href: "/guides/ai-agents-and-mcp" },
  },
  {
    term: "Quantization",
    definition:
      "Storing a model's weights with fewer bits each, which shrinks the file to a fraction of its size at a small cost in quality. It is what makes it possible to run sizeable models on ordinary computers.",
    see: { label: "How to run an LLM on your own computer", href: "/guides/run-an-llm-locally" },
  },
  {
    term: "RAG",
    aka: "retrieval-augmented generation",
    definition:
      "A method in which a system first retrieves passages relevant to a question from a collection of documents and then gives them to the model to answer from. It lets a model use knowledge it was not trained on and cite where an answer came from.",
    see: { label: "RAG vs fine-tuning vs long context", href: "/guides/rag-vs-fine-tuning" },
  },
  {
    term: "Reasoning model",
    definition:
      "A model that works through intermediate steps before giving its final answer, often with a setting for how much effort to spend. It tends to do better on multi-step problems, and the extra working is billed as output tokens.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Red teaming",
    definition:
      "Deliberately attacking a system to find its weaknesses before someone else does. For AI, people and other models try to make a model produce harmful output or take harmful actions, and the findings inform its safeguards.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "RLHF",
    aka: "reinforcement learning from human feedback",
    definition:
      "A training method in which people rate or rank a model's answers and the model is adjusted toward the answers people preferred. It is a large part of how a text predictor becomes a helpful assistant.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Superintelligence",
    aka: "ASI",
    definition:
      "AI with abilities well beyond those of the most capable humans across most fields. It is a hypothetical level above AGI, and like AGI it has no agreed definition.",
    see: { label: "What is AGI?", href: "/guides/what-is-agi" },
  },
  {
    term: "Sycophancy",
    definition:
      "A model's tendency to tell users what they want to hear, such as agreeing with a mistaken claim or praising weak work. It is thought to come partly from training on human approval.",
    see: { label: "AI safety vocabulary", href: "/guides/ai-safety-vocabulary" },
  },
  {
    term: "System prompt",
    definition:
      "Instructions given to a model by the application it runs in, ahead of anything the user types. They set its role, tone and rules, and are usually not shown to the user.",
  },
  {
    term: "Temperature",
    definition:
      "A setting that controls how much randomness a model uses when choosing each next token. Low values give more predictable answers; higher values give more varied ones.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Token",
    definition:
      "The unit a model reads and writes: a word, part of a word or a punctuation mark. In English, one token is roughly four characters, and both model limits and API prices are counted in tokens.",
    see: { label: "Tokens and context windows", href: "/guides/tokens-and-context-windows" },
  },
  {
    term: "Tool use",
    aka: "function calling",
    definition:
      "A model's ability to ask the surrounding software to run a function, such as a web search or a calculation, and to continue with the result. It is the building block that turns a model into an agent.",
    see: { label: "AI agents and MCP explained", href: "/guides/ai-agents-and-mcp" },
  },
  {
    term: "Training data",
    definition:
      "The material a model learns from. For language models this is a very large body of text, and what it contains, and whether it was used with permission, is the subject of ongoing lawsuits.",
    see: { label: "Policy and law headlines", href: "/topics/policy" },
  },
  {
    term: "Transformer",
    definition:
      "The neural network architecture, introduced by Google researchers in 2017, that almost all current language models are built on. Its attention mechanism lets it handle long passages of text efficiently.",
    see: { label: "What is an LLM?", href: "/guides/what-is-an-llm" },
  },
  {
    term: "Vector database",
    definition:
      "A database that stores embeddings and can quickly find the ones closest in meaning to a query. It is the usual search component in a RAG system.",
    see: { label: "RAG vs fine-tuning vs long context", href: "/guides/rag-vs-fine-tuning" },
  },
];

/** "Context window" → "context-window" */
export function termId(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
