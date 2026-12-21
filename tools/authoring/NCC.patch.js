// NCC Ltd: in-memory fix to Screener's STANDALONE data (fetched with --standalone), applied by src/model.js on every build.
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Only one fix is needed. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch
// (the value under Mar 2026 is FY25's: tax 26% = 1 - 759/1,027; payout 18% = DPS Rs2.20 / EPS Rs12.10; FY26's sits under
// TTM): re-aligned, as NHPC.patch.js and KEC.patch.js do. FY26 tax = 148.91 / 725.67 = 21% (AR FY26 standalone statement of
// profit and loss); payout = DPS Rs2.20 / EPS Rs9.19 = 24%.
// Nothing else is changed: standalone Operating Profit (FY26 Rs1,448 cr) and Interest (Rs645 cr) are on the company's lines;
// "Other Income" (Rs151 cr) is other income Rs205.79 cr less exceptional items of Rs54.65 cr (AR FY26 note 40).
// Shares: 62.78 crore of Rs2 (627,846,588; unchanged since FY23); FY26 profit Rs577 cr / EPS Rs9.19 = 62.8 cr, so no
// share-count patch. Standalone accounts have no minorities.
// Usage: node tools/authoring/NCC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NCC', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  if (S.basis !== 'standalone') throw new Error('NCC patch: screener.json must be the standalone fetch (node src/fetch-screener.js NCC --standalone)');
  const keep = { note: 'NCC.patch.js: Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = R[k]; keep.original[k] = r.slice(); R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  console.log('tax check', pl.periods.map((p, i) => Math.round((1 - pl.rows['Net Profit'][i] / pl.rows['Profit before tax'][i]) * 100)).join(' '));
}
