#!/usr/bin/env node
// agent-stack doctor — checks which Agent Stack tools work on this machine.
// By Chaitanya Dhamdhere. https://github.com/chaitu0608/agent-stack
//
//   npx github:chaitu0608/agent-stack doctor           print a table
//   npx github:chaitu0608/agent-stack doctor --json    print JSON (save as status.json)
//   npx github:chaitu0608/agent-stack doctor --serve   serve status on http://127.0.0.1:7777 for the site
//   npx github:chaitu0608/agent-stack skills           install the Claude Code skills into ~/.claude/skills
import { exec } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tools } from '../data/tools.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const [cmd = 'doctor', ...flags] = process.argv.slice(2);
const has = (f) => flags.includes(f);
const PORT = Number(process.env.AGENT_STACK_PORT || 7777);
const ALLOWED = [/^https:\/\/agent-stack[\w-]*\.vercel\.app$/, /^https:\/\/chaitanya-agent-stack[\w-]*\.vercel\.app$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
if (process.env.AGENT_STACK_ORIGIN) ALLOWED.push(new RegExp(`^${process.env.AGENT_STACK_ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
const KEYS = ['GEMINI_API_KEY', 'GOOGLE_API_KEY', 'ANTHROPIC_API_KEY', 'OPENAI_API_KEY', 'LANGFUSE_PUBLIC_KEY', 'GITHUB_PERSONAL_ACCESS_TOKEN'];

const sh = (c) => new Promise((resolve) => {
  exec(c, { timeout: 15000, env: { ...process.env, NO_COLOR: '1' } }, (err, stdout, stderr) =>
    resolve({ ok: !err, out: String(stdout || stderr || '').trim() }));
});
const firstLine = (s) => (s.split('\n').find((l) => /\d/.test(l)) || s.split('\n')[0] || '').trim().slice(0, 60);

async function check() {
  const skillsDir = path.join(os.homedir(), '.claude', 'skills');
  let geminiExt = null;
  const result = {};
  await Promise.all(tools.map(async (t) => {
    const skill = fs.existsSync(path.join(skillsDir, `agentstack-${t.slug}`, 'SKILL.md'));
    if (!t.check) { result[t.slug] = { ok: false, library: true, label: t.checkLabel || 'in-app library', skill }; return; }
    const c = t.check;
    if (c.kind === 'gemini-ext') {
      geminiExt ??= sh('gemini extensions list');
      const r = await geminiExt;
      result[t.slug] = { ok: r.ok && r.out.toLowerCase().includes(c.match), version: r.ok ? 'gemini extension' : '', skill };
      return;
    }
    const r = await sh(c.cmd);
    result[t.slug] = { ok: r.ok, version: r.ok ? (c.kind === 'py' ? 'python package' : c.kind === 'docker' ? 'docker image' : c.kind === 'plugin' ? 'plugin installed' : firstLine(r.out)) : '', optional: !r.ok && c.kind === 'npm-global', skill };
  }));
  return {
    generatedAt: new Date().toISOString(),
    platform: `${os.platform()} ${os.arch()}`,
    node: process.version,
    keys: Object.fromEntries(KEYS.map((k) => [k, Boolean(process.env[k])])),
    tools: result,
  };
}

function table(s) {
  const pad = (x, n) => String(x).padEnd(n);
  const mark = (r) => (r.ok ? '\x1b[32m●\x1b[0m working' : r.library ? `\x1b[90m○\x1b[0m ${r.label}` : r.optional ? '\x1b[33m●\x1b[0m optional' : '\x1b[31m●\x1b[0m missing');
  console.log(`\n  Agent Stack doctor · ${s.platform} · node ${s.node}\n`);
  for (const t of tools) {
    const r = s.tools[t.slug];
    console.log(`  ${pad(t.name, 30)} ${pad(mark(r), 22)} ${pad(r.version || '', 28)} skill ${r.skill ? 'yes' : 'no'}`);
  }
  const ok = tools.filter((t) => s.tools[t.slug].ok).length;
  console.log(`\n  ${ok}/${tools.length} working · keys set: ${KEYS.filter((k) => s.keys[k]).join(', ') || 'none'}\n`);
}

async function serve() {
  let last = null, at = 0;
  const server = http.createServer(async (req, res) => {
    const origin = req.headers.origin || '';
    if (origin && ALLOWED.some((r) => r.test(origin))) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Private-Network', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET');
    } else if (origin) { res.writeHead(403).end(); return; }
    if (req.method === 'OPTIONS') { res.writeHead(204).end(); return; }
    if (req.url !== '/status') { res.writeHead(404).end(); return; }
    if (!last || Date.now() - at > 30000) { last = await check(); at = Date.now(); }
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(last));
  });
  server.listen(PORT, '127.0.0.1', async () => {
    table(await check());
    console.log(`  Serving status on http://127.0.0.1:${PORT}/status for the Agent Stack site. Ctrl+C to stop.\n`);
  });
}

function installSkills() {
  const src = path.join(here, '..', 'skills');
  const dst = path.join(os.homedir(), '.claude', 'skills');
  for (const d of fs.readdirSync(src)) {
    fs.mkdirSync(path.join(dst, `agentstack-${d}`), { recursive: true });
    fs.copyFileSync(path.join(src, d, 'SKILL.md'), path.join(dst, `agentstack-${d}`, 'SKILL.md'));
  }
  console.log(`Installed ${fs.readdirSync(src).length} skills into ${dst} (agentstack-*). Restart Claude Code to load them.`);
}

if (cmd === 'doctor') {
  if (has('--serve')) serve();
  else { const s = await check(); has('--json') ? console.log(JSON.stringify(s, null, 2)) : table(s); }
} else if (cmd === 'skills') installSkills();
else console.log('usage: agent-stack doctor [--json|--serve] | agent-stack skills');
