---
name: agentstack-conductor
description: Use Conductor (Spec-driven development - project context lives in the repo, so every agent starts out knowing it.) when the task needs the memory layer of an agent swarm. Covers install, quick start and wiring.
---

# Conductor

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/gemini-cli-extensions/conductor (Apache-2.0).

## When to use

Long-term project memory. Every agent in the swarm reads conductor/ first, so nobody re-asks what the stack is or what was decided.

## Install

```bash
gemini extensions install https://github.com/gemini-cli-extensions/conductor
```

## Minimal working example

```bash
# inside your project, in Gemini CLI
/conductor:conductor-setup                  # write product, stack, workflow
/conductor:conductor-new-track "Add dark mode toggle"
/conductor:conductor-implement              # work the plan task by task
/conductor:conductor-status
```

## Steps

1. Install Gemini CLI, then the extension.
2. Run setup once per repo and commit the conductor/ folder.
3. Open a track per feature; review the spec and plan.
4. Implement; progress is tracked in the plan file for the next agent.

## Rules

- Check the official docs before relying on an API detail: https://github.com/gemini-cli-extensions/conductor
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
