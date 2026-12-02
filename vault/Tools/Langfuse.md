---
tags: [tool, guards]
layer: Guards
upstream: langfuse/langfuse
mirror: chaitu0608/langfuse
license: MIT core (ee/ excluded)
---

# Langfuse

Open-source tracing for every step, token and dollar of every run.

Layer: [[Guards]] · Mirror: [chaitu0608/langfuse](https://github.com/chaitu0608/langfuse) · Upstream: [langfuse/langfuse](https://github.com/langfuse/langfuse) by Langfuse (ClickHouse) · MIT core (ee/ excluded)

## What it is

An LLM engineering platform: traces and spans for every call, cost and latency dashboards, prompt management with versions, datasets and evaluations, and user feedback. Self-host with Docker or use the cloud; SDKs for Python and JS plus OpenTelemetry.

## Its job in the swarm

The flight recorder. Every agent call in the swarm is a span, so you can see where time and money went and replay failures.

## Install

```bash
git clone https://github.com/chaitu0608/langfuse && cd langfuse && docker compose up
```

## Quick start

```python
from langfuse import observe

@observe()
def plan(task: str) -> str:
    return call_model(task)   # nested calls become child spans

plan("Write release notes")   # set LANGFUSE_PUBLIC_KEY / SECRET_KEY / HOST
```

## Wiring it in

1. Run Langfuse (docker compose up) or create a cloud project.
2. Set LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST.
3. Decorate functions with @observe or use the OTel integration.
4. Build dashboards and evals from traces.

## Works with

- [[promptfoo]] — Tests and red-teams your prompts and agents before your users do.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[ADK Web]] — The Agent Development Kit developer UI: watch every agent, tool call and event live.

> [!note] About this mirror
> The mirror contains the MIT-licensed core only. The ee/ directories are under Langfuse's commercial Enterprise license, which forbids redistribution, so they are not included. Use the upstream repo for enterprise features.

## Live

<div data-widget="repo" data-slug="langfuse"></div>

## Docs

- Official: https://langfuse.com/docs
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/langfuse/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-langfuse`
