---
name: agentstack-langfuse
description: Use Langfuse (Open-source tracing for every step, token and dollar of every run.) when the task needs the guards layer of an agent swarm. Covers install, quick start and wiring.
---

# Langfuse

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/langfuse/langfuse (MIT core (ee/ excluded)).

## When to use

The flight recorder. Every agent call in the swarm is a span, so you can see where time and money went and replay failures.

## Install

```bash
git clone https://github.com/chaitu0608/langfuse && cd langfuse && docker compose up
```

## Minimal working example

```python
from langfuse import observe

@observe()
def plan(task: str) -> str:
    return call_model(task)   # nested calls become child spans

plan("Write release notes")   # set LANGFUSE_PUBLIC_KEY / SECRET_KEY / HOST
```

## Steps

1. Run Langfuse (docker compose up) or create a cloud project.
2. Set LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST.
3. Decorate functions with @observe or use the OTel integration.
4. Build dashboards and evals from traces.

## Rules

- Check the official docs before relying on an API detail: https://langfuse.com/docs
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
