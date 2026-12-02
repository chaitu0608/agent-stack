---
name: agentstack-obsidian-skills
description: Use Obsidian Skills (Official agent skills that teach AI real Obsidian Markdown, Bases, Canvas and the Obsidian CLI.) when the task needs the second brain layer of an agent swarm. Covers install, quick start and wiring.
---

# Obsidian Skills

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/obsidianmd/obsidian-skills (MIT).

## When to use

The style guide. Pages the agent writes come out as proper Obsidian notes, so links, the graph and Bases all work.

## Install

```bash
claude plugin marketplace add obsidianmd/obsidian-skills && claude plugin install obsidian@obsidian-skills
```

## Minimal working example

```bash
# Claude Code
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills

# Antigravity
agy plugin install https://github.com/obsidianmd/obsidian-skills

# Grok Bot: open "Obsidian for Grok Bot" and choose Add to Grok Bot
```

## Steps

1. Install the plugin for your agent.
2. Ask the agent to write notes "as Obsidian Markdown with properties".
3. Use Bases for tables over page properties.
4. Update later with claude plugin update obsidian@obsidian-skills.

## Rules

- Check the official docs before relying on an API detail: https://github.com/obsidianmd/obsidian-skills
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
