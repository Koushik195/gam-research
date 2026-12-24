// EMBASSY: REIT valuation history (GAM Research REIT rule, GUIDES 22-Dec-2026).
// The house P/E rule, translated to distributions: price ÷ distribution per unit (P/DPU = 1 ÷ DPU yield).
// (1) Own one-year-forward P/DPU median from 1-Apr-2021 to 30-Sep-2026: price ÷ the NEXT full fiscal year's DPU
//     (same forward convention as forwardMedian in valuation-blend.js: a date in FY27 uses FY28 DPU), on ALL weekly
//     closes (Screener weekly series) plus the 30-Sep-2026 close. Actual DPU to FY26; our FY27E/FY28E after that.
//     Trough rule: a forward DPU below half the highest DPU of the previous three years is left out (none is).
// (2) Sector move: each other office REIT's trailing P/DPU (price ÷ last four declared quarterly DPUs) at the
//     30-Sep-2026 close vs its own median over the five years from 30-Sep-2021 (sector-factor.js window), the
//     median of those moves. A quarter counts from 45 days after its quarter end. Fewer than four quarters: the
//     declared quarters are annualised.
// Usage: node tools/authoring/EMBASSY.mult.js   (prints the derivation; module exports reitMultiples()).
const fs = require('fs');
const path = require('path');
const RAW = path.join(__dirname, '..', '..', 'data', 'raw');
const ASOF = '2026-09-30', CLOSE = 434.42; // NSE close 30-Sep-2026 (Screener daily price series)
const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const D = JSON.parse(fs.readFileSync(path.join(RAW, 'EMBASSY', 'research', 'reit-dpu.json'), 'utf8'));
const PP = JSON.parse(fs.readFileSync(path.join(RAW, 'EMBASSY', 'research', 'peer-prices.json'), 'utf8'));
const qEnd = k => { const fy = 2000 + +k.slice(2, 4), q = +k.slice(5); const m = [6, 9, 12, 3][q - 1], y = q === 4 ? fy : fy - 1; return new Date(Date.UTC(y, m, 0)); };
const counts = (k, d) => { const e = qEnd(k); e.setUTCDate(e.getUTCDate() + 45); return e.toISOString().slice(0, 10) <= d; };
function trailing(sym, d) {
  const ks = Object.keys(D[sym].q).filter(k => counts(k, d)).sort((a, b) => qEnd(a) - qEnd(b)).slice(-4);
  if (!ks.length) return null;
  return ks.reduce((s, k) => s + D[sym].q[k], 0) * 4 / ks.length;
}
const annual = sym => { const by = {}; for (const [k, v] of Object.entries(D[sym].q)) { const fy = 2000 + +k.slice(2, 4); by[fy] = (by[fy] || 0) + v; } return by; };

function reitMultiples(fwdDpu = { 2027: 27.8, 2028: 30.4 }) {
  // (1) own forward P/DPU
  const S = JSON.parse(fs.readFileSync(path.join(RAW, 'EMBASSY', 'screener.json'), 'utf8'));
  const px = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d < ASOF).concat([[ASOF, CLOSE]]);
  const by = { ...annual('EMBASSY') }; delete by[2027]; Object.assign(by, fwdDpu);
  const fwdYear = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return (m <= 3 ? y : y + 1) + 1; };
  const trough = fy => { const pk = Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(Boolean)); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
  const series = px.map(([d, p]) => [d, by[fwdYear(d)] ? Math.round(p / by[fwdYear(d)] * 100) / 100 : null, fwdYear(d)]).filter(x => x[1] != null);
  const kept = series.filter(x => !trough(x[2]));
  const own = { median: med(kept.map(x => x[1])), min: Math.min(...kept.map(x => x[1])), max: Math.max(...kept.map(x => x[1])), points: kept.length, troughYears: [...new Set(series.filter(x => trough(x[2])).map(x => `FY${String(x[2]).slice(2)}`))], current: Math.round(CLOSE / by[fwdYear(ASOF)] * 100) / 100, series: kept };
  // own trailing (memo) and the peers' trailing moves
  const trail = (sym, ser, close, from = '2021-09-30') => {
    const pts = ser.filter(([d]) => d >= from && d < ASOF).concat([[ASOF, close]]).map(([d, p]) => { const t = trailing(sym, d); return t ? p / t : null; }).filter(Boolean);
    const m = med(pts), cur = close / trailing(sym, ASOF);
    return { peer: sym, current: +cur.toFixed(2), median: +m.toFixed(2), move: +((cur / m - 1) * 100).toFixed(1), currentYield: +(100 / cur).toFixed(2), medianYield: +(100 / m).toFixed(2), points: pts.length };
  };
  const peers = ['MINDSPACE', 'BIRET'].map(s => trail(s, PP.series[s], PP.close30Sep[s]));
  const self = trail('EMBASSY', S.charts.price.Price, CLOSE);
  const move = med(peers.map(p => p.move));
  // sensitivity: post-Apr-2023 own window (REIT re-rating after the 2023-24 rate cycle turned)
  const post = kept.filter(x => x[0] >= '2023-04-01');
  return { own, peers, self, move, postApr23: med(post.map(x => x[1])), fwdDpu, by };
}
module.exports = { reitMultiples, trailing, CLOSE, ASOF };
if (require.main === module) {
  const r = reitMultiples();
  console.log('own fwd P/DPU since Apr-2021:', r.own.median, 'range', r.own.min, '-', r.own.max, 'points', r.own.points, 'trough', r.own.troughYears, 'current', r.own.current);
  console.table(r.peers); console.log('self trailing', r.self); console.log('set move %', r.move, '=> multiple', (r.own.median * (1 + r.move / 100)).toFixed(2), 'post-Apr-2023 own median', r.postApr23);
}
