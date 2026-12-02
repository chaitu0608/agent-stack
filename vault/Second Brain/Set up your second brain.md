---
tags: [guide, second-brain, starter]
---

# Set up your second brain

About 30 minutes. No code.

<div data-widget="checklist" data-key="second-brain"></div>

1. **Make the vault.** In Obsidian, create a vault with `raw/`, `wiki/`, `index.md`, `log.md` and `AGENTS.md` (copy the [[AGENTS.md template]]).
2. **Install the clipper.** [[Obsidian Web Clipper]] → set its default folder to `raw/`.
3. **Install Agent Client.** Settings → Community plugins → Browse → [[Agent Client]] → Install → Enable. Pick an agent you already use (Claude Code, Codex, Gemini CLI, Grok Build…).
4. **Teach it Obsidian.** Install [[Obsidian Skills]] for that agent.
5. **Add search.** `npm install -g @tobilu/qmd`, then `qmd collection add <vault>/wiki --name wiki` ([[qmd]]).
6. **Hand over the idea.** In the Agent Client panel, give the agent the [[LLM Wiki (Karpathy)]] file and say: *"Set up the three wiki bots described in AGENTS.md."* ([[The three wiki bots]])
7. **Feed it.** Clip five articles. Ask for one ingest, read what it wrote, correct it, and add the correction to `AGENTS.md`.
8. **Let it run.** Schedule lint nightly. Ask questions with query and watch the wiki grow.

Optional: Settings → Files and links → attachment folder `raw/assets/`, so clipped images are stored locally.
