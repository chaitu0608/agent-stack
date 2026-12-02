---
tags: [template, second-brain]
---

# AGENTS.md template

Copy this into `AGENTS.md` at the root of your vault, then edit it as you learn what works.

```markdown
# Wiki rules

## Folders
- raw/        sources. Read only. Never edit, rename or delete.
- wiki/       written by the agent. One topic per page.
- wiki/archive/  pages that are no longer current. Never delete, move here.
- index.md    every wiki page: [[link]] — one-line summary
- log.md      append only: ## [YYYY-MM-DD] ingest|lint|query | title

## Page format
- Properties: type (source|person|concept|project|answer), sources, updated
- First line: one-sentence summary
- Every claim links to the source page it came from
- Use [[wikilinks]] for every person, concept and project

## Ingest
Read one new file in raw/. Write a source page. Update every page it touches (10-15).
Add new pages to index.md. One line in log.md.

## Lint
Find contradictions, stale claims, orphans, missing pages, dead links. Fix them.
Never delete. One line in log.md with what changed.

## Query
Answer only from the wiki, with links. Save useful answers as type: answer pages.
If the wiki can't answer, say so and suggest a source.
```
