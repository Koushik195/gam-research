// CUPID: in-memory fixes to Screener's STANDALONE data, applied by src/model.js and src/excel.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
//
// BASIS. data/raw/CUPID/screener.json is the standalone fetch (node src/fetch-screener.js CUPID --standalone); the
// consolidated fetch is kept in research/screener-consolidated.json. Why standalone: Screener's consolidated annual table
// has no Mar-2022 or Mar-2023 column (it jumps from Mar 2021 to Mar 2024, with FY15-FY20 shown as standalone "(S)"), so the
// house forward-P/E history (valuation-blend.js forwardMedian, which reads this raw file) would lose every date from
// Apr-2021 to Mar-2022. Cupid's only subsidiary (Cupid Invesco Limited, Jebel Ali Free Zone, UAE, acquired 18-Nov-2024) was
// tiny: FY24-FY26 standalone and consolidated revenue, PBT and profit agree to within Rs0.1 cr (FY26 profit Rs108.26 cr
// standalone vs Rs108.23 cr consolidated; AR FY26 note 34 and the Q4FY26 presentation).
//
// 1. Quarterly table: Screener's standalone quarters from Mar-2024 fold other income into "Sales" (Mar-2026: Sales Rs132 cr
//    = revenue Rs119.96 cr + other income Rs12.08 cr; Other Income shown as 0). Sales and Other Income are taken from the
//    consolidated copy for every quarter it has (identical expenses and PBT), and Operating Profit / OPM % recomputed.
//    Sep-2023 has no consolidated column and is left as fetched (other income ~Rs0.5 cr then).
// 2. FY26 Net Profit and EPS: Screener rounds them (108 and 0.81), which makes the engine's implied share count 133.3 cr
//    against 134.47 cr in issue (1,34,46,60,700 shares, Q4FY26 presentation). FY26 is set to the audited standalone profit
//    Rs108.26 cr (AR FY26: Rs10,826.45 lakh) and EPS = 108.26 / 134.4661 = Rs0.8051, so forecasts are on the actual count.
//    Reported basic EPS Rs0.81 (weighted 134.43 cr shares); diluted Rs0.79 (ESOPs, 134.66 cr).
// Tax % and Dividend Payout % rows are already aligned in this fetch (FY26 24% = 34.23 / 142.47; no dividend FY24-26).
// Usage: node tools/authoring/CUPID.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'CUPID', 'screener.json');
const CONS = path.join(__dirname, '..', '..', 'data', 'raw', 'CUPID', 'research', 'screener-consolidated.json');
const SHARES = 134.4661, PAT26 = 108.26;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  if (S.basis !== 'standalone') throw new Error('CUPID patch: screener.json must be the standalone fetch (node src/fetch-screener.js CUPID --standalone)');
  const C = JSON.parse(fs.readFileSync(CONS, 'utf8')).tables.quarters;
  const keep = { note: 'CUPID.patch.js: quarterly Sales/Other Income from the consolidated copy; FY26 profit and EPS unrounded. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const Q = S.tables.quarters;
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %']) keep.original['q:' + k] = Q.rows[k].slice();
  Q.periods.forEach((p, i) => {
    const j = C.periods.indexOf(p); if (j < 0) return;
    const s = C.rows.Sales[j], oi = C.rows['Other Income'][j];
    if (s == null) return;
    Q.rows.Sales[i] = s; Q.rows['Other Income'][i] = oi;
    Q.rows['Operating Profit'][i] = s - Q.rows.Expenses[i];
    Q.rows['OPM %'][i] = Math.round((s - Q.rows.Expenses[i]) / s * 100);
  });
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('CUPID patch: no Mar 2026 column');
  keep.original.netProfit = pl.rows['Net Profit'].slice(); keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = PAT26; pl.rows['EPS in Rs'][j] = Math.round(PAT26 / SHARES * 10000) / 10000;
  // 3. Q2FY27 results update (12-Nov-2026): Screener's stored price series is weekly (8-Nov, 13-Nov) and there is no
  //    data/market/closes/2026-11-12.json, so the exact 12-Nov-2026 close (Rs384.80, Screener daily series
  //    /api/company/745/chart/?days=365, fetched 22-Dec-2026) is added as a point. Dropped by the as-of freeze for earlier dates.
  const PX = S.charts && S.charts.price && S.charts.price.Price;
  if (Array.isArray(PX) && !PX.some(p => p[0] === '2026-11-12')) {
    const at = PX.findIndex(p => p[0] > '2026-11-12');
    PX.splice(at < 0 ? PX.length : at, 0, ['2026-11-12', 384.8]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, PAT26 };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const Q = S.tables.quarters, pl = S.tables['profit-loss'];
  console.log(Q.periods.join(' | '));
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Net Profit']) console.log(k, Q.rows[k].join(' | '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('FY26 profit', pl.rows['Net Profit'][j], 'EPS', pl.rows['EPS in Rs'][j], 'implied shares (cr):', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2));
}
