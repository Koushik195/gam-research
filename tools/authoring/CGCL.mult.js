// Capri Global Capital: one-year-forward P/B history on exact book values, share-issue-neutral (GODREJPROP.mult.js /
// MANAPPURAM.mult.js method). Two issues fall inside the window, both well above book:
//   1. Rights issue, March 2023: 3,03,15,789 shares of ₹2 at ₹475 (11 for 64), ₹1,440 cr gross (Annual Report FY23,
//      Directors' Report and note on share capital). In today's ₹1 shares after the ₹2→₹1 split and the 1:1 bonus (FY24)
//      that is 12.13 cr shares at ₹118.75. Shares before it: ₹35.1 cr paid-up at ₹2 = 17.55 cr = 70.2 cr today's shares.
//      The exact allotment day is not in our sources: closes up to 24-Mar-2023 are treated as pre-issue.
//   2. QIP, 12-Jun-2025: 13,65,18,770 shares at ₹146.50 = ₹2,000 cr (Annual Report FY26). Shares before it: 82.51 cr.
// The forward series divides each weekly close by the next full year's book (FY = the March after next for dates from
// April). New money enters book at 1.0x, so a pre-issue price over a post-issue book understates P/B. Neutral value:
// for every date before an issue, its proceeds are added to market value and, where the forward book is still
// pre-issue, to the book too (cash at 1.0x on both sides), so every point is on today's capital base.
// Computed on every weekly close (house forwardSeries keeps every 5th point, rounded to 0.1x: shown as a check).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ISSUES = [
  { name: 'Rights issue (Mar-2023)', date: '2023-03-27', fyBook: 2023, proceeds: 1440, preShares: 70.2 },
  { name: 'QIP (12-Jun-2025)', date: '2025-06-12', fyBook: 2026, proceeds: 2000, preShares: 82.51 },
];
const SH_NOW = 96.215;
const sharesAt = d => (ISSUES.find(i => d < i.date) || { preShares: SH_NOW }).preShares;

function pbSeries(M, asOf = '2026-09-30', from = '2016-04-01') {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CGCL', 'screener.json'), 'utf8'));
  const fin = M.fin, nw = {}, bv = {};
  fin.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); nw[fy] = fin.netWorth[i]; bv[fy] = fin.bvps[i]; });
  return S.charts.price.Price.filter(([d]) => d >= from && d <= asOf).map(([d, px]) => {
    const dt = new Date(d), fy = dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1;
    if (!(bv[fy] > 0)) return null;
    const raw = px / bv[fy];
    const later = ISSUES.filter(i => d < i.date);
    const addMv = later.reduce((s, i) => s + i.proceeds, 0), addBv = later.filter(i => fy < i.fyBook).reduce((s, i) => s + i.proceeds, 0);
    const neutral = later.length ? (px * sharesAt(d) + addMv) / (nw[fy] + addBv) : raw;
    return { d, px, fy, raw, neutral };
  }).filter(Boolean);
}

const q = (v, p) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
function stats(series, key, from, to = '9999') {
  const v = series.filter(x => x.d >= from && x.d <= to).map(x => x[key]).sort((a, b) => a - b);
  return { med: q(v, 0.5), p25: q(v, 0.25), p75: q(v, 0.75), min: v[0], max: v[v.length - 1], n: v.length };
}
const dateOf = (series, key, from, val) => (series.find(x => x.d >= from && x[key] === val) || {}).d || '';

module.exports = { pbSeries, stats, dateOf, ISSUES, SH_NOW };
