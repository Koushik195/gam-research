// Financials tracker page (/financials). Data: /api/financials (src/financials.js).
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n0 = v => (v == null ? '–' : Math.round(v).toLocaleString('en-IN'));
const pct = v => (v == null || !isFinite(v) ? '–' : `${(v * 100).toFixed(1)}%`);
const cls = v => (v == null || !isFinite(v) ? '' : v < 0 ? 'neg' : 'pos');
let D, G = 'all', SORT = { k: 'name', d: 1 };

// Comparator columns: YoY = same quarter (or year) a year earlier; QoQ = previous quarter (Q1 -> Q4 of last FY).
const yoyKey = c => (c.q ? `Q${c.q}FY${c.fy - 1}` : `FY${c.fy - 1}`);
const qoqKey = c => (!c.q ? null : c.q > 1 ? `Q${c.q - 1}FY${c.fy}` : `Q4FY${c.fy - 1}`);
const growth = (a, b) => (a == null || b == null || b <= 0 ? null : a / b - 1);

// Like-for-like aggregate: levels sum companies reporting the period; growth sums only companies reporting both.
function aggregate(cos) {
  const sum = (m, k, k2) => { let a = 0, b = 0, n = 0; for (const c of cos) { const x = c[m][k], y = k2 ? c[m][k2] : 0; if (x == null || (k2 && y == null)) continue; a += x; b += y; n++; } return n ? { a, b, n } : null; };
  const out = { rev: {}, op: {}, np: {}, n: {} };
  for (const c of D.columns) {
    for (const m of ['rev', 'op', 'np']) {
      const s = sum(m, c.key); out[m][c.key] = s ? s.a : null;
      const y = sum(m, c.key, yoyKey(c)); out[m][c.key + ':yoy'] = y ? growth(y.a, y.b) : null;
      const qk = qoqKey(c), q = qk && sum(m, c.key, qk); out[m][c.key + ':qoq'] = q ? growth(q.a, q.b) : null;
    }
    for (const m of ['op', 'np']) { let a = 0, b = 0, n = 0; for (const x of cos) { if (x[m][c.key] == null || x.rev[c.key] == null) continue; a += x[m][c.key]; b += x.rev[c.key]; n++; } out[m][c.key + ':mg'] = n && b > 0 ? a / b : null; }
    out.n[c.key] = cos.filter(x => x.rev[c.key] != null).length;
  }
  // Blank combined columns that less than half the companies report (e.g. Q1FY24, held for only a few names).
  const maxN = Math.max(...Object.values(out.n));
  for (const c of D.columns) if (out.n[c.key] < maxN / 2) { for (const m of ['rev', 'op', 'np']) for (const s of ['', ':yoy', ':qoq', ':mg']) out[m][c.key + s] = null; }
  return out;
}

// One company's series in the same shape as the aggregate.
function single(co) {
  const out = { rev: {}, op: {}, np: {}, n: null };
  for (const c of D.columns) for (const m of ['rev', 'op', 'np']) {
    const v = co[m][c.key]; out[m][c.key] = v ?? null;
    out[m][c.key + ':yoy'] = growth(v, co[m][yoyKey(c)]);
    const qk = qoqKey(c); out[m][c.key + ':qoq'] = qk ? growth(v, co[m][qk]) : null;
    if (m !== 'rev') out[m][c.key + ':mg'] = v != null && co.rev[c.key] > 0 ? v / co.rev[c.key] : null;
  }
  return out;
}

// Template layout: Revenue / YoY / QoQ, Operating Profit / YoY / QoQ / Operating Margin, Net Profit / YoY / QoQ / NPM.
function templateTable(S, showEmpty) {
  const cols = D.columns.filter(c => showEmpty || S.rev[c.key] != null || S.op[c.key] != null || S.np[c.key] != null);
  const td = (v, f, x = '') => `<td class="${x} ${f === pct ? cls(v) : ''}">${f(v)}</td>`;
  const fy = c => (c.q ? '' : 'fy');
  const row = (label, m, suf, f, tr = '') => `<tr class="${tr}"><td>${label}</td>${cols.map(c => td(S[m][c.key + suf], f, fy(c))).join('')}</tr>`;
  const gap = `<tr class="gap"><td colspan="${cols.length + 1}"></td></tr>`;
  return `<table class="fin"><thead><tr><th>${esc(D.units)}</th>${cols.map(c => `<th class="${fy(c)}">${c.key}</th>`).join('')}</tr></thead><tbody>
    ${row('Revenue', 'rev', '', n0, 'lvl')}${row('Growth (YoY%)', 'rev', ':yoy', pct)}${row('Growth (QoQ%)', 'rev', ':qoq', pct)}${gap}
    ${row('Operating Profit', 'op', '', n0, 'lvl')}${row('Growth (YoY%)', 'op', ':yoy', pct)}${row('Growth (QoQ%)', 'op', ':qoq', pct)}${row('Operating Margin (%)', 'op', ':mg', pct, 'mg')}${gap}
    ${row('Net Profit', 'np', '', n0, 'lvl')}${row('Growth (YoY%)', 'np', ':yoy', pct)}${row('Growth (QoQ%)', 'np', ':qoq', pct)}${row('Net Profit Margin (%)', 'np', ':mg', pct, 'mg')}
    ${S.n ? `${gap}<tr class="cnt"><td>Companies reporting</td>${cols.map(c => `<td class="${fy(c)}">${S.n[c.key] || '–'}</td>`).join('')}</tr>` : ''}</tbody></table>`;
}

const inGroup = c => (G === 'all' ? true : G === 'fin' ? c.financial : !c.financial);
// Combined totals: drop a covered listed subsidiary when its covered parent (which consolidates it) is in the same set.
function dedupe(cos) {
  const syms = new Set(cos.map(c => c.symbol));
  const use = $('dbl').checked ? cos : cos.filter(c => !(c.parent && syms.has(c.parent)));
  return { use, out: cos.filter(c => !use.includes(c)) };
}
const dropNote = out => (out.length ? `Left out because a parent in this set already consolidates them: ${out.map(c => `${c.symbol} (in ${c.parent})`).join(', ')}.` : '');
function renderAgg() {
  const { use, out } = dedupe(D.companies.filter(inGroup));
  $('dblNote').textContent = dropNote(out);
  $('agg').innerHTML = templateTable(aggregate(use), $('empty').checked);
}

// Sector-wise: latest quarter by sector (NSE sectors), then any sector's full history in the template layout.
const sectors = () => [...new Set(D.companies.filter(inGroup).map(c => c.sectorNse))].sort();
function renderSectors() {
  const L = D.latest, c0 = D.columns[0], pk = yoyKey(c0);
  const rows = sectors().map(s => {
    const { use } = dedupe(D.companies.filter(inGroup).filter(c => c.sectorNse === s)), A = aggregate(use);
    let a = 0, b = 0; for (const c of use) if (c.op[pk] != null && c.rev[pk] != null) { a += c.op[pk]; b += c.rev[pk]; }
    return { s, n: use.filter(c => c.rev[L] != null).length, rev: A.rev[L], ry: A.rev[L + ':yoy'], op: A.op[L], oy: A.op[L + ':yoy'], om: A.op[L + ':mg'], omy: A.op[L + ':mg'] != null && b > 0 ? A.op[L + ':mg'] - a / b : null, np: A.np[L], ny: A.np[L + ':yoy'], nm: A.np[L + ':mg'] };
  }).sort((x, y) => (y.rev || 0) - (x.rev || 0));
  const pp = v => (v == null ? '–' : `${(v * 100 >= 0 ? '+' : '')}${(v * 100).toFixed(1)}`);
  $('secWrap').innerHTML = `<table class="fin" id="secs"><thead><tr><th>Sector</th><th>Companies</th><th>Revenue</th><th>YoY</th><th>Operating profit</th><th>YoY</th><th>OPM</th><th>OPM chg YoY (pp)</th><th>Net profit</th><th>YoY</th><th>NPM</th></tr></thead><tbody>${rows.map(r => `<tr data-s="${esc(r.s)}"><td>${esc(r.s)}</td><td>${r.n}</td><td>${n0(r.rev)}</td><td class="${cls(r.ry)}">${pct(r.ry)}</td><td>${n0(r.op)}</td><td class="${cls(r.oy)}">${pct(r.oy)}</td><td>${pct(r.om)}</td><td class="${cls(r.omy)}">${pp(r.omy)}</td><td>${n0(r.np)}</td><td class="${cls(r.ny)}">${pct(r.ny)}</td><td>${pct(r.nm)}</td></tr>`).join('')}</tbody></table>`;
  $('secWrap').querySelectorAll('tbody tr').forEach(tr => (tr.onclick = () => { $('spick').value = tr.dataset.s; renderSector(); $('sec1').scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  const cur = $('spick').value;
  $('spick').innerHTML = rows.map(r => `<option value="${esc(r.s)}">${esc(r.s)}</option>`).join('');
  if (rows.some(r => r.s === cur)) $('spick').value = cur;
  renderSector();
}
function renderSector() {
  const s = $('spick').value, cos = D.companies.filter(inGroup).filter(c => c.sectorNse === s), { use, out } = dedupe(cos);
  $('spickNote').textContent = `${cos.length} companies: ${cos.map(c => c.name.replace(/ Ltd\.?$/, '')).join(', ')}. ${dropNote(out)}`;
  $('sec1').innerHTML = templateTable(aggregate(use), $('empty').checked);
}
function renderOne() {
  const co = D.companies.find(c => c.symbol === $('pick').value); if (!co) return;
  $('pickNote').textContent = `${co.sector ? co.sector + ' · ' : ''}${co.basis === 'consolidated' ? 'Consolidated' : 'Standalone (no consolidated accounts published)'}${co.financial ? ' · lender/financial: operating profit = financing profit' : ''}`;
  $('one').innerHTML = templateTable(single(co), $('empty').checked);
}

// Latest-quarter table, one row per company.
function renderCos() {
  const L = D.latest, c0 = D.columns[0], f = $('q').value.trim().toLowerCase();
  const rows = D.companies.filter(inGroup).filter(c => !f || `${c.name} ${c.symbol} ${c.sector}`.toLowerCase().includes(f)).map(c => {
    const S = single(c);
    return { c, name: c.name, sector: c.sector, rev: S.rev[L], ry: S.rev[L + ':yoy'], op: S.op[L], oy: S.op[L + ':yoy'], om: S.op[L + ':mg'],
      omy: S.op[L + ':mg'] != null && c.rev[yoyKey(c0)] > 0 && c.op[yoyKey(c0)] != null ? S.op[L + ':mg'] - c.op[yoyKey(c0)] / c.rev[yoyKey(c0)] : null,
      np: S.np[L], ny: S.np[L + ':yoy'], nm: S.np[L + ':mg'] };
  });
  rows.sort((a, b) => { const x = a[SORT.k], y = b[SORT.k]; if (x == null) return 1; if (y == null) return -1; return (typeof x === 'string' ? x.localeCompare(y) : x - y) * SORT.d; });
  const H = [['name', 'Company'], ['sector', 'Sector'], ['rev', 'Revenue'], ['ry', 'YoY'], ['op', 'Operating profit'], ['oy', 'YoY'], ['om', 'OPM'], ['omy', 'OPM chg YoY (pp)'], ['np', 'Net profit'], ['ny', 'YoY'], ['nm', 'NPM']];
  const pp = v => (v == null ? '–' : `${(v * 100 >= 0 ? '+' : '')}${(v * 100).toFixed(1)}`);
  $('cosWrap').innerHTML = `<table class="fin" id="cos"><thead><tr>${H.map(([k, t]) => `<th data-k="${k}">${t}${SORT.k === k ? (SORT.d > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr data-s="${esc(r.c.symbol)}"><td>${esc(r.name)} <span class="muted">${esc(r.c.symbol)}</span></td><td style="text-align:left">${esc(r.sector)}</td><td>${n0(r.rev)}</td><td class="${cls(r.ry)}">${pct(r.ry)}</td><td>${n0(r.op)}</td><td class="${cls(r.oy)}">${pct(r.oy)}</td><td>${pct(r.om)}</td><td class="${cls(r.omy)}">${pp(r.omy)}</td><td>${n0(r.np)}</td><td class="${cls(r.ny)}">${pct(r.ny)}</td><td>${pct(r.nm)}</td></tr>`).join('')}</tbody></table>`;
  $('cosWrap').querySelectorAll('th').forEach(th => (th.onclick = () => { const k = th.dataset.k; SORT = { k, d: SORT.k === k ? -SORT.d : k === 'name' || k === 'sector' ? 1 : -1 }; renderCos(); }));
  $('cosWrap').querySelectorAll('tbody tr').forEach(tr => (tr.onclick = () => { $('pick').value = tr.dataset.s; renderOne(); $('one').scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
}

function renderAll() { renderAgg(); renderCos(); renderOne(); renderSectors(); }
fetch('/gam-research/api/financials.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
  D = d;
  const fin = d.companies.filter(c => c.financial).length;
  $('meta').textContent = `${d.companies.length} companies with a GAM report (${fin} lenders/financials), consolidated basis, ${d.units}. Latest quarter: ${d.latest}, newest first. Revenue and net profit: ACE Equity (GAM Research base sheet), quarterly from Q1FY19, full years = sum of the four quarters; companies not in it, and operating profit, from Screener (quarterly from Q1FY24). PAT is consolidated PAT before the share of associates and joint ventures.`;
  $('lqTitle').textContent = `Latest quarter (${d.latest}) by company`;
  $('pick').innerHTML = d.companies.map(c => `<option value="${esc(c.symbol)}">${esc(c.name)} (${esc(c.symbol)})</option>`).join('');
  $('grp').querySelectorAll('button').forEach(b => (b.onclick = () => { G = b.dataset.g; $('grp').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); renderAgg(); renderCos(); renderSectors(); }));
  $('empty').onchange = () => { renderAgg(); renderOne(); renderSector(); };
  $('dbl').onchange = () => { renderAgg(); renderSectors(); };
  $('spick').onchange = renderSector;
  $('q').oninput = renderCos; $('pick').onchange = renderOne;
  renderAll();
}).catch(e => { $('meta').textContent = 'Could not load the financials data: ' + e.message; });
