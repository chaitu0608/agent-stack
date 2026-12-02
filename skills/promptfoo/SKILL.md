---
name: agentstack-promptfoo
description: Use promptfoo (Tests and red-teams your prompts and agents before your users do.) when the task needs the guards layer of an agent swarm. Covers install, quick start and wiring.
---

# promptfoo

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/promptfoo/promptfoo (MIT).

## When to use

The test gate. No agent prompt or tool change ships until its promptfoo suite passes.

## Install

```bash
npx promptfoo@latest init
```

## Minimal working example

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

## Steps

1. npx promptfoo@latest init in your project.
2. Add prompts, providers and tests with assertions.
3. Run eval and view; add to CI.
4. Run `promptfoo redteam setup` for security scans.

## Rules

- Check the official docs before relying on an API detail: https://www.promptfoo.dev/docs/intro/
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
