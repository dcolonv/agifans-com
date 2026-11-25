---
title: "AI benchmarks explained: what the scores really measure"
description: "What MMLU, GPQA, SWE-bench Verified, ARC-AGI, Humanity’s Last Exam, METR time horizons and arena rankings each measure, and what a benchmark score cannot tell you."
summary: "What MMLU, GPQA, SWE-bench, ARC-AGI, Humanity’s Last Exam, METR time horizons and arena rankings measure, and what they cannot tell you."
category: "Reading the news"
order: 2
published: 2026-11-22
updated: 2026-11-25
faq:
  - q: "What does it mean when a benchmark is saturated?"
    a: "That the best models score close to the maximum, so the test can no longer tell them apart. MMLU is the usual example. When that happens, researchers build harder tests, which is why new benchmark names keep appearing."
  - q: "Can a model cheat on a benchmark?"
    a: "It can benefit from contamination: if test questions or their answers were in the training data, a high score reflects memory, not ability. Some benchmarks keep a private set of questions to guard against this."
  - q: "Which benchmark is the best measure of how good a model is?"
    a: "None on its own. Each measures one kind of task under one set of conditions. The useful picture comes from several different tests, results reproduced by someone other than the model’s maker, and trying the model on your own work."
---

A benchmark is a fixed set of tasks with a way of scoring the answers. Labs use them to show a new model is better than the last one, which is why the same handful of names appear in every launch post. Each measures something specific and narrow. The table below says what; the rest of this guide says how far to trust the numbers.

## The benchmarks you will see most

| Benchmark | What the model has to do | Made by |
|---|---|---|
| MMLU | Answer multiple-choice questions across 57 subjects | Academic researchers, 2020 |
| GPQA | Answer graduate-level science questions written to be hard to look up | Academic researchers, 2023 |
| SWE-bench Verified | Fix real bugs in real open-source code | Princeton-led researchers; subset checked by OpenAI |
| ARC-AGI | Solve visual puzzles it has never seen | François Chollet; ARC Prize Foundation |
| Humanity's Last Exam | Answer 2,500 expert-written questions at the edge of human knowledge | Center for AI Safety and Scale AI |
| METR time horizon | Complete software tasks of increasing length on its own | METR |
| OSWorld | Operate a real computer to finish everyday tasks | Academic researchers, 2024 |
| Arena rankings | Win blind head-to-head votes from human users | Started at UC Berkeley as Chatbot Arena |

### Knowledge and reasoning: MMLU, GPQA and Humanity's Last Exam

**MMLU** ([paper](https://arxiv.org/abs/2009.03300)) is a multiple-choice exam covering 57 subjects, from elementary mathematics to law. When it was published in 2020, the largest GPT-3 model beat random guessing by only about 20 percentage points on average. Today's leading models score so high that the test no longer separates them, the textbook case of a **saturated** benchmark.

**GPQA** ([paper](https://arxiv.org/abs/2311.12022)) contains 448 multiple-choice questions in biology, physics and chemistry, written by domain experts and designed to be "Google-proof": hard to answer even with web access. Launch posts usually cite a harder subset called GPQA Diamond.

**Humanity's Last Exam** ([site](https://lastexam.ai/), [paper](https://arxiv.org/abs/2501.14249)) was built in response to saturation: 2,500 questions across more than a hundred subjects, written by specialists, with a private held-back set to detect models that have seen the public questions.

### Coding: SWE-bench and SWE-bench Verified

**SWE-bench** ([paper](https://arxiv.org/abs/2310.06770)) takes 2,294 real issues from 12 popular Python projects on GitHub. The model is given the codebase and the issue and must produce a change that makes the project's own tests pass. Because some of the original tasks were ambiguous or impossible, OpenAI worked with the authors on [SWE-bench Verified](https://openai.com/index/introducing-swe-bench-verified/), 500 tasks checked by human engineers. This is the coding number quoted most often. It measures fixing well-defined bugs in established Python libraries, which is a real skill and a small part of software engineering.

### Agents and autonomy: METR time horizons and OSWorld

**METR's time horizon** is a different kind of measure. Instead of a percentage, it asks: how long a task, measured by how long it takes a skilled human, can a model complete on its own with 50% reliability? METR's [March 2025 paper](https://arxiv.org/abs/2503.14499) estimated that this length had been doubling roughly every seven months since 2019, and noted the trend might be speeding up. METR has published [updated estimates](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/) since. It is one of the few measures designed not to saturate, since tasks can always get longer.

**OSWorld** ([paper](https://arxiv.org/abs/2404.07972)) has 369 tasks carried out on a real computer: editing a spreadsheet, changing a setting, working across several applications. It measures "computer use" agents.

### Novel problems: ARC-AGI

**ARC-AGI** ([overview](https://arcprize.org/arc-agi)) presents grid puzzles where the model must work out a rule from a few examples and apply it. The puzzles are easy for people and are designed so that memorising past puzzles does not help. It rests on the idea that intelligence is the ability to learn new skills, not the number of skills already acquired. As models improved on the first version, harder versions followed; the series is now on its third. [What is AGI?](/guides/what-is-agi) explains the thinking behind it.

### Human preference: arena rankings

**Arena rankings** come from people, not an answer key. A user asks a question, gets answers from two unnamed models and votes for the better one; many thousands of votes produce a rating for each model. The method is described in the [Chatbot Arena paper](https://arxiv.org/abs/2403.04132). It captures what people prefer, including tone and formatting, which is not the same as what is correct.

## What a score cannot tell you

**Whether the model has seen the test.** Public benchmarks end up on the internet, and the internet ends up in training data. A model can score well by recall. This is called **contamination**, and it is why newer tests hold questions back.

**How it was run.** The same model can score very differently depending on how much reasoning it was allowed, whether it could use tools, how many tries it got, and what scaffolding surrounded it. Scores from different sources are often not comparable.

**How it fails.** An 80% average says nothing about the other 20%: whether the model fails gracefully or confidently produces something wrong.

**Whether small differences are real.** A one-point lead on a test with a few hundred questions is usually noise.

**Whether it will be good at your task.** A benchmark is someone else's work, under someone else's conditions.

There is also a general problem, known as Goodhart's law: once a measure becomes a target, it stops being a good measure. When every lab is judged on the same few numbers, models get tuned toward those numbers.

## Who checks the labs' numbers

Launch-post scores are produced by the lab that is launching. Independent groups rerun them: [Epoch AI](https://epoch.ai/benchmarks) maintains a hub of benchmark results it runs itself, [METR](/research) evaluates autonomy, the ARC Prize Foundation verifies ARC-AGI results, and [Artificial Analysis](https://artificialanalysis.ai/) measures quality, speed and price across providers. When a headline number matters to you, look for whether one of them has confirmed it.

## How to read a benchmark claim

1. Which benchmark, and what does it actually test?
2. Who ran it: the lab, or someone independent?
3. Under what settings, and are the competitors' numbers measured the same way?
4. Is the benchmark saturated, or is there still room at the top?
5. How big is the gap, compared with the size of the test?

For the rest of what a launch post tells you, see [How to read a model release announcement](/guides/how-to-read-a-model-release). New results show up on the [models and releases](/topics/models) page as they are reported.
