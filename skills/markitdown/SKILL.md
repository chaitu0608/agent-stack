---
name: agentstack-markitdown
description: Use MarkItDown (Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.) when the task needs the eyes layer of an agent swarm. Covers install, quick start and wiring.
---

# MarkItDown

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/microsoft/markitdown (MIT).

## When to use

The reading eye. Every file a user drops into the swarm goes through MarkItDown first, so agents get compact, structured text instead of binary blobs.

## Install

```bash
pip install 'markitdown[all]'
```

## Minimal working example

```bash
markitdown report.pdf -o report.md

# or from Python
python - <<'PY'
from markitdown import MarkItDown
print(MarkItDown().convert("deck.pptx").text_content[:500])
PY
```

## Steps

1. pip install 'markitdown[all]'.
2. Convert with the CLI or MarkItDown().convert().
3. Optionally run markitdown-mcp so agents can call it as a tool.
4. Feed the Markdown into LangExtract or your RAG index.

## Rules

- Check the official docs before relying on an API detail: https://github.com/microsoft/markitdown
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
