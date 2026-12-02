---
tags: [tool, brains]
layer: Brains
upstream: google-gemini/genai-processors
mirror: chaitu0608/genai-processors
license: Apache-2.0
---

# GenAI Processors

Python library for async, parallel, streaming Gemini pipelines.

Layer: [[Brains]] · Mirror: [chaitu0608/genai-processors](https://github.com/chaitu0608/genai-processors) · Upstream: [google-gemini/genai-processors](https://github.com/google-gemini/genai-processors) by Google · Apache-2.0

## What it is

Everything is a Processor: an async function from a stream of content parts to a stream of parts. Processors compose with + (chain) and // (parallel), so you build real-time pipelines — live audio agents, research loops, multi-step generation — that stream end to end.

## Its job in the swarm

The pipeline brain. Use it when a swarm step must run sub-tasks in parallel or stream partial results between agents with low latency.

## Install

```bash
pip install genai-processors
```

## Quick start

```python
from genai_processors import content_api, processor
from genai_processors.core import genai_model

model = genai_model.GenaiModel(api_key=API_KEY, model_name="gemini-flash-latest")

# chain: preprocess -> model ; parallel branches with //
pipeline = my_preprocessor + model
async for part in pipeline(content_api.stream_content(["Summarise this"])):
    print(part.text, end="")
```

## Wiring it in

1. pip install genai-processors and set an API key.
2. Wrap each step as a Processor (or PartProcessor for per-part work).
3. Compose with + and //.
4. Feed a stream in and consume parts as they arrive.

## Works with

- [[LangExtract]] — Turns messy text into structured data and links every field to its exact source span.
- [[Crawl4AI]] — Open-source crawler that turns any website into LLM-ready Markdown.

## Live

<div data-widget="repo" data-slug="genai-processors"></div>

## Docs

- Official: https://github.com/google-gemini/genai-processors
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/genai-processors/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-genai-processors`
