---
tags: [tool, guards, starter]
layer: Guards
upstream: promptfoo/promptfoo
license: MIT
---

# promptfoo

Tests and red-teams your prompts and agents before your users do.

Layer: [[Guards]] · Official: [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) by Promptfoo · MIT

## What it is

A CLI and library for declarative LLM evals: write test cases in YAML with assertions (contains, JSON schema, LLM-graded rubrics, cost, latency), compare models and prompts side by side, and run automated red-team scans for jailbreaks, prompt injection and data leaks. Runs in CI.

## Its job in the swarm

The test gate. No agent prompt or tool change ships until its promptfoo suite passes.

## Install

```bash
npx promptfoo@latest init
```

## Quick start

```yaml
# promptfooconfig.yaml
prompts: ["Summarise for a CTO: {{text}}"]
providers: ["google:gemini-flash-latest"]
tests:
  - vars: { text: "Our p95 latency doubled after the deploy." }
    assert:
      - type: icontains
        value: latency
      - type: llm-rubric
        value: "Is concise and actionable"
# run: npx promptfoo@latest eval && npx promptfoo@latest view
```

## Tested

> [!success] 2,356 tests passed (assertions suite)
> `npm ci` and the assertions test suite pass: 70 test files, 2,356 tests, 0 failures. Assertions are what promptfoo evals are built on (contains, JSON, LLM rubric and the rest). Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. npx promptfoo@latest init in your project.
2. Add prompts, providers and tests with assertions.
3. Run eval and view; add to CI.
4. Run `promptfoo redteam setup` for security scans.

## Works with

- [[Langfuse]] — Open-source tracing for every step, token and dollar of every run.
- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[Gitleaks]] — Catches API keys and secrets before they land in a commit.

## Live

<div data-widget="repo" data-slug="promptfoo"></div>

## Docs

- Official: https://www.promptfoo.dev/docs/intro/
- Claude Code skill: `agentstack-promptfoo`
