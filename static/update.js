// Quarterly results update page: /static/update.html?s=SYM[&q=Q2FY27]. Reads /api/model/SYM, whose
// research.updates[] holds the update content (data/raw/SYM/research/updates/<Q>.json), research.history the
// published calls, fin the key financials and price.series the share price. A short 3-4 page note.
const QS = new URLSearchParams(location.search), SYM = (QS.get('s') || QS.get('sym') || 'TCS').toUpperCase();
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Team A, 23-Dec-2026: the sidebar's method and EPS rows were fixed to TCS ("P/E, Sep-28E", row 4). Read them from the update.
const METHOD = U => { const r = U.valuation?.rows?.[0] || []; const m = String(r[0] || 'P/E').replace(/\s*\((primary|base)\)\s*/i, '').trim(); const y = /Sep-28E/.test(r[1] || '') ? ', Sep-28E' : ''; return m + y; };
const EPSROW = U => (U.estimates.rows || []).find(r => /^EPS\b/.test(r.k || '')) || U.estimates.rows[4];
const ok = v => typeof v === 'number' && isFinite(v);
const br = (v, s) => (v < 0 ? `(${s})` : s); // losses and negative changes in brackets
const n0 = v => (ok(v) ? br(v, Math.abs(Math.round(v)).toLocaleString('en-IN')) : '–');
// Team A, 23-Dec-2026: rupee prices and targets under ₹100 keep their decimals (IRB's ₹20.5 target printed as ₹21).
const nP = v => (ok(v) && Math.abs(v) < 100 ? br(v, Math.abs(Math.round(v * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })) : n0(v));
const n1 = v => (ok(v) ? br(v, Math.abs(v).toFixed(1)) : '–');
const n2 = v => (ok(v) ? br(v, Math.abs(v).toFixed(2)) : '–');
const pc = v => (ok(v) ? br(v, `${Math.abs(v).toFixed(1)}%`) : '–');
const bp = v => (ok(v) ? br(v, `${Math.abs(Math.round(v))} bp`) : '–');
const F = { n0, n1, n2, pct: n1 };
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = d => { const [y, m, dd] = String(d).split('-'); return `${dd}-${MN[+m - 1]}-${y.slice(2)}`; };
const RC = r => (r === 'BUY' ? 'GREEN' : r === 'SELL' ? 'RED' : 'AMBER');
const srcLine = arr => `<div class="foot">Source: ${(arr || []).map(s => esc(s.t || s)).join('; ')}; GAM Research</div>`;

// Team A, 23-Dec-2026: for cost and bad-loan lines a lower actual is a beat (a lower finance cost was tagged "Miss").
// A row can set lowerBetter: true/false to override the name test.
const LOWER_BETTER = /\b(costs?|expenses?|depreciation|provisions?|impairments?|slippages?|gnpa|nnpa|gross npa|net npa|combined ratio|cost[- ]to[- ]income)\b/i;
const HIGHER_BETTER = /(profit|ebitda|earnings|income|\bless\b)/i; // 'Pre-provision profit', 'EBITDA before provisions', 'Expense ratio, 100 less'
const lowerBetter = r => (typeof r.lowerBetter === 'boolean' ? r.lowerBetter : LOWER_BETTER.test(r.k || '') && !HIGHER_BETTER.test(r.k || ''));
// Team A, 23-Dec-2026: % change against |base|, so a smaller loss reads as an improvement (a/b-1 reversed it when the base was a loss).
const rel = (a, b) => ((a - b) / Math.abs(b)) * 100;
const nm = (a, b) => a * b < 0 || Math.abs(rel(a, b)) >= 500; // across zero, or off a near-zero base: % not meaningful
const pcr = (a, b) => (nm(a, b) ? 'n.m.' : pc(rel(a, b)));
function varCell(a, b, isBp, isPp, inv) { // actual vs estimate: % (bp for margins, pp for growth rates) plus a beat/miss tag
  if (!ok(a) || !ok(b)) return '<td>–</td>';
  const T = tag => (inv ? { Beat: 'Miss', Miss: 'Beat' }[tag] || tag : tag);
  if (isPp) { const v = a - b, tag = T(v > 0.25 ? 'Beat' : v < -0.25 ? 'Miss' : 'Inline'); return `<td>${br(v, Math.abs(v).toFixed(1) + ' pp')}<span class="tag ${tag}">${tag === 'Inline' ? 'In line' : tag}</span></td>`; }
  const N = !isBp && nm(a, b), v = isBp ? (a - b) * 100 : N ? (a - b) : rel(a, b), band = isBp ? 25 : N ? 0 : 1.5;
  const tag = T(v > band ? 'Beat' : v < -band ? 'Miss' : 'Inline');
  return `<td>${isBp ? bp(v) : N ? 'n.m.' : pc(v)}<span class="tag ${tag}">${tag === 'Inline' ? 'In line' : tag}</span></td>`;
}
const chg = (a, b, isBp, isPp) => (isPp || !ok(a) || !ok(b) ? '–' : isBp ? bp((a - b) * 100) : pcr(a, b));

function resultsTable(R) {
  const rows = R.rows.map(r => `<tr><td>${esc(r.k)}</td><td><b>${F[r.f](r.a)}</b></td><td>${F[r.f](r.e)}</td>${varCell(r.a, r.e, r.bp, r.pp, lowerBetter(r))}<td>${F[r.f](r.c)}</td>${varCell(r.a, r.c, r.bp, r.pp, lowerBetter(r))}<td>${F[r.f](r.y)}</td><td>${chg(r.a, r.y, r.bp, r.pp)}</td><td>${F[r.f](r.q)}</td><td>${chg(r.a, r.q, r.bp, r.pp)}</td></tr>`).join('');
  return `<table class="t"><tr>${R.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${rows}</table><div class="foot">${esc(R.note)} Variance tags: beat/miss beyond ±1.5% (±25 bp for margins, ±0.25 pp for growth rates).</div>${srcLine(R.src)}`;
}

function ratingChart(M, H) { // share price with numbered diamonds at each GAM report date
  const first = H[0].date, from = new Date(first); from.setMonth(from.getMonth() - 12);
  const fromS = from.toISOString().slice(0, 10), to = H[H.length - 1].date;
  const ed = new Set(H.map(e => e.date)); // report-date closes join the weekly series so the line passes through each marker
  const s = M.price.series.filter(([d]) => d >= fromS && d <= to && !ed.has(d)).concat(H.map(e => [e.date, e.price])).sort((a, b) => a[0].localeCompare(b[0]));
  const W = 600, Ht = 250, L = 48, R = 14, T = 12, B = 28;
  const t0 = Date.parse(s[0][0]), t1 = Date.parse(to) + 25 * 864e5, x = d => L + (Date.parse(d) - t0) / (t1 - t0) * (W - L - R);
  const vals = s.map(p => p[1]).concat(H.map(e => e.price)), mn = Math.min(...vals) * 0.95, mx = Math.max(...vals) * 1.03;
  // Team A, 23-Dec-2026: gridline step was fixed at 250 (TCS-sized); now about five round steps for any price level.
  const st = (() => { const r = (mx - mn) / 5, e = 10 ** Math.floor(Math.log10(r || 1)); return [1, 2, 2.5, 5, 10].map(k => k * e).find(k => k >= r); })();
  const lo = Math.floor(mn / st) * st, hi = Math.ceil(mx / st) * st;
  const y = v => T + (hi - v) / (hi - lo) * (Ht - T - B);
  let g = '';
  for (let v = lo; v <= hi + st / 1e6; v += st) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#ece8dc"/><text x="${L - 6}" y="${y(v) + 3.5}" font-size="10" text-anchor="end" fill="#6b7280">${v.toLocaleString('en-IN')}</text>`;
  const ms = new Date(s[0][0]); ms.setDate(1);
  for (let m = new Date(ms); m <= new Date(to); m.setMonth(m.getMonth() + 2)) { const d = m.toISOString().slice(0, 10); if (d < s[0][0]) continue; g += `<text x="${x(d)}" y="${Ht - 10}" font-size="10" text-anchor="middle" fill="#6b7280">${m.toLocaleDateString('en-GB', { month: 'short', year: '2-digit' }).replace(' ', '-')}</text>`; }
  const path = s.map((p, i) => `${i ? 'L' : 'M'}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join('');
  const dm = H.map((e, i) => { const cx = x(e.date), cy = y(e.price), c = e.rating === 'BUY' ? '#1f8a4c' : e.rating === 'SELL' ? '#c0392b' : '#cf8f1f';
    return `<g><title>${i + 1}. ${dt(e.date)}: ${e.rating}, TP ₹${nP(e.tp)}, price ₹${nP(e.price)}</title><path d="M${cx},${cy - 9} L${cx + 7},${cy} L${cx},${cy + 9} L${cx - 7},${cy} Z" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${i % 2 ? cy + 22 : cy - 13}" font-size="11" font-weight="700" text-anchor="middle" fill="#0d1f44">${i + 1}</text></g>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${Ht}" width="100%" role="img" aria-label="Share price with GAM rating markers">${g}<line x1="${L}" x2="${W - R}" y1="${Ht - B}" y2="${Ht - B}" stroke="#9ca3af"/><path d="${path}" fill="none" stroke="#0d1f44" stroke-width="2"/>${dm}</svg>`;
}

function keyFin(M, U) {
  const f = { ...M.fin }, nA = f.nActual, sh = M.forecast.F.shares;
  // Team A, 23-Dec-2026: lenders (fin.patAttrib) take the engine's EPS, which uses owners' profit and each year's share count
  // (IFCI minorities; FEDERALBNK, MANAPPURAM, IIFL share issues). Others keep unrounded PAT / shares, as in the estimates table.
  const FE = M.forecast.F.eps;
  f.eps = f.eps.map((v, i) => (i < nA ? v : f.patAttrib && FE && FE[i - nA] != null ? FE[i - nA] : sh ? f.pat[i] / sh : v));
  const cols = [nA - 2, nA - 1, nA, nA + 1, nA + 2].filter(i => i >= 0 && i < f.labels.length), px = U.price;
  const row = (k, fn, cls = '') => `<tr${cls}><td>${k}</td>${cols.map(i => `<td class="${i >= nA ? 'e' : ''}">${fn(i)}</td>`).join('')}</tr>`;
  const yearTo = f.labels.some(l => /^CY/.test(String(l))) ? 'December' : 'March'; // Team A, 23-Dec-2026: was "March" for every company
  // Team A, 23-Dec-2026: the engine's EPS growth is eps / prev - 1, which flips the sign when the base is a loss (OLAELEC showed a
  // narrowing loss as (23.4)%). Off a loss base, or across zero, recompute against |base| as the change columns do; else unchanged.
  const epsG = i => { const a = f.eps[i], b = i > 0 ? f.eps[i - 1] : null;
    if (!ok(a) || !ok(b) || b === 0 || b > 0 && a >= 0) return n1(f.epsGrowth[i]);
    return nm(a, b) ? 'n.m.' : n1(rel(a, b)); };
  return `<table class="t"><tr><th>Year to ${yearTo} (₹ cr)</th>${cols.map(i => `<th class="${i >= nA ? 'e' : ''}">${f.labels[i]}</th>`).join('')}</tr>
  ${row('Revenue', i => n0(f.sales[i]))}${row('growth (%)', i => n1(f.salesGrowth[i]))}${row('EBITDA', i => n0(f.ebitda[i]))}${row('EBITDA margin (%)', i => n1(f.ebitdaMargin[i]))}
  ${row('EBIT margin (%)', i => n1(f.ebitMargin[i]))}${row('PAT', i => n0(f.pat[i]))}${row('EPS (₹)', i => n1(f.eps[i]))}${row('EPS growth (%)', i => epsG(i))}
  ${row('DPS (₹)', i => n1(f.dps[i]))}${row('ROE (%)', i => n1(f.roe[i]))}${row(`P/E at ₹${n0(px)} (x)`, i => (f.eps[i] > 0 ? n1(px / f.eps[i]) : 'n.m.'))}</table>
  <div class="foot">${SYM === 'TCS' ? 'FY26 EPS after ₹4,868 cr of one-offs (₹146.0 before them). ' : U.keyFinNote ? esc(U.keyFinNote) + ' ' : ''}Estimates before exceptional items. Source: Company, Screener.in, GAM Research</div>`;
}

function render(M) {
  const ups = M.research?.updates || [];
  const U = (QS.get('q') && ups.find(u => u.quarter === QS.get('q'))) || ups[ups.length - 1];
  if (!U) return (document.getElementById('app').innerHTML = `<div class="page"><h2>No results update on file for ${esc(SYM)}</h2></div>`);
  document.title = `${M.meta.name} · ${U.quarter} Results Update · GAM Research`;
  document.getElementById('lnkIc').href = `/gam-research/company/${SYM}/initiation/`;
  document.getElementById('dlXls').href = `/gam-research/api/excel/${SYM}.xlsx`;
  const ev = (M.research.history?.events || []).filter(e => e.rating && e.date <= U.date);
  const H = ev.some(e => e.date === U.date) ? ev : ev.concat([{ date: U.date, rating: U.rating, tp: U.tp, price: U.price, draft: true }]);
  const nm = M.meta.name.replace(/ Ltd$/, ''), rh = `<div class="runhead"><span><b>${esc(nm)}</b> · ${esc(U.quarter)} results update</span><span>RESULTS UPDATE · ${dt(U.date)} · GAM Research</span></div>`;
  const RK = { BUY: 3, HOLD: 2, SELL: 1 }; // Team A, 23-Dec-2026: a change printed 'BUY (BUY)'; now 'upgraded from HOLD'
  const kept = U.rating === U.prev.rating ? 'maintained' : `${RK[U.rating] > RK[U.prev.rating] ? 'upgraded' : 'downgraded'} from ${U.prev.rating}`;
  const side = `<div class="side"><h5>Rating & target</h5><table>
    <tr><td>Rating</td><td><span class="flag ${RC(U.rating)}">${U.rating}</span> (${kept})</td></tr>
    <tr><td>Target price</td><td>₹${nP(U.tp)}</td></tr><tr><td>Previous target</td><td>₹${nP(U.prev.tp)} (${dt(U.prev.date)})</td></tr>
    <tr><td>Change in target</td><td>${pc((U.tp / U.prev.tp - 1) * 100)}</td></tr>
    <tr><td>Price (${dt(U.priceDate)})</td><td>₹${nP(U.price)}</td></tr><tr><td>Upside</td><td>${pc(U.upside)}</td></tr>
    <tr><td>Bull / bear</td><td>₹${nP(U.bull)} / ₹${nP(U.bear)}</td></tr></table>
    <h5>Stock data</h5><table><tr><td>${/^\d+$/.test(SYM) ? 'BSE code' : 'NSE'}</td><td>${esc(SYM)}</td></tr><tr><td>Market cap</td><td>₹${n0(M.meta.marketCap)} cr</td></tr>
    <tr><td>52-week high / low</td><td>₹${nP(M.price.high52)} / ₹${nP(M.price.low52)}</td></tr><tr><td>Results date</td><td>${dt(U.resultDate)}</td></tr>
    <tr><td>Method</td><td>${esc(METHOD(U))}</td></tr></table>
    <h5>EPS (₹)</h5><table>${U.estimates.years.map((y, i) => `<tr><td>${y} new / old</td><td>${n1(EPSROW(U).neu[i])} / ${n1(EPSROW(U).old[i])}</td></tr>`).join('')}</table></div>`;
  const p1 = `<div class="page">${rh}<div class="cover"><div>
    <div class="meta">${esc(M.meta.sectorPath.slice(-1)[0] || '')} · ${esc(U.quarter)} results, ${dt(U.resultDate)}</div>
    <div class="company">${esc(nm)}</div><div><span class="rating ${U.rating}">${U.rating}</span> <b style="margin-left:8px;color:var(--navy)">TP ₹${nP(U.tp)}</b></div>
    <h1>${esc(U.title)}</h1><div class="verdict">${esc(U.verdict)}</div>
    <ul class="tk">${U.takeaways.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>${side}</div>
    <h3 class="sec">${esc(U.quarter)}: actual vs GAM estimate and consensus</h3>${resultsTable(U.results)}</div>`;
  // Team A, 23-Dec-2026: the headings were TCS's ("Industry vertical / Geography", constant-currency growth) on every
  // company's note. TCS keeps them; others use ops.verticalsHead / geosHead / cols if set, else neutral headings.
  const O = U.ops, isT = SYM === 'TCS', C = O.cols || (isT ? ['QoQ CC', 'YoY CC'] : ['QoQ (%)', 'YoY (%)']);
  const gt = (t, rows) => `<table class="t"><tr><th>${esc(t)}</th><th>${esc(C[0])}</th><th>${esc(C[1])}</th></tr>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${pc(r[1])}</td><td>${pc(r[2])}</td></tr>`).join('')}</table>`;
  const p2 = `<div class="page">${rh}<h3 class="sec" style="margin-top:0">Operating metrics</h3><div class="two"><div>${gt(O.verticalsHead || (isT ? 'Industry vertical' : 'Business lines'), O.verticals)}</div><div>${gt(O.geosHead || (isT ? 'Geography' : 'Other metrics'), O.geos)}</div></div>
    <table class="t" style="margin-top:12px"><tr><th>Key metric</th><th>${esc(U.quarter)}</th><th>Previous quarter</th><th style="text-align:left">Comment</th></tr>${O.kpis.map(k => `<tr><td>${esc(k[0])}</td><td><b>${esc(k[1])}</b></td><td>${esc(k[2])}</td><td class="w">${esc(k[3])}</td></tr>`).join('')}</table>${srcLine(O.src)}
    <h3 class="sec">Management commentary</h3>${U.quotes.map(q => `<blockquote>“${esc(q.text)}”<span class="w">${esc(q.who)} · ${esc(q.src)}</span></blockquote>`).join('')}</div>`;
  const E = U.estimates, yh = E.years.map(y => `<th class="g" colspan="3">${y}</th>`).join('');
  const er = E.rows.map(r => `<tr><td>${esc(r.k)}</td>${E.years.map((_, i) => `<td>${F[r.f](r.old[i])}</td><td><b>${F[r.f](r.neu[i])}</b></td><td>${r.bp ? bp((r.neu[i] - r.old[i]) * 100) : pcr(r.neu[i], r.old[i])}</td>`).join('')}</tr>`).join('');
  // Team A, 23-Dec-2026: rupee-sized drivers printed as "3750.0" (GMDCLTD); a row whose values are all whole numbers of 100+,
  // or any of 1,000+, now prints without decimals and with grouping. Other rows unchanged (INR rates 2 dp, the rest 1 dp).
  const dfmt = d => { const v = [...d[1], ...d[2]].filter(ok); return /INR/.test(d[0]) ? n2 : v.some(x => Math.abs(x) >= 1000) || (v.length && v.every(x => Number.isInteger(x)) && v.some(x => Math.abs(x) >= 100)) ? n0 : n1; };
  const dr = E.drivers.map(d => `<tr><td class="w" style="color:var(--muted)">${esc(d[0])}</td>${E.years.map((_, i) => `<td>${dfmt(d)(d[1][i])}</td><td>${dfmt(d)(d[2][i])}</td><td>${/margin/.test(d[0]) ? bp((d[2][i] - d[1][i]) * 100) : ''}</td>`).join('')}</tr>`).join('');
  const Vn = U.valuation;
  const p3 = `<div class="page">${rh}<h3 class="sec" style="margin-top:0">Our view: what changed</h3>${U.view.map(p => `<p class="b">${esc(p)}</p>`).join('')}
    <h3 class="sec">Change in estimates</h3><table class="t"><tr><th rowspan="2">₹ cr</th>${yh}</tr><tr>${E.years.map(() => '<th>Old</th><th>New</th><th>Chg</th>').join('')}</tr>${er}${dr}</table>
    <div class="foot">Old = initiation (${dt(U.prev.date)}). Change in % (margins in bp); negatives in brackets. Source: GAM Research</div>
    <div class="two"><div><h3 class="sec">Valuation</h3><table class="t"><tr><th>Method</th><th style="text-align:left">Basis</th><th>₹/share</th></tr>${Vn.rows.map(r => `<tr><td>${esc(r[0])}</td><td class="w">${esc(r[1])}</td><td>${nP(r[2])}</td></tr>`).join('')}</table>
    <p class="b" style="margin-top:8px">${esc(Vn.text)}</p></div><div><h3 class="sec">Bull / base / bear</h3><table class="t"><tr><th>Case</th><th>TP (₹)</th><th>vs price</th><th style="text-align:left">Assumes</th></tr>${Vn.scen.map(s => `<tr><td>${s[0]}</td><td><b>${nP(s[1])}</b></td><td>${pc((s[1] / U.price - 1) * 100)}</td><td class="w">${esc(s[2])}</td></tr>`).join('')}</table>
    <h3 class="sec">Risks</h3><ul class="tk">${U.risks.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div></div></div>`;
  const ht = `<table class="t"><tr><th>No.</th><th>Date</th><th>Rating</th><th>TP (₹)</th><th>Share price (₹)</th></tr>${H.map((e, i) => `<tr><td>${i + 1}</td><td>${dt(e.date)}</td><td><span class="flag ${RC(e.rating)}">${e.rating}</span></td><td>${nP(e.tp)}</td><td>${e.price.toLocaleString('en-IN')}</td></tr>`).join('')}</table>`;
  const p4 = `<div class="page">${rh}<h3 class="sec" style="margin-top:0">Rating history</h3><div class="rh"><div>${ratingChart(M, H)}</div><div>${ht}<div class="foot">GAM Research calls on ${esc(nm)}: initiation and each results update. Price = closing price on the report date.${H.some(e => e.draft) ? ' Marker for this report: not yet published to the library.' : ''}</div></div></div><div class="foot">Source: Screener.in (prices), GAM Research</div>
    <h3 class="sec">Key financials</h3>${keyFin(M, U)}
    <div class="disc"><b>As of.</b> ${esc(U.asOfNote)} <b>Sources:</b> ${U.sources.map(s => `${esc(s.t)}${s.url ? ` (<a href="${esc(s.url)}">link</a>)` : ''}`).join('; ')}.<br><b>Rating rule:</b> BUY ≥ +15% upside to target, HOLD −5% to +15%, SELL below −5%, on the report-date close. For internal use by GAM; not investment advice.</div></div>`;
  document.getElementById('app').innerHTML = p1 + p2 + p3 + p4;
}

fetch(`/gam-research/api/model/${encodeURIComponent(SYM)}.json`, { cache: 'no-cache' }).then(r => r.json()).then(render).catch(e => (document.getElementById('app').innerHTML = `<div class="page">Could not load ${esc(SYM)}: ${esc(e.message)}</div>`));
