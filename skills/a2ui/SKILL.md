---
name: agentstack-a2ui
description: Use A2UI (Generative UI - agents answer with real widgets instead of walls of text.) when the task needs the faces layer of an agent swarm. Covers install, quick start and wiring.
---

# A2UI

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google/A2UI (Apache-2.0).

## When to use

The output face. Agents return forms, cards, tables and charts that the user can act on.

## Install

```bash
git clone https://github.com/google/A2UI  # then see samples/
```

## Minimal working example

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

## Steps

1. Pick a renderer for your client (Lit/web, Angular, Flutter…).
2. Give your agent the A2UI v1.0 schema and component catalogue (specification/v1_0).
3. Stream surface updates from the agent.
4. Handle user actions back in the agent.

## Rules

- Check the official docs before relying on an API detail: https://a2ui.org
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
