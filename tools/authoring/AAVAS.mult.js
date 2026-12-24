// Aavas Financiers: own one-year-forward P/B and P/E history, the housing-finance sector factor and the derived multiples
// (PLAYBOOK §4, §7b, §7c). As of 30-Sep-2026.
//   Own P/B: every weekly close since 1-Apr-2021 + the 30-Sep close, price ÷ book per share at the end of the next full fiscal
//     year (Apr-Mar dates use the year after next, as forwardSeries does): actual FY22-FY26 book, then GAM FY27E/FY28E.
//     forwardMedianPb (every 5th weekly point) is computed too and must agree to 0.1x. No trough rule for P/B (book does not
//     collapse); no share issue above book inside the window (only ESOP allotments), so no share-issue adjustment.
//   Sector factor (housing-finance set, GUIDES eighth batch): LICHSGFIN, PNBHOUSING, CANFINHOME, HOMEFIRST, APTUS, AADHARHFC,
//     BAJAJHFL; AAVAS excluded (self). Five-year move uses the five names with five years of Screener P/B history
//     (AADHARHFC listed May-2024, BAJAJHFL Sep-2024: recently listed, they enter only the 12-month row). Arithmetic = BAJAJHFL.ctx.js
//     / IREDA.mult.js peer(): Screener's trailing 'Price to book value' series, scaled by the 30-Sep NSE close ÷ last weekly
//     price; median of positive points since 30-Sep-2021 (min 200 points; 12-month window min 40); move = current ÷ median − 1.
//   Base = own median since 1-Apr-2021 × (1 + five-year HFC move). P/E cross-check the same way on forwardMedian (trough rule).
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AAVAS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AAVAS', 'screener.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, price = M.price.last;
const ASOF = '2026-09-30', FROM = '2021-04-01', FIVE = '2021-09-30', R12 = '2025-10-01', WATCH = '2026-06-01';
const HFC = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'HOMEFIRST', 'APTUS', 'AADHARHFC', 'BAJAJHFL'];
const r05 = x => Math.round(x * 20) / 20, r01 = x => Math.round(x * 10) / 10, half = x => Math.round(x * 2) / 2;
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };

// Own forward P/B and P/E on every weekly close
const byB = {}, byE = {};
A.labels.forEach((l, i) => { byB[2000 + +l.slice(2, 4)] = A.bvps[i]; byE[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; byE[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.filter(([d]) => byB[fyOf(d)] > 0).map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]);
const fwdPe = px.filter(([d]) => byE[fyOf(d)] > 0).map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = { FROM: stat(fwdPb, FROM), R12: stat(fwdPb, R12), WATCH: stat(fwdPb, WATCH) };
const OWNPE = { FROM: stat(fwdPe, FROM), R12: stat(fwdPe, R12) };
const fmPb = forwardMedianPb('AAVAS', M, { from: FROM }), fmPe = forwardMedian('AAVAS', M, { from: FROM });
const peak = fwdPb.filter(x => x[0] >= FROM).reduce((a, x) => (x[1] > a[1] ? x : a));
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1];

// Peers
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const med = (s, from, minN) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const pbS = P0.charts.pb?.['Price to book value'] || [], peS = P0.charts.pe?.['Price to Earning'] || [];
  const pb = at(pbS, ASOF) * k, pe = at(peS, ASOF) * k, vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  const o = { symbol: sym, name: P0.name, basis: P0.basis, price: c, pb, pe, mcapCr: Math.round(Number(String(P0.topRatios['Market Cap']).replace(/[^0-9.]/g, '')) / Number(String(P0.topRatios['Current Price']).replace(/[^0-9.]/g, '')) * c) };
  for (const [key, from, minN] of [['5', FIVE, 200], ['12', R12, 40]]) {
    o[`pbMed${key}`] = med(pbS, from, minN); o[`pbVs${key}`] = vs(pb, o[`pbMed${key}`]);
    o[`peMed${key}`] = med(peS, from, minN); o[`peVs${key}`] = vs(pe, o[`peMed${key}`]);
  }
  const pl = P0.tables['profit-loss'], bs = P0.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i];
  o.roe = pat / ((nw(j) + nw(j0)) / 2) * 100; o.roa = pat / ((ta(j) + ta(j0)) / 2) * 100; o.assetsCr = ta(j);
  return o;
}
const P = Object.fromEntries([...HFC, 'AAVAS'].map(s => [s, peer(s)]));
const FIVE_SET = HFC.filter(s => P[s].pbMed5 != null);
const FAC = { pb5: medOf(FIVE_SET.map(s => P[s].pbVs5)), pe5: medOf(FIVE_SET.map(s => P[s].peVs5)), pb12: medOf(HFC.map(s => P[s].pbVs12)), pe12: medOf(HFC.map(s => P[s].peVs12)),
  pb5noPnb: medOf(FIVE_SET.filter(s => s !== 'PNBHOUSING').map(s => P[s].pbVs5)), pb5aff: medOf(['HOMEFIRST', 'APTUS', 'CANFINHOME'].map(s => P[s].pbVs5)) };

// Derived multiples
const k5 = 1 + FAC.pb5 / 100;
// base: rounded to 0.05x (IREDA/PFC practice). Bull: own since-2021 median with the sector back at its five-year norm (no factor).
// Bear: own last-12-month 25th percentile × the seven HFCs' 12-month move, i.e. the stock-specific de-rating persists.
const MULT = { base: r05(OWN.FROM.med * k5), bull: r05(OWN.FROM.med), bear: r05(OWN.R12.p25 * (1 + FAC.pb12 / 100)) };
const PEMULT = { base: half(fmPe.median * (1 + FAC.pe5 / 100)), bull: half(fmPe.median), bear: half(OWNPE.R12.p25 * (1 + FAC.pe12 / 100)) };
const bvSep28 = (F.bvps[1] + F.bvps[2]) / 2, epsSep28 = (F.eps[1] + F.eps[2]) / 2;
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const row = (label, own, f, flag) => { const raw = own * (1 + f / 100), m = r05(raw); return { label, own, f, raw, mult: m, tp: tpAt(m), up: (tpAt(m) / price - 1) * 100, flag: !!flag }; };
const SENS = [
  row('Base: own median since Apr-2021 × five HFCs\' five-year move', OWN.FROM.med, FAC.pb5),
  row('Own since Apr-2021, no sector factor', OWN.FROM.med, 0, true),
  row('Own since Apr-2021 × five-year move without PNB Housing (re-rated after its turnaround)', OWN.FROM.med, FAC.pb5noPnb, true),
  row('Own since Apr-2021 × affordable/small-ticket HFCs only (Home First, Aptus, Can Fin)', OWN.FROM.med, FAC.pb5aff, true),
  row('Last 12 months: own since Oct-2025 × seven HFCs, same window', OWN.R12.med, FAC.pb12, true),
  row('Since the rating watch: own since Jun-2026, no sector factor', OWN.WATCH.med, 0, true),
];
// The CVC open-offer price on the same yardstick: ₹1,766.69 ÷ FY26 book (the one-year-forward book when the PA was made, Aug-2024)
const offer = 1766.69, offerFwdPb = offer / byB[2026];

module.exports = { M, S, A, F, price, ASOF, FROM, FIVE, R12, WATCH, HFC, FIVE_SET, fwdPb, fwdPe, OWN, OWNPE, fmPb, fmPe, peak, fwdPbNow, fwdPeNow, P, FAC, MULT, PEMULT, bvSep28, epsSep28, tpAt, SENS, offer, offerFwdPb, medOf, r05, r01, half };

if (require.main === module) {
  const f1 = x => (x == null ? '-' : x.toFixed(1));
  console.log('Own P/B', JSON.stringify(OWN), 'fmPb', fmPb.median, fmPb.min, fmPb.max, 'peak', peak, 'now fwd', fwdPbNow.toFixed(2));
  console.log('Own P/E', JSON.stringify(OWNPE), 'fmPe', fmPe.median, fmPe.medianAll, fmPe.troughYears, 'now fwd', fwdPeNow.toFixed(1));
  for (const s of [...HFC, 'AAVAS']) { const p = P[s]; console.log(s.padEnd(11), p.basis, 'pb', p.pb.toFixed(2), `5:${p.pbMed5}/${f1(p.pbVs5)} 12:${p.pbMed12}/${f1(p.pbVs12)}`, '| pe', p.pe?.toFixed(1), `5:${p.peMed5}/${f1(p.peVs5)} 12:${p.peMed12}/${f1(p.peVs12)}`, 'roe', f1(p.roe)); }
  console.log('FAC', JSON.stringify(Object.fromEntries(Object.entries(FAC).map(([a, b]) => [a, +b.toFixed(2)]))));
  console.log('MULT', MULT, 'PEMULT', PEMULT, 'bvSep28', bvSep28.toFixed(1), 'epsSep28', epsSep28.toFixed(1), 'TP', tpAt(MULT.base), 'offer fwd P/B', offerFwdPb.toFixed(2));
  SENS.forEach(r => console.log(`${r.label.padEnd(95)} ${r.own} × ${r.f.toFixed(2)}% = ${r.raw.toFixed(3)} -> ${r.mult}x -> Rs${r.tp} (${r.up.toFixed(1)}%)`));
}
