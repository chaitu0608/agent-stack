---
tags: [guide]
---

# What is an agent swarm

An **agent** is a model in a loop: it reads context, decides on an action, calls a tool, reads the result and repeats until the task is done.

A **swarm** is several agents with narrow jobs working on one goal. Instead of one prompt that must plan, research, code, test and deploy, each agent does one thing well and hands work to the next.

## Why split the work

- **Focus.** A short prompt with three tools beats a long prompt with thirty.
- **Parallelism.** Readers, researchers and testers run at the same time.
- **Checks.** One agent's output is another agent's input to review.
- **Least privilege.** Only the deploy agent holds deploy credentials.

## What a swarm needs

Models alone are not enough. A swarm that works in practice needs:

| Need | Without it | Layer |
|---|---|---|
| A brain per agent | nothing runs | [[Brains]] |
| Shared memory | every run starts from zero | [[Memory]] |
| A way to read inputs | agents guess at PDFs and websites | [[Eyes]] |
| A way to see what happened | debugging by vibes | [[Faces]] |
| A way to act | answers, no outcomes | [[Hands]] |
| Guardrails | leaked keys, untested prompts, unsafe code | [[Guards]] |

Next: [[The six layers]].
