// Manappuram Finance: one-year-forward P/B history on exact book values, share-issue-neutral (as GODREJPROP.mult.js
// and PRESTIGE.mult.js do for QIPs). Bain Capital's affiliates were allotted 9,29,01,373 shares and 9,29,01,373
// warrants (25% paid) at ₹236 on 27-Mar-2026, ₹2,740.58 cr in all, well above book (~₹147 a share in Mar-2025).
// The forward series divides each weekly close by the next full year's book per share (FY = the March after next
// for dates from April). For dates before 27-Mar-2026 whose forward book is FY26 or later, that book already holds
// the Bain money and the 93.93 cr post-issue shares, while the price is still per pre-issue share (84.64 cr). The
// neutral value adds the proceeds to market value: (price × 84.64 cr + ₹2,740.58 cr) ÷ forward net worth.
// Warrant conversion (assumed FY28E) only enters the forward book for dates from April-2026, after the allotment,
// when the market already knew of the warrants, so those dates use the plain per-share ratio on 103.22 cr shares.
// Computed on every weekly close (the house forwardSeries keeps every 5th point and rounds to 0.1x; it is shown as a check).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const PRE_SHARES = 84.6434729, PROCEEDS = 2740.58, ISSUE = '2026-03-27', ANNOUNCE = '2025-03-20';

function pbSeries(M, asOf = '2026-09-30') {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MANAPPURAM', 'screener.json'), 'utf8'));
  const fin = M.fin, nw = {}, bv = {};
  fin.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); nw[fy] = fin.netWorth[i]; bv[fy] = fin.bvps[i]; });
  return S.charts.price.Price.filter(([d]) => d >= '2016-04-01' && d <= asOf).map(([d, px]) => {
    const dt = new Date(d), fy = dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1;
    if (!(bv[fy] > 0)) return null;
    const raw = px / bv[fy];
    const neutral = d < ISSUE && fy >= 2026 ? (px * PRE_SHARES + PROCEEDS) / nw[fy] : raw;
    return { d, px, fy, raw, neutral };
  }).filter(Boolean);
}

const q = (v, p) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
function stats(series, key, from, to = '9999') {
  const v = series.filter(x => x.d >= from && x.d <= to).map(x => x[key]).sort((a, b) => a - b);
  return { med: q(v, 0.5), p25: q(v, 0.25), p75: q(v, 0.75), min: v[0], max: v[v.length - 1], n: v.length };
}
const dateOf = (series, key, from, val) => (series.find(x => x.d >= from && x[key] === val) || {}).d || '';

module.exports = { pbSeries, stats, dateOf, PRE_SHARES, PROCEEDS, ISSUE, ANNOUNCE };
