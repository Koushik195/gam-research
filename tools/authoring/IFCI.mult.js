// IFCI: own one-year-forward P/B history, the government-financier factor over the same window, the derived target
// multiples and the sensitivity rows (PLAYBOOK §4, §7b, §7c; brief: turnaround rule; IREDA.mult.js method).
//   Turnaround window: IFCI's owners' profit was a loss in FY17 and in every year FY19-FY23 (Screener "Profit for EPS":
//        -489, -230, -1,942, -1,831, -208 cr). FY24 was the first full profit year (+104 cr), so the own window starts on
//        1-Apr-2024 (settled practice: 1 April after the first full recovery year) and pairs with the peers' move over the
//        same window. P/B has no trough years (LENDER-NOTES). The since-Apr-2021 median is a sensitivity row.
//   Share issues inside the window: GoI preferential allotments of 12,39,77,188 shares at Rs40.33 (18-Apr-2024, Rs500 cr)
//        and 8,07,23,280 shares at Rs61.94 (28-Feb-2025, Rs500 cr) (AR FY25). The forward book for those dates (FY26) is
//        post-issue, so prices before each allotment are made issue-neutral (GODREJPROP/RBLBANK method): market value
//        plus the proceeds still to come, divided by the post-issue share count. The unadjusted median is a sensitivity row.
//   Forward book: dates Apr-Mar use book at the end of the next full fiscal year (FY26 actual Rs8,944.44 cr owners'
//        equity ÷ 269.43 cr shares; then our FY27E/FY28E, which include the NSE re-mark at the 30-Sep-2026 close).
//   Factor: government financiers PFC, RECLTD, IRFC, HUDCO, IREDA (GAM Research decision for IREDA, 21-Dec-2026; the
//        brief names this set): Screener trailing P/B scaled to the 30-Sep NSE close vs each one's median since
//        1-Apr-2024 (HDBFS/IREDA peer() arithmetic). Ten-lender set and five-year windows: sensitivity rows.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IFCI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IFCI', 'screener.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, price = M.price.last;
const ASOF = '2026-09-30', FROM = '2024-04-01', FROM21 = '2021-04-01', FIVE = '2021-09-30';
const SH = 269.4314331, ISSUES = [{ d: '2024-04-18', n: 12.3977188, cash: 500 }, { d: '2025-02-28', n: 8.072328, cash: 500 }];
const TEN = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GOV = ['PFC', 'RECLTD', 'IRFC', 'HUDCO', 'IREDA'];
const r05 = x => Math.round(x * 20) / 20;
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };

// Book per share by fiscal year: actual owners' equity ÷ shares outstanding at that year-end, then GAM forecasts
const shAt = d => SH - ISSUES.filter(x => x.d > d).reduce((s, x) => s + x.n, 0);
const byB = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); if (A.netWorth[i] > 0) byB[y] = A.netWorth[i] / shAt(`${y}-03-31`); });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
// issue-neutral price: (price × shares then + proceeds of later allotments) ÷ post-issue shares, only where the forward
// book year ends after the allotment (book already includes it)
const neutral = (d, p) => { const later = ISSUES.filter(x => x.d > d && `${fyOf(d)}-03-31` >= x.d); if (!later.length) return p; const n = shAt(d); return (p * n + later.reduce((s, x) => s + x.cash, 0)) / (n + later.reduce((s, x) => s + x.n, 0)); };
const fwdPb = px.filter(([d]) => byB[fyOf(d)]).map(([d, p]) => [d, Math.round(neutral(d, p) / byB[fyOf(d)] * 100) / 100]);
const fwdPbRaw = px.filter(([d]) => byB[fyOf(d)]).map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwdPb, FROM), OWNRAW = stat(fwdPbRaw, FROM), OWN21 = stat(fwdPb, FROM21), OWNPRE = stat(fwdPb, FROM21, '2024-03-31');
const peak = fwdPb.filter(x => x[0] >= FROM).reduce((a, x) => (x[1] > a[1] ? x : a)), low = fwdPb.filter(x => x[0] >= FROM).reduce((a, x) => (x[1] < a[1] ? x : a));

// Peers (HDBFS/IREDA peer() arithmetic)
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const med = (s, from, minN) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const pbS = P0.charts.pb?.['Price to book value'] || [];
  const pb = at(pbS, ASOF) * k, vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  const o = { symbol: sym, price: c, pb };
  for (const [key, from, minN] of [['5', FIVE, 200], ['W', FROM, 40]]) { o[`pbMed${key}`] = med(pbS, from, minN); o[`pbVs${key}`] = vs(pb, o[`pbMed${key}`]); }
  return o;
}
const P = Object.fromEntries([...TEN, ...GOV].map(s => [s, peer(s)]));
const fac = (set, k) => medOf(set.map(s => P[s][k]));
const FAC = { gov_W: fac(GOV, 'pbVsW'), gov_5: fac(GOV, 'pbVs5'), ten_W: fac(TEN, 'pbVsW'), ten_5: fac(TEN, 'pbVs5') };

const k = 1 + FAC.gov_W / 100;
const MULT = { base: r05(OWN.med * k), bull: r05(OWN.p75 * k), bear: r05(OWN.p25 * k) };
const sep = a => (a[1] + a[2]) / 2, bvSep28 = sep(F.bvps);
const tpAt = x => Math.round(x * bvSep28);
const row = (label, own, f, flag) => { const raw = own * (1 + f / 100), m = r05(raw); return { label, own, f, raw, mult: m, tp: tpAt(m), flag: !!flag }; };
const SENS = [
  row('Base: own since 1-Apr-2024 (issue-neutral) × government financiers, same window', OWN.med, FAC.gov_W),
  row('Rule without the issue adjustment: own since 1-Apr-2024, unadjusted prices', OWNRAW.med, FAC.gov_W, true),
  row('Own since 1-Apr-2024 × ten lenders, same window', OWN.med, FAC.ten_W, true),
  row('Own since 1-Apr-2024 × government financiers, five-year move', OWN.med, FAC.gov_5, true),
  row('Since Apr-2021 (no turnaround rule) × government financiers, five-year move', OWN21.med, FAC.gov_5, true),
  row('No sector factor: own median since 1-Apr-2024', OWN.med, 0, true),
];

module.exports = { M, S, A, F, price, ASOF, FROM, SH, ISSUES, TEN, GOV, fwdPb, fwdPbRaw, OWN, OWNRAW, OWN21, OWNPRE, peak, low, P, FAC, MULT, bvSep28, tpAt, SENS, medOf, r05, byB };

if (require.main === module) {
  const f1 = x => (x == null ? '-' : x.toFixed(1));
  console.log('byB', Object.fromEntries(Object.entries(byB).map(([a, b]) => [a, +b.toFixed(2)])));
  console.log('OWN', OWN, '\nRAW', OWNRAW, '\n21', OWN21, '\nPRE', OWNPRE, '\npeak', peak, 'low', low, 'now', fwdPb.at(-1));
  for (const s of [...TEN, ...GOV]) { const p = P[s]; console.log(s.padEnd(11), 'pb', p.pb.toFixed(2), `5:${f1(p.pbMed5)}/${f1(p.pbVs5)} W:${f1(p.pbMedW)}/${f1(p.pbVsW)}`); }
  console.log('FAC', FAC, 'MULT', MULT, 'bvSep28', bvSep28.toFixed(2), 'TP', tpAt(MULT.base));
  SENS.forEach(r => console.log(`${r.label.padEnd(85)} ${r.own} × ${r.f.toFixed(2)}% = ${r.raw.toFixed(3)} -> ${r.mult}x -> Rs${r.tp}`));
}
