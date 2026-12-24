// BIRET: REIT valuation history (GAM Research REIT rule, GUIDES 22-Dec-2026 tenth batch).
// The house P/E rule, translated to distributions: price / distribution per unit (P/DPU = 1 / DPU yield).
// (1) Own one-year-forward P/DPU median from 1-Apr-2021 (first Screener point 23-Apr-2021; the trust listed in FY21) to
//     30-Sep-2026: price / the NEXT full fiscal year's DPU (forwardMedian's convention: a date in FY27 uses FY28 DPU).
//     Base = Screener's weekly closes sampled as forwardSeries does (every 5th point, the "rule as written"); all weekly
//     closes as a check. Actual DPU FY22-FY26 (company), our FY27E-FY28E. Trough rule: forward DPU below half the highest
//     DPU of the previous three years is left out (none is).
// (2) Sector move: each other REIT's trailing P/DPU (price / last four quarterly DPUs; a quarter counts from 45 days
//     after its quarter end) at the 30-Sep-2026 close vs its own median over the five years from 30-Sep-2021 (the
//     sector-factor window), as EMBASSY.mult.js does. The office set (EMBASSY, MINDSPACE) has only two usable names, so
//     under the thin-peer rule we widen to the other listed REIT with a usable history, NXST (malls; listed May-2023;
//     own window from 15-Nov-2024, the first date with four clean quarterly distributions) and take the median of the
//     three moves. KRT (listed Aug-2025) and BAGMANE (2026) have no usable history.
// Usage: node tools/authoring/BIRET.mult.js
const fs = require('fs');
const path = require('path');
const RAW = path.join(__dirname, '..', '..', 'data', 'raw');
const ASOF = '2026-09-30';
const D = JSON.parse(fs.readFileSync(path.join(RAW, 'BIRET', 'research', 'reit-dpu.json'), 'utf8'));
const CL = D.close30Sep;
const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const px = sym => JSON.parse(fs.readFileSync(path.join(RAW, sym, 'screener.json'), 'utf8')).charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL[sym]]]);
const qEnd = k => { const fy = 2000 + +k.slice(2, 4), h = k.slice(4); const q = h === 'H1' ? 2 : +h.slice(1); const m = [6, 9, 12, 3][q - 1], y = q === 4 ? fy : fy - 1; return new Date(Date.UTC(y, m, 0)); };
const counts = (k, d) => { const e = qEnd(k); e.setUTCDate(e.getUTCDate() + 45); return e.toISOString().slice(0, 10) <= d; };
function trailing(sym, d) {
  const ks = Object.keys(D[sym].q).filter(k => counts(k, d)).sort((a, b) => qEnd(a) - qEnd(b)).slice(-4);
  if (!ks.length) return null;
  return ks.reduce((s, k) => s + D[sym].q[k], 0) * 4 / ks.length;
}
const annualOf = sym => { const by = {}; for (const [k, v] of Object.entries(D[sym].q)) { const fy = 2000 + +k.slice(2, 4); by[fy] = (by[fy] || 0) + v; } return by; };
const fwdYear = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return (m <= 3 ? y : y + 1) + 1; };

// Trailing P/DPU move of one REIT: current vs median over [from, ASOF].
function trail(sym, from = '2021-09-30') {
  const pts = px(sym).filter(([d]) => d >= from).map(([d, p]) => { const t = trailing(sym, d); return t ? [d, p / t] : null; }).filter(Boolean);
  const m = med(pts.map(x => x[1])), cur = CL[sym] / trailing(sym, ASOF);
  return { sym, from, current: +cur.toFixed(2), median: +m.toFixed(2), move: +((cur / m - 1) * 100).toFixed(1), currentYield: +(100 / cur).toFixed(2), medianYield: +(100 / m).toFixed(2), points: pts.length };
}

function reitMultiples(fwdDpu) {
  const by = { ...annualOf('BIRET') }; delete by[2027]; Object.assign(by, fwdDpu);
  const trough = fy => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(Boolean); const pk = prev.length ? Math.max(...prev) : 0; return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
  const all = px('BIRET').filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, by[fwdYear(d)] ? p / by[fwdYear(d)] : null, fwdYear(d)]).filter(x => x[1] != null);
  const kept = all.filter(x => !trough(x[2])), every5 = kept.filter((_, i) => i % 5 === 0);
  const stats = a => ({ median: med(a.map(x => x[1])), min: Math.min(...a.map(x => x[1])), max: Math.max(...a.map(x => x[1])), points: a.length });
  const own = { ...stats(every5), weekly: stats(kept), troughYears: [...new Set(all.filter(x => trough(x[2])).map(x => `FY${String(x[2]).slice(2)}`))], current: CL.BIRET / by[fwdYear(ASOF)], series: kept };
  const post23 = stats(kept.filter(x => x[0] >= '2023-04-01'));
  const peers = [trail('EMBASSY'), trail('MINDSPACE'), trail('NXST', '2024-11-15')];
  const move = med(peers.map(p => p.move)), moveOffice = med(peers.slice(0, 2).map(p => p.move));
  const sameWin = ['EMBASSY', 'MINDSPACE', 'NXST'].map(s => trail(s, '2024-11-15')), moveSameWin = med(sameWin.map(p => p.move));
  const self = trail('BIRET');
  return { own, post23, peers, move, moveOffice, sameWin, moveSameWin, self, by };
}
module.exports = { reitMultiples, trailing, trail, ASOF, CL, D, med };
if (require.main === module) {
  const r = reitMultiples({ 2027: 23.0, 2028: 24.85 });
  console.log('own fwd P/DPU (every 5th):', r.own.median.toFixed(2), 'weekly', r.own.weekly.median.toFixed(2), 'range', r.own.min.toFixed(2), r.own.max.toFixed(2), 'pts', r.own.points, r.own.weekly.points, 'trough', r.own.troughYears, 'current', r.own.current.toFixed(2), 'post-Apr23', r.post23.median.toFixed(2));
  console.table(r.peers); console.log('move', r.move, 'office', r.moveOffice, 'same-window', r.moveSameWin); console.table(r.sameWin); console.log('self trailing', r.self);
}
