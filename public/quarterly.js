// Quarterly Movement page: YoY growth by quarter for every published company (data: tools/quarterly-movement.js).
(async () => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let D;
  try { D = await (await fetch('/static/quarterly-movement.json', { cache: 'no-cache' })).json(); }
  catch (e) { $('sub').textContent = 'Could not load the data (run node tools/quarterly-movement.js).'; return; }

  const CODE = { LP: ['L→P', 'Loss a year ago, profit now'], PL: ['P→L', 'Profit a year ago, loss now'], LL: ['L→L', 'Loss in both quarters'] };
  const S = { metric: 'rev', q: '', sector: '', sort: 'name', group: true, colour: 'row' };
  const M = () => D.metrics.find(m => m.id === S.metric);
  const NQ = D.quarters.length;

  // Header text and controls
  const first = D.quarters[NQ - 1].label;
  $('sub').innerHTML = `Year-on-year change, each quarter against the same quarter a year earlier, latest first (${esc(first)} to ${esc(D.latest)}). ` +
    `${D.companies.length} published companies, on the quarterly results in their reports (as of ${new Date(D.asOf).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}).`;
  $('tabs').innerHTML = D.metrics.map(m => `<button data-m="${m.id}">${esc(m.title)}</button>`).join('');
  const sectors = [...new Set(D.companies.map(c => c.sector))].sort();
  $('sector').innerHTML += sectors.map(s => `<option>${esc(s)}</option>`).join('');

  // Colours: Excel's 3-colour scale (red #F8696B, yellow #FFEB84 at the median, green #63BE7B).
  const RED = [248, 105, 107], YEL = [255, 235, 132], GRN = [99, 190, 123];
  const mix = (a, b, t) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',')})`;
  const median = a => { const s = a.filter(v => typeof v === 'number').sort((x, y) => x - y); if (!s.length) return null; const h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
  function scaleFor(vals) {
    if (S.colour === 'fixed') return M().kind === 'level' ? { lo: 0, mid: 15, hi: 30 } : { lo: -25, mid: 0, hi: 25 };
    const n = vals.filter(v => typeof v === 'number');
    if (!n.length) return null;
    return { lo: Math.min(...n), mid: median(n), hi: Math.max(...n) };
  }
  function bg(v, sc) {
    if (typeof v !== 'number' || !sc) return '';
    if (v <= sc.mid) return mix(RED, YEL, sc.mid === sc.lo ? 1 : Math.max(0, (v - sc.lo) / (sc.mid - sc.lo)));
    return mix(YEL, GRN, sc.hi === sc.mid ? 0 : Math.min(1, (v - sc.mid) / (sc.hi - sc.mid)));
  }
  const fmt = v => {
    if (v == null) return '';
    if (typeof v === 'string') return CODE[v]?.[0] || v;
    if (M().kind === 'level') return `${v.toFixed(1)}%`;
    if (v > 999) return '>+999%';
    return `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`;
  };
  const cells = vals => { const sc = scaleFor(vals); return vals.map(v => typeof v === 'string'
    ? `<td class="code" title="${esc(CODE[v]?.[1] || '')}">${fmt(v)}</td>`
    : `<td class="v" style="background:${bg(v, sc)}">${fmt(v)}</td>`).join(''); };

  // Summary rows over the companies shown: median, and the share growing (growth tabs).
  function summary(list, label, cls) {
    const k = S.metric, med = D.quarters.map((_, i) => median(list.map(c => c[k][i])));
    let out = `<tr class="${cls}"><td class="n stick"></td><td class="co stick">${esc(label)} · median</td>${cells(med)}</tr>`;
    if (M().kind === 'growth' && cls === 'sum') {
      const share = D.quarters.map((_, i) => { const v = list.map(c => c[k][i]).filter(x => x != null); return v.length ? Math.round(v.filter(x => x === 'LP' || (typeof x === 'number' && x > 0)).length / v.length * 100) : null; });
      out += `<tr class="sum last"><td class="n stick"></td><td class="co stick">Share of companies growing</td>${share.map(v => `<td class="v">${v == null ? '' : v + '%'}</td>`).join('')}</tr>`;
    }
    return out;
  }

  function render() {
    const k = S.metric, q = S.q.trim().toLowerCase();
    $('tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === k));
    $('legendTxt').textContent = S.colour === 'row' ? 'low → high within each company'
      : (M().kind === 'level' ? '0% → 15% → 30%+' : '−25% → 0 → +25%');
    let list = D.companies.filter(c => (!S.sector || c.sector === S.sector) &&
      (!q || c.name.toLowerCase().includes(q) || c.sym.toLowerCase().includes(q)));
    const latest = c => { const v = c[k][0]; return typeof v === 'number' ? v : v === 'LP' ? Infinity : v === 'PL' ? -Infinity : null; };
    const cmp = {
      name: (a, b) => a.name.localeCompare(b.name),
      latestDesc: (a, b) => (latest(b) ?? -Infinity) - (latest(a) ?? -Infinity) || a.name.localeCompare(b.name),
      latestAsc: (a, b) => (latest(a) ?? Infinity) - (latest(b) ?? Infinity) || a.name.localeCompare(b.name),
      mcap: (a, b) => (b.mcap ?? 0) - (a.mcap ?? 0),
    }[S.sort];
    list = list.slice().sort(cmp);
    // Header: FY over its quarters, then the quarters
    const fy = [];
    D.quarters.forEach(c => { const l = fy.at(-1); if (l && l.fy === c.fy) l.n++; else fy.push({ fy: c.fy, n: 1 }); });
    let h = `<thead><tr><th class="stick" rowspan="2">#</th><th class="stick" rowspan="2" style="left:34px">Company</th>${fy.map(f => `<th class="fy" colspan="${f.n}">${f.fy}</th>`).join('')}</tr>` +
      `<tr>${D.quarters.map(c => `<th class="q" title="${c.label}">${c.q}</th>`).join('')}</tr></thead><tbody>`;
    h += summary(list, S.sector || (q ? 'Companies shown' : 'All companies'), 'sum');
    let n = 0;
    const row = c => `<tr class="co"><td class="n stick">${++n}</td><td class="co stick" style="left:34px"><a href="/company/${encodeURIComponent(c.sym)}/initiation" title="${esc(c.sym)}">${esc(c.name)}</a>` +
      `${c.rating ? `<span class="rt ${c.rating}">${c.rating}</span>` : ''}${S.group ? '' : `<span class="sec">${esc(c.sector)}</span>`}</td>${cells(c[k])}</tr>`;
    if (S.group) {
      for (const s of sectors) {
        const g = list.filter(c => c.sector === s);
        if (!g.length) continue;
        h += summary(g, `${s} (${g.length})`, 'grp');
        h += g.map(row).join('');
      }
    } else h += list.map(row).join('');
    $('tbl').innerHTML = h + '</tbody>';
    $('tbl').querySelectorAll('td.n.stick').forEach(td => { td.style.left = '0'; });
  }

  $('notes').innerHTML = [
    `<b>Revenue</b> = sales (lenders: total revenue). <b>Operating profit</b> = profit before other income, interest, depreciation and tax (lenders: financing profit). <b>PAT</b> = reported net profit, including exceptional items. <b>Operating margin</b> = operating profit ÷ revenue.`,
    `<b>L→P</b> loss a year ago, profit now · <b>P→L</b> profit a year ago, loss now · <b>L→L</b> loss in both quarters. No % is shown when the year-ago figure is a loss. Blank: quarter not reported (e.g., listed recently).`,
    `Colours follow the template: red (lowest) to yellow (middle) to green (highest) within each company's row; the median rows use the same rule across their quarters.`,
    D.behind.length ? `Latest quarter not yet on file for: ${D.behind.map(esc).join(', ')}.` : '',
    `Built ${new Date(D.built).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}.`,
  ].filter(Boolean).map(t => `<div>${t}</div>`).join('');

  $('tabs').addEventListener('click', e => { const m = e.target.closest('button')?.dataset.m; if (m) { S.metric = m; render(); } });
  $('q').addEventListener('input', e => { S.q = e.target.value; render(); });
  $('sector').addEventListener('change', e => { S.sector = e.target.value; render(); });
  $('sort').addEventListener('change', e => { S.sort = e.target.value; render(); });
  $('group').addEventListener('change', e => { S.group = e.target.checked; render(); });
  $('colour').addEventListener('change', e => { S.colour = e.target.value; render(); });
  render();
})();
