---
tags: [tool, faces]
layer: Faces
upstream: google/A2UI
license: Apache-2.0
---

# A2UI

Generative UI: agents answer with real widgets instead of walls of text.

Layer: [[Faces]] · Official: [google/A2UI](https://github.com/google/A2UI) by Google · Apache-2.0

## What it is

A protocol plus renderers (web, Flutter, others) and agent SDKs. The agent streams a declarative JSON description of components and data; the client renders them natively from a trusted catalogue, so generated UI stays safe.

## Its job in the swarm

The output face. Agents return forms, cards, tables and charts that the user can act on.

## Install

```bash
git clone https://github.com/google/A2UI  # then see samples/
```

## Quick start

```json
{
  "version": "1.0",
  "updateComponents": {
    "surfaceId": "main",
    "components": [
      { "id": "root", "component": "Column", "children": ["title", "deploy"] },
      { "id": "title", "component": "Text", "text": "Deploy to production?" },
      { "id": "deploy", "component": "Button", "child": "deploy_label",
        "action": { "event": { "name": "deploy" } } },
      { "id": "deploy_label", "component": "Text", "text": "Deploy" }
    ]
  }
}
```

## Tested

> [!success] All 200 spec tests passed
> The repository's own v1.0 specification test runner validated every schema test case: 200 passed, 0 failed. (It runs through `yarn ajv`; here `ajv-cli` 5 was used directly with the same arguments.) Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Pick a renderer for your client (Lit/web, Angular, Flutter…).
2. Give your agent the A2UI v1.0 schema and component catalogue (specification/v1_0).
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
- Claude Code skill: `agentstack-a2ui`
