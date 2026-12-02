---
name: agentstack-llm-wiki
description: Use LLM Wiki (Karpathy) (An idea file - an AI builds and maintains a personal wiki from everything you save.) when the task needs the second brain layer of an agent swarm. Covers install, quick start and wiring.
---

# LLM Wiki (Karpathy)

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f (No license (idea file)).

## When to use

The method behind the Second Brain. Instead of re-reading your files on every question, the AI compiles knowledge once and keeps it current, so the wiki compounds.

## Install

```bash
# give the idea file to your agent along with your vault rules
```

## Minimal working example

```markdown
vault/
  raw/        # sources: clipped articles, PDFs, notes. Nobody edits these.
  wiki/       # written only by the AI
  index.md    # every page, one line each
  log.md      # "## [2026-12-02] ingest | Article title"
  AGENTS.md   # the schema: structure, conventions, ingest/query/lint steps
```

## Steps

1. Create raw/ and wiki/ in an Obsidian vault.
2. Write AGENTS.md (or CLAUDE.md) describing the structure and the ingest, query and lint steps.
3. Give your agent the idea file and AGENTS.md together.
4. Clip a few articles into raw/ and ask for one ingest.

## Rules

- Check the official docs before relying on an API detail: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
