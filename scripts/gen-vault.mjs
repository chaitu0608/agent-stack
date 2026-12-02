#!/usr/bin/env node
// Generates one Obsidian note per tool into vault/Tools from data/tools.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tools, layers, OWNER, AUTHOR, starterPack } from '../data/tools.mjs';
const tested = JSON.parse(fs.readFileSync(new URL('../data/tested.json', import.meta.url), 'utf8'));

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'vault', 'Tools');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const byslug = Object.fromEntries(tools.map((t) => [t.slug, t]));

for (const t of tools) {
  const layer = layers.find((l) => l.id === t.layer);
  const note = `---
tags: [tool, ${t.layer}${t.starter || starterPack.includes(t.slug) ? ', starter' : ''}]
layer: ${layer.name}
upstream: ${t.upstream}
license: ${t.license}
---

# ${t.name}

${t.tagline}

Layer: [[${layer.name}]] · Official: [${t.gist ? 'gist' : t.upstream}](${t.url || `https://github.com/${t.upstream}`}) by ${t.org} · ${t.license}

## What it is

${t.what}

## Its job in the swarm

${t.role}

## Install

\`\`\`bash
${t.install}
\`\`\`

## Quick start

\`\`\`${t.lang}
${t.quickstart}
\`\`\`

${tested[t.slug] ? `## Tested\n\n> [!success] ${tested[t.slug].overall}\n> ${tested[t.slug].summary} Tested on macOS (Apple Silicon), ${tested[t.slug].date}.\n\n` : ''}## Wiring it in

${t.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Works with

${t.pairs.map((p) => `- [[${byslug[p].name}]] — ${byslug[p].tagline}`).join('\n')}

## Live

<div data-widget="repo" data-slug="${t.slug}"></div>

## Docs

- Official: ${t.docs}
- Claude Code skill: \`agentstack-${t.slug}\`
`;
  fs.writeFileSync(path.join(out, `${t.name}.md`), note);
}

// Layer notes
const lout = path.join(root, 'vault', 'Layers');
fs.rmSync(lout, { recursive: true, force: true });
fs.mkdirSync(lout, { recursive: true });
for (const l of layers) {
  const members = tools.filter((t) => t.layer === l.id);
  fs.writeFileSync(path.join(lout, `${l.name}.md`), `---
tags: [layer]
---

# ${l.name}

${l.blurb}

${members.map((t) => `- [[${t.name}]] — ${t.tagline}`).join('\n')}

Back to [[The six layers]] · [[Swarm architecture]]
`);
}
console.log(`vault: ${tools.length} tool notes, ${layers.length} layer notes (curated by ${AUTHOR})`);
