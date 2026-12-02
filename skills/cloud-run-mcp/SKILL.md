---
name: agentstack-cloud-run-mcp
description: Use Cloud Run MCP (Lets agents deploy what they build straight to Cloud Run.) when the task needs the hands layer of an agent swarm. Covers install, quick start and wiring.
---

# Cloud Run MCP

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/GoogleCloudPlatform/cloud-run-mcp (Apache-2.0).

## When to use

The ship hands. A builder agent finishes code, then deploys and checks logs without leaving the loop.

## Install

```bash
gemini extensions install https://github.com/GoogleCloudPlatform/cloud-run-mcp
```

## Minimal working example

```json
{
  "mcpServers": {
    "cloud-run": { "command": "npx", "args": ["-y", "@google-cloud/cloud-run-mcp"] }
  }
}
```

## Steps

1. Install gcloud and run gcloud auth application-default login.
2. Add the MCP server (Gemini CLI extension or npx).
3. Ask the agent to deploy a folder; confirm project and region.
4. Use get_service_log to verify.

## Rules

- Check the official docs before relying on an API detail: https://github.com/GoogleCloudPlatform/cloud-run-mcp
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
