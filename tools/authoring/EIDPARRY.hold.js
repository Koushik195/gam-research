// EIDPARRY: holding-company discount history (PLAYBOOK §4 holdco rule; GODREJIND / GSFC pattern).
// EID Parry's market value vs its look-through value at every quarter-end since Jun-2021 (21 dates) and on
// 30-Sep-2026, on one fixed convention (the same one the SOTP uses):
//   look-through value = Coromandel shares held x Coromandel close
//                      + business outside Coromandel at the sugar base multiple (11.5x) x its last reported
//                        full-year EBITDA (EID consolidated operating profit less Coromandel's; floor 0)
//                      + investments outside Coromandel (mainly Indian Potash shares, at book)
//                      - net debt outside Coromandel (EID consolidated less Coromandel, March balance sheets;
//                        straight-line between Marches, the latest March for dates after it)
//   discount = 1 - EID market value / look-through value.
// Base = median of the 21 quarter-ends; bull = 25th percentile (narrower discount); bear = 75th percentile.
const path = require('path');
const D = require(path.join(__dirname, '..', '..', 'data', 'raw', 'EIDPARRY', 'research', 'deep.json'));
const H = D.holdcoHistory;
const SUGAR_MULT = 11.5;

const lastFy = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return `FY${String(m >= 6 ? y : y - 1).slice(2)}`; };
const marchAt = (obj, d) => {
  const y = +d.slice(0, 4), m = +d.slice(5, 7);
  if (m <= 3) return obj[y] ?? obj[y - 1];
  const a = obj[y], b = obj[y + 1];
  return b == null ? a : a + (b - a) * (m - 3) / 12;
};
const sharesAt = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return H.eidShares[m <= 3 ? y - 1 : y] ?? H.eidShares[2026]; };

function row(d, eid, cil, cilSh, mult = SUGAR_MULT) {
  const fy = lastFy(d), eb = H.nonCilEbitda[fy];
  const stake = cilSh * cil, opV = mult * Math.max(0, eb), inv = marchAt(H.nonCilInvMar, d), nd = marchAt(H.nonCilNetDebtMar, d);
  const ltv = stake + opV + inv - nd, mcap = eid * sharesAt(d);
  return { d, eid, cil, cilSh, stake, fy, eb, opV, inv, nd, ltv, mcap, disc: (1 - mcap / ltv) * 100, discStake: (1 - mcap / stake) * 100, stakeShare: stake / ltv * 100 };
}
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y), i = (s.length - 1) * p, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };

function history(mult = SUGAR_MULT) {
  const rows = H.rows.map(([d, eid, cil, sh]) => row(d, eid, cil, sh, mult));
  const A = H.asOf, now = row(A.date, A.eid, A.cil, A.cilShares, mult);
  const ds = rows.map(r => r.disc);
  const med = pctl(ds, 0.5), p25 = pctl(ds, 0.25), p75 = pctl(ds, 0.75);
  // Post-break window (sensitivity only, 1-Dec-2026 rule): from Mar-2025, when the Kakinada refinery
  // (PSRIPL) losses and impairments began (Rs427 cr impairment in Q4FY25, closure on 31-Mar-2026).
  const post = rows.filter(r => r.d >= '2025-03-28').map(r => r.disc);
  const pre = rows.filter(r => r.d < '2025-03-28').map(r => r.disc);
  const rank = ds.filter(x => x < now.disc).length; // quarter-ends with a narrower discount than 30-Sep-2026
  return { rows, now, med, p25, p75, min: Math.min(...ds), max: Math.max(...ds), postMed: pctl(post, 0.5), postN: post.length, preMed: pctl(pre, 0.5), preN: pre.length, rank, n: ds.length,
    medStake: pctl(rows.map(r => r.discStake), 0.5) };
}
module.exports = { history, row, SUGAR_MULT, pctl };
if (require.main === module) {
  const h = history(), f = v => v.toFixed(1);
  for (const r of h.rows) console.log(r.d, r.eid, r.cil, Math.round(r.stake), r.fy, r.eb, Math.round(r.opV), Math.round(r.inv), Math.round(r.nd), Math.round(r.ltv), Math.round(r.mcap), f(r.disc), f(r.discStake));
  const n = h.now; console.log('NOW', Math.round(n.stake), Math.round(n.opV), Math.round(n.inv), Math.round(n.nd), Math.round(n.ltv), Math.round(n.mcap), f(n.disc), f(n.discStake));
  console.log('median', f(h.med), 'p25', f(h.p25), 'p75', f(h.p75), 'min', f(h.min), 'max', f(h.max), '| post-Mar-2025', f(h.postMed), h.postN, '| pre', f(h.preMed), h.preN, '| narrower than now', h.rank, '/', h.n, '| stake-only median', f(h.medStake));
}
