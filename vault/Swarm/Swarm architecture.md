---
tags: [guide]
---

# Swarm architecture

## Play a task through the swarm

Step through one real task, from your request to the pull request, and see which tools each role uses.

<div data-widget="playchain"></div>

## The map

```
            ┌──────────── you ────────────┐
            │ goal          approvals     │
            ▼                  ▲          │
      ┌──────────┐   plan  ┌──────────┐   │
      │ Planner  │────────►│  Board   │◄──┘  conductor/ plan + Mem0
      └──────────┘         └──────────┘
            │ tasks              ▲ results
   ┌────────┼─────────┬──────────┤
   ▼        ▼         ▼          │
┌──────┐ ┌──────┐ ┌──────┐   ┌──────┐
│Reader│ │Worker│ │Tester│   │Shipper│
└──────┘ └──────┘ └──────┘   └──────┘
 Magika   Genkit   promptfoo  GitHub MCP
 MarkItDown flows  Gitleaks   Cloud Run MCP
 Crawl4AI  gVisor             (asks first)
        \______ every call traced in Langfuse ______/
```

## Roles

| Agent | Reads | Uses | Writes |
|---|---|---|---|
| **Planner** | goal, `conductor/`, Mem0 | a strong model via [[Genkit (AI Flow Kit)]] | a track: spec + task list |
| **Reader** | uploads, URLs | [[Magika]], [[MarkItDown]], [[Crawl4AI]], [[LangExtract]] | Markdown and facts |
| **Worker** | one task + facts | Genkit flows with tools, code in [[gVisor]] | code, drafts, data |
| **Tester** | the worker's output | [[promptfoo]], [[Gitleaks]] | pass/fail + reasons |
| **Shipper** | approved output | [[GitHub MCP Server]], [[Cloud Run MCP]], [[Google Workspace extension]] | PRs, deploys, drafts |

## The board

The shared state every agent reads and writes:

- `conductor/` — product, stack, and the current plan with checkboxes ([[Conductor]]).
- Mem0 — user preferences and past decisions ([[Mem0]]).
- Traces — what actually happened ([[Langfuse]], [[ADK Web]]).

## Talking to each other

- **In one process:** agents are functions (Genkit flows, ADK agents).
- **Across services:** the A2A protocol; debug with [[A2A Inspector]].
- **To tools:** MCP servers ([[GitHub MCP Server]], [[Cloud Run MCP]], [[gcloud MCP]]).
- **To people:** [[A2UI]] widgets instead of long text.

Next: [[Swarm strategies]].
