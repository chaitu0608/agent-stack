---
name: agentstack-adk-web
description: Use ADK Web (The Agent Development Kit developer UI - watch every agent, tool call and event live.) when the task needs the faces layer of an agent swarm. Covers install, quick start and wiring.
---

# ADK Web

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google/adk-web (Apache-2.0).

## When to use

The control-room face for ADK-based swarms: see which agent did what, in order, with inputs and outputs.

## Install

```bash
pip install google-adk
```

## Minimal working example

```bash
pip install google-adk
adk create my_agent       # scaffold an agent
adk web                   # opens the developer UI
```

## Steps

1. pip install google-adk.
2. Create agents (adk create) in a folder.
3. Run adk web in the parent folder.
4. Use Events and Trace tabs to debug; save eval sets.

## Rules

- Check the official docs before relying on an API detail: https://google.github.io/adk-docs/
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
