---
tags: [tool, hands]
layer: Hands
upstream: gemini-cli-extensions/workspace
license: Apache-2.0
---

# Google Workspace extension

Gmail, Docs, Sheets, Slides, Chat and Calendar for your agents, from the terminal.

Layer: [[Hands]] · Official: [gemini-cli-extensions/workspace](https://github.com/gemini-cli-extensions/workspace) by Google (Gemini CLI extensions) · Apache-2.0

## What it is

A Gemini CLI extension (MCP server) that signs in with your Google account and exposes Workspace as tools: search and draft mail, read and edit Docs and Sheets, create Slides, manage Calendar events and Chat messages.

## Its job in the swarm

The office hands. A reporting agent writes the weekly summary to Docs and drafts the email — you approve and send.

## Install

```bash
gemini extensions install https://github.com/gemini-cli-extensions/workspace
```

## Quick start

```bash
gemini extensions install https://github.com/gemini-cli-extensions/workspace
gemini
> summarise my unread mail from today and draft replies (don't send)
```

## Tested

> [!success] Build and 619 tests passed
> `npm ci`, `npm run build` and `npm test` pass: 619 tests in 29 suites, 0 failures. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install Gemini CLI and the extension.
2. Sign in when prompted (OAuth).
3. Ask for drafts, never auto-send.
4. Scope what the agent can touch.

## Works with

- [[Conductor]] — Spec-driven development: project context lives in the repo, so every agent starts out knowing it.
- [[Mem0]] — A memory layer so agents remember users, decisions and past runs.

## Live

<div data-widget="repo" data-slug="workspace"></div>

## Docs

- Official: https://github.com/gemini-cli-extensions/workspace
- Claude Code skill: `agentstack-workspace`
