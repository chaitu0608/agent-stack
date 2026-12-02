---
name: agentstack-magika
description: Use Magika (AI file-type detection that knows what a file really is, even when the name lies.) when the task needs the eyes layer of an agent swarm. Covers install, quick start and wiring.
---

# Magika

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google/magika (Apache-2.0).

## When to use

The triage eye. Before any agent opens an upload, Magika decides what it is and routes it — or rejects a disguised executable.

## Install

```bash
brew install magika   # or: pip install magika
```

## Minimal working example

```bash
magika -r ./uploads

# Python
python - <<'PY'
from magika import Magika
print(Magika().identify_path("invoice.pdf").output.label)
PY
```

## Steps

1. Install the CLI or the Python/JS package.
2. Identify each upload before processing.
3. Route by label (pdf → MarkItDown, code → reviewer agent).
4. Block unexpected types (e.g. executables named .pdf).

## Rules

- Check the official docs before relying on an API detail: https://securityresearch.google/magika/
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
