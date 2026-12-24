// CANBK: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Basis: data/raw/CANBK/screener.json is Screener's STANDALONE fetch (the street's basis; the consolidated statements
// carried Canara HSBC Life's premiums and claims until it became an associate in Oct-2025). The consolidated copy is
// kept in data/raw/CANBK/research/screener-consolidated.json.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js): the
//    value under Mar 2023 is FY22's (tax 3,283 ÷ PBT 8,962 = 37%), and FY26's sits under TTM (tax 5,720 ÷ 24,907 = 23%;
//    payout ₹4.20 ÷ ₹21.15 = 20%). Both rows are shifted one column left. Source: Q4FY22-Q4FY26 presentations
//    (income tax inside 'Total provision'), Q4FY26 call (dividend ₹4.20).
// Shares: 907.07 crore (FY26 profit ₹19,187 cr ÷ EPS ₹21.15 = 907.2; PL Capital 28-Jul-2026: 9,070.65 mn). No issue
// between FY26 and 30-Sep-2026 in our sources (government 62.93% throughout), so no share-count patch.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CANBK.patch.js: Tax % and Dividend Payout % re-aligned one column (Screener lag). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  if (pl.periods.at(-1) !== 'TTM') throw new Error('CANBK patch: expected a TTM column last');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'CANBK', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => console.log(p, 'tax', pl.rows['Tax %'][i], 'payout', pl.rows['Dividend Payout %'][i], 'PBT', pl.rows['Profit before tax'][i], 'NP', pl.rows['Net Profit'][i]));
}
