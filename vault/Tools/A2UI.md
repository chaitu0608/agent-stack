---
tags: [tool, faces]
layer: Faces
upstream: google/A2UI
mirror: chaitu0608/A2UI
license: Apache-2.0
---

# A2UI

Generative UI: agents answer with real widgets instead of walls of text.

Layer: [[Faces]] · Mirror: [chaitu0608/A2UI](https://github.com/chaitu0608/A2UI) · Upstream: [google/A2UI](https://github.com/google/A2UI) by Google · Apache-2.0

## What it is

A protocol plus renderers (web, Flutter, others) and agent SDKs. The agent streams a declarative JSON description of components and data; the client renders them natively from a trusted catalogue, so generated UI stays safe.

## Its job in the swarm

The output face. Agents return forms, cards, tables and charts that the user can act on.

## Install

```bash
git clone https://github.com/chaitu0608/A2UI && see samples/
```

## Quick start

```json
{
  "surfaceUpdate": {
    "components": [
      { "id": "root", "component": { "Column": { "children": ["title", "ok"] } } },
      { "id": "title", "component": { "Text": { "text": "Deploy to production?" } } },
      { "id": "ok", "component": { "Button": { "label": "Deploy", "action": "deploy" } } }
    ]
  }
}
```

## Wiring it in

1. Pick a renderer for your client (Lit/web, Angular, Flutter…).
2. Give your agent the A2UI schema and component catalogue.
3. Stream surface updates from the agent.
4. Handle user actions back in the agent.

## Works with

- [[A2A Inspector]] — Inspect, debug and validate A2A agents in your browser.
- [[ADK Web]] — The Agent Development Kit developer UI: watch every agent, tool call and event live.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.

## Live

<div data-widget="repo" data-slug="a2ui"></div>

## Docs

- Official: https://a2ui.org
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/A2UI/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-a2ui`
