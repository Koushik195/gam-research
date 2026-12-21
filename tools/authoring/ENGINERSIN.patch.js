// Engineers India: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (NBCC's published report reads it as a peer). Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 23% / 41% under TTM are
//    FY26's; Mar 2015 is blank): re-aligned, as NHPC.patch.js, RVNL.patch.js and NBCC.patch.js do.
//    Check (AR FY26, consolidated): tax Rs202.90 cr / profit before tax Rs894.49 cr = 22.7% (the share of the Ramagundam joint
//    venture's profit sits inside profit before tax and is already after tax); dividend Rs5.00 / EPS Rs12.30 = 40.7%.
// Nothing else is changed. No minorities (Certification Engineers International is wholly owned), so Net Profit / EPS gives
// 56.2 cr shares, the actual count (56,20,42,373 shares of Rs5; AR FY26 note 17). Screener's EPS history is restated for the 2017
// bonus (FY15: 313 / 4.64 = 67.4 cr shares) and, rightly, not for the buybacks of 2017 and February 2021.
// Usage: node tools/authoring/ENGINERSIN.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ENGINERSIN', 'screener.json');
const SHARES = 56.204; // crore shares of Rs5

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ENGINERSIN.patch.js: annual Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  if (pl.periods.indexOf('Mar 2026') < 0) throw new Error('ENGINERSIN patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = R[k]; keep.original[k] = r.slice();
    R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
  const i = pl.periods.indexOf('Mar 2026');
  console.log('implied shares FY26 (cr):', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'vs', SHARES);
}
