---
name: agentstack-gcloud-mcp
description: Use gcloud MCP (Agents drive Google Cloud through the gcloud CLI in plain language.) when the task needs the hands layer of an agent swarm. Covers install, quick start and wiring.
---

# gcloud MCP

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/googleapis/gcloud-mcp (Apache-2.0).

## When to use

The ops hands. Inspect projects, IAM, logs and resources by asking, with guardrails on destructive commands.

## Install

```bash
npx -y @google-cloud/gcloud-mcp init --agent=gemini-cli
```

## Minimal working example

```json
{
  "mcpServers": {
    "gcloud": { "command": "npx", "args": ["-y", "@google-cloud/gcloud-mcp"] }
  }
}
```

## Steps

1. Install and authenticate gcloud.
2. Run the init command for your agent or add the server config.
3. Review and extend the command deny list.
4. Start with read-only questions (list, describe, logs).

## Rules

- Check the official docs before relying on an API detail: https://github.com/googleapis/gcloud-mcp
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
