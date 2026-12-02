---
name: agentstack-qmd
description: Use qmd (On-device search for Markdown - keyword, semantic and hybrid with re-ranking, as a CLI and MCP server.) when the task needs the second brain layer of an agent swarm. Covers install, quick start and wiring.
---

# qmd

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/tobi/qmd (MIT).

## When to use

The finder. When the wiki outgrows index.md, the query agent uses qmd to pull the right dozen pages instead of guessing.

## Install

```bash
npm install -g @tobilu/qmd
```

## Minimal working example

```bash
qmd collection add ~/vault/wiki --name wiki
qmd search "sandbox generated code" -c wiki   # keyword, works at once
qmd embed                                      # build vectors for semantic search
qmd query "how do the bots hand off work?"     # hybrid + re-ranking

# as an MCP server for your agent: command "qmd", args ["mcp"]
```

## Steps

1. npm install -g @tobilu/qmd (or bun).
2. Add the wiki folder as a collection.
3. Run qmd embed once for semantic search.
4. Register qmd mcp with your agent so query uses it.

## Rules

- Check the official docs before relying on an API detail: https://github.com/tobi/qmd
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
