// Agent Stack — client. By Chaitanya Dhamdhere.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ago = (d) => {
    if (!d) return '';
    const s = (Date.now() - new Date(d)) / 1000;
    for (const [n, u] of [[31536000, 'y'], [2592000, 'mo'], [86400, 'd'], [3600, 'h'], [60, 'm']]) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
    return 'just now';
  };
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const LAYER_VARS = { brains: '--brains', memory: '--memory', eyes: '--eyes', faces: '--faces', hands: '--hands', guards: '--guards', brain: '--brain' };
  const DOCTOR = 'http://127.0.0.1:7777/status';

  let DATA;
  const dataP = fetch('/data.json').then((r) => r.json()).then((d) => (DATA = d));

  // ── chrome: menu, copy buttons, switcher ──
  const left = $('#left');
  $$('[data-toggle-left]').forEach((b) => b.addEventListener('click', () => {
    const open = left.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', (e) => {
    if (left.classList.contains('open') && !left.contains(e.target) && !e.target.closest('[data-toggle-left]')) left.classList.remove('open');
  });
  function addCopy(root = document) {
    $$('pre', root).forEach((pre) => {
      if ($('.copy', pre)) return;
      const b = document.createElement('button');
      b.className = 'copy'; b.type = 'button'; b.textContent = 'copy';
      b.addEventListener('click', () => { navigator.clipboard.writeText($('code', pre)?.innerText ?? pre.innerText); b.textContent = 'copied'; setTimeout(() => (b.textContent = 'copy'), 1200); });
      pre.appendChild(b);
    });
  }
  addCopy();

  const sw = $('.switcher'), swIn = $('input', sw), swList = $('ul', sw);
  let sel = 0, hits = [];
  const openSw = async () => { await dataP; sw.hidden = false; swIn.value = ''; render(''); swIn.focus(); };
  const closeSw = () => { sw.hidden = true; };
  function score(q, t) {
    q = q.toLowerCase(); t = t.toLowerCase();
    if (!q) return 1;
    if (t.includes(q)) return 100 - t.indexOf(q);
    let i = 0; for (const c of t) if (c === q[i]) i++;
    return i === q.length ? 10 : 0;
  }
  function render(q) {
    hits = DATA.notes.map((n) => ({ n, s: score(q, n.title) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 12).map((x) => x.n);
    sel = 0;
    swList.innerHTML = hits.map((n, i) => `<li class="${i === 0 ? 'sel' : ''}"><a href="${n.href}">${n.layer ? `<i class="dot" data-layer="${n.layer}"></i>` : ''}${esc(n.title)}<small>${esc(n.folder)}</small></a></li>`).join('');
  }
  swIn.addEventListener('input', () => render(swIn.value));
  swIn.addEventListener('keydown', (e) => {
    const items = $$('li', swList);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[sel]?.classList.remove('sel');
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[sel]?.classList.add('sel'); items[sel]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && hits[sel]) location.href = hits[sel].href;
  });
  sw.addEventListener('click', (e) => { if (e.target === sw) closeSw(); });
  $$('[data-open-switcher]').forEach((b) => b.addEventListener('click', openSw));
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); sw.hidden ? openSw() : closeSw(); }
    if (e.key === 'Escape' && !sw.hidden) closeSw();
  });

  // ── data sources ──
  const cache = {};
  async function activity(slug) {
    const key = slug || '_all';
    if (!cache[key]) cache[key] = fetch(`/api/activity${slug ? `?slug=${encodeURIComponent(slug)}` : ''}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    return cache[key];
  }
  async function doctor() {
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 1500);
      const r = await fetch(DOCTOR, { signal: ctl.signal });
      const j = await r.json(); j.source = 'live';
      localStorage.setItem('agentstack-doctor', JSON.stringify(j));
      return j;
    } catch {
      const saved = localStorage.getItem('agentstack-doctor');
      if (saved) { const j = JSON.parse(saved); j.source = 'saved'; return j; }
      return null;
    }
  }
  function localStatus(doc, t) {
    if (!doc) return { cls: '', text: 'not checked' };
    const r = doc.tools?.[t.slug];
    if (!r) return { cls: '', text: 'n/a' };
    if (r.library) return { cls: '', text: r.label || 'in-app library' };
    if (r.ok) return { cls: 'ok', text: r.version ? r.version.slice(0, 22) : 'working' };
    if (r.optional) return { cls: 'warn', text: 'optional' };
    return { cls: 'bad', text: 'missing' };
  }
  const st = (s) => `<span class="status ${s.cls}">${esc(s.text)}</span>`;
  const toolLink = (t) => `<a href="${t.href}"><i class="dot" data-layer="${t.layer}" style="display:inline-block;margin-right:7px"></i>${esc(t.name)}</a>`;

  // ── widgets ──
  const widgets = {
    async overview(el) {
      await dataP;
      const counts = Object.fromEntries(DATA.layers.map((l) => [l.id, DATA.tools.filter((t) => t.layer === l.id).length]));
      el.innerHTML = `<div class="stats">
        <div class="stat"><b>${DATA.tools.length}</b><span>tools explained</span></div>
        <div class="stat"><b>${DATA.layers.filter((l) => !l.extra).length}</b><span>swarm layers</span></div>
        <div class="stat"><b>${DATA.tools.length + 2}</b><span>Claude Code skills</span></div>
        <div class="stat"><b data-live-pass>–</b><span>shipped this week</span></div>
      </div>
      <div class="grid">${DATA.layers.map((l) => `<a class="card" href="/${l.name.toLowerCase()}"><h5><i class="dot" data-layer="${l.id}"></i>${l.name}<span style="margin-left:auto;color:var(--faint);font-weight:400">${counts[l.id]}</span></h5><p>${esc(l.blurb)}</p></a>`).join('')}</div>`;
      activity().then((a) => {
        const pass = Object.values(a.tools).filter((x) => x.upstream?.pushed && Date.now() - new Date(x.upstream.pushed) < 7 * 864e5).length;
        $('[data-live-pass]', el).textContent = `${pass}/${DATA.tools.length}`;
      }).catch(() => ($('[data-live-pass]', el).textContent = '—'));
    },

    async starter(el) {
      await dataP;
      const doc = await doctor();
      el.innerHTML = `<div class="grid">${DATA.starterPack.map((s, i) => {
        const t = DATA.tools.find((x) => x.slug === s);
        return `<a class="card" href="${t.href}"><h5><span style="color:var(--faint);font-weight:400">${i + 1}</span>${esc(t.name)}</h5><p>${esc(t.tagline)}</p><div class="meta">${st(localStatus(doc, t))}</div></a>`;
      }).join('')}</div>
      <p class="w-note">${doc ? `Local status from the doctor (${doc.source}, ${ago(doc.generatedAt)}).` : 'Run the doctor to see which of these are installed — see <a href="/connections">Connections</a>.'}</p>`;
    },

    async connections(el) {
      await dataP;
      el.innerHTML = `<div class="toolbar">
          <button class="btn" type="button" data-recheck>Check again</button>
          <span data-doc-state>Looking for the doctor on 127.0.0.1:7777…</span>
        </div>
        <table class="row-table"><thead><tr><th>Tool</th><th>On this machine</th><th>Skill</th><th>Latest release</th><th>Project activity</th></tr></thead><tbody></tbody></table>
        <div class="drop" data-drop>Or drop a <code>status.json</code> from <code>agent-stack doctor --json</code> here.</div>`;
      const tbody = $('tbody', el);
      let doc = null, act = null;
      const draw = () => {
        tbody.innerHTML = DATA.tools.map((t) => {
          const a = act?.tools?.[t.slug];
          const skill = doc ? (doc.tools?.[t.slug]?.skill ? { cls: 'ok', text: 'installed' } : { cls: 'warn', text: 'not installed' }) : { cls: '', text: '–' };
          return `<tr><td>${toolLink(t)}</td><td>${st(localStatus(doc, t))}</td><td>${st(skill)}</td>
            <td><span class="status">${act ? esc(a?.upstream?.release || '–') : 'loading'}</span></td>
            <td><span class="status">${a?.upstream ? `★ ${Number(a.upstream.stars).toLocaleString()} · ${ago(a.upstream.pushed)}` : '–'}</span></td></tr>`;
        }).join('');
        const state = $('[data-doc-state]', el);
        if (!doc) state.innerHTML = 'Doctor not running. Start it with <code>npx github:chaitu0608/agent-stack doctor --serve</code>';
        else {
          const ok = DATA.tools.filter((t) => doc.tools?.[t.slug]?.ok).length;
          const keys = Object.entries(doc.keys || {}).filter(([, v]) => v).map(([k]) => k.replace(/_API_KEY|_PUBLIC_KEY|_PERSONAL_ACCESS_TOKEN/, '')).join(', ') || 'none';
          state.innerHTML = `<span class="status ${doc.source === 'live' ? 'ok' : 'warn'}">${doc.source === 'live' ? 'doctor connected' : 'saved result'}</span> ${ok}/${DATA.tools.length} tools working · keys set: ${esc(keys)} · checked ${ago(doc.generatedAt)}`;
        }
      };
      const load = async () => { doc = await doctor(); draw(); };
      $('[data-recheck]', el).addEventListener('click', load);
      activity().then((a) => { act = a; draw(); }).catch(() => { act = { tools: {} }; draw(); });
      await load();
      const drop = $('[data-drop]', el);
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
      drop.addEventListener('dragleave', () => drop.classList.remove('over'));
      drop.addEventListener('drop', async (e) => {
        e.preventDefault(); drop.classList.remove('over');
        try { doc = JSON.parse(await e.dataTransfer.files[0].text()); doc.source = 'file'; localStorage.setItem('agentstack-doctor', JSON.stringify(doc)); draw(); }
        catch { drop.textContent = 'That file is not a doctor status.json.'; }
      });
    },

    async activity(el) {
      await dataP;
      el.innerHTML = '<p class="w-note">Loading live data from GitHub…</p>';
      try {
        const a = await activity();
        el.innerHTML = `<table class="row-table"><thead><tr><th>Tool</th><th>Last commit</th><th>Open issues</th><th>Stars</th><th>Latest release</th></tr></thead><tbody>${DATA.tools.map((t) => {
          const x = a.tools[t.slug] || {};
          return `<tr><td>${toolLink(t)}</td>
            <td>${x.upstream ? st({ cls: Date.now() - new Date(x.upstream.pushed) < 7 * 864e5 ? 'ok' : '', text: ago(x.upstream.pushed) }) : '–'}</td>
            <td><span class="status">${x.upstream?.issues != null ? x.upstream.issues.toLocaleString() : '–'}</span></td>
            <td><span class="status">${x.upstream?.stars != null ? `★ ${Number(x.upstream.stars).toLocaleString()}` : '–'}</span></td>
            <td><span class="status">${x.upstream?.release ? esc(x.upstream.release) : '–'}</span></td></tr>`;
        }).join('')}</tbody></table><p class="w-note">Refreshed every 30 minutes · fetched ${ago(a.generatedAt)}${a.limited ? ' · GitHub rate limit reached, some rows may be empty' : ''}</p>`;
      } catch { el.innerHTML = '<p class="w-note">Live data is unavailable right now.</p>'; }
    },

    async repo(el) {
      await dataP;
      const t = DATA.tools.find((x) => x.slug === el.dataset.slug);
      el.innerHTML = '<p class="w-note">Loading live data from GitHub…</p>';
      try {
        const d = await activity(t.slug);
        el.innerHTML = `
          <h3>Recent work · <a href="${t.url}" target="_blank" rel="noopener">${esc(t.upstream.includes('/') && !d.gist ? t.upstream : t.org)}</a></h3>
          ${d.gist ? `<p class="w-note">An idea file (gist), last updated ${ago(d.upstream?.pushed)}.</p>` : ''}
          ${d.upstream && !d.gist ? `<div class="props" style="border:0;padding:0;margin:0 0 10px">
              <span><b>stars</b> ${Number(d.upstream.stars).toLocaleString()}</span><span><b>open issues</b> ${d.upstream.issues}</span>
              <span><b>last push</b> ${ago(d.upstream.pushed)}</span>${d.upstream.topics?.length ? `<span><b>topics</b> ${d.upstream.topics.slice(0, 5).map(esc).join(', ')}</span>` : ''}</div>` : ''}
          ${d.commits?.length ? `<ul class="commits">${d.commits.map((c) => `<li><code>${c.sha}</code><a href="${c.url}" target="_blank" rel="noopener">${esc(c.message)}</a><time style="margin-left:auto">${ago(c.date)}</time></li>`).join('')}</ul>` : ''}
          ${d.release ? `<h3>Latest release · ${esc(d.release.name)}</h3><div class="release">${esc(d.release.body || 'No notes.')}</div>` : ''}
          ${d.roadmap ? `<p><a href="${d.roadmap}" target="_blank" rel="noopener">Upstream roadmap →</a></p>` : ''}`;
      } catch { el.innerHTML = '<p class="w-note">Live data is unavailable right now.</p>'; }
    },

    async projects(el) {
      await dataP;
      el.innerHTML = `<div class="grid">${DATA.myProjects.map((p) => `<a class="card" href="https://github.com/${DATA.owner}/${p.repo}" target="_blank" rel="noopener"><h5>${esc(p.name)}</h5><p>${esc(p.blurb)}</p><div class="meta">${DATA.owner}/${p.repo}</div></a>`).join('')}</div>`;
    },

    async tools(el) {
      await dataP;
      el.innerHTML = `<div class="grid">${DATA.tools.map((t) => `<a class="card" href="${t.href}"><h5><i class="dot" data-layer="${t.layer}"></i>${esc(t.name)}</h5><p>${esc(t.tagline)}</p><div class="meta"><span>${esc(t.org)}</span><span>${esc(t.license)}</span></div></a>`).join('')}</div>`;
    },

    async glance(el) {
      await dataP;
      el.innerHTML = `<div class="toolbar glance-bar">
          <input class="field" type="search" placeholder="Filter tools…" aria-label="Filter tools">
          <div class="chips" role="group" aria-label="Filter by layer">
            <button type="button" class="chip on" data-chip="all">All</button>
            ${DATA.layers.map((l) => `<button type="button" class="chip" data-chip="${l.id}"><i class="dot" data-layer="${l.id}"></i>${esc(l.name)}</button>`).join('')}
          </div>
          <span class="count-out" aria-live="polite"></span>
        </div>
        <div class="glance-body">${DATA.layers.map((l) => `<section data-glance="${l.id}"><h3 class="glance-h"><i class="dot" data-layer="${l.id}"></i>${esc(l.name)}</h3>
        <table class="glance"><tbody>${DATA.tools.filter((t) => t.layer === l.id).map((t) => `<tr data-q="${esc((t.name + ' ' + t.short + ' ' + t.org + ' ' + t.tagline).toLowerCase())}">
          <td><a href="${t.href}">${esc(t.name)}</a></td><td>${esc(t.short)}</td>
          <td class="by" title="${esc(DATA.tested[t.slug]?.overall || '')}">${DATA.tested[t.slug] ? '<span class="tested">✓ tested</span> · ' : ''}${esc(t.org)}</td></tr>`).join('')}</tbody></table></section>`).join('')}</div>`;
      let layer = 'all';
      const input = $('input', el), out = $('.count-out', el);
      const apply = () => {
        const q = input.value.trim().toLowerCase(); let shown = 0;
        $$('section[data-glance]', el).forEach((sec) => {
          let any = 0;
          $$('tr', sec).forEach((tr) => { const ok = (layer === 'all' || sec.dataset.glance === layer) && (!q || tr.dataset.q.includes(q)); tr.hidden = !ok; any += ok; });
          sec.hidden = !any; shown += any;
        });
        out.textContent = `${shown} of ${DATA.tools.length}`;
      };
      input.addEventListener('input', apply);
      $$('.chip', el).forEach((c) => c.addEventListener('click', () => { layer = c.dataset.chip; $$('.chip', el).forEach((x) => x.classList.toggle('on', x === c)); apply(); }));
      apply();
    },

    // ── Swarm Builder ──
    async builder(el) {
      await dataP;
      const goals = [
        { id: 'docs', label: 'Read PDFs, Office files and uploads', tools: ['magika', 'markitdown', 'langextract'] },
        { id: 'web', label: 'Research the web', tools: ['crawl4ai', 'langextract'] },
        { id: 'code', label: 'Write and ship code', tools: ['conductor', 'github-mcp-server', 'gvisor', 'gitleaks'] },
        { id: 'deploy', label: 'Deploy to the cloud', tools: ['cloud-run-mcp', 'gcloud-mcp'] },
        { id: 'office', label: 'Email, docs and calendar', tools: ['workspace'] },
        { id: 'memory', label: 'Remember users and past runs', tools: ['mem0'] },
        { id: 'wiki', label: 'Keep a second-brain wiki', tools: ['llm-wiki', 'obsidian-agent-client', 'obsidian-skills', 'qmd', 'obsidian-clipper'] },
        { id: 'ui', label: 'Show results as real UI', tools: ['a2ui'] },
        { id: 'multi', label: 'Agents talking to other agents', tools: ['a2a-inspector', 'adk-web'] },
        { id: 'safe', label: 'Production safety and cost tracking', tools: ['promptfoo', 'langfuse', 'gitleaks'] },
      ];
      const langs = { ts: { label: 'TypeScript', brain: ['genkit', 'js-genai'] }, py: { label: 'Python', brain: ['genai-processors', 'genkit'] }, go: { label: 'Go', brain: ['genkit'] } };
      const st0 = new URLSearchParams(location.hash.slice(1));
      const state = { goals: new Set((st0.get('g') || 'docs,code,safe').split(',').filter(Boolean)), lang: st0.get('l') || 'ts' };
      el.innerHTML = `<div class="builder">
        <fieldset><legend>1 · What should your swarm do?</legend><div class="opts">${goals.map((g) => `<label class="opt"><input type="checkbox" value="${g.id}"><span>${esc(g.label)}</span></label>`).join('')}</div></fieldset>
        <fieldset><legend>2 · Your main language</legend><div class="opts row">${Object.entries(langs).map(([k, v]) => `<label class="opt"><input type="radio" name="lang" value="${k}"><span>${v.label}</span></label>`).join('')}</div></fieldset>
        <div class="result" aria-live="polite"></div>
      </div>`;
      $$('input[type=checkbox]', el).forEach((c) => { c.checked = state.goals.has(c.value); });
      $$('input[name=lang]', el).forEach((r) => { r.checked = r.value === state.lang; });
      const byslug = Object.fromEntries(DATA.tools.map((t) => [t.slug, t]));
      const render = () => {
        const picked = new Set(langs[state.lang].brain);
        goals.filter((g) => state.goals.has(g.id)).forEach((g) => g.tools.forEach((s) => picked.add(s)));
        picked.add('promptfoo'); picked.add('gitleaks');
        const tools = [...picked].map((s) => byslug[s]).filter(Boolean);
        const why = (s) => goals.filter((g) => state.goals.has(g.id) && g.tools.includes(s)).map((g) => g.label.toLowerCase());
        const install = tools.map((t) => DATA.installs[t.slug]).filter(Boolean);
        location.replace(`#g=${[...state.goals].join(',')}&l=${state.lang}`);
        $('.result', el).innerHTML = `
          <div class="stats"><div class="stat"><b>${tools.length}</b><span>tools</span></div><div class="stat"><b>${new Set(tools.map((t) => t.layer)).size}</b><span>layers covered</span></div>
          <div class="stat"><b>${state.goals.size}</b><span>goals</span></div><div class="stat"><b>${install.length}</b><span>install steps</span></div></div>
          ${DATA.layers.map((l) => { const ts = tools.filter((t) => t.layer === l.id); return ts.length ? `<h3 class="glance-h"><i class="dot" data-layer="${l.id}"></i>${esc(l.name)}</h3><ul class="picks">${ts.map((t) => `<li><a href="${t.href}">${esc(t.name)}</a><span>${esc(why(t.slug)[0] ? 'for ' + why(t.slug).join(', ') : t.layer === 'brains' ? 'your ' + langs[state.lang].label + ' brain' : 'always on: ' + t.short.toLowerCase())}</span></li>`).join('')}</ul>` : ''; }).join('')}
          <h3>Your install script</h3>
          <pre><code>${esc('# Agent Stack — generated by the Swarm Builder\n' + install.join('\n') + '\n\n# then check what works\nnpx github:chaitu0608/agent-stack doctor')}</code></pre>
          <p class="w-note">Share this exact stack: the link in your address bar keeps your choices.</p>`;
        addCopy($('.result', el));
      };
      el.addEventListener('change', (e) => {
        if (e.target.name === 'lang') state.lang = e.target.value;
        else if (e.target.type === 'checkbox') e.target.checked ? state.goals.add(e.target.value) : state.goals.delete(e.target.value);
        render();
      });
      render();
    },

    // ── Grok team planner ──
    async planner(el) {
      const bots = [
        { id: 'Chief', runs: [[1, 7.5], [2, 7.5], [3, 7.5], [4, 7.5], [5, 7.5], [0, 18]] },
        { id: 'Researcher', runs: [[1, 8]] },
        { id: 'Money Hunter', runs: [[0, 18]], sale: 4 },
        { id: 'Ghostwriter', runs: [[5, 16]] },
        { id: 'Market Watcher', runs: [1, 2, 3, 4, 5].flatMap((d) => [[d, 9], [d, 21]]) },
        { id: 'Librarian', runs: [[0, 23], [1, 23], [2, 23], [3, 23], [4, 23], [5, 23], [6, 23], [5, 17]] },
      ];
      const on = new Set(JSON.parse(localStorage.getItem('agentstack-team') || '["Chief","Researcher","Money Hunter"]'));
      let sale = false;
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      el.innerHTML = `<div class="planner">
        <div class="opts row">${bots.map((b) => `<label class="opt"><input type="checkbox" value="${b.id}"${on.has(b.id) ? ' checked' : ''}><span>${b.id}</span></label>`).join('')}
        <label class="opt"><input type="checkbox" data-sale><span>Sale week</span></label></div>
        <div class="stats"><div class="stat"><b data-o="runs"></b><span>runs a week</span></div><div class="stat"><b data-o="bots"></b><span>bots hired</span></div>
        <div class="stat"><b data-o="busy"></b><span>busiest day</span></div><div class="stat"><b data-o="naive"></b><span>if one bot ran every 5 min</span></div></div>
        <div class="heat" role="img" aria-label="Weekly schedule heatmap"></div>
        <ul class="warn"></ul></div>`;
      const draw = () => {
        const grid = days.map(() => Array(24).fill(0)); let runs = 0;
        bots.filter((b) => on.has(b.id)).forEach((b) => {
          b.runs.forEach(([d, h]) => { grid[d][Math.floor(h)]++; runs++; });
          if (sale && b.sale) for (let d = 0; d < 7; d++) { grid[d][9]++; runs++; }
        });
        const per = grid.map((r) => r.reduce((a, b) => a + b, 0));
        $('[data-o=runs]', el).textContent = runs; $('[data-o=bots]', el).textContent = on.size;
        $('[data-o=busy]', el).textContent = runs ? days[per.indexOf(Math.max(...per))] : '–';
        $('[data-o=naive]', el).textContent = '2,016';
        $('.heat', el).innerHTML = `<div></div>${Array.from({ length: 24 }, (_, h) => `<div class="hh">${h % 6 ? '' : h}</div>`).join('')}` +
          days.map((d, i) => `<div class="hd">${d}</div>${grid[i].map((v, h) => `<div class="cell${v ? ' on' : ''}" style="--v:${Math.min(v, 3)}" title="${d} ${h}:00 — ${v} run${v === 1 ? '' : 's'}"></div>`).join('')}`).join('');
        const w = [];
        if (!on.has('Chief')) w.push('No Chief: nobody routes work or sends you the morning brief.');
        if (on.size > 6) w.push('More than six bots: split jobs, not people.');
        if (on.has('Ghostwriter') && !on.has('Researcher')) w.push('Ghostwriter only writes facts from notes. Without Researcher it has little to write from.');
        if (!on.has('Librarian') && on.size >= 4) w.push('Four or more bots and no Librarian: the vault will get messy within weeks.');
        if (sale && !on.has('Money Hunter')) w.push('Sale week is on, but Money Hunter is not hired.');
        $('.warn', el).innerHTML = w.map((x) => `<li>${esc(x)}</li>`).join('') || '<li class="ok">Looks balanced. Remember: press Test on every new routine.</li>';
        localStorage.setItem('agentstack-team', JSON.stringify([...on]));
      };
      el.addEventListener('change', (e) => {
        if (e.target.hasAttribute('data-sale')) sale = e.target.checked;
        else e.target.checked ? on.add(e.target.value) : on.delete(e.target.value);
        draw();
      });
      draw();
    },

    // ── progress checklist (turns the list right after it into checkboxes) ──
    async checklist(el) {
      const list = el.nextElementSibling;
      if (!list || !/^(OL|UL|TABLE)$/.test(list.tagName)) return;
      const key = 'agentstack-check-' + (el.dataset.key || document.body.dataset.slug);
      const done = new Set(JSON.parse(localStorage.getItem(key) || '[]'));
      const items = list.tagName === 'TABLE' ? $$('tbody tr', list) : $$(':scope > li', list);
      el.innerHTML = `<div class="progress"><div class="bar"><i></i></div><span></span><button type="button" class="btn small" data-reset>Reset</button></div>`;
      const upd = () => {
        const n = items.filter((_, i) => done.has(i)).length;
        $('.bar i', el).style.width = `${(n / items.length) * 100}%`;
        $('span', el).textContent = n === items.length ? `All ${n} done` : `${n} of ${items.length} done`;
        localStorage.setItem(key, JSON.stringify([...done]));
      };
      items.forEach((it, i) => {
        it.classList.add('check-item'); it.classList.toggle('done', done.has(i));
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'tick'; b.setAttribute('aria-pressed', done.has(i)); b.setAttribute('aria-label', 'Mark done');
        b.addEventListener('click', () => { done.has(i) ? done.delete(i) : done.add(i); it.classList.toggle('done', done.has(i)); b.setAttribute('aria-pressed', done.has(i)); upd(); });
        (it.tagName === 'TR' ? it.cells[0] : it).prepend(b);
      });
      $('[data-reset]', el).addEventListener('click', () => { done.clear(); items.forEach((it) => { it.classList.remove('done'); $('.tick', it).setAttribute('aria-pressed', false); }); upd(); });
      upd();
    },

    // ── playable architecture ──
    async playchain(el) {
      await dataP;
      const steps = [
        { role: 'You', do: 'Ask: "Read these three vendor PDFs and open a PR that adds the best one as a dependency."', tools: [] },
        { role: 'Planner', do: 'Reads conductor/ and Mem0 for context, writes a track with tasks: read, compare, change code, test, ship.', tools: ['conductor', 'mem0', 'genkit'] },
        { role: 'Reader', do: 'Magika checks each upload is really a PDF, MarkItDown converts it, LangExtract pulls prices and limits with sources.', tools: ['magika', 'markitdown', 'langextract'] },
        { role: 'Worker', do: 'A Genkit flow compares the facts and edits the code. Anything it runs goes through gVisor.', tools: ['genkit', 'gvisor'] },
        { role: 'Tester', do: 'promptfoo checks the comparison prompt still passes; Gitleaks scans the diff for keys.', tools: ['promptfoo', 'gitleaks'] },
        { role: 'Shipper', do: 'Opens a pull request through the GitHub MCP server and waits for your review. Nothing merges without you.', tools: ['github-mcp-server'] },
        { role: 'Board', do: 'Langfuse holds the trace of every step; the Conductor plan is checked off; Mem0 remembers your choice.', tools: ['langfuse', 'conductor', 'mem0'] },
      ];
      const byslug = Object.fromEntries(DATA.tools.map((t) => [t.slug, t]));
      el.innerHTML = `<div class="chain">
        <ol class="lane">${steps.map((s, i) => `<li><button type="button" data-i="${i}"><b>${String(i).padStart(2, '0')}</b>${esc(s.role)}</button></li>`).join('')}</ol>
        <div class="stage" aria-live="polite"></div>
        <div class="toolbar"><button type="button" class="btn" data-prev>← Back</button><button type="button" class="btn" data-play>▶ Play</button><button type="button" class="btn" data-next>Next →</button></div></div>`;
      let i = 0, timer = null;
      const show = (n) => {
        i = (n + steps.length) % steps.length; const s = steps[i];
        $$('.lane button', el).forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
        $('.stage', el).innerHTML = `<div class="hud-line">STEP ${String(i).padStart(2, '0')} / ${String(steps.length - 1).padStart(2, '0')} · ${esc(s.role.toUpperCase())}</div><p>${esc(s.do)}</p>
          <div class="grid">${s.tools.map((t) => byslug[t]).filter(Boolean).map((t) => `<a class="card" href="${t.href}"><h5><i class="dot" data-layer="${t.layer}"></i>${esc(t.name)}</h5><p>${esc(t.short)}</p></a>`).join('')}</div>`;
      };
      const stop = () => { clearInterval(timer); timer = null; $('[data-play]', el).textContent = '▶ Play'; };
      el.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.i) { stop(); show(+b.dataset.i); }
        if (b.hasAttribute('data-next')) { stop(); show(i + 1); }
        if (b.hasAttribute('data-prev')) { stop(); show(i - 1); }
        if (b.hasAttribute('data-play')) {
          if (timer) return stop();
          b.textContent = '❚❚ Pause'; timer = setInterval(() => { if (i === steps.length - 1) return stop(); show(i + 1); }, 3200);
        }
      });
      show(0);
    },

    async links(el) {
      await dataP;
      el.innerHTML = `<div class="grid">${DATA.links.map((x) => `<a class="card" href="${x.href}" target="_blank" rel="noopener"><h5>${esc(x.label)}</h5><p>${esc(x.note)}</p></a>`).join('')}</div>`;
    },

    async graph(el) {
      await dataP;
      el.innerHTML = `<div class="bp">
          <div class="bp-ground" data-fx="dot-terrain" data-fx-seed="4" data-fx-params='{"horizon":0.58,"opacity":0.78,"calm":0,"speed":0.05,"spacing":14}'></div>
          <canvas class="graph-full" aria-label="3D graph of all notes and their links. Drag to orbit, scroll to zoom, click a node to open it."></canvas>
          <div class="hud tl">FIG. 01 / AGENT STACK / KNOWLEDGE GRAPH</div>
          <div class="hud tr" data-hud-stats></div>
          <div class="hud bl">DRAG TO ORBIT · SCROLL TO ZOOM · CLICK TO OPEN</div>
          <div class="hud br" data-hud-angle></div>
        </div>
        <div class="legend">${DATA.layers.map((l) => `<span><i class="dot" data-layer="${l.id}"></i>${l.name}</span>`).join('')}<span><i class="dot"></i>Guides</span></div>`;
      graph3d($('.bp', el), DATA.notes);
      mountFx(el);
    },
  };

  // ── 3D blueprint graph (full page) ──
  function graph3d(wrap, notes) {
    const canvas = $('canvas', wrap);
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const idx = new Map(notes.map((n, i) => [n.title, i]));
    const edges = [];
    notes.forEach((n, i) => n.links.forEach((l) => { const j = idx.get(l); if (j != null && j !== i && !edges.some(([a, b]) => (a === j && b === i))) edges.push([i, j]); }));
    const N = notes.length;
    // start on a Fibonacci sphere, then relax with a small 3D force layout
    const P = notes.map((n, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
      return { n, x: Math.cos(th) * r * 220, y: y * 220, z: Math.sin(th) * r * 220, deg: 0, tag: '' };
    });
    edges.forEach(([a, b]) => { P[a].deg++; P[b].deg++; });
    for (let it = 0; it < 260; it++) {
      const F = P.map(() => [0, 0, 0]);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y, dz = P[i].z - P[j].z;
        const d2 = dx * dx + dy * dy + dz * dz + 1, f = 9000 / d2, d = Math.sqrt(d2);
        F[i][0] += dx / d * f; F[i][1] += dy / d * f; F[i][2] += dz / d * f;
        F[j][0] -= dx / d * f; F[j][1] -= dy / d * f; F[j][2] -= dz / d * f;
      }
      edges.forEach(([a, b]) => {
        const dx = P[b].x - P[a].x, dy = P[b].y - P[a].y, dz = P[b].z - P[a].z, d = Math.hypot(dx, dy, dz) || 1, f = (d - 90) * 0.03;
        F[a][0] += dx / d * f; F[a][1] += dy / d * f; F[a][2] += dz / d * f;
        F[b][0] -= dx / d * f; F[b][1] -= dy / d * f; F[b][2] -= dz / d * f;
      });
      P.forEach((p, i) => { p.x += (F[i][0] - p.x * 0.01) * 0.5; p.y += (F[i][1] - p.y * 0.01) * 0.5; p.z += (F[i][2] - p.z * 0.01) * 0.5; });
    }
    // centre the cloud and scale it to a fixed radius
    { const c = ['x', 'y', 'z'].map((k) => P.reduce((s, p) => s + p[k], 0) / N);
      P.forEach((p) => { p.x -= c[0]; p.y -= c[1]; p.z -= c[2]; });
      const R = Math.max(...P.map((p) => Math.hypot(p.x, p.y, p.z))) || 1;
      P.forEach((p) => { p.x *= 230 / R; p.y *= 230 / R; p.z *= 230 / R; }); }
    const hubs = new Set(P.map((p, i) => [p.deg, i]).sort((a, b) => b[0] - a[0]).slice(0, 7).map(([, i]) => i));
    // tags like the drawing labels: GDE-03, TOOL-11, LYR-02
    const cnt = {};
    P.forEach((p) => { const k = DATA.tools.some((t) => t.name === p.n.title) ? 'TOOL' : p.n.folder === 'Layers' ? 'LYR' : 'NOTE'; cnt[k] = (cnt[k] || 0) + 1; p.tag = `${k}-${String(cnt[k]).padStart(2, '0')}`; });
    // faint point cloud for depth
    const dust = Array.from({ length: 420 }, () => { const u = Math.random() * 2 - 1, t = Math.random() * 6.283, r = 260 + Math.random() * 120, s = Math.sqrt(1 - u * u); return { x: Math.cos(t) * s * r, y: u * r, z: Math.sin(t) * s * r }; });
    const pulses = edges.map((_, i) => ({ e: i, t: Math.random(), v: 0.002 + Math.random() * 0.004 })).filter((_, i) => i % 3 === 0);

    let W, H, dpr, yaw = 0.6, pitch = -0.35, zoom = 1, hover = null, drag = null, moved = false, last = 0;
    const col = (n) => (n.layer ? css(LAYER_VARS[n.layer]) : css('--muted'));
    const ink = css('--strong'), faint = css('--faint'), line = css('--line'), accent = css('--accent');
    function size() { dpr = window.devicePixelRatio || 1; W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    function project(p) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = p.x * cy - p.z * sy, z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp, z2 = p.y * sp + z1 * cp;
      const s = (620 / (620 + z2)) * zoom * Math.min(W, H) / 640;
      return { X: W / 2 + x1 * s, Y: H / 2 + y2 * s, s, z: z2 };
    }
    function grid() {
      ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.globalAlpha = 0.45;
      for (let x = (W / 2) % 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
      for (let y = (H / 2) % 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
      ctx.globalAlpha = 0.9; ctx.strokeStyle = faint;
      ctx.beginPath(); ctx.moveTo(W / 2 - 10, H / 2); ctx.lineTo(W / 2 + 10, H / 2); ctx.moveTo(W / 2, H / 2 - 10); ctx.lineTo(W / 2, H / 2 + 10); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    function frame(ts) {
      const dt = Math.min(50, ts - (last || ts)); last = ts;
      if (!drag && !reduce) yaw += dt * 0.00008;
      ctx.clearRect(0, 0, W, H); grid();
      const Q = P.map(project);
      // dust
      ctx.fillStyle = faint;
      dust.forEach((d) => { const q = project(d); ctx.globalAlpha = Math.max(0.08, Math.min(0.5, 0.45 - q.z / 900)); ctx.fillRect(q.X, q.Y, 1, 1); });
      const near = hover != null ? new Set(edges.filter((e) => e.includes(hover)).flat()) : null;
      // edges
      ctx.lineWidth = 1;
      edges.forEach(([a, b]) => {
        const lit = near && (a === hover || b === hover);
        ctx.strokeStyle = lit ? col(P[hover].n) : faint;
        ctx.globalAlpha = lit ? 0.95 : near ? 0.08 : Math.max(0.12, 0.42 - (Q[a].z + Q[b].z) / 1400);
        ctx.beginPath(); ctx.moveTo(Q[a].X, Q[a].Y); ctx.lineTo(Q[b].X, Q[b].Y); ctx.stroke();
      });
      // pulses travelling along links
      if (!reduce) pulses.forEach((p) => {
        p.t = (p.t + p.v * dt / 16) % 1; const [a, b] = edges[p.e];
        if (near && !(a === hover || b === hover)) return;
        ctx.globalAlpha = 0.9; ctx.fillStyle = accent;
        ctx.fillRect(Q[a].X + (Q[b].X - Q[a].X) * p.t - 1, Q[a].Y + (Q[b].Y - Q[a].Y) * p.t - 1, 2, 2);
      });
      // nodes, far to near
      const order = Q.map((q, i) => i).sort((i, j) => Q[j].z - Q[i].z);
      order.forEach((i) => {
        const p = P[i], q = Q[i], r = (2.2 + Math.sqrt(p.deg) * 1.15) * q.s;
        const dim = near && !near.has(i);
        ctx.globalAlpha = dim ? 0.18 : Math.max(0.35, Math.min(1, 0.95 - q.z / 700));
        ctx.fillStyle = col(p.n);
        if (p.tag.startsWith('TOOL')) ctx.fillRect(q.X - r, q.Y - r, r * 2, r * 2);
        else { ctx.beginPath(); ctx.arc(q.X, q.Y, r, 0, 6.283); ctx.fill(); }
        // label hubs and the front of the cloud
        if (!dim && (i === hover || (hover == null && hubs.has(i)) || (near && near.has(i)))) {
          ctx.font = '10px "JetBrains Mono", ui-monospace, Menlo, monospace';
          ctx.fillStyle = i === hover ? ink : css('--muted');
          ctx.globalAlpha = i === hover ? 1 : 0.75;
          ctx.fillText(`${p.tag} · ${p.n.title.toUpperCase()}`, q.X + r + 6, q.Y + 3);
        }
      });
      // hover callout with a leader line
      if (hover != null) {
        const q = Q[hover], p = P[hover], tx = Math.min(W - 230, q.X + 40), ty = Math.max(24, q.Y - 44);
        ctx.globalAlpha = 1; ctx.strokeStyle = col(p.n);
        ctx.beginPath(); ctx.moveTo(q.X, q.Y); ctx.lineTo(tx, ty + 8); ctx.lineTo(tx + 8, ty + 8); ctx.stroke();
        const label = `${p.tag} · ${p.deg} LINKS`;
        ctx.font = '10px "JetBrains Mono", ui-monospace, Menlo, monospace';
        const w = Math.max(ctx.measureText(label).width, ctx.measureText(p.n.title.toUpperCase()).width) + 16;
        ctx.fillStyle = css('--bg'); ctx.fillRect(tx + 8, ty - 6, w, 30); ctx.strokeRect(tx + 8.5, ty - 5.5, w, 30);
        ctx.fillStyle = col(p.n); ctx.fillText(label, tx + 16, ty + 6);
        ctx.fillStyle = ink; ctx.fillText(p.n.title.toUpperCase(), tx + 16, ty + 19);
      }
      ctx.globalAlpha = 1;
      const deg = (v) => String(Math.round(((v * 180 / Math.PI) % 360 + 360) % 360)).padStart(3, '0');
      $('[data-hud-angle]', wrap).textContent = `YAW ${deg(yaw)} / PITCH ${deg(-pitch)} / ZOOM ${zoom.toFixed(2)}`;
      if (!reduce || drag) requestAnimationFrame(frame);
    }
    $('[data-hud-stats]', wrap).textContent = `NODES ${N} / LINKS ${edges.length}`;
    const pick = (e) => {
      const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = null, bd = 14;
      P.forEach((p, i) => { const q = project(p), d = Math.hypot(q.X - mx, q.Y - my); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; moved = false; canvas.setPointerCapture(e.pointerId); if (reduce) requestAnimationFrame(frame); });
    canvas.addEventListener('pointermove', (e) => {
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        yaw += dx * 0.006; pitch = Math.max(-1.3, Math.min(1.3, pitch + dy * 0.006)); drag = { x: e.clientX, y: e.clientY };
      }
      const h = pick(e); if (h !== hover) { hover = h; canvas.style.cursor = h != null ? 'pointer' : 'grab'; if (reduce) requestAnimationFrame(frame); }
    });
    canvas.addEventListener('pointerup', (e) => { const h = pick(e); drag = null; if (!moved && h != null) location.href = P[h].n.href; });
    canvas.addEventListener('pointerleave', () => { hover = null; });
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.min(2.6, Math.max(0.5, zoom * Math.exp(-e.deltaY * 0.0012))); if (reduce) requestAnimationFrame(frame); }, { passive: false });
    requestAnimationFrame(frame);
  }

  // ── force graph (local, 2D) ──
  function graph(canvas, notes, { labels = false, focus = null } = {}) {
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    const idx = new Map(notes.map((n, i) => [n.title, i]));
    const nodes = notes.map((n, i) => ({ ...n, x: W / 2 + Math.cos(i * 2.4) * (40 + i * 4), y: H / 2 + Math.sin(i * 2.4) * (40 + i * 4), vx: 0, vy: 0, deg: 0 }));
    const edges = [];
    notes.forEach((n, i) => n.links.forEach((l) => { const j = idx.get(l); if (j != null && j !== i) edges.push([i, j]); }));
    edges.forEach(([a, b]) => { nodes[a].deg++; nodes[b].deg++; });
    const col = (n) => (n.layer ? css(LAYER_VARS[n.layer]) : css('--faint'));
    const textCol = css('--muted'), lineCol = css('--line'), strong = css('--strong');
    let hover = null, drag = null, scale = 1, ox = 0, oy = 0, alpha = 1;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function step() {
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; let dx = a.x - b.x, dy = a.y - b.y; let d2 = dx * dx + dy * dy || 1;
        const f = (labels ? 9000 : 700) / d2; const d = Math.sqrt(d2); dx /= d; dy /= d;
        a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
      }
      edges.forEach(([i, j]) => {
        const a = nodes[i], b = nodes[j]; const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1;
        const f = (d - (labels ? 120 : 40)) * 0.015; a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      });
      nodes.forEach((n) => {
        n.vx += (W / 2 - n.x) * (labels ? 0.0025 : 0.004); n.vy += (H / 2 - n.y) * (labels ? 0.0025 : 0.004);
        if (n !== drag) { n.x += n.vx * alpha; n.y += n.vy * alpha; }
        n.vx *= 0.6; n.vy *= 0.6;
      });
      alpha = Math.max(alpha * 0.985, 0.02);
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.save(); ctx.translate(ox, oy); ctx.scale(scale, scale);
      const near = hover ? new Set(edges.filter((e) => e.includes(nodes.indexOf(hover))).flat()) : null;
      ctx.lineWidth = 1 / scale;
      edges.forEach(([i, j]) => {
        const lit = near && (nodes[i] === hover || nodes[j] === hover);
        ctx.strokeStyle = lit ? col(hover) : lineCol; ctx.globalAlpha = near && !lit ? 0.25 : 1;
        ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
      });
      nodes.forEach((n, i) => {
        const r = (labels ? 3 : 2.2) + Math.sqrt(n.deg) * (labels ? 1.1 : 0.7);
        const dim = near && !near.has(i) && n !== hover;
        ctx.globalAlpha = dim ? 0.25 : 1;
        ctx.fillStyle = n.title === focus ? strong : col(n);
        ctx.beginPath(); ctx.arc(n.x, n.y, n.title === focus ? r + 1.5 : r, 0, Math.PI * 2); ctx.fill();
        if (labels || n === hover || n.title === focus) {
          ctx.fillStyle = n === hover ? strong : textCol; ctx.font = `${11 / Math.max(scale, 0.8)}px -apple-system, Inter, sans-serif`;
          ctx.textAlign = 'center'; ctx.fillText(n.title, n.x, n.y + r + 11 / Math.max(scale, 0.8));
        }
      });
      ctx.restore(); ctx.globalAlpha = 1;
    }
    const pt = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left - ox) / scale, (e.clientY - r.top - oy) / scale]; };
    const find = ([x, y]) => nodes.find((n) => Math.hypot(n.x - x, n.y - y) < 9 / scale);
    canvas.addEventListener('pointermove', (e) => {
      const p = pt(e);
      if (drag) { drag.x = p[0]; drag.y = p[1]; alpha = Math.max(alpha, 0.3); }
      else if (e.buttons === 1 && canvas._pan) { ox += e.movementX; oy += e.movementY; }
      hover = find(p) || null; canvas.style.cursor = hover ? 'pointer' : 'default';
      if (reduce) draw();
    });
    canvas.addEventListener('pointerdown', (e) => { const n = find(pt(e)); if (n) { drag = n; drag._moved = false; } else canvas._pan = true; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointerup', (e) => {
      if (drag && !drag._moved && hover === drag) location.href = drag.href;
      drag = null; canvas._pan = false;
    });
    canvas.addEventListener('pointermove', () => { if (drag) drag._moved = true; });
    canvas.addEventListener('wheel', (e) => {
      if (!labels) return; e.preventDefault();
      const r = canvas.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top;
      const k = Math.exp(-e.deltaY * 0.0015); const ns = Math.min(3, Math.max(0.4, scale * k));
      ox = mx - (mx - ox) * (ns / scale); oy = my - (my - oy) * (ns / scale); scale = ns; if (reduce) draw();
    }, { passive: false });
    if (reduce) { for (let i = 0; i < 300; i++) step(); draw(); return; }
    (function loop() { step(); draw(); requestAnimationFrame(loop); })();
  }

  // ── laser-scan effect (taste-skill fx runtime, dot-terrain) ──
  async function mountFx(root = document) {
    if (!root.querySelector('[data-fx]')) return;
    const fx = (await import('/fx/fx.js')).default;
    const palette = { bg: css('--bg'), surface: css('--panel'), ink: css('--strong'), muted: css('--muted'), accent: css('--accent'), accentInk: css('--bg') };
    fx.mountAll(root, palette);
  }
  mountFx(document);
  const clock = $('[data-scan-clock]');
  if (clock) { let n = 1; setInterval(() => { n = n % 99 + 1; clock.textContent = `SCAN ${String(n).padStart(2, '0')} / ${new Date().toISOString().slice(11, 19)} UTC`; }, 1000); }

  // ── boot ──
  dataP.then(() => {
    $$('[data-widget]').forEach((el) => { el.classList.add('w'); widgets[el.dataset.widget]?.(el); });
    const lg = $('.local-graph');
    if (lg) {
      const me = document.body.dataset.title;
      const self = DATA.notes.find((n) => n.title === me);
      const keep = new Set([me, ...(self?.links || []), ...DATA.notes.filter((n) => n.links.includes(me)).map((n) => n.title)]);
      const sub = DATA.notes.filter((n) => keep.has(n.title)).map((n) => ({ ...n, links: n.links.filter((l) => keep.has(l)) }));
      graph(lg, sub, { focus: me });
    }
  });
})();
