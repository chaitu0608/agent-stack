---
tags: [tool, brain]
layer: Second Brain
upstream: RAIT-09/obsidian-agent-client
license: Apache-2.0
---

# Agent Client

Chat with Claude Code, Codex, Gemini CLI, Grok Build and other agents right inside Obsidian.

Layer: [[Second Brain]] · Official: [RAIT-09/obsidian-agent-client](https://github.com/RAIT-09/obsidian-agent-client) by RAIT-09 · Apache-2.0

## What it is

An Obsidian desktop plugin built on the Agent Client Protocol (ACP). It launches the agents you already have installed, lets you mention notes with @, and lets the agent read and edit your vault through Obsidian's own API. Eleven presets plus any ACP agent as a custom entry.

## Its job in the swarm

The cockpit. The agent that ingests, lints and answers runs in a side panel next to the vault you are reading.

## Install

```bash
Obsidian → Settings → Community plugins → Browse → "Agent Client" → Install → Enable
```

## Quick start

```bash
# 1. install and log in to an agent first, for example Claude Code
npm install -g @anthropic-ai/claude-code && claude

# 2. in Obsidian: Settings → Community plugins → Browse → Agent Client
# 3. open the Agent Client panel, pick the agent, then:
@index.md ingest raw/new-article.md following AGENTS.md
```

## Tested

> [!success] Build and 267 tests passed
> `npm ci`, the plugin build and `npm test` pass: 267 tests in 14 files, 0 failures. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install and authenticate an agent (Claude Code, Codex, Gemini CLI…).
2. Install Agent Client from Community plugins and enable it.
3. Pick the agent preset or use Auto-detect.
4. Mention notes with @ and give the ingest, query or lint instruction.

## Works with

- [[LLM Wiki (Karpathy)]] — An idea file: an AI builds and maintains a personal wiki from everything you save.
- [[Obsidian Skills]] — Official agent skills that teach AI real Obsidian Markdown, Bases, Canvas and the Obsidian CLI.
- [[qmd]] — On-device search for Markdown: keyword, semantic and hybrid with re-ranking, as a CLI and MCP server.

## Live

<div data-widget="repo" data-slug="obsidian-agent-client"></div>

## Docs

- Official: https://rait-09.github.io/obsidian-agent-client/
- Claude Code skill: `agentstack-obsidian-agent-client`
