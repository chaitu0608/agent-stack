---
name: agentstack-swarm
description: Plan or wire an agent swarm with Chaitanya's Agent Stack - pick the right tool per layer (brains, memory, eyes, faces, hands, guards) and the starter pack. Use when designing multi-agent systems or choosing among Genkit, Mem0, Conductor, MarkItDown, promptfoo, Langfuse, gVisor and the rest.
---

# Agent Stack — swarm planner

Curated by Chaitanya Dhamdhere. Site and doctor CLI: https://github.com/chaitu0608/agent-stack

## The six layers

| Layer | Job | Tools (skill name) |
|---|---|---|
| Brains | think and orchestrate | js-genai, genkit, genai-processors |
| Memory | never start from zero | conductor (project), mem0 (users and runs), langextract (grounded facts) |
| Eyes | read inputs | magika (what is it?) -> markitdown (files) / crawl4ai (web) |
| Faces | see and show | adk-web, a2a-inspector (debug), a2ui (agent-made UI) |
| Hands | act | github-mcp-server, cloud-run-mcp, gcloud-mcp, workspace |
| Guards | stay safe | promptfoo (tests), langfuse (traces), gvisor (sandbox), gitleaks (secrets) |
| Second brain | an AI-kept wiki | llm-wiki (the idea), obsidian-agent-client, obsidian-skills, qmd, obsidian-clipper |

Load the matching `agentstack-<tool>` skill for install and code.

## Default swarm shape

1. Planner reads `conductor/` and Mem0 for context, writes a plan.
2. Reader agents triage inputs with Magika, convert with MarkItDown or Crawl4AI, extract facts with LangExtract.
3. Worker agents are Genkit flows with tools; code runs under gVisor.
4. Actions go through MCP servers (GitHub, Cloud Run, gcloud, Workspace) with least-privilege tokens; ask the user before sending, deploying or deleting.
5. Every call is traced in Langfuse; every prompt change passes promptfoo; every commit passes gitleaks.
6. Results are written back to Mem0 and the Conductor plan.

## Starter pack (wire these first)

conductor, markitdown, promptfoo, then genkit and gitleaks.
Run `npx github:chaitu0608/agent-stack doctor` to see what is connected.
