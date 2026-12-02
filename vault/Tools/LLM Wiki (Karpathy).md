---
tags: [tool, brain]
layer: Second Brain
upstream: karpathy/442a6bf555914893e9891c11519de94f
license: No license (idea file)
---

# LLM Wiki (Karpathy)

An idea file: an AI builds and maintains a personal wiki from everything you save.

Layer: [[Second Brain]] · Official: [gist](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) by Andrej Karpathy · No license (idea file)

## What it is

A one-page pattern, written to be handed to an AI agent. Three layers: raw sources you never edit, a wiki the AI writes entirely, and a schema file (CLAUDE.md or AGENTS.md) with the rules. Three operations: ingest a source into 10–15 pages, query the wiki and file good answers back as pages, and lint for contradictions, stale claims, orphans and missing links. An index.md catalogues every page and a log.md records every run.

## Its job in the swarm

The method behind the Second Brain. Instead of re-reading your files on every question, the AI compiles knowledge once and keeps it current, so the wiki compounds.

## Install

```bash
# give the idea file to your agent along with your vault rules
```

## Quick start

```markdown
vault/
  raw/        # sources: clipped articles, PDFs, notes. Nobody edits these.
  wiki/       # written only by the AI
  index.md    # every page, one line each
  log.md      # "## [2026-12-02] ingest | Article title"
  AGENTS.md   # the schema: structure, conventions, ingest/query/lint steps
```

## Tested

> [!success] Checked
> This repository is a single idea file (no code). The check confirms the file is present and complete, with all 8 of its sections. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Create raw/ and wiki/ in an Obsidian vault.
2. Write AGENTS.md (or CLAUDE.md) describing the structure and the ingest, query and lint steps.
3. Give your agent the idea file and AGENTS.md together.
4. Clip a few articles into raw/ and ask for one ingest.

## Works with

- [[Agent Client]] — Chat with Claude Code, Codex, Gemini CLI, Grok Build and other agents right inside Obsidian.
- [[Obsidian Skills]] — Official agent skills that teach AI real Obsidian Markdown, Bases, Canvas and the Obsidian CLI.
- [[qmd]] — On-device search for Markdown: keyword, semantic and hybrid with re-ranking, as a CLI and MCP server.
- [[Obsidian Web Clipper]] — Official browser extension that saves web pages to your vault as Markdown.

## Live

<div data-widget="repo" data-slug="llm-wiki"></div>

## Docs

- Official: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
- Claude Code skill: `agentstack-llm-wiki`
