---
tags: [tool, eyes]
layer: Eyes
upstream: google/magika
license: Apache-2.0
---

# Magika

AI file-type detection that knows what a file really is, even when the name lies.

Layer: [[Eyes]] · Official: [google/magika](https://github.com/google/magika) by Google · Apache-2.0

## What it is

A small deep-learning model that identifies 200+ content types in milliseconds on CPU, from a few KB of the file. Available as a Rust CLI, Python and JavaScript packages.

## Its job in the swarm

The triage eye. Before any agent opens an upload, Magika decides what it is and routes it — or rejects a disguised executable.

## Install

```bash
brew install magika   # or: pip install magika
```

## Quick start

```bash
magika -r ./uploads

# Python
python - <<'PY'
from magika import Magika
print(Magika().identify_path("invoice.pdf").output.label)
PY
```

## Tested

> [!success] Partly tested: needs a newer Rust
> the repository is Magika 2.0.0rc0, whose Python package is built from Rust with maturin, and that build needs a newer Rust than the 1.89 on this machine. The repo's Python tests were therefore run against the released 1.0.3 package: 32 passed, 10 failed, and the failures are features added after 1.0.3 (custom rules, explicit model folders, new result fields). The released package's CLI and Python API work as the guide describes. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install the CLI or the Python/JS package.
2. Identify each upload before processing.
3. Route by label (pdf → MarkItDown, code → reviewer agent).
4. Block unexpected types (e.g. executables named .pdf).

## Works with

- [[MarkItDown]] — Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.
- [[gVisor]] — An application kernel: agent-written code runs isolated from your machine.

## Live

<div data-widget="repo" data-slug="magika"></div>

## Docs

- Official: https://securityresearch.google/magika/
- Claude Code skill: `agentstack-magika`
