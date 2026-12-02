---
tags: [tool, eyes, starter]
layer: Eyes
upstream: microsoft/markitdown
license: MIT
---

# MarkItDown

Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.

Layer: [[Eyes]] · Official: [microsoft/markitdown](https://github.com/microsoft/markitdown) by Microsoft · MIT

## What it is

A Python tool and library that converts many file formats to Markdown that keeps headings, lists, tables and links — the format LLMs read best. Ships a CLI, a Python API, plugins (e.g. OCR) and an MCP server.

## Its job in the swarm

The reading eye. Every file a user drops into the swarm goes through MarkItDown first, so agents get compact, structured text instead of binary blobs.

## Install

```bash
pip install 'markitdown[all]'
```

## Quick start

```bash
markitdown report.pdf -o report.md

# or from Python
python - <<'PY'
from markitdown import MarkItDown
print(MarkItDown().convert("deck.pptx").text_content[:500])
PY
```

## Tested

> [!success] 1,255 tests passed
> The test suite ran 1,256 tests: 1,255 passed, 16 skipped. The 1 failure is speech transcription, which calls an online speech-recognition service. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. pip install 'markitdown[all]'.
2. Convert with the CLI or MarkItDown().convert().
3. Optionally run markitdown-mcp so agents can call it as a tool.
4. Feed the Markdown into LangExtract or your RAG index.

## Works with

- [[Magika]] — AI file-type detection that knows what a file really is, even when the name lies.
- [[LangExtract]] — Turns messy text into structured data and links every field to its exact source span.
- [[Crawl4AI]] — Open-source crawler that turns any website into LLM-ready Markdown.

## Live

<div data-widget="repo" data-slug="markitdown"></div>

## Docs

- Official: https://github.com/microsoft/markitdown
- Claude Code skill: `agentstack-markitdown`
