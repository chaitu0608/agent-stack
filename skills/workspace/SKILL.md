---
name: agentstack-workspace
description: Use Google Workspace extension (Gmail, Docs, Sheets, Slides, Chat and Calendar for your agents, from the terminal.) when the task needs the hands layer of an agent swarm. Covers install, quick start and wiring.
---

# Google Workspace extension

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/gemini-cli-extensions/workspace (Apache-2.0).

## When to use

The office hands. A reporting agent writes the weekly summary to Docs and drafts the email — you approve and send.

## Install

```bash
gemini extensions install https://github.com/gemini-cli-extensions/workspace
```

## Minimal working example

```bash
gemini extensions install https://github.com/gemini-cli-extensions/workspace
gemini
> summarise my unread mail from today and draft replies (don't send)
```

## Steps

1. Install Gemini CLI and the extension.
2. Sign in when prompted (OAuth).
3. Ask for drafts, never auto-send.
4. Scope what the agent can touch.

## Rules

- Check the official docs before relying on an API detail: https://github.com/gemini-cli-extensions/workspace
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
