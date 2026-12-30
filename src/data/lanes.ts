/**
 * The six lanes. A lane says what kind of source an item comes from,
 * which is the first thing a reader needs to know to weigh it.
 * Order here is the priority used when two sources carry the same story.
 */
export type LaneId = "official" | "research" | "press" | "analysis" | "releases" | "community";

export type Lane = {
  id: LaneId;
  /** Short label used on tabs and on each item. */
  name: string;
  /** Page title. */
  title: string;
  /** For search results and cards, 50 to 160 characters. */
  description: string;
  /** Shown at the top of the lane page. */
  intro: string[];
  /** One line on how to read this lane. */
  weigh: string;
  /** Whether the source's own summary is shown on lane, lab and topic pages. */
  showExcerpts: boolean;
  /** Slugs of the guides that help a reader with this lane; linked from the lane page. */
  guides: string[];
  /** Ids of the topic pages closest to this lane; linked from the lane page. */
  topics: string[];
};

export const lanes: Lane[] = [
  {
    id: "official",
    name: "Official",
    title: "Official AI lab announcements",
    description:
      "What the AI labs and companies publish themselves: model launches, product news and engineering posts from OpenAI, Google, Anthropic, Meta, Mistral and more.",
    intro: [
      "This lane carries what the labs and the companies around them say in their own words: launch posts, product updates, policy statements and engineering write-ups, taken from their own blogs and newsrooms.",
      "It is the fastest and most complete record of what was actually announced, and the place to check a claim you saw repeated elsewhere. It is also marketing. A launch post chooses its own benchmarks and its own comparisons.",
    ],
    weigh: "Primary source for what was announced. Not a neutral judge of how good it is.",
    showExcerpts: true,
    guides: ["how-to-read-a-model-release", "what-is-agi"],
    topics: ["models", "agents"],
  },
  {
    id: "research",
    name: "Research",
    title: "AI research news",
    description:
      "New AI research from lab research groups, universities and independent institutes: Google Research, Microsoft Research, Apple, BAIR, METR, Epoch AI and others.",
    intro: [
      "Research blogs from the big labs' research arms, university groups and independent institutes that measure and forecast AI progress. Posts here usually accompany a paper and explain it in more approachable terms.",
      "Research results are claims under review, not settled facts. A single paper showing a striking result is a reason to pay attention, and a reason to wait for someone else to reproduce it.",
    ],
    weigh: "Closest to the evidence. One paper is a data point, not a conclusion.",
    showExcerpts: true,
    guides: ["ai-benchmarks-explained", "ai-safety-vocabulary"],
    topics: ["safety", "models"],
  },
  {
    id: "press",
    name: "Press",
    title: "AI news from the press",
    description:
      "AI headlines from technology and science publications: TechCrunch, The Verge, Ars Technica, Wired, MIT Technology Review, The Register and others. Headlines only.",
    intro: [
      "Reporting from technology and science publications. This is where you find what the labs did not announce: funding rounds, lawsuits, leaks, departures, regulation, and the reaction to a launch from people who do not work at the company.",
      "For press outlets this site shows the headline and nothing else. The reporting belongs to the publication, so every headline goes straight to their article.",
    ],
    weigh: "Independent of the labs, and the main source for business and policy news. Check the lab’s own post for technical detail.",
    showExcerpts: false,
    guides: ["how-to-follow-ai-news", "how-to-read-a-model-release"],
    topics: ["business", "policy"],
  },
  {
    id: "analysis",
    name: "Analysis",
    title: "AI analysis and newsletters",
    description:
      "Independent writers and newsletters on AI: Import AI, Interconnects, One Useful Thing, Simon Willison, Marcus on AI, Don’t Worry About the Vase and more.",
    intro: [
      "Individual writers and small publications who follow the field closely and say what they think it means. Some are researchers, some engineers, some critics. They disagree with each other, which is the point of reading more than one.",
      "This lane is slower than the others and worth more per item. When a launch or a paper matters, the useful explanation usually shows up here a few days later.",
    ],
    weigh: "Informed opinion. Each writer has a known point of view; read across them.",
    showExcerpts: true,
    guides: ["how-to-follow-ai-news", "learn-how-llms-work"],
    topics: ["safety", "policy"],
  },
  {
    id: "releases",
    name: "Releases",
    title: "Open-source AI tool and model releases",
    description:
      "New versions of open-source AI tools such as Ollama, Transformers, vLLM and LangChain, and new open-weight models from DeepSeek, Qwen and other Chinese labs.",
    intro: [
      "Release notes from the open-source projects that people actually run: local model runners, inference servers, training libraries, agent frameworks and the command-line coding agents from the big labs.",
      "A new version here is often the first practical sign of a new model: support for it lands in these tools within days of the announcement.",
      "New open-weight models from China’s AI labs are listed here too, read from the labs’ own pages on Hugging Face.",
    ],
    weigh: "Facts about software and models that shipped. The headline is the version or the model’s name; the detail is on the project’s own page.",
    showExcerpts: false,
    guides: ["run-an-llm-locally", "open-weights-vs-open-source"],
    topics: ["open-source", "chinese-ai", "agents"],
  },
  {
    id: "community",
    name: "Community",
    title: "AI stories trending on Hacker News",
    description:
      "AI and LLM stories with more than 150 points on Hacker News: what developers are reading and arguing about right now, with links to the discussions.",
    intro: [
      "Stories about AI that passed 150 points on Hacker News, chosen by a keyword match on the title. It is a useful signal of what working developers found worth arguing about, including projects and blog posts no publication covered.",
      "Each headline goes to the story itself; the points link goes to the Hacker News discussion.",
    ],
    weigh: "A popularity signal from one community. Good for discovery, not for verification.",
    showExcerpts: false,
    guides: ["ai-news-rss-feeds", "how-to-follow-ai-news"],
    topics: ["agents", "open-source"],
  },
];

export const laneIds = lanes.map((l) => l.id);

export const laneById: Record<LaneId, Lane> = Object.fromEntries(lanes.map((l) => [l.id, l])) as Record<LaneId, Lane>;

/** Lower number wins when two sources carry the same story. */
export const lanePriority: Record<LaneId, number> = Object.fromEntries(lanes.map((l, i) => [l.id, i])) as Record<
  LaneId,
  number
>;
