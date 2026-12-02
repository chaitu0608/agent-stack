# Agent Stack

A field guide to agent swarms and the twenty open-source tools that give them **memory, eyes, hands and guards** — explained and wired together by **Chaitanya Dhamdhere** ([@chaitu0608](https://github.com/chaitu0608)).

Live site: https://chaitanya-agent-stack.vercel.app

This repository is three things:

1. **A website** (an Obsidian vault rendered to the web) that explains agent swarms, the six layers, the starter pack, and every tool — with a live dashboard of what is connected and working.
2. **A doctor CLI** that checks which tools are installed on your machine and reports them to the site.
3. **Claude Code skills** — one per tool plus a swarm planner.

## Quick start

```bash
# see what is installed and working
npx github:chaitu0608/agent-stack doctor

# let the website show your live status
npx github:chaitu0608/agent-stack doctor --serve

# install the Claude Code skills (agentstack-*)
npx github:chaitu0608/agent-stack skills
```

Open the vault in Obsidian: **Open folder as vault → `vault/`**.

## The stack

| Layer | Tools (official repos) |
|---|---|
| Brains | [js-genai](https://github.com/googleapis/js-genai) · [Genkit](https://github.com/genkit-ai/genkit) · [genai-processors](https://github.com/google-gemini/genai-processors) |
| Memory | [conductor](https://github.com/gemini-cli-extensions/conductor) · [mem0](https://github.com/mem0ai/mem0) · [langextract](https://github.com/google/langextract) |
| Eyes | [markitdown](https://github.com/microsoft/markitdown) · [crawl4ai](https://github.com/unclecode/crawl4ai) · [magika](https://github.com/google/magika) |
| Faces | [A2UI](https://github.com/google/A2UI) · [adk-web](https://github.com/google/adk-web) · [a2a-inspector](https://github.com/a2aproject/a2a-inspector) |
| Hands | [github-mcp-server](https://github.com/github/github-mcp-server) · [cloud-run-mcp](https://github.com/GoogleCloudPlatform/cloud-run-mcp) · [gcloud-mcp](https://github.com/googleapis/gcloud-mcp) · [workspace](https://github.com/gemini-cli-extensions/workspace) |
| Guards | [promptfoo](https://github.com/promptfoo/promptfoo) · [langfuse](https://github.com/langfuse/langfuse) · [gvisor](https://github.com/google/gvisor) · [gitleaks](https://github.com/gitleaks/gitleaks) |

Each tool is built and owned by its own team under its own license. This repository contains my guides, tooling and skills — not their code.

## Layout

```
data/tools.mjs      the catalogue: one entry per tool (drives everything below)
vault/              Obsidian vault: guides, layer notes, generated tool notes
scripts/            gen-vault.mjs, build.mjs (vault -> public/), collect-activity.mjs
site/               style.css, app.js (widgets, graph, quick switcher)
api/activity.js     Vercel function: live Actions runs + upstream commits/releases
bin/agent-stack.mjs doctor and skills CLI
skills/             Claude Code skills (agentstack-*)
```

## Develop

```bash
npm install
npm run build        # vault -> public/
npx vercel dev       # site + /api locally
```

Optional: set `GITHUB_TOKEN` (a read-only token for public repos) in Vercel to raise the GitHub API rate limit for the live dashboard.

## License

MIT for the code and writing in this repository © 2026 Chaitanya Dhamdhere. The tools described here belong to their respective owners and keep their own licenses.
