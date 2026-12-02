---
name: agentstack-mem0
description: Use Mem0 (A memory layer so agents remember users, decisions and past runs.) when the task needs the memory layer of an agent swarm. Covers install, quick start and wiring.
---

# Mem0

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/mem0ai/mem0 (Apache-2.0).

## When to use

Episodic and user memory. Agents call add() after a run and search() before the next one, so preferences and decisions carry across sessions and across agents.

## Install

```bash
pip install mem0ai   # or: npm install mem0ai
```

## Minimal working example

```python
from mem0 import Memory

m = Memory()
m.add([{"role": "user", "content": "I deploy everything on Vercel."}], user_id="chaitanya")

hits = m.search("Where do I deploy?", filters={"user_id": "chaitanya"})
print(hits)
```

## Steps

1. pip install mem0ai (Python 3.10–3.13) and set OPENAI_API_KEY (the default model; configurable to Gemini).
2. Call add() with messages and user_id / agent_id / run_id.
3. Call search(query, filters={"user_id": ...}) before generating and inject hits into the prompt. Passing user_id directly to search() is rejected in current versions.
4. Choose a vector store (Qdrant, pgvector, Chroma…) for production.

## Rules

- Check the official docs before relying on an API detail: https://docs.mem0.ai
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
