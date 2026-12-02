---
tags: [tool, hands]
layer: Hands
upstream: github/github-mcp-server
mirror: chaitu0608/github-mcp-server
license: MIT
---

# GitHub MCP Server

GitHub's official MCP server: code, issues, PRs and Actions for your agents.

Layer: [[Hands]] · Mirror: [chaitu0608/github-mcp-server](https://github.com/chaitu0608/github-mcp-server) · Upstream: [github/github-mcp-server](https://github.com/github/github-mcp-server) by GitHub · MIT

## What it is

An MCP server exposing GitHub as tools: read and search code, manage issues and pull requests, review, read Actions runs and logs, security alerts and more. Run it remotely (hosted by GitHub) or locally via Docker or binary, with toolsets to limit scope.

## Its job in the swarm

The code hands. Agents open issues, push branches, review PRs and read CI logs through one scoped token.

## Install

```bash
docker pull ghcr.io/github/github-mcp-server
```

## Quick start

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

## Wiring it in

1. Create a fine-grained token with only the repos and scopes the agent needs.
2. Add the server to your MCP client config (or use the remote URL).
3. Limit toolsets with GITHUB_TOOLSETS.
4. Use read-only mode for review agents.

## Works with

- [[Conductor]] — Spec-driven development: project context lives in the repo, so every agent starts out knowing it.
- [[Gitleaks]] — Catches API keys and secrets before they land in a commit.
- [[Cloud Run MCP]] — Lets agents deploy what they build straight to Cloud Run.

## Live

<div data-widget="repo" data-slug="github-mcp-server"></div>

## Docs

- Official: https://github.com/github/github-mcp-server
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/github-mcp-server/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-github-mcp-server`
