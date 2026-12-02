---
tags: [guide, second-brain]
---

# Second brain overview

You save articles and never open them again. A second brain fixes that by letting an AI do the part people abandon: the bookkeeping.

The idea comes from [[LLM Wiki (Karpathy)]]: instead of an AI re-reading your files on every question, it **writes a wiki once and keeps it current**. Every new source makes it richer. You read; it writes.

## Three folders

| Folder | Who writes it | What's in it |
|---|---|---|
| `raw/` | you (via [[Obsidian Web Clipper]]) | articles, PDFs, notes, untouched forever |
| `wiki/` | only the AI | summaries, people, concepts, comparisons, all linked |
| `AGENTS.md` | you and the AI together | the rules: structure, page format, the three jobs |

Plus two files the AI keeps: `index.md` (every page, one line each) and `log.md` (one line per run).

## Three jobs

- **Ingest**: read one new file in `raw/`, spread what it says across 10–15 wiki pages, update the index and the log.
- **Lint**: check the wiki for pages that disagree, stale claims, orphans and dead links, then fix them, never deleting a page.
- **Query**: answer only from the wiki, and save every good answer back as a new page.

These become [[The three wiki bots]].

## The tools

| Tool | Job |
|---|---|
| [[LLM Wiki (Karpathy)]] | the idea file you hand to your agent |
| [[Agent Client]] | runs the agent inside Obsidian |
| [[Obsidian Skills]] | teaches it real links, properties, Bases, Canvas |
| [[qmd]] | local search so query finds the right pages |
| [[Obsidian Web Clipper]] | one click sends an article into `raw/` |

Start here: [[Set up your second brain]].
