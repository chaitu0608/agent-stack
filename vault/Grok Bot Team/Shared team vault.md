---
tags: [guide, grok-bot]
---

# Shared team vault

All your Bots share one cloud computer, and its files are visible to every Bot. xAI's docs recommend keeping durable work in `/workspace`, so the team writes there as a plain-Markdown Obsidian vault.

```text
/workspace/team-vault/
  Rules.md       the contract every Bot reads first
  Index.md       links to everything (Librarian)
  Log.md         one line per run, every Bot
  00 Inbox/      unsorted drops
  01 Handoffs/   one note per task passed between Bots
  02 Briefs/     Chief's daily briefs
  03 Research/   answers + topics.md
  04 Money/      subscriptions.md, deals.md, wishlist.md
  05 Drafts/     voice.md, samples.md, drafts
  06 Market/     watchlist.md, journal.md
  99 Archive/    nothing is deleted, it moves here
```

## Memory vs vault

- **Memory** (per Bot): your preferences, its rules, a log of its work.
- **Vault** (shared): the actual work — ledger, research, drafts, handoffs.
- **Source** (outside): prices, balances, deadlines. Always re-opened, never remembered.

## Shared means shared

The Bots share one computer, so they share files **and sign-ins**. Sign in with one Bot and every Bot is signed in. Separate Bots are not separate security. Never keep a key or password in the vault.

To read it yourself: ask [[Chief]] for any note, or open a Bot's computer, take control and browse the folder.

See also [[Bot handoffs]] · [[Librarian]].
