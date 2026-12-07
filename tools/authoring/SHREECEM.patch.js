// Shree Cement: (1) drop the Jun-2015 and nine-month Mar-2016 annual columns (MRF precedent); (2) put Screener's "Net Profit" on the attributable basis.
// Why: consolidated "Net Profit" includes the 1.56% minority in Union Cement (UAE): FY26 ₹1,748.66 cr vs ₹1,743.56 cr to
// owners (AR FY26). The engine infers shares as Net Profit ÷ EPS (1,749 ÷ 483.24 = 3.619 cr) instead of the real 3.608 cr
// (3,60,80,748 shares, AR FY26 note 21.1). We replace the row with Screener's own "Profit for EPS" schedule (= profit to
// owners), as ULTRACEMCO/UPL do. The original row is kept under _gamPatch.
// Applied in memory by src/model.js on every build; the screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SHREECEM', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Jun 2015 (June year) and Mar 2016 (nine-month transition; P&L "Mar 2016 9m" vs balance sheet "Mar 2016") removed from annual tables (MRF.patch.js precedent: the label mismatch left FY16 with no balance sheet and broke the Excel ratio rows). Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {}, dropped: {} };
  const DROP = /^(Jun 2015|Mar 2016)/;
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SHREECEM patch: no Profit for EPS schedule for ${tab}`);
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
