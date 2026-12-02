---
tags: [tool, eyes]
layer: Eyes
upstream: unclecode/crawl4ai
license: Apache-2.0
---

# Crawl4AI

Open-source crawler that turns any website into LLM-ready Markdown.

Layer: [[Eyes]] · Official: [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) by Crawl4AI community · Apache-2.0

## What it is

An async, Playwright-based crawler with clean Markdown output, content filtering, structured extraction (CSS or LLM), deep crawling, sessions, proxies and a Docker server with a REST API.

## Its job in the swarm

The web eye. A research agent hands it URLs and gets back clean Markdown or JSON to reason over.

## Install

```bash
pip install -U crawl4ai && crawl4ai-setup
```

## Quick start

```python
import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        r = await crawler.arun(url="https://example.com")
        print(r.markdown[:500])

asyncio.run(main())
```

## Tested

> [!success] Install and a real crawl passed
> The package installed, `crawl4ai-setup` installed its browser, and a real crawl of example.com succeeded in about one second, returning clean Markdown of the page. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. pip install crawl4ai, then run crawl4ai-setup (installs the browser).
2. Use AsyncWebCrawler.arun for one page, arun_many or deep crawl for sites.
3. Add an extraction strategy for JSON output.
4. Respect robots.txt and site terms.

## Works with

- [[MarkItDown]] — Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.
- [[LangExtract]] — Turns messy text into structured data and links every field to its exact source span.
- [[GenAI Processors]] — Python library for async, parallel, streaming Gemini pipelines.

## Live

<div data-widget="repo" data-slug="crawl4ai"></div>

## Docs

- Official: https://docs.crawl4ai.com
- Claude Code skill: `agentstack-crawl4ai`
