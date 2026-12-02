---
tags: [tool, brains]
layer: Brains
upstream: google-gemini/genai-processors
license: Apache-2.0
---

# GenAI Processors

Python library for async, parallel, streaming Gemini pipelines.

Layer: [[Brains]] · Official: [google-gemini/genai-processors](https://github.com/google-gemini/genai-processors) by Google · Apache-2.0

## What it is

Everything is a Processor: an async function from a stream of content parts to a stream of parts. Processors compose with + (chain) and // (parallel), so you build real-time pipelines — live audio agents, research loops, multi-step generation — that stream end to end.

## Its job in the swarm

The pipeline brain. Use it when a swarm step must run sub-tasks in parallel or stream partial results between agents with low latency.

## Install

```bash
pip install genai-processors 'mcp<2'   # mcp 2.x breaks its MCP tools
```

## Quick start

```python
import asyncio, os
from genai_processors import content_api, processor, streams
from genai_processors.core import genai_model

@processor.part_processor_function
async def add_context(part: content_api.ProcessorPart):
    yield "Answer in one sentence. "
    yield part

model = genai_model.GenaiModel(api_key=os.environ["GEMINI_API_KEY"],
                               model_name="gemini-flash-latest")
pipeline = add_context + model      # + chains, // runs in parallel

async def main():
    async for part in pipeline(streams.stream_content(["What is an agent swarm?"])):
        print(part.text, end="")

asyncio.run(main())
```

## Tested

> [!success] 529 tests passed; pin mcp below 2.0
> The core test suite ran 538 tests: 529 passed. All 9 failures came from one compatibility issue: mcp 2.x renamed CallToolResult.isError to is_error, and the package allows mcp>=1.26.0. Installing mcp below 2.0 makes all 11 MCP tests pass. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. pip install genai-processors (Python 3.10–3.13) and set GEMINI_API_KEY.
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
- Claude Code skill: `agentstack-genai-processors`
