---
tags: [tool, faces]
layer: Faces
upstream: google/adk-web
mirror: chaitu0608/adk-web
license: Apache-2.0
---

# ADK Web

The Agent Development Kit developer UI: watch every agent, tool call and event live.

Layer: [[Faces]] · Mirror: [chaitu0608/adk-web](https://github.com/chaitu0608/adk-web) · Upstream: [google/adk-web](https://github.com/google/adk-web) by Google · Apache-2.0

## What it is

An Angular app served by `adk web` that lets you chat with ADK agents, inspect each event, tool call and state change, view traces, and build eval sets.

## Its job in the swarm

The control-room face for ADK-based swarms: see which agent did what, in order, with inputs and outputs.

## Install

```bash
pip install google-adk
```

## Quick start

```bash
pip install google-adk
adk create my_agent       # scaffold an agent
adk web                   # opens the developer UI
```

## Wiring it in

1. pip install google-adk.
2. Create agents (adk create) in a folder.
3. Run adk web in the parent folder.
4. Use Events and Trace tabs to debug; save eval sets.

## Works with

- [[A2A Inspector]] — Inspect, debug and validate A2A agents in your browser.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[Langfuse]] — Open-source tracing for every step, token and dollar of every run.

## Live

<div data-widget="repo" data-slug="adk-web"></div>

## Docs

- Official: https://google.github.io/adk-docs/
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/adk-web/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-adk-web`
