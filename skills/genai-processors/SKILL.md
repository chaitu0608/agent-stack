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
from genai_processors import content_api, processor
from genai_processors.core import genai_model

model = genai_model.GenaiModel(api_key=API_KEY, model_name="gemini-flash-latest")

# chain: preprocess -> model ; parallel branches with //
pipeline = my_preprocessor + model
async for part in pipeline(content_api.stream_content(["Summarise this"])):
    print(part.text, end="")
```

## Steps

1. pip install genai-processors and set an API key.
2. Wrap each step as a Processor (or PartProcessor for per-part work).
3. Compose with + and //.
4. Feed a stream in and consume parts as they arrive.

## Rules

- Check the official docs before relying on an API detail: https://github.com/google-gemini/genai-processors
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
