#!/usr/bin/env node
// Renders the Obsidian vault to a static site in public/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { tools, layers, starterPack, myProjects, links, OWNER, AUTHOR } from '../data/tools.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vault = path.join(root, 'vault');
const out = path.join(root, 'public');

const slugify = (s) => s.toLowerCase().replace(/[()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ── collect notes ──
function walk(dir, rel = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.')) return [];
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p, path.join(rel, e.name));
    return e.name.endsWith('.md') ? [{ file: p, folder: rel }] : [];
  });
}
const notes = walk(vault).map(({ file, folder }) => {
  let raw = fs.readFileSync(file, 'utf8');
  let meta = {};
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    raw = raw.slice(fm[0].length);
    for (const line of fm[1].split('\n')) {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m) meta[m[1]] = m[2].startsWith('[') ? m[2].slice(1, -1).split(',').map((x) => x.trim()) : m[2];
    }
  }
  const title = path.basename(file, '.md');
  const slug = title === 'Home' ? 'index' : slugify(title);
  return { title, slug, folder, meta, raw, links: new Set() };
});
const byTitle = new Map(notes.map((n) => [n.title.toLowerCase(), n]));
const hrefOf = (n) => (n.slug === 'index' ? '/' : `/${n.slug}`);
const toolByName = Object.fromEntries(tools.map((t) => [t.name, t]));

// ── markdown with wikilinks + callouts ──
function makeMarked(current) {
  const m = new Marked({ gfm: true });
  m.use({
    extensions: [{
      name: 'wikilink', level: 'inline',
      start: (src) => src.indexOf('[['),
      tokenizer(src) {
        const r = /^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/.exec(src);
        if (r) return { type: 'wikilink', raw: r[0], target: r[1].trim(), alias: (r[2] || r[1]).trim() };
      },
      renderer(tok) {
        const n = byTitle.get(tok.target.toLowerCase());
        if (!n) return `<span class="wl unresolved">${esc(tok.alias)}</span>`;
        current.links.add(n.title);
        const t = toolByName[n.title];
        return `<a class="wl" href="${hrefOf(n)}"${t ? ` data-layer="${t.layer}"` : ''}>${esc(tok.alias)}</a>`;
      },
    }],
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text.replace(/<[^>]+>/g, ''));
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      blockquote({ tokens }) {
        const html = this.parser.parse(tokens);
        const c = html.match(/^<p>\[!(\w+)\]\s*([^\n<]*)/);
        if (c) {
          const body = html.replace(/^<p>\[!\w+\]\s*[^\n<]*\n?/, '<p>');
          return `<div class="callout callout-${c[1]}"><div class="callout-title">${c[2] || c[1]}</div>${body}</div>`;
        }
        return `<blockquote>${html}</blockquote>`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const ext = /^https?:/.test(href);
        return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
      },
    },
  });
  return m;
}

for (const n of notes) {
  n.html = makeMarked(n).parse(n.raw);
  n.outline = [...n.html.matchAll(/<h([23]) id="([^"]+)">(.*?)<\/h\1>/g)].map((x) => ({ level: +x[1], id: x[2], text: x[3].replace(/<[^>]+>/g, '') }));
  // first heading is the page title; drop it from the body (rendered in the header)
  n.html = n.html.replace(/^<h1[^>]*>.*?<\/h1>\n?/, '');
}
for (const n of notes) n.backlinks = notes.filter((o) => o !== n && o.links.has(n.title)).map((o) => o.title);

// ── sidebar tree ──
const order = ['', 'Swarm', 'Second Brain', 'Grok Bot Team', 'Library', 'Layers', 'Tools'];
const swarmOrder = ['What is an agent swarm', 'The six layers', 'Build your swarm', 'Starter pack', 'Connections', 'Swarm architecture', 'Swarm strategies', 'Live activity', 'Safety rules'];
const layerOrder = layers.map((l) => l.name);
const brainOrder = ['Second brain overview', 'Set up your second brain', 'The three wiki bots', 'AGENTS.md template'];
const grokOrder = ['Grok Bot team overview', 'Step 1 · Safety net', 'Step 2 · Team Builder', 'Chief', 'Researcher', 'Money Hunter', 'Ghostwriter', 'Market Watcher', 'Librarian', 'Shared team vault', 'Bot handoffs', 'Weekly schedule and cost', 'Your first 24 hours', 'Mistakes to avoid', 'Grok Bot links'];
function tree(active) {
  const groups = order.map((folder) => {
    let items = notes.filter((n) => n.folder === folder);
    if (folder === '') items.sort((a, b) => (a.title === 'Home' ? -1 : b.title === 'Home' ? 1 : a.title.localeCompare(b.title)));
    if (folder === 'Swarm') items.sort((a, b) => swarmOrder.indexOf(a.title) - swarmOrder.indexOf(b.title));
    if (folder === 'Second Brain') items.sort((a, b) => brainOrder.indexOf(a.title) - brainOrder.indexOf(b.title));
    if (folder === 'Grok Bot Team') items.sort((a, b) => grokOrder.indexOf(a.title) - grokOrder.indexOf(b.title));
    if (folder === 'Layers') items.sort((a, b) => layerOrder.indexOf(a.title) - layerOrder.indexOf(b.title));
    if (folder === 'Tools') items.sort((a, b) => layerOrder.indexOf(layers.find((l) => l.id === toolByName[a.title].layer).name) - layerOrder.indexOf(layers.find((l) => l.id === toolByName[b.title].layer).name) || a.title.localeCompare(b.title));
    const li = items.map((n) => {
      const t = toolByName[n.title];
      return `<li><a href="${hrefOf(n)}" class="${n === active ? 'active' : ''}">${t ? `<i class="dot" data-layer="${t.layer}"></i>` : ''}${esc(n.title)}</a></li>`;
    }).join('');
    if (!folder) return `<ul class="tree-root">${li}</ul>`;
    const open = active.folder === folder || ['', 'Swarm', 'Layers'].includes(folder) ? ' open' : '';
    return `<details${open}><summary>${folder}</summary><ul>${li}</ul></details>`;
  });
  return groups.join('');
}

// ── page template ──
const css = fs.readFileSync(path.join(root, 'site', 'style.css'), 'utf8');
function page(n) {
  const t = toolByName[n.title];
  const crumbs = n.folder ? `<span>${n.folder}</span><span class="sep">/</span>` : '';
  const desc = t ? t.tagline : (n.raw.split('\n').find((l) => l && !l.startsWith('#') && !l.startsWith('<') && !l.startsWith('-')) || 'Agent Stack by Chaitanya Dhamdhere').replace(/\[\[|\]\]|\*\*/g, '').slice(0, 160);
  const props = t ? `<div class="props">
      <span><b>layer</b> ${layers.find((l) => l.id === t.layer).name}</span>
      <span><b>license</b> ${esc(t.license)}</span>
      <span><b>official</b> <a href="${t.url || `https://github.com/${t.upstream}`}" target="_blank" rel="noopener">${t.gist ? 'gist · ' + t.org : t.upstream}</a></span>
    </div>` : (n.meta.tags ? `<div class="props">${n.meta.tags.map((x) => `<span class="tag">#${esc(x)}</span>`).join('')}</div>` : '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(n.title === 'Home' ? 'Agent Stack — Chaitanya Dhamdhere' : `${n.title} · Agent Stack`)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${AUTHOR}">
<meta property="og:title" content="${esc(n.title === 'Home' ? 'Agent Stack' : n.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#161616">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${css}</style>
</head>
<body data-slug="${n.slug}" data-title="${esc(n.title)}">
<a class="skip" href="#content">Skip to content</a>
<div class="app">
  <aside class="left" id="left">
    <div class="vault">
      <a href="/" class="vault-name">Agent Stack</a>
      <span class="vault-by">by ${AUTHOR}</span>
    </div>
    <button class="search" type="button" data-open-switcher><span>Search notes</span><kbd>⌘K</kbd></button>
    <nav class="tree" aria-label="Notes">${tree(n)}</nav>
    <div class="left-foot"><a href="https://github.com/${OWNER}" target="_blank" rel="noopener">@${OWNER}</a></div>
  </aside>
  <main class="center" id="content">
    <header class="bar">
      <button class="menu" type="button" aria-label="Open notes" aria-expanded="false" data-toggle-left>☰</button>
      <div class="crumbs">${crumbs}<span class="cur">${esc(n.title)}</span></div>
      <button class="icon" type="button" aria-label="Search" data-open-switcher>⌘K</button>
    </header>
    <article class="note">
      <h1 class="title">${esc(n.title === 'Home' ? 'Agent Stack' : n.title)}</h1>
      ${props}
      ${n.html}
    </article>
  </main>
  <aside class="right" aria-label="Note info">
    ${n.outline.length ? `<section><h4>Outline</h4><ul class="outline">${n.outline.map((o) => `<li class="l${o.level}"><a href="#${o.id}">${esc(o.text)}</a></li>`).join('')}</ul></section>` : ''}
    <section><h4>Local graph</h4><canvas class="local-graph" width="260" height="200" aria-label="Notes linked to this one"></canvas></section>
    <section><h4>Backlinks <span class="count">${n.backlinks.length}</span></h4><ul class="backlinks">${n.backlinks.map((b) => `<li><a href="${hrefOf(byTitle.get(b.toLowerCase()))}">${esc(b)}</a></li>`).join('') || '<li class="muted">No backlinks</li>'}</ul></section>
  </aside>
</div>
<div class="switcher" hidden role="dialog" aria-label="Quick switcher">
  <div class="switcher-box">
    <input type="text" placeholder="Find a note…" aria-label="Find a note" autocomplete="off">
    <ul></ul>
  </div>
</div>
<script src="/app.js" defer></script>
</body>
</html>`;
}

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.html')) fs.rmSync(path.join(out, f));
for (const n of notes) fs.writeFileSync(path.join(out, `${n.slug}.html`), page(n));
fs.copyFileSync(path.join(root, 'site', 'app.js'), path.join(out, 'app.js'));
fs.copyFileSync(path.join(root, 'site', 'favicon.svg'), path.join(out, 'favicon.svg'));
fs.cpSync(path.join(root, 'site', 'fx'), path.join(out, 'fx'), { recursive: true });

const data = {
  owner: OWNER, author: AUTHOR,
  layers, starterPack, myProjects, links,
  tested: JSON.parse(fs.readFileSync(path.join(root, 'data', 'tested.json'), 'utf8')),
  installs: Object.fromEntries(tools.map((t) => [t.slug, /^(#|Obsidian|Install )/.test(t.install) ? `# ${t.name}: ${t.install.replace(/^#\s*/, '')}` : t.install])),
  tools: tools.map(({ slug, upstream, url, name, org, layer, license, short, tagline, check, docs, starter }) => ({ slug, upstream, url: url || `https://github.com/${upstream}`, name, org, layer, license, short, tagline, check: check ? check.cmd : null, docs, starter: !!starter || starterPack.includes(slug), href: '/' + slugify(name) })),
  notes: notes.map((n) => ({ title: n.title, href: hrefOf(n), folder: n.folder, layer: toolByName[n.title]?.layer || (n.folder === 'Layers' ? layers.find((l) => l.name === n.title)?.id : null), links: [...n.links] })),
};
fs.writeFileSync(path.join(out, 'data.json'), JSON.stringify(data));
console.log(`built ${notes.length} pages → public/`);
