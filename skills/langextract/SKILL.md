---
name: agentstack-langextract
description: Use LangExtract (Turns messy text into structured data and links every field to its exact source span.) when the task needs the memory layer of an agent swarm. Covers install, quick start and wiring.
---

# LangExtract

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google/langextract (Apache-2.0).

## When to use

Structured memory. Converts reports, transcripts and pages into verifiable facts that other agents can trust and cite.

## Install

```bash
pip install langextract
```

## Minimal working example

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

## Steps

1. pip install langextract and set LANGEXTRACT_API_KEY (Gemini key).
2. Write a prompt description and 1–3 high-quality examples.
3. Run lx.extract over text, files or URLs.
4. Review with lx.visualize and store results (e.g. in Mem0).

## Rules

- Check the official docs before relying on an API detail: https://github.com/google/langextract
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
