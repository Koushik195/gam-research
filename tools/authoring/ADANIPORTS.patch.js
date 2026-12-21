// Adani Ports and SEZ: put Screener's "Net Profit" on the attributable basis (profit to owners of the parent).
// Why: Screener's consolidated "Net Profit" row is profit for the year incl. minorities (FY26 Rs12,782 cr) while "EPS in Rs"
// is on profit to owners (Rs55.58 on Rs12,806 cr; minorities carried a small loss). The engine infers shares as Net Profit /
// EPS, which gives 229.97 cr instead of the real 230.40 cr (2,30,39,61,238 shares after the 14,38,20,153 shares allotted on
// 23-Dec-2025 for NQXT; AR FY26 note 12). We replace the row with Screener's own "Profit for EPS" schedule, as
// UPL / MOTHERSON / ULTRACEMCO do. The original row is kept under _gamPatch. No pro-forma patch is needed: the NQXT shares and
// balance sheet are already in Screener's Mar-2026 figures.
// Also re-aligns the Tax % and Dividend Payout % rows (one column late; see the code).
// Applied in memory by src/model.js on every build; the screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIPORTS', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ADANIPORTS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js): the value
  // under Mar 2026 (15% / 14%) is FY25's; FY26's sits under TTM. Check from Screener's own rows: FY23 tax = (PBT 5,487 -
  // profit 5,391) / 5,487 = 1.7%, shown under Mar 2024 (2%); FY26 (14,849 - 12,782) / 14,849 = 13.9%, shown under TTM (14%).
  // Re-align; FY26 payout = DPS Rs7.50 / EPS Rs55.58 = 13.5%.
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('ADANIPORTS patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 13.5;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
