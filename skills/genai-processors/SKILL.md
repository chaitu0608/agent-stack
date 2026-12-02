---
name: agentstack-genai-processors
description: Use GenAI Processors (Python library for async, parallel, streaming Gemini pipelines.) when the task needs the brains layer of an agent swarm. Covers install, quick start and wiring.
---

# GenAI Processors

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google-gemini/genai-processors (Apache-2.0).

## When to use

The pipeline brain. Use it when a swarm step must run sub-tasks in parallel or stream partial results between agents with low latency.

## Install

```bash
pip install genai-processors
```

## Minimal working example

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

## Steps

1. pip install genai-processors (Python 3.10–3.13) and set GEMINI_API_KEY.
2. Wrap each step as a Processor (or PartProcessor for per-part work).
3. Compose with + and //.
4. Feed a stream in and consume parts as they arrive.

## Rules

- Check the official docs before relying on an API detail: https://github.com/google-gemini/genai-processors
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
