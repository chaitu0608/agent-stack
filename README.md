# Agent Stack

Twenty open-source projects that give an agent swarm **memory, eyes, hands and guards** — mirrored, documented and wired together by **Chaitanya Dhamdhere** ([@chaitu0608](https://github.com/chaitu0608)).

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

| Layer | Tools (my mirrors) |
|---|---|
| Brains | [js-genai](https://github.com/chaitu0608/js-genai) · [ai-flow-kit](https://github.com/chaitu0608/ai-flow-kit) (Genkit) · [genai-processors](https://github.com/chaitu0608/genai-processors) |
| Memory | [conductor](https://github.com/chaitu0608/conductor) · [mem0](https://github.com/chaitu0608/mem0) · [langextract](https://github.com/chaitu0608/langextract) |
| Eyes | [markitdown](https://github.com/chaitu0608/markitdown) · [crawl4ai](https://github.com/chaitu0608/crawl4ai) · [magika](https://github.com/chaitu0608/magika) |
| Faces | [A2UI](https://github.com/chaitu0608/A2UI) · [adk-web](https://github.com/chaitu0608/adk-web) · [a2a-inspector](https://github.com/chaitu0608/a2a-inspector) |
| Hands | [github-mcp-server](https://github.com/chaitu0608/github-mcp-server) · [cloud-run-mcp](https://github.com/chaitu0608/cloud-run-mcp) · [gcloud-mcp](https://github.com/chaitu0608/gcloud-mcp) · [workspace](https://github.com/chaitu0608/workspace) |
| Guards | [promptfoo](https://github.com/chaitu0608/promptfoo) · [langfuse](https://github.com/chaitu0608/langfuse) · [gvisor](https://github.com/chaitu0608/gvisor) · [gitleaks](https://github.com/chaitu0608/gitleaks) |

Each mirror keeps its original license and adds my `AGENT-STACK.md` guide, a Claude Code skill and a report-only secret-scan workflow.

## Layout

```
data/tools.mjs      the catalogue: one entry per tool (drives everything below)
vault/              Obsidian vault: guides, layer notes, generated tool notes
scripts/            gen-vault.mjs, build.mjs (vault -> public/), mirror scripts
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

MIT for the code and writing in this repository © 2026 Chaitanya Dhamdhere. The mirrored projects keep their own licenses.
