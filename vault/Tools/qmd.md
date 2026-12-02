---
tags: [tool, brain]
layer: Second Brain
upstream: tobi/qmd
license: MIT
---

# qmd

On-device search for Markdown: keyword, semantic and hybrid with re-ranking, as a CLI and MCP server.

Layer: [[Second Brain]] · Official: [tobi/qmd](https://github.com/tobi/qmd) by Tobi Lütke · MIT

## What it is

A local search engine for Markdown collections. Add folders as collections, then search by keyword (BM25), by meaning (vectors) or both with LLM re-ranking, all on your machine. Agents call it from the shell or as an MCP server.

## Its job in the swarm

The finder. When the wiki outgrows index.md, the query agent uses qmd to pull the right dozen pages instead of guessing.

## Install

```bash
npm install -g @tobilu/qmd
```

## Quick start

```bash
qmd collection add ~/vault/wiki --name wiki
qmd search "sandbox generated code" -c wiki   # keyword, works at once
qmd embed                                      # build vectors for semantic search
qmd query "how do the bots hand off work?"     # hybrid + re-ranking

# as an MCP server for your agent: command "qmd", args ["mcp"]
```

## Tested

> [!success] Type check and 1,762 tests passed
> `npm install`, the build, the TypeScript check and the CI test suite pass: 1,762 passed, 81 skipped. The 1 failure reads the current git commit, and the test copy had no `.git` folder; it passes in a real clone. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. npm install -g @tobilu/qmd (or bun).
2. Add the wiki folder as a collection.
3. Run qmd embed once for semantic search.
4. Register qmd mcp with your agent so query uses it.

## Works with

- [[LLM Wiki (Karpathy)]] — An idea file: an AI builds and maintains a personal wiki from everything you save.
- [[Agent Client]] — Chat with Claude Code, Codex, Gemini CLI, Grok Build and other agents right inside Obsidian.

## Live

<div data-widget="repo" data-slug="qmd"></div>

## Docs

- Official: https://github.com/tobi/qmd
- Claude Code skill: `agentstack-qmd`
