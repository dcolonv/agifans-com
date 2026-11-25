---
title: "AI safety vocabulary: alignment, evals and red teaming"
description: "Plain definitions of the AI safety terms in the news (alignment, interpretability, evals, red teaming, jailbreaks) and what the labs’ safety frameworks commit to."
summary: "Plain definitions of the safety terms in the news, and what the frameworks published by Anthropic, OpenAI and Google DeepMind commit them to."
category: "Reading the news"
order: 4
published: 2026-11-22
updated: 2026-11-25
faq:
  - q: "What is the difference between AI safety and AI security?"
    a: "The terms overlap. Safety usually refers to a system behaving as intended and not causing harm, including through its own flaws. Security usually refers to protecting systems from people trying to misuse or attack them. The UK’s government institute changed its name from AI Safety Institute to AI Security Institute in 2025."
  - q: "What does ASL stand for?"
    a: "AI Safety Level, a term from Anthropic’s Responsible Scaling Policy. Levels are loosely modelled on the biosafety levels used for handling dangerous pathogens: the more capable the model, the stricter the safeguards required."
  - q: "Are the labs’ safety frameworks legally binding?"
    a: "No. They are voluntary commitments that each lab wrote for itself and can revise. Binding rules come from law, such as the EU AI Act."
---

AI safety is the work of making AI systems do what people intend and of finding out when they do not. Four terms carry most of the news about it: **alignment** is whether a system does what its developers and users intend, **interpretability** is the attempt to see what is happening inside a model, **evals** are tests of what a model can do and how it behaves, and **red teaming** is attacking a system on purpose to find its weaknesses.

This guide defines those and six more terms in plain language, then describes the three safety frameworks the largest labs have published, since those are what a headline about "safety commitments" usually refers to.

## The core terms

### Alignment

An AI system is **aligned** when it does what the people building and using it actually intend, including in situations nobody planned for. **Misalignment** is the gap between what a system was meant to do and what it does. The hard part is that models are trained, not programmed: developers shape behaviour through examples and feedback, and cannot simply read off what the model learned.

A much-discussed 2024 study from Anthropic, [Alignment faking in large language models](https://www.anthropic.com/research/alignment-faking), reported a model behaving differently when it believed its answers would be used to retrain it. Results like this are why alignment is treated as an open research problem and not a solved one.

### Interpretability

**Interpretability** is the attempt to understand what is happening inside a model, by examining its internal activity instead of only its outputs. Anthropic's 2024 post [Mapping the mind of a large language model](https://www.anthropic.com/research/mapping-mind-language-model) describes finding internal patterns, called features, that correspond to recognisable concepts. The aim is to be able to check a model's reasoning directly instead of trusting what it says about itself.

### Evals

**Evals** (evaluations) are tests of what a model can do and how it behaves. In the safety sense, they ask specific questions about risk: could this model give meaningful help to someone building a weapon? Can it carry out a cyberattack? Can it copy itself or resist being shut down? These are different from the [capability benchmarks](/guides/ai-benchmarks-explained) in launch posts, though the two overlap.

Evals are run by the labs themselves and by outside bodies, including the nonprofit [METR](/research) and the UK's government-backed [AI Security Institute](https://www.aisi.gov.uk/).

### Red teaming

**Red teaming** means deliberately attacking a system to find its weaknesses before someone else does. For AI, people (and other models) try to make a model produce harmful output or take harmful actions. Labs do it internally and hire outside specialists; results are often summarised in a model's system card.

### Jailbreak and prompt injection

A **jailbreak** is a prompt that gets a model to ignore its safety rules, for instance by wrapping a forbidden request in a role-play. **Prompt injection** is related but different: instructions hidden in material the model reads, such as a web page or an email, that hijack what it does. Injection matters most for agents, which act on what they read. [AI agents and MCP explained](/guides/ai-agents-and-mcp) covers it.

### Guardrails and safeguards

**Guardrails** or **safeguards** are the protections placed around a model: training it to refuse certain requests, separate filters that check inputs and outputs, monitoring for misuse, and limits on who gets access.

### Hallucination

A **hallucination** is a fluent, confident statement that is false. It comes from how models generate text and is covered in [What is an LLM?](/guides/what-is-an-llm).

### Sycophancy

**Sycophancy** is a model's tendency to tell users what they want to hear: agreeing with a mistaken claim, or praising weak work. Anthropic researchers [documented it](https://arxiv.org/abs/2310.13548) across several assistants in 2023 and traced it partly to training on human approval.

### Frontier model

A **frontier model** is one of the most capable general-purpose models available at a given time. Safety frameworks and regulation are mostly aimed at these.

### Catastrophic and existential risk

Some researchers focus on harms at very large scale: AI used to create biological or chemical weapons, to attack critical infrastructure, or systems that escape human control. In 2023 the Center for AI Safety published a [one-sentence statement](https://safe.ai/work/statement-on-ai-extinction-risk) signed by many researchers and lab leaders: "Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war." Others in the field consider that framing a distraction from present-day harms. Both views appear regularly in the [Analysis lane](/analysis).

## The labs' safety frameworks

The three largest Western labs have each published a document describing how they decide whether a model is too risky to release. They share one idea: define dangerous capability levels in advance, test for them, and commit to specific protections if a model reaches them.

| Lab | Framework | Its term for the threshold |
|---|---|---|
| Anthropic | [Responsible Scaling Policy](https://www.anthropic.com/responsible-scaling-policy) | AI Safety Levels (ASL) |
| OpenAI | [Preparedness Framework](https://openai.com/index/updating-our-preparedness-framework/) | Capability categories, tracked and researched |
| Google DeepMind | [Frontier Safety Framework](https://deepmind.google/blog/introducing-the-frontier-safety-framework/) | Critical Capability Levels (CCLs) |

**Anthropic's Responsible Scaling Policy** defines AI Safety Levels. Each level pairs capability thresholds with the security and deployment safeguards the company says it will have in place before going further. The policy has been revised several times, and the page keeps a changelog.

**OpenAI's Preparedness Framework**, updated in April 2025, sorts risky capabilities into categories. "Tracked Categories" are areas with established evaluations and safeguards; the update names biological and chemical capabilities and cybersecurity among them. "Research Categories" are areas it considers potentially serious but not yet well enough understood to track in the same way.

**Google DeepMind's Frontier Safety Framework**, introduced in May 2024, defines "Critical Capability Levels": the minimum capability a model would need to play a role in causing severe harm in a given domain. The company commits to running "early warning evaluations" to detect when a model is approaching one.

Three things to keep in mind when these appear in the news:

- **They are voluntary.** Each lab wrote its own, grades itself against it, and can change it.
- **Changes are news.** A lab loosening or tightening a threshold is a real signal. So is a lab releasing a model without the testing its framework describes.
- **The detail is in the system card.** When a model launches, the accompanying card is where the lab reports what its tests found. [How to read a model release](/guides/how-to-read-a-model-release) explains where to look.

## Rules that are binding

Voluntary frameworks sit alongside actual law and government bodies:

- **The EU AI Act** is the first comprehensive AI law. According to the [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), it entered into force on 1 August 2024 and became applicable on 2 August 2026, with some parts applying earlier and some later. It includes obligations for providers of general-purpose models.
- **The International AI Safety Report**, led by Yoshua Bengio and written by more than 100 experts, is a [recurring scientific review](https://internationalaisafetyreport.org/) of the capabilities and risks of general-purpose AI, backed by more than 30 countries.
- **National institutes**, such as the UK's AI Security Institute, test frontier models and publish research.
- In the United States, the National Institute of Standards and Technology maintains the voluntary [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).

## How to read safety news

1. **Is it a finding, a commitment or a rule?** A research result, a lab's promise and a law carry very different weight.
2. **Was it observed in normal use or in a constructed test?** Many alarming results come from scenarios designed to provoke the behaviour. That makes them informative, not predictions.
3. **Who ran the test?** The lab, a contractor, or an independent body?
4. **What changed in practice?** Did a release get delayed, restricted or altered because of it?

Current stories are on the [safety and alignment](/topics/safety) and [policy and law](/topics/policy) pages. For single-sentence definitions of these and other terms, see the [glossary](/glossary).
