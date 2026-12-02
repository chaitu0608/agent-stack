---
tags: [tool, brain]
layer: Second Brain
upstream: obsidianmd/obsidian-skills
license: MIT
---

# Obsidian Skills

Official agent skills that teach AI real Obsidian Markdown, Bases, Canvas and the Obsidian CLI.

Layer: [[Second Brain]] · Official: [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills) by Obsidian · MIT

## What it is

Skills that follow the Agent Skills spec, made by the Obsidian team. They teach an agent wikilinks, embeds, callouts and properties, how to write Bases (database views) and Canvas files, and how to drive Obsidian from the command line. Works with Claude Code, Codex, Antigravity, Cursor, Grok Bot and more.

## Its job in the swarm

The style guide. Pages the agent writes come out as proper Obsidian notes, so links, the graph and Bases all work.

## Install

```bash
claude plugin marketplace add obsidianmd/obsidian-skills && claude plugin install obsidian@obsidian-skills
```

## Quick start

```bash
# Claude Code
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills

# Antigravity
agy plugin install https://github.com/obsidianmd/obsidian-skills

# Grok Bot: open "Obsidian for Grok Bot" and choose Add to Grok Bot
```

## Tested

> [!success] All checks passed
> This repo is agent skills and plugin manifests. All 4 manifests (Claude, Cursor, Agents) parse, and all 7 skills have valid frontmatter, matching names and real instructions. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install the plugin for your agent.
2. Ask the agent to write notes "as Obsidian Markdown with properties".
3. Use Bases for tables over page properties.
4. Update later with claude plugin update obsidian@obsidian-skills.

## Works with

- [[Agent Client]] — Chat with Claude Code, Codex, Gemini CLI, Grok Build and other agents right inside Obsidian.
- [[LLM Wiki (Karpathy)]] — An idea file: an AI builds and maintains a personal wiki from everything you save.

## Live

<div data-widget="repo" data-slug="obsidian-skills"></div>

## Docs

- Official: https://github.com/obsidianmd/obsidian-skills
- Claude Code skill: `agentstack-obsidian-skills`
