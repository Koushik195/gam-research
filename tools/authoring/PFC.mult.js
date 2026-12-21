// Power Finance Corporation: one-year-forward P/B history on the STANDALONE book, two ways (as of 30-Sep-2026).
//   plain  = price ÷ next full fiscal year's standalone book per share (REC inside book at cost, ₹44 a share).
//   ex-REC = (market cap − 80% of the REC stake's market value − other subsidiaries at book)
//            ÷ (next fiscal year's standalone book − cost of subsidiaries).
// The ex-REC series is the multiple the market paid for "core PFC" on the same basis our SOTP uses (REC at market
// less 20%, added separately), so applying it does not count REC twice. The plain series includes REC's market value
// in the price and REC's cost in the book; applying it and then adding REC again would double count.
// Book: actual standalone net worth FY22-FY26 (Screener, = annual reports), our forecasts FY27E-FY28E (model) for
// the latest dates. Prices: Screener weekly closes (bonus-adjusted; 330.01 cr shares throughout), REC weekly closes
// (bonus-adjusted; PFC's 138.60 cr REC shares), NSE closes on 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30';
const rj = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const M = rj('data/models/PFC.json');
const SA = rj('data/raw/PFC/research/screener-standalone.json'), REC = rj('data/raw/RECLTD/screener.json');
const AS = rj('data/raw/PFC/research/assumptions.json');
const closes = rj(`data/market/closes/${ASOF}.json`).closes;
const SH = M.forecast.F.sharesOut[0], RECSH = AS.sotp.rec.shares, DISC = AS.sotp.rec.discount / 100;
const nw = {}; M.fin.labels.forEach((l, i) => (nw[2000 + +l.slice(2, 4)] = M.fin.netWorth[i]));
const investCost = fy => 14500.8 + (fy >= 2026 ? 500 : fy >= 2025 ? 100 : 0); // REC + PIFIL + PFCCL + UMPP at cost, in that year's book
const subsBook = d => (d >= '2025-04-01' ? 316.49 + 500 : d >= '2024-04-01' ? 340.09 + 100 : 239.49); // PFCCL net worth + PIFIL cost
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const at = (s, d) => { let v = null; for (const [x, y] of s) { if (x > d) break; if (y != null) v = y; } return v; };
const recPx = d => (d === ASOF ? closes.RECLTD : at(REC.charts.price.Price, d));

const pts = SA.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d < ASOF).concat([[ASOF, closes.PFC]]);
const series = pts.map(([d, p]) => {
  const fy = fyOf(d), B = nw[fy], r = recPx(d), core = B - investCost(fy);
  return { d, p, fy, rec: r, plain: p / (B / SH), exRec: (p * SH - (1 - DISC) * RECSH * r - subsBook(d)) / core, exRecNoDisc: (p * SH - RECSH * r - subsBook(d)) / core, recShare: (1 - DISC) * RECSH * r / (p * SH) * 100 };
});
const pct = (a, q) => a[Math.floor(a.length * q)];
function stats(key, from = '2021-04-01', to = ASOF) {
  const v = series.filter(s => s.d >= from && s.d <= to).map(s => s[key]).sort((x, y) => x - y);
  return { n: v.length, med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: v[0], max: v[v.length - 1] };
}
const now = series[series.length - 1];
const byFy = [2022, 2023, 2024, 2025, 2026, 2027].map(fy => ({ fy: `FY${String(fy).slice(2)}`, ...stats('exRec', `${fy - 1}-04-01`, `${fy}-03-31`), plain: stats('plain', `${fy - 1}-04-01`, `${fy}-03-31`).med }));
const MULT = {
  plain: stats('plain'), exRec: stats('exRec'), exRecNoDisc: stats('exRecNoDisc'),
  plainPost: stats('plain', '2023-04-01'), exRecPost: stats('exRec', '2023-04-01'), exRecNoDiscPost: stats('exRecNoDisc', '2023-04-01'),
  plain2y: stats('plain', '2024-10-01'), exRec2y: stats('exRec', '2024-10-01'),
  now, byFy, series, recShareMed: stats('recShare').med,
};
module.exports = { MULT, investCost, subsBook };

if (require.main === module) {
  const f = s => `med ${s.med.toFixed(3)} p25 ${s.p25.toFixed(3)} p75 ${s.p75.toFixed(3)} min ${s.min.toFixed(2)} max ${s.max.toFixed(2)} n ${s.n}`;
  for (const k of ['plain', 'exRec', 'exRecNoDisc', 'plainPost', 'exRecPost', 'exRecNoDiscPost', 'plain2y', 'exRec2y']) console.log(k.padEnd(16), f(MULT[k]));
  console.log('now', JSON.stringify({ plain: now.plain.toFixed(3), exRec: now.exRec.toFixed(3), exRecNoDisc: now.exRecNoDisc.toFixed(3), recShare: now.recShare.toFixed(1) }), 'recShareMed', MULT.recShareMed.toFixed(1));
  byFy.forEach(b => console.log(b.fy, 'exRec med', b.med.toFixed(2), 'min', b.min.toFixed(2), 'max', b.max.toFixed(2), 'plain', b.plain.toFixed(2)));
  const fm = require('./valuation-blend').forwardMedianPb('PFC', M);
  console.log('engine forwardMedianPb (plain, every 5th week, 0.1x rounded):', fm.median, 'min', fm.min, 'max', fm.max);
}
