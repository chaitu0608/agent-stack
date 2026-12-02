---
tags: [guide]
---

# Connections

What is installed and working **on your machine**, and which mirrors are live **on GitHub**.

<div data-widget="connections"></div>

## How it works

1. Run the doctor on your machine:

```bash
npx github:chaitu0608/agent-stack doctor --serve
```

2. It checks each tool (for example `gitleaks version`, `markitdown --version`, `gemini extensions list`) and whether the `agentstack-*` Claude Code skills are installed.
3. It serves the result on `http://127.0.0.1:7777/status` — only to this site and only on your machine.
4. This page reads it and turns each row green, amber or red. Mirror status comes live from the GitHub API.

If your browser blocks the local connection (Safari can), run `npx github:chaitu0608/agent-stack doctor --json > status.json` and drop the file on the panel above.
