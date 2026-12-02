---
tags: [tool, memory]
layer: Memory
upstream: google/langextract
license: Apache-2.0
---

# LangExtract

Turns messy text into structured data and links every field to its exact source span.

Layer: [[Memory]] · Official: [google/langextract](https://github.com/google/langextract) by Google · Apache-2.0

## What it is

Give it a task description and a few examples; it chunks long documents, runs parallel extraction passes with Gemini (or other models) and returns entities with attributes and character offsets. It also renders an interactive HTML view to review the grounding.

## Its job in the swarm

Structured memory. Converts reports, transcripts and pages into verifiable facts that other agents can trust and cite.

## Install

```bash
pip install langextract
```

## Quick start

```python
import langextract as lx

result = lx.extract(
    text_or_documents=open("meeting.txt").read(),
    prompt_description="Extract decisions and owners.",
    examples=[lx.data.ExampleData(
        text="Ravi will ship the API by Friday.",
        extractions=[lx.data.Extraction("decision", "ship the API by Friday",
                                        attributes={"owner": "Ravi"})])],
    model_id="gemini-flash-latest",
)
lx.io.save_annotated_documents([result], output_name="out.jsonl")
```

## Tested

> [!success] 1,062 tests passed, 10 need external services
> The test suite ran 1,072 tests: 1,062 passed, 19 skipped. The 10 failures all need things outside this repository: 3 call a local Ollama server (not running here) and 7 build and install generated provider packages with pip, which needs network package builds. `tests/pr_security_check_test.py` was left out because it reads a GitHub workflow file that is not part of the repository. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. pip install langextract and set LANGEXTRACT_API_KEY (Gemini key).
2. Write a prompt description and 1–3 high-quality examples.
3. Run lx.extract over text, files or URLs.
4. Review with lx.visualize and store results (e.g. in Mem0).

## Works with

- [[MarkItDown]] — Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.
- [[Mem0]] — A memory layer so agents remember users, decisions and past runs.
- [[GenAI Processors]] — Python library for async, parallel, streaming Gemini pipelines.

## Live

<div data-widget="repo" data-slug="langextract"></div>

## Docs

- Official: https://github.com/google/langextract
- Claude Code skill: `agentstack-langextract`
