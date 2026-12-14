// CYIENT: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the two
// regime-break checks, the IT sector factor (Cyient is outside the nine-name set, so the full set's five-year median applies),
// the derived services multiple and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before exceptional items: FY23 and FY24 add back
//        Screener's post-tax exceptional items (Rs31 cr, Rs46 cr: Citec deal costs, US antitrust settlement); FY25 and FY26 are
//        the company's normalised EPS (Rs56.50, Rs48.41: FY26 excludes M&A costs, the Labour Codes true-up and the tooling
//        impairment). FY27E-29E are ours (per post-buyback share). Reported EPS is a sensitivity row.
//   Trough rule (on that EPS): none (FY26 is 74% of the FY24 peak before exceptionals, 63% reported). No turnaround rule.
//   Regime breaks: (1) Cyient DLM listed in Jul-2023 and trades at 60-90x earnings, which lifts the consolidated multiple;
//        the ex-DLM services multiple since Jul-2023 is a row. (2) The Jan-2025 reset (CEO resigned, FY25 guide cut to -2.7%,
//        no FY26 guide) is a row from 1-Feb-2025. Per the 1-Dec decision the base keeps the five-year rule; both are flagged.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings (incl. leases) - cash - investments at the latest
//        March balance sheet public by end-May, over the next full year's EBITDA (Screener basis, 100% of DLM).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CYIENT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CYIENT', 'screener.json'), 'utf8'));
const SD = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CYIENTDLM', 'screener.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CYIENT', 'research', 'assumptions.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', DLMLIST = '2023-07-10', BREAK = '2025-02-01', TT_FROM = '2024-06-01', L6 = '2026-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], ERD5 = ['TATAELXSI', 'KPITTECH', 'LTTS'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases. rep = what forwardSeries uses (Screener's unpatched EPS for actuals, our EPS for forecasts)
const SR = S.tables['profit-loss'], rep = {}, EBITDA = {}, ND = {}, SH = {};
SR.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) rep[+p.slice(4)] = SR.rows['EPS in Rs'][i]; });
A.labels.forEach((l, i) => { EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2023: rep[2023] * (514 + 31) / 514, 2024: rep[2024] * (683 + 46) / 683, 2025: 56.50, 2026: 48.41 };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, ratioRep: rep[y] / Math.max(rep[y - 1], rep[y - 2], rep[y - 3]), trough: trough(adj, y) }; });

// ---- Forward P/E: house points, restated to EPS before exceptional items
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('CYIENT', M, { from: FROM }), FMB = forwardMedian('CYIENT', M, { from: BREAK }), FML6 = forwardMedian('CYIENT', M, { from: L6 });
const sBase = toAdj(FM5.series), sRep = FM5.series, sBreak = toAdj(FMB.series), sDlmCons = sBase.filter(([d]) => d >= DLMLIST);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HL6 = stat(toAdj(FML6.series)), HDC = stat(sDlmCons);
const sLong = toAdj(forwardSeries('CYIENT', M, 'eps').filter(([d]) => d >= '2016-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);

// ---- Ex-DLM services multiple since the DLM listing: (Cyient market value - DLM stake at market) / (forward EPS - DLM share)
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };
const dlmPx = SD.charts.price.Price.filter(([d]) => d <= ASOF); if (dlmPx.at(-1)[0] < ASOF) dlmPx.push([ASOF, 914.1]);
const DLM_SH = 7.934, stakeAt = d => (d < '2024-08-21' ? 0.6667 : d < '2026-04-01' ? 0.5217 : 0.5211); // crore shares; AR FY26 note 15
const dlmPat = { 2024: 61, 2025: 68, 2026: 73 }; AS.taxBuild.dlmPbt.forEach((p, i) => { dlmPat[2027 + i] = p * (1 - AS.taxBuild.dlmEtr / 100); });
const shAt = d => (d >= '2026-07-15' ? 10.4726 : SH[d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1] || 11.05);
const svcSer = sBase.filter(([d]) => d >= DLMLIST).map(([d, pe]) => { const p = pxAt(pxAll, d), sh = shAt(d), st = stakeAt(d), y = fyOf(d);
  const stakeV = st * pxAt(dlmPx, d) * DLM_SH / sh, dlmE = st * (dlmPat[y] || 0) / sh; return [d, r1((p - stakeV) / (p / pe - dlmE)), r1(stakeV / p * 100)]; });
const HSVC = stat(svcSer);

// ---- EV/EBITDA on the same points
const pts = new Set(forwardSeries('CYIENT', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH[2026]) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, 'TECHM', 'TATAELXSI', 'KPITTECH', 'CYIENT', 'TATATECH'], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FDLM = factorOver(DLMLIST), FBRK = factorOver(BREAK), FL6 = factorOver(L6), OWN = rowOf('CYIENT', W5), TECHM = rowOf('TECHM', W5);
const erdRows = [...ERD5.map(s => rowOf(s, W5)), rowOf('TATATECH', TT_FROM)];
const FERD = { rows: erdRows, pe: medI(erdRows.map(r => r.move)), ev: medI(erdRows.map(r => r.moveEv)) };
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: CYIENT five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { svc: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before exceptional items) × five-year sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (after exceptional items)', HR.med, REF.f5.pe],
  ['Post-DLM-listing window (from 10-Jul-2023), ex-DLM services multiple, its own same-window factor — FLAG', HSVC.med, FDLM.pe],
  ['Post-reset window from 1-Feb-2025 (CEO exit, FY25 guidance cuts), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last six months only (from 1-Apr-2026), its own same-window factor (not the rule)', HL6.med, FL6.pe],
  ['ER&D factor instead (Tata Elxsi, KPIT, LTTS five-year; Tata Technologies since Jun-2024)', HB.med, FERD.pe],
  ['Cyient\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, DLMLIST, BREAK, TT_FROM, L6, SET, ERD5, P, F5, FDLM, FBRK, FL6, FERD, OWN, TECHM, REF, K5, K5EV, HB, HR, HBRK, HL6, HDC, HSVC, HEV, HEVB, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartSvc: svcSer, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH, dlmPat, DLM_SH, fyOf, half, medI, r1, k, stat, pctl };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', HR.med, 'HBRK', JSON.stringify(HBRK), 'HDC', HDC.med, 'HSVC', JSON.stringify(HSVC), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, 'HL6', HL6.med);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2]])));
  console.log('F5', F5.pe, F5.ev, 'FDLM', FDLM.pe, 'FBRK', FBRK.pe, 'FL6', FL6.pe, 'FERD', FERD.pe, JSON.stringify(FERD.rows.map(r => [r.s, r.cur, r1(r.med), r.move])), 'OWN', JSON.stringify(OWN), 'TECHM', TECHM.move);
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), r1(t.ratioRep * 100), t.trough])), 'n', sBase.length, 'svc last', JSON.stringify(svcSer.slice(-3)));
}
