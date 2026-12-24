// LICI (Life Insurance Corporation of India): in-memory fixes to Screener's consolidated data (ICICILIFE.patch.js / NHPC.patch.js
// pattern). Applied by src/model.js on every build; screener.json itself is never edited.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late: FY26's tax of -7% (profit Rs57,453 cr on
//    profit before tax Rs53,475 cr: a deferred-tax credit in Q4FY26) sits under TTM and FY25's 14% (Rs48,320 cr on Rs56,267 cr)
//    under Mar 2026. Both rows are shifted one column left.
// Nothing else is changed. Basis stays consolidated (Screener's default for LICI; other published reports read this file as a
// peer). LIC reports embedded value standalone, and the valuation uses only company EV disclosures; consolidated FY26 profit
// Rs57,453 cr against standalone Rs57,419 cr (FY26 deck p12), Q1FY27 Rs13,584 cr against Rs13,492 cr (press release 6-Aug-2026).
// Shares: the 1:1 bonus (record date 29-May-2026) doubled equity capital to Rs12,650 cr = 1,265 crore shares; Screener's EPS and
// price series are already bonus-adjusted (FY26 profit / EPS = 57,453 / 45.42 = 1,265 crore), so no share-count patch is needed.
// The 30-Sep-2026 NSE close (Rs395.20, symbol LICI) is added by src/model.js from data/market/closes. Check: node tools/authoring/LICI.patch.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const F = path.join(ROOT, 'data', 'raw', 'LICI', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'LICI.patch.js: Tax % and Dividend Payout % re-aligned one column left (Screener lag).', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
  const i = pl.periods.indexOf('Mar 2026'); console.log('FY26 implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
