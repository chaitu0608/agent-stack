---
tags: [tool, hands]
layer: Hands
upstream: googleapis/gcloud-mcp
license: Apache-2.0
---

# gcloud MCP

Agents drive Google Cloud through the gcloud CLI in plain language.

Layer: [[Hands]] · Official: [googleapis/gcloud-mcp](https://github.com/googleapis/gcloud-mcp) by Google Cloud · Apache-2.0

## What it is

MCP servers that let agents run gcloud commands (with deny lists for dangerous ones), plus observability and storage servers. Uses your local gcloud credentials.

## Its job in the swarm

The ops hands. Inspect projects, IAM, logs and resources by asking, with guardrails on destructive commands.

## Install

```bash
npx -y @google-cloud/gcloud-mcp init --agent=gemini-cli
```

## Quick start

```json
{
  "mcpServers": {
    "gcloud": { "command": "npx", "args": ["-y", "@google-cloud/gcloud-mcp"] }
  }
}
```

## Tested

> [!success] Build, tests and lint passed
> `npm ci`, `npm run build` and `npm test` pass, and the post-test lint (Prettier and ESLint with zero warnings allowed) is clean. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install and authenticate gcloud.
2. Run the init command for your agent or add the server config.
3. Review and extend the command deny list.
4. Start with read-only questions (list, describe, logs).

## Works with

- [[Cloud Run MCP]] — Lets agents deploy what they build straight to Cloud Run.
- [[Langfuse]] — Open-source tracing for every step, token and dollar of every run.

## Live

<div data-widget="repo" data-slug="gcloud-mcp"></div>

## Docs

- Official: https://github.com/googleapis/gcloud-mcp
- Claude Code skill: `agentstack-gcloud-mcp`
