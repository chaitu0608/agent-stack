---
tags: [tool, memory]
layer: Memory
upstream: mem0ai/mem0
mirror: chaitu0608/mem0
license: Apache-2.0
---

# Mem0

A memory layer so agents remember users, decisions and past runs.

Layer: [[Memory]] · Mirror: [chaitu0608/mem0](https://github.com/chaitu0608/mem0) · Upstream: [mem0ai/mem0](https://github.com/mem0ai/mem0) by Mem0 · Apache-2.0

## What it is

Extracts durable facts from conversations, stores them in a vector store (plus optional graph), deduplicates and updates them, and returns the relevant ones on search. Works self-hosted or as a managed platform, from Python, TypeScript or a CLI.

## Its job in the swarm

Episodic and user memory. Agents call add() after a run and search() before the next one, so preferences and decisions carry across sessions and across agents.

## Install

```bash
pip install mem0ai   # or: npm install mem0ai
```

## Quick start

```python
from mem0 import Memory

m = Memory()
m.add([{"role": "user", "content": "I deploy everything on Vercel."}], user_id="chaitanya")

hits = m.search("Where do I deploy?", user_id="chaitanya")
print(hits)
```

## Wiring it in

1. pip install mem0ai and set a model key (OpenAI by default, configurable to Gemini).
2. Call add() with messages and a user_id / agent_id / run_id.
3. Call search() before generating and inject hits into the prompt.
4. Choose a vector store (Qdrant, pgvector, Chroma…) for production.

## Works with

- [[Conductor]] — Spec-driven development: project context lives in the repo, so every agent starts out knowing it.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[LangExtract]] — Turns messy text into structured data and links every field to its exact source span.

## Live

<div data-widget="repo" data-slug="mem0"></div>

## Docs

- Official: https://docs.mem0.ai
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/mem0/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-mem0`
