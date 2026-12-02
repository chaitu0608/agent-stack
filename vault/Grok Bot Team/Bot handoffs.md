---
tags: [guide, grok-bot]
---

# Bot handoffs

A Bot can message another Bot. The receiver wakes, does the work and replies later. Two rules keep it from becoming noise: **one owner per stage, and no parallel handoffs.**

## One chain, start to finish

1. You tell [[Chief]]: *"find me a standing desk under $400 before Cyber Monday."*
2. Chief writes `01 Handoffs/2026-11-27 chief-researcher desks.md` and messages [[Researcher]] the path.
3. Researcher compares models, saves `03 Research/…standing desks.md`, hands the top 3 to [[Money Hunter]].
4. Money Hunter checks live prices into `04 Money/deals.md` and **asks you** before any checkout.
5. [[Librarian]] files it all at 11 PM and links it from `Index.md`.

## Group chat for work you want to watch

New chat (Cmd/Ctrl+Shift+N), add the Bots, paste a kickoff that names one owner per step:

```text
This is Team. Reply in the group, not in private, about work started here.
@Researcher gathers sources and links every claim.
@Ghostwriter turns the findings into a draft.
@Chief checks the draft against the sources and lists only blocking issues.
Nobody posts, sends or buys anything.
```

Approval cards land in each Bot's own chat, not the group.
