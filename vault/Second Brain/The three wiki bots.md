---
tags: [guide, second-brain]
---

# The three wiki bots

Three agents, three jobs, one vault. Give each one its instruction below together with the [[LLM Wiki (Karpathy)]] idea file and your [[AGENTS.md template]].

## Ingest

> Read each new file in `raw/` exactly once. For each one, update or create the 10–15 wiki pages it touches: a source summary, the people, concepts and projects it mentions. Link every page you touch. Add new pages to `index.md` and one line to `log.md`. Never edit anything in `raw/`.

## Lint

> Health-check the wiki. Find pages that contradict each other, claims a newer source replaced, pages nothing links to, concepts that are mentioned but have no page, and dead links. Fix what you can and note what you could not. Never delete a page: move it to `wiki/archive/` with one line on why. Log the run.

## Query

> Answer my questions using only the wiki, with links to the pages you used. If the wiki doesn't cover it, say so and suggest a source to clip. Save every useful answer as a new wiki page, link it, and log it.

## Why lint is the one to keep

Lint is what makes the wiki trustworthy as it grows. Two pages that disagree get caught before you ever read either one.

## How often

| Bot | When |
|---|---|
| Ingest | when new files land in `raw/` (or nightly) |
| Lint | nightly, or a few passes overnight |
| Query | whenever you ask |

Run them in [[Agent Client]] inside Obsidian, with [[qmd]] for search once the wiki passes a few hundred pages.
