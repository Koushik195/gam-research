// UCO Bank: own one-year-forward P/B and P/E history and the multiple derivation (as of 30-Sep-2026). Read by
// UCOBANK.ctx.js; run alone to print the numbers: node tools/authoring/UCOBANK.mult.js
// House definition (valuation-blend forwardSeries): price ÷ book (EPS) at the next-but-one March (Apr-22 → Mar-24),
// realised book to FY26 and our FY27E-FY28E for recent dates; every weekly close (the engine's forwardSeries keeps every
// 5th point; we use all of them, HDBFS/CHOLAFIN practice) plus the exact 30-Sep-2026 NSE close.
// Window (24-Nov turnaround rule): UCO lost money FY16-FY20 and earned a near-zero ₹0.17 EPS in FY21 (trailing P/E up to
// ~114x, which is why SBIN.psuset.js screens it out of the PSU set's move). FY22 (EPS ₹0.78, ROE ~4%, out of PCA during the
// year) is the first full recovery year, so the own window starts 1-Apr-2022 and is paired with the PSU set's move over
// the same window (PS.setMove('UCOBANK', { from })). Since-Apr-2021 (rule as written) and since-Apr-2023 are sensitivities.
// Share-issue-neutral (GODREJPROP/RBLBANK method): the Mar-2025 QIP (58.4 cr shares at ₹34.27 = ₹2,001 cr, above book) —
// for points before the issue opened, the proceeds are added to market value and, where the forward March book is still
// pre-issue (FY24 book), to book as well. The unadjusted series is shown as a sensitivity row.
const fs = require('fs');
const path = require('path');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UCOBANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'UCOBANK', 'screener.json'), 'utf8'));
const ASOF = '2026-09-30', fin = M.fin, price = M.price.last;
const QIP = { open: '2025-03-24', shares: 58.4, price: 34.27, proceeds: 58.4 * 34.27, preShares: 1195.6, postShares: 1254.0 };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const at = (k, fy) => fin[k][fin.labels.indexOf(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d < ASOF && v > 0); px.push([ASOF, price]);
const fwdPbRaw = px.map(([d, p]) => { const b = at('bvps', fyOf(d)); return b > 0 ? [d, p / b] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), b = at('bvps', fy); if (!(b > 0)) return null; if (d >= QIP.open) return [d, p / b];
  const mv = p * QIP.preShares + QIP.proceeds; const bk = fy >= 2025 ? b * QIP.postShares : b * QIP.preShares + QIP.proceeds; return [d, mv / bk]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = at('eps', fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const med = PS.med;
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c);
  return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FROM = '2022-04-01';
const PB = stat(fwdPb, FROM), PBraw = stat(fwdPbRaw, FROM), PB21 = stat(fwdPb, '2021-04-01'), PB23 = stat(fwdPb, '2023-04-01');
const PE = stat(fwdPe, FROM), PE21 = stat(fwdPe, '2021-04-01');
// Peak of the low-float PSU rally (own forward P/B by month) for the regime discussion
const peak = fwdPb.filter(([d]) => d >= FROM).reduce((a, c) => (c[1] > a[1] ? c : a));
// PSU set moves (SBIN.psuset.js; UCO is screened out of the set, so all usable members count)
const mv22 = PS.setMove('UCOBANK', { from: FROM }), mv21 = PS.setMove('UCOBANK'), mv23 = PS.setMove('UCOBANK', { from: '2023-04-01' });
const mv5 = PS.setMove('UCOBANK', { five: true }), mvLarge = PS.setMove('UCOBANK', { syms: PS.LARGE, from: FROM });
const mvAll = PS.setMove('UCOBANK', { syms: PS.MEMBERS, from: FROM });
const r05 = v => Math.round(v * 20) / 20;
const pbBase = r05(PB.med * (1 + mv22.move / 100)), pbBull = r05(PB.p75 * (1 + mv22.move / 100)), pbBear = r05(PB.p25 * (1 + mv22.move / 100));
const peBase = Math.round(PE.med * 2) / 2, peBull = Math.round(PE.p75 * 2) / 2, peBear = Math.round(PE.p25 * 2) / 2;
const sens = [
  ['Rule as written: since 1-Apr-2021, set move over the same window', PB21.med, mv21.move],
  ['No share-issue adjustment (Mar-2025 QIP)', PBraw.med, mv22.move],
  ['Window from 1-Apr-2023', PB23.med, mv23.move],
  ['Large four private banks as the set', PB.med, mvLarge.move],
  ['All PSU banks, no exclusions', PB.med, mvAll.move],
  ['No sector factor', PB.med, 0],
].map(([k, m, f]) => ({ k, own: m, move: f, mult: m * (1 + f / 100) }));
const now = { fwdPb: price / at('bvps', 2028), trailPb: price / at('bvps', 2026), q1Pb: price / 27.14, fwdPe: price / at('eps', 2028) };
module.exports = { QIP, fwdPb, fwdPbRaw, fwdPe, PB, PBraw, PB21, PB23, PE, PE21, peak, mv22, mv21, mv23, mv5, mvLarge, mvAll, pbBase, pbBull, pbBear, peBase, peBull, peBear, sens, now, FROM };
if (require.main === module) {
  const f = x => (x == null ? '-' : x.toFixed(3));
  console.log('PB since Apr-22', JSON.stringify(PB), '\nraw', f(PBraw.med), 'since21', f(PB21.med), 'since23', f(PB23.med), 'peak', peak);
  console.log('PE since Apr-22', JSON.stringify(PE), 'since21', f(PE21.med));
  console.log('moves: from22', f(mv22.move), mv22.syms.join(','), '| since21', f(mv21.move), '| from23', f(mv23.move), '| 5y', f(mv5.move), '| large', f(mvLarge.move), '| all', f(mvAll.move));
  console.log('P/B base', pbBase, 'bull', pbBull, 'bear', pbBear, '| P/E base', peBase, 'bull', peBull, 'bear', peBear, '| now', JSON.stringify(now));
  for (const s of sens) console.log(s.k.padEnd(64), f(s.own), f(s.move), f(s.mult));
}
