---
tags: [tool, memory]
layer: Memory
upstream: google/langextract
mirror: chaitu0608/langextract
license: Apache-2.0
---

# LangExtract

Turns messy text into structured data and links every field to its exact source span.

Layer: [[Memory]] · Mirror: [chaitu0608/langextract](https://github.com/chaitu0608/langextract) · Upstream: [google/langextract](https://github.com/google/langextract) by Google · Apache-2.0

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
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/langextract/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-langextract`
