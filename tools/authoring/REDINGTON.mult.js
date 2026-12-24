// REDINGTON: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the
// regime-break check, the sector factor and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before exceptional items (A18 batch practice; they
//        are material in two years, AR FY26 note 35, attributable to shareholders after non-controlling interests):
//          FY25 Rs17.14 = (Rs1,604.84 cr - Paynet sale gain Rs265.12 cr) / 78.1774 cr shares (reported Rs20.53);
//          FY26 Rs20.02 = (Rs1,490.22 cr + Arena trade-name impairment Rs75.24 cr) / 78.1774 cr (reported Rs19.06).
//        FY27E-29E are ours and carry none. Reported EPS is a sensitivity row.
//   Trough rule: forward EPS a loss or below half the highest EPS of the previous three years: none. Not a turnaround.
//   Regime break: forward P/E 8-9x in FY22-23, ~11x from FY24 as SSG/TSG grew and ROCE held. Per the 1-Dec decision the base
//        keeps the rule; the window from 1-Apr-2024 with its own same-window factor is a flagged row.
//   EV/EBITDA (cross-check): EV = price x shares + borrowings - cash at the latest March balance sheet public by end-May, over
//        the next full year's EBITDA (Screener basis). Factoring (off balance sheet) is not in EV.
//   SECTOR SET: see the note at the top of REDINGTON.ctx.js (IT set in the base; retail, EMS and Rashi Peripherals as rows).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'REDINGTON.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'REDINGTON', 'screener.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2024-04-01', L12 = '2025-10-01', RPFROM = '2024-06-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const RETAIL = ['DMART', 'TRENT', 'METROBRAND', 'BATAINDIA', 'PAGEIND'];
const EMS = ['PGEL', 'HAVELLS', 'BLUESTARCO', 'WHIRLPOOL', 'POLYCAB'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener (attributable, after the patch); forecasts: ours
const SH_CR = 78.1774, b = A.labels.length - 1;
const EXC = { 2025: { pat: 1604.84, exc: 265.12 }, 2026: { pat: 1490.22, exc: -75.24 } }; // AR FY26 note 35 and P&L
const ADJ = Object.fromEntries(Object.entries(EXC).map(([y, v]) => [y, Math.round((v.pat - v.exc) / SH_CR * 100) / 100]));
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, ...ADJ };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(adj[y - 1], adj[y - 2], adj[y - 3]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) || trough(rep, y) }; });

// ---- Forward P/E: house points (forwardMedian, reported EPS) restated to EPS before exceptional items
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('REDINGTON', M, { from: FROM }), FMB = forwardMedian('REDINGTON', M, { from: BREAK }), FM12 = forwardMedian('REDINGTON', M, { from: L12 });
if (FM5.troughYears && FM5.troughYears.length) console.warn('WARNING: REDINGTON forwardMedian reports trough years', FM5.troughYears);
const sRep = FM5.series, sBase = toAdj(FM5.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(toAdj(FMB.series)), H12 = stat(toAdj(FM12.series));
const sLong = toAdj(forwardSeries('REDINGTON', M, 'eps').filter(([d]) => d >= '2016-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const PRE = stat(sLong.filter(([d]) => d < FROM));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('REDINGTON', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH_CR) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factors (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const ALL = [...new Set([...SET, ...RETAIL, ...EMS, 'RPTECH', 'REDINGTON'])];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s]?.pe, med: m, move: P[s]?.pe && m ? r1((P[s].pe / m - 1) * 100) : null, curEv: P[s]?.evEbitda, medEv: me, moveEv: P[s]?.evEbitda && me ? r1((P[s].evEbitda / me - 1) * 100) : null }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move).filter(v => v != null)), ev: medI(rows.map(r => r.moveEv).filter(v => v != null)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), F12 = factorOver(L12), FRET = factorOver(W5, RETAIL), FEMS = factorOver(W5, EMS), FRP = factorOver(RPFROM), OWN = rowOf('REDINGTON', W5), RP = rowOf('RPTECH', RPFROM);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // PLAYBOOK 7c IT set, names outside the set (SONATSOFTW, ZENSARTECH, BSOFT, CYIENT)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: REDINGTON five-year IT factor ${F5.pe}% / ${F5.ev}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);
const ownRP = stat(toAdj(forwardMedian('REDINGTON', M, { from: RPFROM }).series));

// ---- Derived multiples: own median since Apr-2021 x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional items) × IT set\'s five-year move', HB.med, REF.f5.pe],
  ['Reported EPS (after the FY25 Paynet gain and FY26 Arena impairment)', HR.med, REF.f5.pe],
  ['Window from 1-Apr-2024 (after the re-rating), IT set\'s same-window move — FLAG', HBRK.med, FBRK.pe],
  ['Last 12 months (from 1-Oct-2025), IT set\'s same-window move', H12.med, F12.pe],
  ['Retail set instead (DMart, Trent, Metro Brands, Bata, Page; five-year move)', HB.med, FRET.pe],
  ['Electronics and appliances set instead (DIXON.ctx.js widened EMS set; five-year move)', HB.med, FEMS.pe],
  ['Rashi Peripherals (the one listed Indian IT distributor; listed Feb-2024): own window from 1-Jun-2024 × its move', ownRP.med, RP.move],
  ['Redington\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
  ['No sector move (not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, L12, RPFROM, SET, RETAIL, EMS, P, F5, FBRK, F12, FRET, FEMS, FRP, OWN, RP, ownRP, REF, K5, K5EV, HB, HR, HBRK, H12, HEV, HEVB, PRE, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, ADJ, EXC, EBITDA, ND, SH_CR, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', JSON.stringify(HR), '\nHBRK', JSON.stringify(HBRK), 'H12', JSON.stringify(H12), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, '\nPRE', JSON.stringify(PRE), 'adj', JSON.stringify(ADJ), FM5.median);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, 'F12', F12.pe, 'RET', FRET.pe, FRET.ev, 'EMS', FEMS.pe, 'OWN', JSON.stringify(OWN), 'RP', JSON.stringify(RP), 'ownRP', ownRP.med);
  console.log('RET rows', JSON.stringify(FRET.rows.map(r => [r.s, r.cur, r1(r.med), r.move])), '\nEMS rows', JSON.stringify(FEMS.rows.map(r => [r.s, r.cur, r1(r.med), r.move])), '\nIT rows', JSON.stringify(F5.rows.map(r => [r.s, r.cur, r1(r.med), r.move])));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
}
