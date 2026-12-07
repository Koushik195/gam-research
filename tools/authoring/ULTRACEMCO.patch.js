// UltraTech Cement: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: since 24-Dec-2024 UltraTech consolidates The India Cements Ltd (81.49% after the open offer, 74.99% after the
// Aug-2025 offer for sale), so Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 ₹8,188 cr)
// while "EPS in Rs" is AFTER minorities (₹277.10 on ₹8,166 cr). The engine infers shares as Net Profit ÷ EPS, which
// gives 29.55 cr instead of the real 29.47 cr (29,46,79,171 shares at Mar-26, incl. 59.74 lakh shares issued to
// Kesoram's shareholders in Mar-2025, already in Screener's FY25-FY26 share capital). We replace the row with
// Screener's own "Profit for EPS" schedule (= PATMI), as UPL/MOTHERSON do. The original row is kept under _gamPatch.
// Applied in memory by src/model.js on every build; the screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ULTRACEMCO', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ULTRACEMCO patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
