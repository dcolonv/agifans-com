---
title: "How to read a model release announcement"
description: "What to look for in an AI model launch post: what was released and to whom, which benchmarks, context window, price, the model card, and what is left out."
summary: "What was actually released and to whom, which numbers matter, what the model card tells you, and what a launch post leaves out."
category: "Reading the news"
order: 1
published: 2026-11-22
updated: 2026-11-22
faq:
  - q: "What is the difference between a model card and a system card?"
    a: "Both are documents published with a model that describe how it was built and evaluated. Model card is the older and more general term, from a 2018 research paper. Some labs use system card for a longer report that also covers safety testing of the model as deployed in a product."
  - q: "Why do different sites show different benchmark scores for the same model?"
    a: "Scores depend on settings: how much reasoning effort was allowed, which tools the model could use, how many attempts it got, and which version of the test was run. A lab’s launch post reports its best configuration; independent testers often use different ones."
  - q: "What does “preview” mean on a model?"
    a: "That the lab has made it available before calling it finished. Preview models can change, carry lower usage limits, and may be withdrawn or renamed when the general release arrives."
---

A model launch post answers one question well and several badly. The question it answers well is "what are you announcing?". The ones it answers badly are "how good is it really?", "can I use it?" and "what did you leave out?". Reading a release properly means pulling out seven facts and noticing which of them are missing.

## 1. What exactly was released, and to whom

Read the first two paragraphs for these words, because they mean very different things:

- **Generally available**: anyone can use it now, usually through an app and an API.
- **Preview** or **beta**: usable now, but subject to change and tighter limits.
- **Rolling out**: some users have it; you may not for days or weeks.
- **Limited access**, **trusted testers**, **waitlist**: most people cannot use it.
- **Research paper** or **demo**: nothing to use at all.
- **Weights released**: the model files can be downloaded and run by anyone with the hardware. See [Open weights vs open source](/guides/open-weights-vs-open-source) for what that does and does not permit.

Check also *where*: which app tiers (free, paid, enterprise), which API, which cloud platforms, which countries. "Available today" frequently means "available today to paying subscribers in some regions".

## 2. Which model, exactly

Model names carry more information than they seem to. A family name is usually followed by a version and a size or tier: larger models that are slower and cost more, smaller ones that are fast and cheap. The exact identifier used in the API often includes a date, and that string is what pins down the model that was tested. When someone says a model "got worse", the first question is whether the identifier changed.

The labs each keep a reference page of current models with their limits: [OpenAI](https://developers.openai.com/api/docs/models), [Anthropic](https://platform.claude.com/docs/en/models/overview) and [Google](https://ai.google.dev/gemini-api/docs/models). Those pages are a better record than the launch post, because they are kept up to date.

## 3. The benchmark table

Every launch has a chart where the new model's bar is tallest. Three checks:

- **Who ran the tests?** Almost always the lab itself. That makes the numbers claims until someone independent reproduces them.
- **Who is missing?** Look at which competing models are in the comparison and which are not. Omissions are rarely accidental.
- **What were the settings?** Footnotes say how much reasoning effort was allowed, whether the model could use tools or search, and how many attempts were averaged. A competitor's score may have been measured under less generous settings.

Then look at the size of the gap. A difference of a point or two on a test is usually within the noise. And know what each test measures: [AI benchmarks explained](/guides/ai-benchmarks-explained) covers the ones that appear most often.

## 4. Context window and output limit

The **context window** is how much text the model can take into account at once, counted in tokens. The **maximum output** is how much it can write in one response, and is usually much smaller. Two caveats: a large window does not mean the model uses all of it equally well, and the full size is sometimes offered only on certain tiers or at a higher price. [Tokens and context windows](/guides/tokens-and-context-windows) explains the numbers.

## 5. Price and speed

API prices are quoted per million tokens, separately for input and output; output usually costs several times more. Look for:

- **Cached input** and **batch** discounts, which can cut real costs substantially.
- **Reasoning tokens.** Models that think before answering bill that thinking as output. A model with a lower list price can cost more per task if it uses more tokens to get there.
- **Speed.** Rarely in the headline, often decisive in use. Independent trackers such as [Artificial Analysis](https://artificialanalysis.ai/) measure speed and price across providers.

Price per token is not the useful number. Cost per finished task is, and you only learn that by trying your own work.

## 6. Knowledge cutoff and what the model can do

The **knowledge cutoff** is where the training data ends. Anything later, the model only knows if it is given the text or can search.

Check the **modalities**: can it take images, audio, video or files as input, and what can it produce? Check **tools**: search, code execution, computer use, and whether it supports the [Model Context Protocol](/guides/ai-agents-and-mcp). A capability shown in a demo video is not always switched on at launch.

## 7. The model card

Most labs publish a longer document alongside the announcement, called a **model card** or **system card**. The idea comes from a 2018 paper, [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993), which proposed that every model ship with a standard description of how it was built, what it is for and how it was evaluated. Google DeepMind [collects its cards in one place](https://deepmind.google/models/model-cards/); OpenAI publishes system cards such as [this one for GPT-4o](https://openai.com/index/gpt-4o-system-card/).

This is where the less flattering material goes: where the model did worse than its predecessor, what safety testing found, known failure modes, and the results of outside red teaming. If a release has no card at all, that is worth noting. For the vocabulary used in these documents, see [AI safety vocabulary](/guides/ai-safety-vocabulary).

## What launch posts leave out

- **Regressions.** Things the previous model did better.
- **Rate limits.** How much you can actually use it.
- **Deprecations.** A new model often comes with a retirement date for an old one, announced separately.
- **Reliability.** A benchmark average says nothing about how often the model fails badly.
- **Your use case.** No benchmark is your work.

## A two-minute checklist

1. Released, previewed or only announced? To whom?
2. Exact model name and tier.
3. Benchmarks: run by whom, against whom, under what settings?
4. Context window and maximum output.
5. Price per million input and output tokens, and whether reasoning is billed.
6. Knowledge cutoff, modalities, tools.
7. Is there a model card, and what does its limitations section say?

Then wait two or three days. Independent testing, the [Analysis lane](/analysis) and the first [open-source releases](/releases) that add support will tell you more than the launch post did. You can follow new launches as they happen on the [models and releases](/topics/models) page.
