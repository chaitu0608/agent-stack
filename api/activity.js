// Live GitHub activity for every Agent Stack repo. By Chaitanya Dhamdhere.
// Reads activity.json that the "Collect activity" workflow publishes every 30 minutes
// to the activity-data branch; falls back to the GitHub API if it is missing.
//   GET /api/activity            -> summary for all tools
//   GET /api/activity?slug=mem0  -> detail for one tool
import { tools, OWNER } from '../data/tools.mjs';

const RAW = `https://raw.githubusercontent.com/${OWNER}/agent-stack/activity-data/activity.json`;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=300, stale-while-revalidate=1800' },
});

async function live() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'agent-stack' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const gh = async (p) => { const r = await fetch(`https://api.github.com${p}`, { headers }); return r.ok ? r.json() : null; };
  const rows = await Promise.all(tools.map(async (t) => {
    const [runs, repo] = await Promise.all([gh(`/repos/${OWNER}/${t.repo}/actions/runs?per_page=1`), gh(`/repos/${t.upstream}`)]);
    const r = runs?.workflow_runs?.[0];
    return [t.slug, {
      run: r && { title: r.display_title, status: r.status, conclusion: r.conclusion, created: r.created_at, url: r.html_url },
      upstream: repo && { stars: repo.stargazers_count, issues: repo.open_issues_count, pushed: repo.pushed_at },
    }];
  }));
  return { generatedAt: new Date().toISOString(), limited: true, tools: Object.fromEntries(rows) };
}

export async function GET(request) {
  const slug = new URL(request.url).searchParams.get('slug');
  let data = null;
  try { const r = await fetch(RAW, { cache: 'no-store' }); if (r.ok) data = await r.json(); } catch {}
  if (!data) data = await live();
  if (!slug) {
    const tools_ = Object.fromEntries(Object.entries(data.tools).map(([k, v]) => [k, { run: v.run, upstream: v.upstream }]));
    return json({ generatedAt: data.generatedAt, limited: !!data.limited, tools: tools_ });
  }
  const d = data.tools[slug];
  return d ? json({ generatedAt: data.generatedAt, ...d }) : json({ error: 'unknown tool' }, 404);
}
