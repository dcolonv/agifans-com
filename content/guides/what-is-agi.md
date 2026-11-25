---
title: "What is AGI? The definitions the labs actually use"
description: "AGI has no single definition. Here is how OpenAI, Google DeepMind, Anthropic’s CEO and the ARC benchmark each define it, and how to read the word in a headline."
summary: "There is no single definition. How OpenAI, Google DeepMind, Anthropic’s CEO and the ARC benchmark each define it, side by side."
category: "Start here"
order: 2
published: 2026-11-22
updated: 2026-11-25
faq:
  - q: "Is ChatGPT an AGI?"
    a: "It depends on the definition. In Google DeepMind’s 2023 taxonomy, chatbots such as ChatGPT were classed as “Emerging AGI”, the lowest of five levels. By OpenAI’s charter definition, which requires outperforming humans at most economically valuable work, they were not."
  - q: "What is the difference between AGI and superintelligence?"
    a: "AGI usually means roughly human-level ability across a wide range of tasks. Superintelligence (sometimes ASI) means ability well beyond the best humans. In DeepMind’s levels, that is the top row: outperforming 100% of humans."
  - q: "Has anyone agreed on a test for AGI?"
    a: "No. Proposals include economic measures, percentile comparisons with skilled adults, and benchmarks of how quickly a system learns new skills. Each lab tends to prefer the definition closest to what it is building."
---

AGI stands for artificial general intelligence: an AI system that can do a wide range of intellectual work about as well as a person can, instead of one narrow task. That much is common ground. Past it, there is no agreed definition, and the organisations building toward AGI each use a different one. Knowing which definition is in play is the only way to make sense of a headline that uses the word.

## The definitions, side by side

| Who | How they define it | What the definition stresses |
|---|---|---|
| OpenAI (charter) | “Highly autonomous systems that outperform humans at most economically valuable work” | Economic usefulness and autonomy |
| Google DeepMind (2023 paper) | A grid of levels, from Emerging to Superhuman, rating both how well a system performs and how general it is | Measurable performance against skilled adults |
| Dario Amodei, Anthropic CEO | Avoids the term; describes “powerful AI” that is “smarter than a Nobel Prize winner across most relevant fields” | Expert-level science and engineering |
| François Chollet (ARC benchmark) | Intelligence as “skill-acquisition efficiency”: how quickly a system learns something new | Learning, not accumulated knowledge |

Each is quoted from its source, linked below.

### OpenAI: economically valuable work

The [OpenAI Charter](https://openai.com/charter/) defines AGI as “highly autonomous systems that outperform humans at most economically valuable work”. It is the definition quoted most often, and it is deliberately practical: it says nothing about consciousness or understanding, only about what the system can do and whether it can do it without supervision. A [2023 OpenAI post](https://openai.com/index/planning-for-agi-and-beyond/) uses a looser phrasing, “AI systems that are generally smarter than humans”.

### Google DeepMind: levels, not a line

In November 2023, researchers at Google DeepMind, including co-founder Shane Legg, published [Levels of AGI](https://arxiv.org/abs/2311.02462). Their argument is that AGI should not be a single finish line. They propose rating systems on two things at once: **performance** (how well it does tasks) and **generality** (how wide a range of tasks).

The performance levels are defined by comparison with people:

| Level | Name | Performance |
|---|---|---|
| 1 | Emerging | Equal to or somewhat better than an unskilled human |
| 2 | Competent | At least the 50th percentile of skilled adults |
| 3 | Expert | At least the 90th percentile of skilled adults |
| 4 | Virtuoso | At least the 99th percentile of skilled adults |
| 5 | Superhuman | Outperforms 100% of humans |

The paper placed the chatbots of the time (it names ChatGPT, Bard, Llama 2 and Gemini) at Level 1, “Emerging AGI”, and listed every higher level of general AI as not yet achieved. It also observes that OpenAI's charter definition corresponds roughly to its “Virtuoso” level, and that “Competent AGI” is the best catch-all for what most people mean by the word. Narrow systems can sit much higher: the paper lists AlphaFold as Superhuman Narrow AI.

### Anthropic's CEO: skip the word

In his October 2024 essay [Machines of Loving Grace](https://darioamodei.com/essay/machines-of-loving-grace), Anthropic CEO Dario Amodei writes that he finds AGI “an imprecise term that has gathered a lot of sci-fi baggage and hype”, and prefers “powerful AI”. He describes it as a model “smarter than a Nobel Prize winner across most relevant fields”, able to work autonomously for long stretches, and run in millions of copies: “a country of geniuses in a datacenter”.

### ARC: can it learn something new?

François Chollet's 2019 paper [On the Measure of Intelligence](https://arxiv.org/abs/1911.01547) argues that skill is the wrong thing to measure, because skill can be bought with enough training data. It defines intelligence as “skill-acquisition efficiency”: how well a system handles tasks it was not prepared for. The [ARC-AGI benchmarks](https://arcprize.org/arc-agi) are built on that idea, using puzzles that are easy for people and hard to memorise. Under this view, a model that aces exams it has effectively seen before has demonstrated knowledge, not general intelligence.

## Why the definition matters

The choice is not academic.

- **It moves the goalposts, in both directions.** With a loose definition, AGI has arguably arrived. With a strict one, it is far off. Someone announcing AGI and someone dismissing it may simply be using different definitions.
- **It shapes policy and contracts.** Safety commitments, regulation and commercial agreements refer to capability thresholds. What counts as crossing one depends on how it is defined and measured.
- **It tells you what a lab is aiming at.** A definition about economic value points toward agents that do jobs. One about science points toward research. One about learning points toward systems that adapt.

## AGI, LLMs and superintelligence

These terms are often used as if they were interchangeable. They are not.

- A **large language model** (LLM) is a specific technology: a neural network trained to predict text. It is what current chatbots are built on. [What is an LLM?](/guides/what-is-an-llm) explains how one works.
- **AGI** is a capability level, however defined. Whether LLMs alone can reach it is one of the field's main disagreements.
- **Superintelligence** means capability beyond the best humans, the top level in DeepMind's grid.

## When will AGI arrive?

Forecasts differ enormously, and each should be read as one person's or one organisation's view. Amodei wrote in that 2024 essay that powerful AI “could come as early as 2026, though there are also ways it could take much longer”. At the other end, Arvind Narayanan and Sayash Kapoor argue in [AI as Normal Technology](https://knightcolumbia.org/research/ai-as-normal-technology) that AI is better understood as a powerful but ordinary technology whose effects will play out over decades, not as a coming superintelligence.

Rather than a date, it is more useful to watch measurements: how long a task models can complete on their own, how they do on tests built to resist memorisation, and whether results hold up outside the lab that reported them. [AI benchmarks explained](/guides/ai-benchmarks-explained) covers those.

## How to read “AGI” in a headline

1. **Whose definition?** If the story does not say, the claim cannot be checked.
2. **Who is saying it?** A lab describing its own product has an obvious interest. So does a competitor, an investor or a critic.
3. **What is the evidence?** A demonstration, a benchmark, an outside evaluation, or a prediction?
4. **Is it a claim about today or about the future?** Most AGI headlines are forecasts.

The word will keep appearing. Treat it as a prompt to ask those four questions, and follow what the [labs](/labs) actually ship.
