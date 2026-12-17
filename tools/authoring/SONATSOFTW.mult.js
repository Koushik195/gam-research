// SONATSOFTW: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the
// regime-break check, the IT sector factor (Sonata is outside the nine-name set, so the full set's five-year median applies),
// the derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping; Screener EPS is restated for the 1:3 and 1:1 bonus issues).
//        Base EPS is before exceptional items (A18 batch practice; they are material in two years):
//          FY24 Rs17.23 = reported Rs11.00 x Rs483.2 cr / Rs308.5 cr (PAT before / after the Quant earn-out fair-value charge
//               and the US$21m write-off; Q4FY25 presentation);
//          FY26 Rs18.24 = reported Rs16.56 + Rs47.1 cr / 28.04 cr shares (net Rs62.85 cr charge: receivable allowance
//               Rs96.95 cr, earn-out write-back Rs65.38 cr, Labour Codes Rs31.28 cr; AR FY26; tax at 25% is our estimate).
//        FY27E-29E are ours and carry none. Reported EPS is a sensitivity row.
//   Trough rule: forward EPS a loss or below half the highest EPS of the previous three years: none on either basis
//        (reported FY24 Rs11.00 is 68% of FY23's Rs16.12). The 24-Nov turnaround rule does not apply.
//   Regime break: the stock re-rated to 30-45x in FY24 (Quant acquisition, 'fastest-growing IT firm' pitch, 34% US$ growth)
//        and has de-rated since as US$ revenue stalled. Per the 1-Dec decision the base keeps the five-year rule; the window
//        from 1-Apr-2025 (after growth stopped), with its own same-window factor, is a flagged row.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings (incl. leases) + Quant deferred consideration
//        (Mar-24 Rs989.5 cr, Mar-25 Rs409.3 cr, Mar-26 Rs53.3 cr; AR FY26; Mar-23 not compiled) - cash - investments at the
//        latest March balance sheet public by end-May, over the next full year's EBITDA (Screener basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SONATSOFTW.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SONATSOFTW', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SONATSOFTW', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2025-04-01', L6 = '2026-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], MID = ['COFORGE', 'PERSISTENT', 'MPHASIS', 'LTTS'];
const PEERS = ['BSOFT', 'ZENSARTECH', 'CYIENT', 'HEXT', 'MPHASIS', 'COFORGE', 'PERSISTENT'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener; forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b];
const X24 = C.history.fy24Exceptional, EPS24ADJ = r1(A.eps[b - 2] * X24.patBeforeCr / X24.patAfterCr * 100) / 100, EPS26ADJ = C.fy26.epsBeforeExceptional;
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
const EARNOUT = { 2024: 989.5, 2025: 409.3, 2026: 53.3 }; Object.entries(EARNOUT).forEach(([y, v]) => { ND[y] += v; });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2024: EPS24ADJ, 2026: EPS26ADJ };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]), pkR = Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, ratioRep: rep[y] / pkR, trough: trough(adj, y) || trough(rep, y) }; });

// ---- Forward P/E: house points (forwardMedian, reported EPS) restated to EPS before exceptional items
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('SONATSOFTW', M, { from: FROM }), FMB = forwardMedian('SONATSOFTW', M, { from: BREAK }), FML6 = forwardMedian('SONATSOFTW', M, { from: L6 });
if (FM5.troughYears && FM5.troughYears.length) console.warn('WARNING: SONATSOFTW forwardMedian reports trough years', FM5.troughYears);
const sRep = FM5.series, sBase = toAdj(FM5.series), sBreak = toAdj(FMB.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HL6 = stat(toAdj(FML6.series));
const sLong = toAdj(forwardSeries('SONATSOFTW', M, 'eps').filter(([d]) => d >= '2016-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const PRE = stat(sLong.filter(([d]) => d < FROM));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('SONATSOFTW', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...new Set([...SET, ...PEERS, 'TECHM', 'SONATSOFTW'])], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FL6 = factorOver(L6), FMID = factorOver(W5, MID), OWN = rowOf('SONATSOFTW', W5);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021), as ZENSARTECH, BSOFT, CYIENT
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: SONATSOFTW five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional items) × five-year sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (after the FY24 and FY26 exceptional items)', HR.med, REF.f5.pe],
  ['Window from 1-Apr-2025 (after US$ growth stopped), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last six months only (from 1-Apr-2026), its own same-window factor (not the rule)', HL6.med, FL6.pe],
  ['Mid-cap factor instead (Coforge, Persistent, Mphasis, LTTS; same five-year window)', HB.med, FMID.pe],
  ['Sonata\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
  ['Pre-window history (FY17-FY21 forward median; not the rule, no factor)', PRE.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, L6, HL6, FL6, SET, MID, PEERS, P, F5, FBRK, FMID, OWN, REF, K5, K5EV, HB, HR, HBRK, HEV, HEVB, PRE, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH26, EPS26, EPS26ADJ, EPS24ADJ, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', JSON.stringify(HR), '\nHBRK', JSON.stringify(HBRK), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, '\nPRE', JSON.stringify(PRE), 'adj', EPS24ADJ, EPS26ADJ, 'trYears', JSON.stringify(FM5.troughYears), FM5.median, FM5.medianAll);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FL6', FL6.pe, 'HL6', JSON.stringify(HL6), 'FMID', FMID.pe, FMID.ev, 'OWN', JSON.stringify(OWN));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), r1(t.ratioRep * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
  console.log('P', JSON.stringify(PEERS.concat('SONATSOFTW').map(s => [s, P[s].mcapCr, P[s].pe, P[s].evEbitda, P[s].ebitdaMargin, P[s].roe])));
}
