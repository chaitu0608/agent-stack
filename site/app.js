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
  const LAYER_VARS = { brains: '--brains', memory: '--memory', eyes: '--eyes', faces: '--faces', hands: '--hands', guards: '--guards' };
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
  $$('pre').forEach((pre) => {
    const b = document.createElement('button');
    b.className = 'copy'; b.type = 'button'; b.textContent = 'copy';
    b.addEventListener('click', () => { navigator.clipboard.writeText(pre.innerText.replace(/\ncopy$/, '')); b.textContent = 'copied'; setTimeout(() => (b.textContent = 'copy'), 1200); });
    pre.appendChild(b);
  });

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
    if (r.library) return { cls: '', text: 'in-app library' };
    if (r.ok) return { cls: 'ok', text: r.version ? r.version.slice(0, 22) : 'working' };
    if (r.optional) return { cls: 'warn', text: 'optional' };
    return { cls: 'bad', text: 'missing' };
  }
  const runStatus = (run) => {
    if (!run) return { cls: '', text: 'no runs' };
    if (run.status !== 'completed') return { cls: 'run', text: run.status.replace('_', ' ') };
    return run.conclusion === 'success' ? { cls: 'ok', text: 'passing' } : { cls: 'bad', text: run.conclusion || 'failed' };
  };
  const st = (s) => `<span class="status ${s.cls}">${esc(s.text)}</span>`;
  const toolLink = (t) => `<a href="${t.href}"><i class="dot" data-layer="${t.layer}" style="display:inline-block;margin-right:7px"></i>${esc(t.name)}</a>`;

  // ── widgets ──
  const widgets = {
    async overview(el) {
      await dataP;
      const counts = Object.fromEntries(DATA.layers.map((l) => [l.id, DATA.tools.filter((t) => t.layer === l.id).length]));
      el.innerHTML = `<div class="stats">
        <div class="stat"><b>${DATA.tools.length}</b><span>tools mirrored</span></div>
        <div class="stat"><b>6</b><span>swarm layers</span></div>
        <div class="stat"><b>${DATA.tools.length + 1}</b><span>Claude Code skills</span></div>
        <div class="stat"><b data-live-pass>–</b><span>mirrors passing CI</span></div>
      </div>
      <div class="grid">${DATA.layers.map((l) => `<a class="card" href="/${l.name.toLowerCase()}"><h5><i class="dot" data-layer="${l.id}"></i>${l.name}<span style="margin-left:auto;color:var(--faint);font-weight:400">${counts[l.id]}</span></h5><p>${esc(l.blurb)}</p></a>`).join('')}</div>`;
      activity().then((a) => {
        const pass = Object.values(a.tools).filter((x) => x.run?.conclusion === 'success').length;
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
        <table class="row-table"><thead><tr><th>Tool</th><th>On this machine</th><th>Skill</th><th>Mirror CI</th><th>Upstream</th></tr></thead><tbody></tbody></table>
        <div class="drop" data-drop>Or drop a <code>status.json</code> from <code>agent-stack doctor --json</code> here.</div>`;
      const tbody = $('tbody', el);
      let doc = null, act = null;
      const draw = () => {
        tbody.innerHTML = DATA.tools.map((t) => {
          const a = act?.tools?.[t.slug];
          const skill = doc ? (doc.tools?.[t.slug]?.skill ? { cls: 'ok', text: 'installed' } : { cls: 'warn', text: 'not installed' }) : { cls: '', text: '–' };
          return `<tr><td>${toolLink(t)}</td><td>${st(localStatus(doc, t))}</td><td>${st(skill)}</td>
            <td>${act ? `<a href="https://github.com/${DATA.owner}/${t.repo}/actions" target="_blank" rel="noopener">${st(runStatus(a?.run))}</a>` : st({ cls: '', text: 'loading' })}</td>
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
        el.innerHTML = `<table class="row-table"><thead><tr><th>Tool</th><th>Secret scan</th><th>Last run</th><th>Upstream activity</th><th>Release</th></tr></thead><tbody>${DATA.tools.map((t) => {
          const x = a.tools[t.slug] || {};
          return `<tr><td>${toolLink(t)}</td>
            <td>${x.run ? `<a href="${x.run.url}" target="_blank" rel="noopener">${st(runStatus(x.run))}</a>` : st(runStatus(null))}</td>
            <td><span class="status">${x.run ? ago(x.run.created) : '–'}</span></td>
            <td><span class="status">${x.upstream ? `${ago(x.upstream.pushed)} · ${x.upstream.issues} open` : '–'}</span></td>
            <td><span class="status">${x.upstream?.release ? esc(x.upstream.release) : '–'}</span></td></tr>`;
        }).join('')}</tbody></table><p class="w-note">Cached for 15 minutes · fetched ${ago(a.generatedAt)}${a.limited ? ' · GitHub rate limit reached, some rows may be empty' : ''}</p>`;
      } catch { el.innerHTML = '<p class="w-note">Live data is unavailable right now.</p>'; }
    },

    async repo(el) {
      await dataP;
      const t = DATA.tools.find((x) => x.slug === el.dataset.slug);
      el.innerHTML = '<p class="w-note">Loading live data from GitHub…</p>';
      try {
        const d = await activity(t.slug);
        const runs = d.runs || [];
        el.innerHTML = `
          <h3>Mirror CI · ${DATA.owner}/${t.repo}</h3>
          ${runs.length ? `<ul class="commits">${runs.map((r) => `<li>${st(runStatus(r))}<a href="${r.url}" target="_blank" rel="noopener">${esc(r.title)}</a><time style="margin-left:auto">${ago(r.created)}</time></li>`).join('')}</ul>` : '<p class="w-note">No runs yet.</p>'}
          ${d.jobs?.length ? d.jobs.map((j) => `<p class="w-note" style="margin:12px 0 0">Latest run · ${esc(j.name)} ${st(runStatus(j))}</p><ul class="steps">${j.steps.map((s) => `<li><span>${esc(s.name)}</span>${st(runStatus(s))}</li>`).join('')}</ul>`).join('') : ''}
          <h3>Upstream · ${esc(t.upstream)}</h3>
          ${d.upstream ? `<div class="props" style="border:0;padding:0;margin:0 0 10px">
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

    async mirrors(el) {
      await dataP;
      el.innerHTML = `<div class="grid">${DATA.tools.map((t) => `<a class="card" href="${t.href}"><h5><i class="dot" data-layer="${t.layer}"></i>${esc(t.name)}</h5><p>${esc(t.tagline)}</p><div class="meta"><span>${DATA.owner}/${t.repo}</span><span>${esc(t.license)}</span></div></a>`).join('')}</div>`;
    },

    async graph(el) {
      await dataP;
      el.innerHTML = `<canvas class="graph-full" aria-label="Graph of all notes and their links"></canvas>
        <div class="legend">${DATA.layers.map((l) => `<span><i class="dot" data-layer="${l.id}"></i>${l.name}</span>`).join('')}<span><i class="dot"></i>Guides</span></div>`;
      graph($('canvas', el), DATA.notes, { labels: true });
    },
  };

  // ── force graph ──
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
