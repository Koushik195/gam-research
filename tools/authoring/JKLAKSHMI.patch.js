// JK Lakshmi Cement: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build.
// 1. Attributable profit. Until the merger of Udaipur Cement Works (UCWL; effective 31-Jul-2025, appointed date
//    1-Apr-2024) consolidated profit carried UCWL's minorities, so Screener's "Net Profit" for FY15-FY23 is profit
//    BEFORE minorities while "EPS in Rs" is AFTER them (FY21: Rs421 cr vs Rs405 cr to owners). The engine infers shares
//    as Net Profit / EPS. We put Net Profit on Screener's own "Profit for EPS" schedule (owners' profit), as
//    JKCEMENT/UPL/ULTRACEMCO do. FY26: Rs412 cr to owners / EPS Rs33.19 = 12.42 cr shares (AR FY26: 12,41,79,092
//    shares after 64,74,360 were allotted to UCWL's shareholders; record date 25-Aug-2025).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 30% / 28%; FY26's 26% / 20% sits under TTM). Re-aligned, as NHPC.patch.js does.
//    AR FY26: tax Rs146.04 cr on PBT Rs558.65 cr = 26.1%; dividend Rs6.50 x 12.418 cr = Rs80.7 cr = 19.6% of profit.
// Originals are kept under _gamPatch; the screener.json file itself is never edited.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JKLAKSHMI', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'JKLAKSHMI.patch.js: Net Profit = Screener "Profit for EPS" (owners); Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`JKLAKSHMI patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('JKLAKSHMI patch: no Mar 2026 column');
  // Only shift when the row really is late: FY26 tax was 26% (AR), and Screener shows 30 under Mar 2026.
  if (pl.rows['Tax %'][j] === 30 && pl.rows['Tax %'][j + 1] === 26) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'tax', pl.rows['Tax %'][i], 'payout', pl.rows['Dividend Payout %'][i]);
}
