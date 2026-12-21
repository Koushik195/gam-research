// IREDA: own one-year-forward P/B and P/E history since listing, the lender sector factor over the same window, the
// derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; regime break as a sensitivity).
// Done here because valuation-blend.js forwardMedianPb keeps only every 5th weekly point (too few for a 2.8-year history).
//   Listing: IPO at Rs32 (fresh issue + government offer for sale), listed 29-Nov-2023 at Rs50. Screener's price series
//        starts with the week of 1-Dec-2023.
//   Window: from 1-Mar-2024 (first weekly close 1-Mar-2024). The three post-listing months are skipped: weekly closes went
//        from Rs63 to Rs180+ (a ~6x move on the IPO price) on listing flows, and the 90-day lock-in on the second half of the
//        anchor shares ran out at the end of February 2024. Six months (from 1-Jun-2024) is a sensitivity row.
//   P/B: every weekly close + the 30-Sep close: price / book per share at the end of the next full fiscal year (April-March
//        dates use the year after next: PLAYBOOK §7c), actual FY25-FY26 book, then GAM FY27E/FY28E. EPS the same way.
//        No split or bonus since listing; IPO and QIP shares were issued at market prices, so no restatement is needed.
//   Trough rule: forward EPS never a loss nor below half the prior three-year high: not triggered.
//   Regime break: a continuous de-rating from 5.8x forward book (Jul-2024, the PSU rally peak) to 1.8x, driven first by
//        the end of the PSU rally and then by asset quality (Gensol fraud Apr-2025; the AP High Court vacating the stay on
//        2-Jul-2025, which moved Rs783 cr to NPA; Stage 3 from 2.45% to 4.13% in Q1FY26). Per the 1-Dec decision the base
//        keeps the rule as written; the post-break window (from 2-Jul-2025) and the last 12 months are flagged rows.
//   Sector factor: the ten-lender set (HDBFS.ctx.js DR_SYMS) and HDBFS's peer() P/B arithmetic (Screener's trailing
//        'Price to book value' series, scaled by the 30-Sep NSE close / last weekly price; median of positive points from
//        the window start; move = current / median - 1; set median). Five-year = since 30-Sep-2021 (min 200 points), shorter
//        windows min 40 points. Government-financier set (PFC, RECLTD, IRFC, HUDCO) computed the same way: sensitivity only.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IREDA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IREDA', 'screener.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, SC = M.forecast.scenarios, price = M.price.last;
const ASOF = '2026-09-30', LISTED = '2023-11-29', FROM = '2024-03-01', ALT6 = '2024-06-01', BREAK = '2025-07-02', R12 = '2025-10-01', FIVE = '2021-09-30';
const TEN = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GOV = ['PFC', 'RECLTD', 'IRFC', 'HUDCO'];
const r05 = x => Math.round(x * 20) / 20, half = x => Math.round(x * 2) / 2;
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };

// Own forward P/B and P/E on every weekly close (plus the 30-Sep close)
const byB = {}, byE = {};
A.labels.forEach((l, i) => { byB[2000 + +l.slice(2, 4)] = A.bvps[i]; byE[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; byE[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length, first: s.find(x => x[0] >= from)?.[0] }; };
const WIN = { LISTED, FROM, ALT6, BREAK, R12 };
const OWN = Object.fromEntries(Object.entries(WIN).map(([k, d]) => [k, stat(fwdPb, d)]));
const OWNPE = Object.fromEntries(Object.entries(WIN).map(([k, d]) => [k, stat(fwdPe, d)]));
const peak = fwdPb.reduce((a, x) => (x[1] > a[1] ? x : a));
const ipoPx = px.filter(([d]) => d < FROM).map(x => x[1]);

// Peers: HDBFS.ctx.js peer() arithmetic, any window
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const med = (s, from, minN) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const pbS = P0.charts.pb?.['Price to book value'] || [], peS = P0.charts.pe?.['Price to Earning'] || [];
  const pb = at(pbS, ASOF) * k, pe = at(peS, ASOF) * k, vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  const o = { symbol: sym, basis: P0.basis, price: c, pb, pe };
  for (const [key, from, minN] of [['5', FIVE, 200], ['L', LISTED, 40], ['W', FROM, 40], ['6', ALT6, 40], ['B', BREAK, 40], ['12', R12, 40]]) {
    o[`pbMed${key}`] = med(pbS, from, minN); o[`pbVs${key}`] = vs(pb, o[`pbMed${key}`]);
    o[`peMed${key}`] = med(peS, from, minN); o[`peVs${key}`] = vs(pe, o[`peMed${key}`]);
  }
  return o;
}
const P = Object.fromEntries([...TEN, ...GOV].map(s => [s, peer(s)]));
const fac = (set, k) => medOf(set.map(s => P[s][k]));
const FAC = {};
for (const k of ['5', 'L', 'W', '6', 'B', '12']) { FAC[`ten_pb${k}`] = fac(TEN, `pbVs${k}`); FAC[`ten_pe${k}`] = fac(TEN, `peVs${k}`); FAC[`gov_pb${k}`] = fac(GOV, `pbVs${k}`); FAC[`gov_pe${k}`] = fac(GOV, `peVs${k}`); }

// Derived multiples (GAM Research decision, 21-Dec-2026: base factor for IREDA = the government-financier set, not the
// house ten-lender set, because IREDA's own window sits inside the 2024 PSU re-rating the private lenders did not share):
// own median (and 75th/25th percentiles) since 1-Mar-2024 × the government financiers' same-window move
const k = 1 + FAC.gov_pbW / 100, kpe = 1 + FAC.gov_peW / 100;
const MULT = { base: r05(OWN.FROM.med * k), bull: r05(OWN.FROM.p75 * k), bear: r05(OWN.FROM.p25 * k) };
const PEMULT = { base: half(OWNPE.FROM.med * kpe), bull: half(OWNPE.FROM.p75 * kpe), bear: half(OWNPE.FROM.p25 * kpe) };
const sep = a => (a[1] + a[2]) / 2, bvSep28 = sep(F.bvps), epsSep28 = sep(F.eps);
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const row = (label, own, f, flag) => { const raw = own * (1 + f / 100), m = r05(raw); return { label, own, f, raw, mult: m, tp: tpAt(m), flag: !!flag }; };
const SENS = [
  row('Base: own median since 1-Mar-2024 × government financiers, same window', OWN.FROM.med, FAC.gov_pbW),
  row('House default set aside for IREDA: own since 1-Mar-2024 × ten lenders, same window', OWN.FROM.med, FAC.ten_pbW, true),
  row('Own since 1-Mar-2024 × government financiers, five-year move', OWN.FROM.med, FAC.gov_pb5),
  row('Own since 1-Mar-2024 × ten lenders, five-year move', OWN.FROM.med, FAC.ten_pb5, true),
  row('Own since 1-Jun-2024 (six months skipped) × government financiers, same window', OWN.ALT6.med, FAC.gov_pb6),
  row('Own since listing (IPO months kept) × government financiers, same window', OWN.LISTED.med, FAC.gov_pbL),
  row('Post-break: own since 2-Jul-2025 × government financiers, same window', OWN.BREAK.med, FAC.gov_pbB, true),
  row('Post-break: own since 2-Jul-2025 × ten lenders, same window', OWN.BREAK.med, FAC.ten_pbB, true),
  row('Last 12 months: own since 1-Oct-2025 × government financiers, same window', OWN.R12.med, FAC.gov_pb12, true),
];

module.exports = { M, S, A, F, SC, price, ASOF, LISTED, FROM, ALT6, BREAK, R12, FIVE, TEN, GOV, fwdPb, fwdPe, OWN, OWNPE, peak, ipoPx, P, FAC, MULT, PEMULT, bvSep28, epsSep28, tpAt, SENS, medOf, r05, half };

if (require.main === module) {
  const f1 = x => (x == null ? '-' : x.toFixed(1));
  console.log('Own P/B', JSON.stringify(OWN), '\nOwn P/E', JSON.stringify(OWNPE), '\npeak', peak, 'pre-window weekly closes', Math.min(...ipoPx), Math.max(...ipoPx));
  for (const s of [...TEN, ...GOV]) { const p = P[s]; console.log(s.padEnd(11), p.basis, 'pb', p.pb.toFixed(2), ['5', 'W', '6', 'B', '12'].map(x => `${x}:${p[`pbMed${x}`]}/${f1(p[`pbVs${x}`])}`).join(' '), '| pe', p.pe.toFixed(1), ['5', 'W', 'B', '12'].map(x => `${x}:${p[`peMed${x}`]}/${f1(p[`peVs${x}`])}`).join(' ')); }
  console.log('FAC', JSON.stringify(Object.fromEntries(Object.entries(FAC).map(([a, b]) => [a, +b.toFixed(2)]))));
  console.log('MULT', MULT, 'PEMULT', PEMULT, 'bvSep28', bvSep28.toFixed(2), 'epsSep28', epsSep28.toFixed(2), 'TP', tpAt(MULT.base));
  SENS.forEach(r => console.log(`${r.label.padEnd(75)} ${r.own} × ${r.f.toFixed(2)}% = ${r.raw.toFixed(3)} -> ${r.mult}x -> Rs${r.tp}`));
}
