// NEWGEN: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the regime-break
// check, the IT sector factor (Newgen is outside the nine-name IT set, so the full set's five-year median applies, as INTELLECT,
// OFSS and SONATSOFTW), the derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping; Screener EPS is restated for the 1:1 bonus of Jan-2024 and is
//        on shares in issue incl. the ESOP/RSU trusts). Base EPS is before exceptional items (A18 batch practice): FY26 Rs23.49
//        = PAT before the Labour Codes charge and the Qatar legal claim, Rs334.3 cr (company, net of tax; Q1FY27 presentation)
//        over 14.2318 cr shares. No other year in the window had material exceptional items. FY27E-29E are ours and carry none.
//        Reported EPS is a sensitivity row.
//   Trough rule: forward EPS a loss or below half the highest EPS of the previous three years: none (EPS rose every year from
//        FY21 to FY25; FY26 reported Rs21.12 is 95% of FY25). The 24-Nov turnaround rule does not apply (no loss or near-zero EPS).
//   Regime breaks: the stock re-rated from 12-18x forward earnings (FY22-FY23) to 40-65x in 2024 on 25-28% growth, then
//        de-rated through 2025 and fell to under 20x after the Q3FY26 results (20-Jan-2026) as licence revenue fell and software
//        stocks sold off. Per the 1-Dec decision the base keeps the rule (all points since Apr-2021); the post-break window
//        (from 21-Jan-2026), the last twelve months and the pre-re-rating window, each with its own same-window factor, are
//        flagged rows.
//   EV/EBITDA (cross-check): EV = price x that year's shares + lease liabilities - cash - investments (Screener), using the
//        gross treasury incl. non-current deposits for Mar-25 and Mar-26 (AR FY26), at the latest March balance sheet public
//        by end-May, over the next full year's EBITDA (Screener basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NEWGEN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NEWGEN', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NEWGEN', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2026-01-21', L12 = '2025-10-01', RERATE = '2023-07-01', LONG = '2018-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], PROD = ['OFSS', 'INTELLECT'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener; forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b], EPS26ADJ = C.fy26.epsPreExc;
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
ND[2025] = A.borrowings[b - 1] - C.fy25.cashCo; ND[2026] = A.borrowings[b] - C.fy26.cashCo;
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2026: EPS26ADJ };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) || trough(rep, y) }; });

// ---- Forward P/E: house points (forwardMedian), FY26-forward points restated to EPS before exceptional items
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('NEWGEN', M, { from: FROM }), FMB = forwardMedian('NEWGEN', M, { from: BREAK }), FML = forwardMedian('NEWGEN', M, { from: L12 });
if (FM5.troughYears && FM5.troughYears.length) console.warn('WARNING: NEWGEN forwardMedian reports trough years', FM5.troughYears);
const sBase = toAdj(FM5.series), sRep = FM5.series, sBreak = toAdj(FMB.series), sL12 = toAdj(FML.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HL12 = stat(sL12), HPRE = stat(sBase.filter(([d]) => d < RERATE)), HPOST = stat(sBase.filter(([d]) => d >= RERATE));
const sLong = toAdj(forwardSeries('NEWGEN', M, 'eps').filter(([d]) => d >= LONG && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('NEWGEN', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, ...PROD, 'TECHM', 'NEWGEN'], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FL12 = factorOver(L12), FPROD = factorOver(W5, PROD), OWN = rowOf('NEWGEN', W5);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021), as INTELLECT, OFSS, SONATSOFTW
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: NEWGEN five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional items) × five-year IT sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (FY26 after the Labour Codes charge and the legal claim)', HR.med, REF.f5.pe],
  ['Post-break window from 21-Jan-2026 (after the Q3FY26 results and the software sell-off), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last twelve months (from 1-Oct-2025), its own same-window factor — FLAG', HL12.med, FL12.pe],
  ['Before the re-rating only (Apr-2021 to Jun-2023), no factor (not the rule)', HPRE.med, 0],
  ['Re-rated period only (Jul-2023 onwards) × five-year factor (not the rule)', HPOST.med, REF.f5.pe],
  ['Software-product factor instead: Oracle Financial Services and Intellect, median (five-year)', HB.med, FPROD.pe],
  ['Newgen\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, L12, RERATE, LONG, SET, PROD, P, F5, FBRK, FL12, FPROD, OWN, REF, K5, K5EV, HB, HR, HBRK, HL12, HPRE, HPOST, HEV, HEVB, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH26, EPS26, EPS26ADJ, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', HR.med, 'HBRK', JSON.stringify(HBRK), 'HL12', JSON.stringify(HL12), 'HPRE', JSON.stringify(HPRE), 'HPOST', JSON.stringify(HPOST), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2], x[3], x[4]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FL12', FL12.pe, 'FPROD', FPROD.pe, FPROD.ev, JSON.stringify(FPROD.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.moveEv])), 'OWN', JSON.stringify(OWN));
  console.log('F5 rows', JSON.stringify(F5.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.moveEv])));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length, 'ND', JSON.stringify(ND));
}
