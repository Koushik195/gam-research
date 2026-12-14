// KPITTECH: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the regime
// -break check, the IT sector factor (KPIT is outside the nine-name set, so the full set's five-year median applies), the
// derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before exceptional and acquisition-accounting
//        items: FY26 Rs23.72 (reported Rs23.25 + Labour Codes Rs46.94 cr post-tax - N-Dream remeasurement and earn-out gains
//        Rs46.57 cr pre-tax at 26.6%); FY25 Rs28.17 (reported Rs30.63 less the Rs45 cr insurance gain and the Rs47.06 cr Qorix
//        ownership gain at 26.9%). FY27E-29E are ours and carry none. Reported EPS and the company's own definition
//        (Labour Codes only, FY26 Rs24.96) are sensitivity rows.
//   Trough rule (on that EPS): forward EPS a loss or below half the highest EPS of the previous three years. Tested in
//        TROUGH_ROWS: FY27E is ~72% of FY25's Rs28.17, so it does not bite; the 24-Nov turnaround rule does not apply.
//   Regime break: see BREAK and the byFy medians printed below; per the 1-Dec decision the base keeps the five-year rule and
//        the post-break window, with its own same-window factor, is a flagged row.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings (incl. leases) - cash - investments, plus the Qorix JV
//        stake (not cash) and acquisition payables (debt-like) for Mar-25 and Mar-26 (AR FY26), at the latest March balance
//        sheet public by end-May, over the next full year's EBITDA (Screener basis, after FX and Qorix losses).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPITTECH.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KPITTECH', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KPITTECH', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2026-02-01', TT_FROM = '2024-06-01', L6 = '2026-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], ERD5 = ['TATAELXSI', 'CYIENT', 'LTTS'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener (attributable = Net Profit); forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b], EPS26ADJ = C.fy26.epsPreExc;
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
ND[2025] += C.fy25.qorixInvCr + C.fy25.acqPayablesCr; ND[2026] += C.fy26.qorixInvCr + C.fy26.acqPayablesCr;
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2025: C.fy25.epsPreExc, 2026: EPS26ADJ }, adjCo = { ...rep, 2026: C.fy26.epsPreExcCoDef };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) }; });

// ---- Forward P/E: house points (forwardMedian), FY26-forward points restated to EPS before the Labour Codes charge
const toAdj = (ser, by = adj) => ser.map(([d, pe]) => { const y = fyOf(d); return [d, by[y] !== rep[y] ? r1(pe * rep[y] / by[y]) : pe]; });
const FM5 = forwardMedian('KPITTECH', M, { from: FROM }), FMB = forwardMedian('KPITTECH', M, { from: BREAK });
const FML6 = forwardMedian('KPITTECH', M, { from: L6 });
const sBase = toAdj(FM5.series), sRep = FM5.series, sBreak = toAdj(FMB.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HL6 = stat(FML6.series), HCO = stat(toAdj(FM5.series, adjCo));
const sLong = toAdj(forwardSeries('KPITTECH', M, 'eps').filter(([d]) => d >= '2016-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const PRE = stat(sLong.filter(([d]) => d < '2021-04-01')), MID = stat(sLong.filter(([d]) => d >= FROM && d < BREAK));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('KPITTECH', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, 'TECHM', 'TATAELXSI', 'KPITTECH', 'CYIENT', 'TATATECH'], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FL6 = factorOver(L6), OWN = rowOf('KPITTECH', W5), TECHM = rowOf('TECHM', W5);
const erdRows = [...ERD5.map(s => rowOf(s, W5)), rowOf('TATATECH', TT_FROM)];
const FERD = { rows: erdRows, pe: medI(erdRows.map(r => r.move)), ev: medI(erdRows.map(r => r.moveEv)) };
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: KPITTECH five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional and acquisition-accounting items) × five-year sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (FY25 with its one-off gains, FY26 after the Labour Codes charge and with the acquisition gains)', HR.med, REF.f5.pe],
  ['Company definition (FY26 before the Labour Codes charge only)', HCO.med, REF.f5.pe],
  ['Post-break window from 1-Feb-2026 (after the Q3FY26 miss and the AI sell-off), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last six months only (from 1-Apr-2026, five points), its own same-window factor (not the rule)', HL6.med, FL6.pe],
  ['ER&D factor instead (Tata Elxsi, Cyient, LTTS five-year; Tata Technologies since Jun-2024)', HB.med, FERD.pe],
  ['KPIT\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
  ['Pre-boom history (FY20-FY21 forward median since listing; not the rule, no factor)', PRE.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, TT_FROM, L6, HL6, FL6, SET, ERD5, P, F5, FBRK, FERD, OWN, TECHM, REF, K5, K5EV, HB, HR, HCO, HBRK, HEV, HEVB, PRE, MID, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH26, EPS26, EPS26ADJ, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', HR.med, 'HBRK', JSON.stringify(HBRK), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, '\nPRE', JSON.stringify(PRE), 'MID', JSON.stringify(MID));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FL6', FL6.pe, 'HL6', JSON.stringify(HL6), 'FERD', FERD.pe, FERD.ev, JSON.stringify(FERD.rows.map(r => [r.s, r.cur, r1(r.med), r.move])), 'OWN', JSON.stringify(OWN), 'TECHM', TECHM.move);
  console.log('FBRK rows', JSON.stringify(FBRK.rows.map(r => [r.s, r1(r.med), r.move])));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
}
