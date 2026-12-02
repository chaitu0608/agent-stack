---
name: agentstack-github-mcp-server
description: Use GitHub MCP Server (GitHub's official MCP server - code, issues, PRs and Actions for your agents.) when the task needs the hands layer of an agent swarm. Covers install, quick start and wiring.
---

# GitHub MCP Server

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/github/github-mcp-server (MIT).

## When to use

The code hands. Agents open issues, push branches, review PRs and read CI logs through one scoped token.

## Install

```bash
docker pull ghcr.io/github/github-mcp-server
```

## Minimal working example

```json
{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
               "-e", "GITHUB_TOOLSETS=repos,issues,pull_requests,actions",
               "ghcr.io/github/github-mcp-server"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "<fine-grained token>" }
    }
  }
}
```

## Steps

1. Create a fine-grained token with only the repos and scopes the agent needs.
2. Add the server to your MCP client config (or use the remote URL).
3. Limit toolsets with GITHUB_TOOLSETS.
4. Use read-only mode for review agents.

## Rules

- Check the official docs before relying on an API detail: https://github.com/github/github-mcp-server
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
