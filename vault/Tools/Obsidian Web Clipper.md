---
tags: [tool, brain]
layer: Second Brain
upstream: obsidianmd/obsidian-clipper
license: MIT
---

# Obsidian Web Clipper

Official browser extension that saves web pages to your vault as Markdown.

Layer: [[Second Brain]] · Official: [obsidianmd/obsidian-clipper](https://github.com/obsidianmd/obsidian-clipper) by Obsidian · MIT

## What it is

A browser extension for Chrome, Firefox and Safari (macOS and iOS) that turns the page you are reading into a Markdown note in your vault, with templates, variables, highlights and filters.

## Its job in the swarm

The intake. Point its template at raw/ and every article you clip becomes a source for the next ingest.

## Install

```bash
Install "Obsidian Web Clipper" from the Chrome Web Store, Firefox Add-ons or the App Store
```

## Quick start

```bash
# In the extension settings:
# Vault: your vault    Default folder: raw
# Note name: {{title}}
# Then click the clipper on any article → Add to Obsidian
```

## Tested

> [!success] Build and all 225 tests passed
> `npm ci`, `npm test` and the Chrome build pass: 225 tests in 18 files. One template test assumes the US Pacific time zone; on a machine in another zone it fails on the timestamp's offset only (same moment), so the suite was run with `TZ=America/Los_Angeles`. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install the extension for your browser.
2. Set the default folder to raw/.
3. Clip five articles.
4. Optional: set Obsidian’s attachment folder to raw/assets and download images.

## Works with

- [[LLM Wiki (Karpathy)]] — An idea file: an AI builds and maintains a personal wiki from everything you save.
- [[MarkItDown]] — Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.

## Live

<div data-widget="repo" data-slug="obsidian-clipper"></div>

## Docs

- Official: https://help.obsidian.md/web-clipper
- Claude Code skill: `agentstack-obsidian-clipper`
