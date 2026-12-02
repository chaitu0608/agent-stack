---
tags: [library, chrome-extension]
---

# Swarm Rebuild

A Chrome extension that blanks any web page and lets a swarm of multiplayer-style cursors rebuild it in front of you: drawing boxes, typing text, dragging out guides and copying repeated parts, until the page looks the same as before.

By Dhvanil Patel ([swarm-cursors](https://github.com/DhvanilPatel/swarm-cursors)), a tribute to **[Swarm](https://califa.github.io/swarm-site/)** by Joel Califa. The motion design and much of the animation engine come from Joel's site; Dhvanil's part is pointing it at *any* page.

> [!note] Licence
> The project has no licence yet, and its README asks people not to reuse the code without also checking with Joel Califa. This page explains it in my own words and links to the source; it contains none of its code.

## Try it

- **Install:** [Chrome Web Store](https://chromewebstore.google.com/detail/swarm-rebuild/diaeaocnhdhbknkbfbnkjikfcgokainm), then pin it.
- **Run:** click the icon or press **Alt+Shift+S** on any page.
- **Controls:** scroll and the swarm follows · **Tour** auto-scrolls · **1× 2× 3×** speed · **M** sound · **H** hide the toolbar · **Go live** returns the real page · **Replay** · **Esc** exits.

I loaded it on the project's own test page: the cursors drew the cards, typed the headings, ⌥-dragged copies of the nav links and snapped text to a red ruler guide, with a live "16 / 60 layers" counter.

## How it works

It runs in four stages, all inside your browser.

### 1. Snapshot: the page becomes a blueprint

One script walks the live page, including open shadow DOM, and sorts everything into layers:

| On the page | Becomes |
|---|---|
| boxes with fills, borders, radius, shadows, gradients | **rects** |
| text blocks (with their real fonts and styles) | **text layers** |
| single-side borders, `<hr>` | **pen-tool lines** |
| images, SVG, video, canvas, iframes | **media** (moving or cross-origin pixels come from one screenshot) |
| repeated siblings (nav links, cards, rows) | one **master** plus **duplicates** |
| shared left edges and baselines | **ruler guides** text snaps to |

### 2. Blank

A full-screen layer, sealed off from the page's CSS in a shadow root, covers everything in the page's background colour. A quick hidden scroll first wakes up lazy images.

### 3. Rebuild: each cursor runs a little script

Tasks unlock from the top as you scroll; children wait for their parent box, duplicates wait for their master.

- **Box or image:** crosshair drag with a live `W × H` badge, then the real fill fades in.
- **Text:** draw a text box, type it with a blinking caret; big headings grow from 18px.
- **Lines:** pen tool, anchor points, rubber-band to the cursor.
- **Guides:** rulers slide in, a red guide is dragged out, text snaps on.
- **Duplicates:** ⌥-drag a copy with red spacing measurements, then retype or restyle it.
- **Flocking:** orbiting and mouse-avoiding swarm physics for the intro and finale.

### 4. Sound

Generated live with the Web Audio API, with no audio files: mechanical keyboard clicks for typing, crisp snaps for guides, and quiet glass-piano notes from the E major pentatonic for boxes, pitched by size and panned to each cursor.

## Privacy and permissions

- Runs only on the tab you click (`activeTab`), unless you turn on autoplay for chosen sites.
- No network requests, no analytics, no remote code. The snapshot lives in that tab's memory only.
- Permissions: `activeTab`, `scripting`, `storage` (just the autoplay setting).

## Limits

- Not on `chrome://` pages, the Web Store or the PDF viewer.
- A visual rebuild, not a clone: animations freeze at the click, and the page's own scripts don't run inside the rebuild.
- Very long pages cap at about 4,000 layers / 40,000 px.

## Why it's interesting for agents

It turns a page into a **structured blueprint** (rects, text, media, masters and duplicates, guides), the same kind of representation an agent needs to understand or generate UI. Compare [[A2UI]], where agents describe UI as data instead of code.

Back to [[Library]].
