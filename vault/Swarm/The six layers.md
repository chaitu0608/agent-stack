---
tags: [guide]
---

# The six layers

Each layer answers one question. Pick at least one tool per layer.

| Layer | Question | Tools |
|---|---|---|
| [[Brains]] | What thinks? | [[Google Gen AI SDK for JS]], [[Genkit (AI Flow Kit)]], [[GenAI Processors]] |
| [[Memory]] | What does it remember? | [[Conductor]], [[Mem0]], [[LangExtract]] |
| [[Eyes]] | What can it read? | [[Magika]], [[MarkItDown]], [[Crawl4AI]] |
| [[Faces]] | How do I see it? | [[ADK Web]], [[A2A Inspector]], [[A2UI]] |
| [[Hands]] | What can it do? | [[GitHub MCP Server]], [[Cloud Run MCP]], [[gcloud MCP]], [[Google Workspace extension]] |
| [[Guards]] | What stops it going wrong? | [[promptfoo]], [[Langfuse]], [[gVisor]], [[Gitleaks]] |

## Three kinds of memory

- **Project memory** — [[Conductor]] keeps product, stack and plans as Markdown in the repo.
- **Episodic memory** — [[Mem0]] stores what users said and what past runs decided.
- **Grounded facts** — [[LangExtract]] turns documents into facts linked to their source.

## The reading pipeline

[[Magika]] says what a file is → [[MarkItDown]] (files) or [[Crawl4AI]] (web) turns it into Markdown → [[LangExtract]] pulls out facts.

Next: [[Swarm architecture]].
