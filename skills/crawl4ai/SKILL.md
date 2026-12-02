---
name: agentstack-crawl4ai
description: Use Crawl4AI (Open-source crawler that turns any website into LLM-ready Markdown.) when the task needs the eyes layer of an agent swarm. Covers install, quick start and wiring.
---

# Crawl4AI

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/unclecode/crawl4ai (Apache-2.0).

## When to use

The web eye. A research agent hands it URLs and gets back clean Markdown or JSON to reason over.

## Install

```bash
pip install -U crawl4ai && crawl4ai-setup
```

## Minimal working example

```python
import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        r = await crawler.arun(url="https://example.com")
        print(r.markdown[:500])

asyncio.run(main())
```

## Steps

1. pip install crawl4ai, then run crawl4ai-setup (installs the browser).
2. Use AsyncWebCrawler.arun for one page, arun_many or deep crawl for sites.
3. Add an extraction strategy for JSON output.
4. Respect robots.txt and site terms.

## Rules

- Check the official docs before relying on an API detail: https://docs.crawl4ai.com
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
