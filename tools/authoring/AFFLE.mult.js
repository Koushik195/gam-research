// AFFLE: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the regime
// -break check, the IT sector factor (Affle is outside the nine-name set, so the full set's five-year median applies), the
// internet/platform sensitivity, the derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision).
//   P/E: price / the next full fiscal year's EPS (house mapping). Screener EPS for actual years (no exceptional items in any
//        year, so reported = base); FY27E-29E are ours.
//   Trough rule (on that EPS): forward EPS a loss or below half the highest EPS of the previous three years: none (EPS has
//        risen every year since listing). The turnaround rule does not apply.
//   Regime break: forward P/E was ~30-35x in FY20-FY21 (listing year and Covid), re-rated to ~60x in FY22 (the post-Covid
//        ad-tech boom; the five-year window starts inside it), de-rated to ~40-50x in FY23-FY26 and ~31x since Mar-2026. Per
//        the 1-Dec decision the base keeps the five-year rule; the post-bubble window from BREAK, with its own same-window
//        factor, is a flagged sensitivity row.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings - cash - investments (Screener; for Mar-26 also the
//        Rs384.2 cr of >12-month deposits in other assets, net of the Explurger stake) at the latest March balance sheet public
//        by end-May, over the next full year's EBITDA.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFFLE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AFFLE', 'screener.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AFFLE', 'research', 'assumptions.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2022-07-01', L6 = '2026-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], INT = ['NAUKRI', 'INDIAMART', 'JUSTDIAL', 'MATRIMONY'];
const INT_OUT = ['CARTRADE', 'NAZARA', 'ETERNAL', 'POLICYBZR', 'NYKAA', 'EASEMYTRIP'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener (attributable = Net Profit); forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b];
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
ND[2026] -= AS.otherTreasury.base;
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null)); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: rep[y], peak: pk, ratio: rep[y] / pk, trough: trough(rep, y) }; });

// ---- Forward P/E: house points (forwardMedian)
const FM5 = forwardMedian('AFFLE', M, { from: FROM }), FMB = forwardMedian('AFFLE', M, { from: BREAK }), FML6 = forwardMedian('AFFLE', M, { from: L6 });
const sBase = FM5.series, HB = stat(sBase), HBRK = stat(FMB.series), HL6 = stat(FML6.series);
const sLong = forwardSeries('AFFLE', M, 'eps').filter(([d]) => d <= ASOF);
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const PRE = stat(sLong.filter(([d]) => d < FROM)), MID = stat(sLong.filter(([d]) => d >= FROM && d < BREAK));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(sLong.map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, 'TECHM', 'AFFLE', ...INT], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const firstPt = (s, ch, key) => (raw(s).charts?.[ch]?.[key] || []).find(([d, x]) => x > 0)?.[0];
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, first: firstPt(s, 'pe', 'Price to Earning'), cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FL6 = factorOver(L6), OWN = rowOf('AFFLE', W5), TECHM = rowOf('TECHM', W5);
const FINT = factorOver(W5, INT);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: AFFLE five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 × five-year IT sector factor (nine names)', HB.med, REF.f5.pe],
  ['Post-bubble window from 1-Jul-2022 (after the 2021-22 ad-tech peak and the 2022 sell-off), its own same-window IT factor — FLAG', HBRK.med, FBRK.pe],
  ['Internet/platform factor instead (Info Edge, IndiaMART, Just Dial, Matrimony.com; five-year) — method-review item', HB.med, FINT.pe],
  ['Last six months only (from 1-Apr-2026), its own same-window IT factor (not the rule)', HL6.med, FL6.pe],
  ['Affle\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
  ['Pre-window history (listing in Aug-2019 to Mar-2021; not the rule, no factor)', PRE.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, L6, HL6, FL6, SET, INT, INT_OUT, P, F5, FBRK, FINT, OWN, TECHM, REF, K5, K5EV, HB, HBRK, HEV, HEVB, PRE, MID, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartLong: sLong, chartEv: evSer(FROM), rep, EBITDA, ND, SH26, EPS26, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHBRK', JSON.stringify(HBRK), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, '\nPRE', JSON.stringify(PRE), 'MID', JSON.stringify(MID));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2], x[3], x[4]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FL6', FL6.pe, 'HL6', JSON.stringify(HL6), 'FINT', FINT.pe, FINT.ev, JSON.stringify(FINT.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.curEv, r1(r.medEv), r.moveEv, r.first])), 'OWN', JSON.stringify(OWN), 'TECHM', TECHM.move);
  console.log('F5 rows', JSON.stringify(F5.rows.map(r => [r.s, r.cur, r1(r.med), r.move, r.curEv, r1(r.medEv), r.moveEv])));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
}
