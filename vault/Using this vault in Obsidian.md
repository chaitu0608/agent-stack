---
tags: [guide]
---

# Using this vault in Obsidian

This site is an Obsidian vault rendered to the web. To use it as your own swarm notebook:

```bash
git clone https://github.com/chaitu0608/agent-stack
```

Then in Obsidian: **Open folder as vault → agent-stack/vault**.

- Wikilinks, backlinks and the graph work as on the site.
- Add a note per project you build with the stack; link tools with `[[Tool name]]`.
- Tool notes are generated from `data/tools.mjs` — edit the data, run `npm run vault`.
- Live widgets (`<div data-widget>`) show only on the site.
