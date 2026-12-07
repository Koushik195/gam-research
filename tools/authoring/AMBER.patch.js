// AMBER (Amber Enterprises India): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs226 cr) while
// "EPS in Rs" is AFTER them (Rs50.48). Amber's minorities became large in FY26: IL JIN Electronics raised Rs1,750 cr of
// CCPS and equity from private-equity investors, so about 39-40% of IL JIN (diluted) now belongs to minorities (Q1FY27
// call, 14-Aug-2026); Unitronics (50.4% owned), Power-One (60%) and Shogini (80%) were bought in FY26 (Q4FY26
// presentation). Non-controlling interests took Rs48.8 cr of FY26 profit (AR FY26, consolidated P&L: owners Rs177.65 cr).
// The engine infers shares as Net Profit / EPS, which would give 4.48 cr shares instead of 3.52 cr, so we replace the row
// with Screener's own "Profit for EPS" schedule (= profit attributable to owners; FY26 Rs178 cr). Originals kept under _gamPatch.
// Share count: the Rs1,000 cr QIP (12,57,861 shares at Rs7,950, allotted 22-Sep-2025) is already inside FY26; implied FY26
// shares 178 / 50.48 = 3.526 cr vs 3.519 cr outstanding at Mar-2026 (AR FY26 note 20): 0.2% apart, so no share-count patch.
// Forecasts carry minorities inside the tax line (assumptions.json taxRate; the engine has no minority line).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`AMBER patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'AMBER', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
