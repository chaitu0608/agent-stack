---
tags: [tool, guards]
layer: Guards
upstream: langfuse/langfuse
license: MIT core + commercial ee/
---

# Langfuse

Open-source tracing for every step, token and dollar of every run.

Layer: [[Guards]] · Official: [langfuse/langfuse](https://github.com/langfuse/langfuse) by Langfuse (ClickHouse) · MIT core + commercial ee/

## What it is

An LLM engineering platform: traces and spans for every call, cost and latency dashboards, prompt management with versions, datasets and evaluations, and user feedback. Self-host with Docker or use the cloud; SDKs for Python and JS plus OpenTelemetry.

## Its job in the swarm

The flight recorder. Every agent call in the swarm is a span, so you can see where time and money went and replay failures.

## Install

```bash
git clone https://github.com/langfuse/langfuse && cd langfuse && docker compose up
```

## Quick start

```python
from langfuse import observe

@observe()
def plan(task: str) -> str:
    return call_model(task)   # nested calls become child spans

plan("Write release notes")   # set LANGFUSE_PUBLIC_KEY / SECRET_KEY / HOST
```

## Tested

> [!success] Installs; runs from official images
> Dependencies install with the pinned pnpm 12.23. Langfuse runs from its official prebuilt Docker images via docker compose. Building from source needs the full official repository, including its commercially licensed ee/ folders. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Run Langfuse (docker compose up) or create a cloud project.
2. Set LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST.
3. Decorate functions with @observe or use the OTel integration.
4. Build dashboards and evals from traces.

## Works with

- [[promptfoo]] — Tests and red-teams your prompts and agents before your users do.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[ADK Web]] — The Agent Development Kit developer UI: watch every agent, tool call and event live.

## Live

<div data-widget="repo" data-slug="langfuse"></div>

## Docs

- Official: https://langfuse.com/docs
- Claude Code skill: `agentstack-langfuse`
