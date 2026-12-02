---
tags: [tool, memory, starter]
layer: Memory
upstream: gemini-cli-extensions/conductor
mirror: chaitu0608/conductor
license: Apache-2.0
---

# Conductor

Spec-driven development: project context lives in the repo, so every agent starts out knowing it.

Layer: [[Memory]] · Mirror: [chaitu0608/conductor](https://github.com/chaitu0608/conductor) · Upstream: [gemini-cli-extensions/conductor](https://github.com/gemini-cli-extensions/conductor) by Google (Gemini CLI extensions) · Apache-2.0

## What it is

A Gemini CLI extension that writes your product vision, tech stack, workflow and style guides into a conductor/ folder, then plans work as tracks (spec + plan) and implements them task by task, checking off progress in Markdown that every future agent reads.

## Its job in the swarm

Long-term project memory. Every agent in the swarm reads conductor/ first, so nobody re-asks what the stack is or what was decided.

## Install

```bash
gemini extensions install https://github.com/gemini-cli-extensions/conductor
```

## Quick start

```bash
# inside your project, in Gemini CLI
/conductor:conductor-setup                  # write product, stack, workflow
/conductor:conductor-new-track "Add dark mode toggle"
/conductor:conductor-implement              # work the plan task by task
/conductor:conductor-status
```

## Wiring it in

1. Install Gemini CLI, then the extension.
2. Run setup once per repo and commit the conductor/ folder.
3. Open a track per feature; review the spec and plan.
4. Implement; progress is tracked in the plan file for the next agent.

## Works with

- [[Mem0]] — A memory layer so agents remember users, decisions and past runs.
- [[GitHub MCP Server]] — GitHub's official MCP server: code, issues, PRs and Actions for your agents.
- [[promptfoo]] — Tests and red-teams your prompts and agents before your users do.

## Live

<div data-widget="repo" data-slug="conductor"></div>

## Docs

- Official: https://github.com/gemini-cli-extensions/conductor
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/conductor/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-conductor`
