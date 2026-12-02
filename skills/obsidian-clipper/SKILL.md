---
name: agentstack-obsidian-clipper
description: Use Obsidian Web Clipper (Official browser extension that saves web pages to your vault as Markdown.) when the task needs the second brain layer of an agent swarm. Covers install, quick start and wiring.
---

# Obsidian Web Clipper

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/obsidianmd/obsidian-clipper (MIT).

## When to use

The intake. Point its template at raw/ and every article you clip becomes a source for the next ingest.

## Install

```bash
Install "Obsidian Web Clipper" from the Chrome Web Store, Firefox Add-ons or the App Store
```

## Minimal working example

```bash
# In the extension settings:
# Vault: your vault    Default folder: raw
# Note name: {{title}}
# Then click the clipper on any article → Add to Obsidian
```

## Steps

1. Install the extension for your browser.
2. Set the default folder to raw/.
3. Clip five articles.
4. Optional: set Obsidian’s attachment folder to raw/assets and download images.

## Rules

- Check the official docs before relying on an API detail: https://help.obsidian.md/web-clipper
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
