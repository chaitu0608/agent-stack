---
tags: [guide]
---

# Swarm strategies

Patterns, in the order you should try them. Start simple; add agents only when a single agent fails a test.

## 1. Single agent with good tools
One [[Genkit (AI Flow Kit)]] flow, three tools, memory from [[Mem0]]. Most tasks end here.

## 2. Pipeline
Fixed steps, each an agent: read → extract → write → test. Use [[GenAI Processors]] or chained flows. Best when the steps never change (report generation, document intake).

## 3. Orchestrator and workers
A planner splits the goal into tasks; workers run in parallel; the planner merges. Best for research and multi-file code changes. Keep the plan in [[Conductor]] so a crash loses nothing.

## 4. Writer and reviewer
One agent produces, another critiques against a rubric ([[promptfoo]] assertions), loop at most three times. Best for code, copy and anything with clear quality bars.

## 5. Blackboard
Agents watch shared state and pick up work they are good at. Powerful, hard to debug — only with full tracing in [[Langfuse]].

## Rules that hold in every pattern

- **One job, few tools** per agent.
- **Write state down** (Conductor plan, Mem0) — never rely on chat history alone.
- **Test before ship:** promptfoo suite for prompts, [[Gitleaks]] for commits.
- **Sandbox code** with [[gVisor]].
- **A human approves** anything that sends, deploys, deletes or pays.
- **Measure:** cost and latency per agent in Langfuse; cut agents that do not earn their tokens.

See also [[Safety rules]].
