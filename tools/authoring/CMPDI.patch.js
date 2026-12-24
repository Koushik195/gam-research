// CMPDI (Central Mine Planning & Design Institute): in-memory fix applied by src/model.js and src/excel.js on every build
// (patchRaw); idempotent. Never edit screener.json. Basis: STANDALONE (CMPDI has no subsidiaries; Screener's consolidated page
// stopped at Mar-2025 and is kept in research/screener-consolidated.json).
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): the value under Mar 2022
//    (24%) is FY21's (Rs414 cr PBT, Rs317 cr profit = 23.4%), and FY26's 26% sits under TTM. Tax % is re-aligned to the
//    left (FY21 gets 23 from its own PBT and profit).
// 2) Dividend Payout % is replaced: Screener's row (0% in FY22 and FY24-FY26) is wrong for a company that paid every year.
//    FY24-FY26 = dividends declared for the year / profit: FY24 Rs100.0 cr interim + Rs50.97 cr final = Rs151 cr (30%);
//    FY25 Rs150 cr + Rs150 cr = Rs300 cr (45%); FY26 Rs4.21 a share (three interims of Rs1.05 and a final of Rs1.06) =
//    Rs300.6 cr (49%) (RHP p.71 dividend table, certified 12-Mar-2026; AR FY26 directors' report and AGM notice item 2).
//    FY21-FY23: dividends paid in the year (cash flow from financing; no borrowings) / profit, an approximation flagged in
//    the report: Rs96 cr / 317 = 30%, Rs90 cr / 282 = 32%, Rs94 cr / 297 = 32%.
const PAYOUT = { 'Mar 2021': 30, 'Mar 2022': 32, 'Mar 2023': 32, 'Mar 2024': 30, 'Mar 2025': 45, 'Mar 2026': 49 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables?.['profit-loss'];
  if (!pl) return S;
  const keep = { note: 'CMPDI.patch.js: Tax % re-aligned one column left; Dividend Payout % from declared dividends (FY24-26) and dividends paid (FY21-23).', fetchedAt: S.fetchedAt, original: {} };
  const tax = pl.rows['Tax %'];
  if (tax && tax[0] == null) {
    keep.original.tax = tax.slice();
    pl.rows['Tax %'] = tax.map((v, i) => (i < tax.length - 1 ? tax[i + 1] : v));
    const i21 = pl.periods.indexOf('Mar 2021');
    if (i21 >= 0) pl.rows['Tax %'][i21] = Math.round((pl.rows['Profit before tax'][i21] - pl.rows['Net Profit'][i21]) / pl.rows['Profit before tax'][i21] * 100);
  }
  const po = pl.rows['Dividend Payout %'];
  if (po) { keep.original.payout = po.slice(); pl.periods.forEach((p, i) => { if (PAYOUT[p] != null) po[i] = PAYOUT[p]; }); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, PAYOUT };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'CMPDI', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Profit before tax', 'Net Profit', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
}
