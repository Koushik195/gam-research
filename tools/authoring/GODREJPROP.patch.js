// GODREJPROP: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Net Profit -> Screener's own "Profit for EPS" (profit attributable to owners). Minorities carry losses (FY26: profit
//    for the year Rs1,840.66 cr, owners Rs1,850.20 cr; annual report FY26, consolidated P&L), so Net Profit / EPS gives
//    29.97 cr shares against 30.12 cr in issue at 31-Mar-2026 (301,207,741; annual report FY26, share-capital note).
//    After the patch: Rs1,850 cr / Rs61.43 = 30.12 cr. Same fix as UPL.patch.js.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 19% under Mar 2026
//    is FY25's: tax Rs333.39 cr on PBT Rs1,722.62 cr; the 28% under TTM is FY26's: Rs709.92 cr on Rs2,550.58 cr; the 16%
//    payout under TTM is FY26's Rs10 dividend on EPS Rs61.43). Re-aligned as NHPC.patch.js / LODHA.patch.js do.
// 3. Look-ahead guard on the shareholding table: columns after Jun 2026 (quarterly) and Mar 2026 (yearly) are dropped.
// No balance-sheet row is changed. Check: node tools/authoring/GODREJPROP.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'GODREJPROP', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 30.1207741; // crore, 31-Mar-2026 (annual report FY26)

function trim(T, last) {
  if (!T) return 0;
  const keep = T.periods.map(p => ym(p) <= last), n = keep.filter(k => !k).length;
  if (!n) return 0;
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
  return n;
}
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: '', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`GODREJPROP patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit']; keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('GODREJPROP patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (pl.rows['Tax %'][j] !== 28) throw new Error(`GODREJPROP patch: FY26 tax ${pl.rows['Tax %'][j]}% after re-alignment, expected 28% (has Screener fixed the row?)`);
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  keep.note = `GODREJPROP.patch.js: Net Profit = Profit for EPS (owners); Tax % and Dividend Payout % moved one column left; shareholding columns dropped: ${q} quarterly, ${y} yearly.`;
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(S._gamPatch.note);
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'actual', SHARES_ISSUED);
  console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
  console.log(S.shareholding.quarterly.periods.slice(-3), S.shareholding.yearly.periods.slice(-3));
}
