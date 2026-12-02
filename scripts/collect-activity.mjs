#!/usr/bin/env node
// Collects live GitHub activity for every tool into activity.json.
// Runs in GitHub Actions every 30 minutes with the built-in token. By Chaitanya Dhamdhere.
import fs from 'node:fs';
import { tools } from '../data/tools.mjs';

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'agent-stack', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const gh = async (p) => { const r = await fetch(`https://api.github.com${p}`, { headers }); return r.ok ? r.json() : null; };

const out = { generatedAt: new Date().toISOString(), tools: {} };
for (const t of tools) {
  if (t.gist) {
    const g = await gh(`/gists/${t.upstream.split('/')[1]}`);
    out.tools[t.slug] = { upstream: g && { stars: null, issues: null, pushed: g.updated_at, release: null }, commits: [], release: null, roadmap: null, gist: true };
    console.log(`${t.slug}: gist=${g ? 'ok' : '-'}`);
    continue;
  }
  const [repo, commits, release, roadmap] = await Promise.all([
    gh(`/repos/${t.upstream}`),
    gh(`/repos/${t.upstream}/commits?per_page=6`),
    gh(`/repos/${t.upstream}/releases/latest`),
    gh(`/repos/${t.upstream}/contents/ROADMAP.md`),
  ]);
  out.tools[t.slug] = {
    upstream: repo && { stars: repo.stargazers_count, issues: repo.open_issues_count, pushed: repo.pushed_at, topics: repo.topics, release: release?.tag_name || null },
    commits: (commits || []).map((c) => ({ sha: c.sha.slice(0, 7), message: c.commit.message.split('\n')[0].slice(0, 110), date: c.commit.author?.date, url: c.html_url })),
    release: release && { name: release.name || release.tag_name, body: (release.body || '').slice(0, 2500), date: release.published_at, url: release.html_url },
    roadmap: roadmap?.html_url || null,
  };
  console.log(`${t.slug}: upstream=${repo ? 'ok' : '-'}`);
}
fs.writeFileSync(process.argv[2] || 'activity.json', JSON.stringify(out));
