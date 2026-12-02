// Live GitHub activity for every Agent Stack repo. By Chaitanya Dhamdhere.
// GET /api/activity            -> summary for all tools (latest mirror run + upstream stats)
// GET /api/activity?slug=mem0  -> detail for one tool (runs, steps, commits, release, roadmap)
// Optional env GITHUB_TOKEN (read-only, public repos) raises the GitHub rate limit.
import { tools, OWNER } from '../data/tools.mjs';

let limited = false;
async function gh(path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'agent-stack', 'X-GitHub-Api-Version': '2022-11-28' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (r.status === 403 || r.status === 429) limited = true;
  return r.ok ? r.json() : null;
}
const run = (r) => r && { title: r.display_title, status: r.status, conclusion: r.conclusion, created: r.created_at, url: r.html_url, id: r.id };
const json = (body) => new Response(JSON.stringify(body), {
  headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=900, stale-while-revalidate=3600' },
});

export async function GET(request) {
  limited = false;
  const slug = new URL(request.url).searchParams.get('slug');

  if (slug) {
    const t = tools.find((x) => x.slug === slug);
    if (!t) return new Response('unknown tool', { status: 404 });
    const [runs, repo, commits, release, roadmap] = await Promise.all([
      gh(`/repos/${OWNER}/${t.repo}/actions/runs?per_page=5`),
      gh(`/repos/${t.upstream}`),
      gh(`/repos/${t.upstream}/commits?per_page=6`),
      gh(`/repos/${t.upstream}/releases/latest`),
      gh(`/repos/${t.upstream}/contents/ROADMAP.md`),
    ]);
    const latest = runs?.workflow_runs?.[0];
    const jobs = latest ? await gh(`/repos/${OWNER}/${t.repo}/actions/runs/${latest.id}/jobs`) : null;
    return json({
      generatedAt: new Date().toISOString(), limited,
      runs: (runs?.workflow_runs || []).map(run),
      jobs: (jobs?.jobs || []).map((j) => ({ name: j.name, status: j.status, conclusion: j.conclusion, steps: (j.steps || []).map((s) => ({ name: s.name, status: s.status, conclusion: s.conclusion })) })),
      upstream: repo && { stars: repo.stargazers_count, issues: repo.open_issues_count, pushed: repo.pushed_at, topics: repo.topics },
      commits: (commits || []).map((c) => ({ sha: c.sha.slice(0, 7), message: c.commit.message.split('\n')[0].slice(0, 110), date: c.commit.author?.date, url: c.html_url })),
      release: release && { name: release.name || release.tag_name, body: (release.body || '').slice(0, 2500), date: release.published_at, url: release.html_url },
      roadmap: roadmap?.html_url || null,
    });
  }

  const rows = await Promise.all(tools.map(async (t) => {
    const [runs, repo] = await Promise.all([
      gh(`/repos/${OWNER}/${t.repo}/actions/runs?per_page=1`),
      gh(`/repos/${t.upstream}`),
    ]);
    return [t.slug, {
      run: run(runs?.workflow_runs?.[0]),
      upstream: repo && { stars: repo.stargazers_count, issues: repo.open_issues_count, pushed: repo.pushed_at },
    }];
  }));
  return json({ generatedAt: new Date().toISOString(), limited, tools: Object.fromEntries(rows) });
}
