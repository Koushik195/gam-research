// Quarterly Movement page: YoY growth by quarter, macro to micro. Opens on sectors (aggregate growth);
// click a sector to see its companies. Data: tools/quarterly-movement.js.
(async () => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let D;
  try { D = await (await fetch('/gam-research/static/quarterly-movement.json', { cache: 'no-cache' })).json(); }
  catch (e) { $('sub').textContent = 'Could not load the data (run node tools/quarterly-movement.js).'; return; }

  const CODE = { LP: ['L→P', 'Loss a year ago, profit now'], PL: ['P→L', 'Profit a year ago, loss now'], LL: ['L→L', 'Loss in both quarters'] };
  const S = { metric: 'rev', q: '', sector: '', sort: 'latestDesc', view: 'sectors', stat: 'agg', colour: 'row', open: new Set() };
  const M = () => D.metrics.find(m => m.id === S.metric);
  const NQ = D.quarters.length;
  const SEC = Object.fromEntries((D.sectors || []).map(s => [s.sector, s]));

  const first = D.quarters[NQ - 1].label;
  $('sub').innerHTML = `Year-on-year change, each quarter against the same quarter a year earlier, latest first (${esc(first)} to ${esc(D.latest)}). ` +
    `Start with the sectors, then click a sector to see its companies. ${D.companies.length} published companies, on the quarterly results in their reports (as of ${new Date(D.asOf).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}).`;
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
    return n.length ? { lo: Math.min(...n), mid: median(n), hi: Math.max(...n) } : null;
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
  const cells = (vals, tips) => { const sc = scaleFor(vals); return vals.map((v, i) => typeof v === 'string'
    ? `<td class="code" title="${esc(CODE[v]?.[1] || '')}">${fmt(v)}</td>`
    : `<td class="v" style="background:${bg(v, sc)}"${tips?.[i] ? ` title="${esc(tips[i])}"` : ''}>${fmt(v)}</td>`).join(''); };

  const k = () => S.metric;
  const medRow = list => D.quarters.map((_, i) => median(list.map(c => c[k()][i])));
  const share = list => D.quarters.map((_, i) => { const v = list.map(c => c[k()][i]).filter(x => x != null); return v.length ? Math.round(v.filter(x => x === 'LP' || (typeof x === 'number' && x > 0)).length / v.length * 100) : null; });
  const shareRow = (list, label, cls) => `<tr class="${cls}"><td class="n stick"></td><td class="co stick">${esc(label)}</td>${share(list).map(v => `<td class="v">${v == null ? '' : v + '%'}</td>`).join('')}</tr>`;
  const latestOf = vals => { const v = vals[0]; return typeof v === 'number' ? v : v === 'LP' ? Infinity : v === 'PL' ? -Infinity : null; };
  const cmpBy = (val, name, mcap) => ({
    name: (a, b) => name(a).localeCompare(name(b)),
    latestDesc: (a, b) => (latestOf(val(b)) ?? -Infinity) - (latestOf(val(a)) ?? -Infinity) || name(a).localeCompare(name(b)),
    latestAsc: (a, b) => (latestOf(val(a)) ?? Infinity) - (latestOf(val(b)) ?? Infinity) || name(a).localeCompare(name(b)),
    mcap: (a, b) => (mcap(b) ?? 0) - (mcap(a) ?? 0),
  }[S.sort]);
  const coCmp = () => cmpBy(c => c[k()], c => c.name, c => c.mcap);
  // A sector's figure: aggregate (sum of its companies, from the build) or the median company.
  const secVals = (s, list) => S.stat === 'agg' && SEC[s] ? SEC[s][k()] : medRow(list);
  const secTips = s => S.stat === 'agg' && SEC[s] ? SEC[s].cnt.map(n => `${n} of ${SEC[s].n} companies report both quarters`) : null;

  let n = 0;
  const coRow = (c, cls = '') => `<tr class="co ${cls}"><td class="n stick">${++n}</td><td class="co stick"><a href="/gam-research/company/${encodeURIComponent(c.sym)}/initiation/" title="${esc(c.sym)}">${esc(c.name)}</a>` +
    `${c.rating ? `<span class="rt ${c.rating}">${c.rating}</span>` : ''}${S.view === 'flat' ? `<span class="sec">${esc(c.sector)}</span>` : ''}</td>${cells(c[k()])}</tr>`;

  function render() {
    const q = S.q.trim().toLowerCase();
    $('tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === k()));
    $('legendTxt').textContent = S.colour === 'row' ? 'low → high within each row' : (M().kind === 'level' ? '0% → 15% → 30%+' : '−25% → 0 → +25%');
    document.querySelectorAll('.only-sec').forEach(e => { e.style.display = S.view === 'sectors' ? '' : 'none'; });
    const list = D.companies.filter(c => (!S.sector || c.sector === S.sector) && (!q || c.name.toLowerCase().includes(q) || c.sym.toLowerCase().includes(q)));
    const fy = [];
    D.quarters.forEach(c => { const l = fy.at(-1); if (l && l.fy === c.fy) l.n++; else fy.push({ fy: c.fy, n: 1 }); });
    let h = `<thead><tr><th class="stick c0" rowspan="2">#</th><th class="stick c1" rowspan="2">${S.view === 'sectors' ? 'Sector / company' : 'Company'}</th>${fy.map(f => `<th class="fy" colspan="${f.n}">${f.fy}</th>`).join('')}</tr>` +
      `<tr>${D.quarters.map(c => `<th class="q" title="${c.label}">${c.q}</th>`).join('')}</tr></thead><tbody>`;
    n = 0;
    const filtered = S.sector || q;
    if (S.view === 'sectors') {
      const topVals = S.stat === 'agg' && !filtered ? D.all[k()] : medRow(list);
      const topLbl = filtered ? 'Companies shown · median' : S.stat === 'agg' ? 'All companies · aggregate' : 'All companies · median';
      h += `<tr class="sum"><td class="n stick"></td><td class="co stick">${esc(topLbl)}</td>${cells(topVals)}</tr>`;
      if (M().kind === 'growth') h += shareRow(list, 'Share of companies growing', 'sum last');
      const groups = sectors.map(s => ({ s, cos: list.filter(c => c.sector === s) })).filter(g => g.cos.length)
        .map(g => ({ ...g, vals: secVals(g.s, g.cos), mcap: SEC[g.s]?.mcap }))
        .sort(cmpBy(g => g.vals, g => g.s, g => g.mcap));
      for (const g of groups) {
        const open = S.open.has(g.s) || !!filtered;
        h += `<tr class="secrow" data-s="${esc(g.s)}"><td class="n stick tog">${open ? '▾' : '▸'}</td><td class="co stick">${esc(g.s)} <span class="cnt">${g.cos.length} ${g.cos.length === 1 ? 'company' : 'companies'}</span></td>${cells(g.vals, secTips(g.s))}</tr>`;
        if (!open) continue;
        if (S.stat === 'agg' && g.cos.length > 1) h += `<tr class="med"><td class="n stick"></td><td class="co stick">Median company</td>${cells(medRow(g.cos))}</tr>`;
        if (M().kind === 'growth' && g.cos.length > 1) h += shareRow(g.cos, 'Share growing', 'med');
        h += g.cos.slice().sort(coCmp()).map(c => coRow(c, 'sub')).join('');
      }
    } else {
      h += `<tr class="sum"><td class="n stick"></td><td class="co stick">${esc(S.sector || (q ? 'Companies shown' : 'All companies'))} · median</td>${cells(medRow(list))}</tr>`;
      if (M().kind === 'growth') h += shareRow(list, 'Share of companies growing', 'sum last');
      if (S.view === 'grouped') {
        for (const s of sectors) {
          const g = list.filter(c => c.sector === s);
          if (!g.length) continue;
          h += `<tr class="grp"><td class="n stick"></td><td class="co stick">${esc(s)} (${g.length}) · median</td>${cells(medRow(g))}</tr>`;
          h += g.slice().sort(coCmp()).map(c => coRow(c)).join('');
        }
      } else h += list.slice().sort(coCmp()).map(c => coRow(c)).join('');
    }
    $('tbl').innerHTML = h + '</tbody>';
  }

  $('notes').innerHTML = [
    `<b>Sector figures</b> (the default view): a sector's growth is the sum of its companies' figure this quarter against the same companies' sum a year earlier, using only companies that report both quarters, so the large companies weigh most (how brokers report sector growth). Sector margin = summed operating profit ÷ summed revenue. Switch "Sector figure" to see the median company instead; when a sector is open, its median company and the share growing sit under the sector row.`,
    `<b>Revenue</b> = sales (lenders: total revenue). <b>Operating profit</b> = profit before other income, interest, depreciation and tax (lenders: financing profit). <b>PAT</b> = reported net profit, including exceptional items. <b>Operating margin</b> = operating profit ÷ revenue.`,
    `<b>L→P</b> loss a year ago, profit now · <b>P→L</b> profit a year ago, loss now · <b>L→L</b> loss in both quarters. No % is shown when the year-ago figure is a loss. Blank: quarter not reported (e.g., listed recently).`,
    `Colours follow the template: red (lowest) to yellow (middle) to green (highest) within each row, or one fixed scale for every row.`,
    D.behind.length ? `Latest quarter not yet on file for: ${D.behind.map(esc).join(', ')}.` : '',
    `Built ${new Date(D.built).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}.`,
  ].filter(Boolean).map(t => `<div>${t}</div>`).join('');

  $('tabs').addEventListener('click', e => { const m = e.target.closest('button')?.dataset.m; if (m) { S.metric = m; render(); } });
  $('tbl').addEventListener('click', e => {
    const tr = e.target.closest('tr.secrow');
    if (!tr || e.target.closest('a')) return;
    const s = tr.dataset.s;
    if (S.open.has(s)) S.open.delete(s); else S.open.add(s);
    render();
  });
  $('q').addEventListener('input', e => { S.q = e.target.value; render(); });
  $('sector').addEventListener('change', e => { S.sector = e.target.value; render(); });
  $('sort').addEventListener('change', e => { S.sort = e.target.value; render(); });
  $('view').addEventListener('change', e => { S.view = e.target.value; render(); });
  $('stat').addEventListener('change', e => { S.stat = e.target.value; render(); });
  $('colour').addEventListener('change', e => { S.colour = e.target.value; render(); });
  $('openAll').addEventListener('click', () => { sectors.forEach(s => S.open.add(s)); render(); });
  $('closeAll').addEventListener('click', () => { S.open.clear(); render(); });
  render();
})();
