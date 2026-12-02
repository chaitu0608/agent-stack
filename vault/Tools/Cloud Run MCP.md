---
tags: [tool, hands]
layer: Hands
upstream: GoogleCloudPlatform/cloud-run-mcp
mirror: chaitu0608/cloud-run-mcp
license: Apache-2.0
---

# Cloud Run MCP

Lets agents deploy what they build straight to Cloud Run.

Layer: [[Hands]] · Mirror: [chaitu0608/cloud-run-mcp](https://github.com/chaitu0608/cloud-run-mcp) · Upstream: [GoogleCloudPlatform/cloud-run-mcp](https://github.com/GoogleCloudPlatform/cloud-run-mcp) by Google Cloud · Apache-2.0

## What it is

An MCP server with tools to deploy files or a local folder to Cloud Run, list services, read logs and manage projects. Installs as a Gemini CLI extension or any MCP client.

## Its job in the swarm

The ship hands. A builder agent finishes code, then deploys and checks logs without leaving the loop.

## Install

```bash
gemini extensions install https://github.com/GoogleCloudPlatform/cloud-run-mcp
```

## Quick start

```json
{
  "mcpServers": {
    "cloud-run": { "command": "npx", "args": ["-y", "@google-cloud/cloud-run-mcp"] }
  }
}
```

## Wiring it in

1. Install gcloud and run gcloud auth application-default login.
2. Add the MCP server (Gemini CLI extension or npx).
3. Ask the agent to deploy a folder; confirm project and region.
4. Use get_service_log to verify.

## Works with

- [[gcloud MCP]] — Agents drive Google Cloud through the gcloud CLI in plain language.
- [[GitHub MCP Server]] — GitHub's official MCP server: code, issues, PRs and Actions for your agents.
- [[gVisor]] — An application kernel: agent-written code runs isolated from your machine.

## Live

<div data-widget="repo" data-slug="cloud-run-mcp"></div>

## Docs

- Official: https://github.com/GoogleCloudPlatform/cloud-run-mcp
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/cloud-run-mcp/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-cloud-run-mcp`
