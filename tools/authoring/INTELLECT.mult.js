// INTELLECT: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough and turnaround
// tests, the IT sector factor (Intellect is outside the nine-name IT set, so the full set's five-year median applies), the
// derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before exceptional items: FY26 Rs26.38 (PAT before
//        the Labour Codes gratuity charge, Rs368.51 cr, over 13.968 cr year-end shares); FY23-FY25 had none in the window.
//        FY27E-29E are ours and carry none. Reported EPS is a sensitivity row; so is EPS with all development spend expensed.
//   Trough rule: forward EPS a loss or below half the highest EPS of the previous three years. Turnaround rule (24-Nov): an
//        upward structural break inside the window. FY20 Rs1.21 -> FY21 Rs19.76 sits before the window (points from Apr-2021
//        use FY23 EPS onwards), so neither applies; profits were volatile (FY22 Rs25.94 -> FY23 Rs19.69, -24%) but FY23 is 76%
//        of the prior peak, above the 50% line.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings (leases) - cash - investments (Screener), using the
//        company's own cash position for Mar-25 and Mar-26 (incl. non-current deposits, excl. the associate stake), at the
//        latest March balance sheet public by end-May, over the next full year's EBITDA (Screener basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INTELLECT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INTELLECT', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INTELLECT', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2026-02-01', LONG = '2019-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], BANKSW = ['OFSS', 'NEWGEN'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener after the patch (attributable); forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b], EPS26ADJ = C.fy26.epsPreExc;
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
ND[2025] = A.borrowings[b - 1] - C.fy25.cashCo; ND[2026] = A.borrowings[b] - C.fy26.cashCo;
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2026: EPS26ADJ };
// Development expensed instead of capitalised: EPS less (capitalised - amortisation of own products) after 25% tax.
// Actuals FY24-FY26 (AR FY25/FY26); FY28E-29E GAM estimate (capitalisation Rs215/235 cr vs amortisation Rs200/225 cr).
const CAP = C.capitalisation, boost = { 2024: CAP.additions[0] - CAP.amortisation[0], 2025: CAP.additions[1] - CAP.amortisation[1], 2026: CAP.additions[2] - CAP.amortisation[2], 2027: 20, 2028: 15, 2029: 10 };
const exp = Object.fromEntries(Object.entries(adj).map(([y, e]) => [y, boost[y] ? e - boost[y] * 0.75 / (SH[y] || SH26) : e]));
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) }; });

// ---- Forward P/E: house points (forwardMedian), FY26-forward points restated to EPS before the Labour Codes charge
const toAdj = (ser, by = adj) => ser.map(([d, pe]) => { const y = fyOf(d); return [d, by[y] !== rep[y] ? r1(pe * rep[y] / by[y]) : pe]; });
const FM5 = forwardMedian('INTELLECT', M, { from: FROM }), FMB = forwardMedian('INTELLECT', M, { from: BREAK });
const sBase = toAdj(FM5.series), sRep = FM5.series, sBreak = toAdj(FMB.series), sExp = toAdj(FM5.series, exp);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HEXP = stat(sExp);
const sLong = toAdj(forwardSeries('INTELLECT', M, 'eps').filter(([d]) => d >= LONG && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const MID = stat(sBase.filter(([d]) => d < BREAK));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('INTELLECT', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, ...BANKSW, 'INTELLECT'], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FBS = factorOver(W5, BANKSW), OWN = rowOf('INTELLECT', W5), OFSSR = FBS.rows[0];
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: INTELLECT five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const epsSep28 = (adj[2028] + adj[2029]) / 2, epsSep28Exp = (exp[2028] + exp[2029]) / 2;
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional items) × five-year IT sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (FY26 after the Labour Codes charge)', HR.med, REF.f5.pe],
  ['Development spend expensed, not capitalised (history and forecast EPS both restated)', HEXP.med, REF.f5.pe, epsSep28Exp],
  ['Post-break window from 1-Feb-2026 (after the Q3FY26 miss and the software sell-off), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Banking-software factor instead: Oracle Financial Services alone (five-year)', HB.med, OFSSR.move],
  ['Banking-software factor instead: Oracle Financial Services and Newgen, median (five-year)', HB.med, FBS.pe],
  ['Intellect\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
].map(([k0, med, f, eps]) => ({ k: k0, med, f, m: half(med * k(f)), eps: eps || null }));
module.exports = { FROM, W5, BREAK, LONG, SET, BANKSW, P, F5, FBRK, FBS, OWN, OFSSR, REF, K5, K5EV, HB, HR, HBRK, HEXP, HEV, HEVB, MID, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, exp, boost, EBITDA, ND, SH26, EPS26, EPS26ADJ, epsSep28Exp, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', HR.med, 'HEXP', JSON.stringify(HEXP), 'HBRK', JSON.stringify(HBRK), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, 'MID', MID.med);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2], x[3], x[4]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FBS', FBS.pe, FBS.ev, JSON.stringify(FBS.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.curEv, r1(r.medEv), r.moveEv])), 'OWN', JSON.stringify(OWN));
  console.log('F5 rows', JSON.stringify(F5.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.moveEv])));
  console.log('MULT', JSON.stringify(MULT), 'eps sep28', r1(epsSep28), 'exp', r1(epsSep28Exp)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m, s.eps ? r1(s.eps) : ''));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
  console.log('exp', JSON.stringify(Object.fromEntries(Object.entries(exp).filter(([y]) => y >= 2022).map(([y, v]) => [y, r1(v)]))), 'ND', JSON.stringify(ND));
}
