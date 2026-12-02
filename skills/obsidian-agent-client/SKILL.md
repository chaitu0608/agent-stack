---
name: agentstack-obsidian-agent-client
description: Use Agent Client (Chat with Claude Code, Codex, Gemini CLI, Grok Build and other agents right inside Obsidian.) when the task needs the second brain layer of an agent swarm. Covers install, quick start and wiring.
---

# Agent Client

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/RAIT-09/obsidian-agent-client (Apache-2.0).

## When to use

The cockpit. The agent that ingests, lints and answers runs in a side panel next to the vault you are reading.

## Install

```bash
Obsidian → Settings → Community plugins → Browse → "Agent Client" → Install → Enable
```

## Minimal working example

```bash
# 1. install and log in to an agent first, for example Claude Code
npm install -g @anthropic-ai/claude-code && claude

# 2. in Obsidian: Settings → Community plugins → Browse → Agent Client
# 3. open the Agent Client panel, pick the agent, then:
@index.md ingest raw/new-article.md following AGENTS.md
```

## Steps

1. Install and authenticate an agent (Claude Code, Codex, Gemini CLI…).
2. Install Agent Client from Community plugins and enable it.
3. Pick the agent preset or use Auto-detect.
4. Mention notes with @ and give the ingest, query or lint instruction.

## Rules

- Check the official docs before relying on an API detail: https://rait-09.github.io/obsidian-agent-client/
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
