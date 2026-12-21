// NBCC (India): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (other reports may read it as a peer). Originals kept under S._gamPatch.
// 1. Net Profit -> Screener's "Profit for EPS" (profit attributable to owners). Hindustan Steelworks Construction (HSCL) is
//    51% owned, so Screener's "Net Profit" (Rs742 cr in FY26) is before a Rs22 cr minority share while "EPS in Rs" (Rs2.67)
//    is after it. Net Profit / EPS would give 278 cr shares against 270 cr in issue. With the patch: 720 / 2.67 = 269.7 cr.
//    Check (AR FY26 consolidated P&L): profit attributable to owners Rs720.03 cr, non-controlling interests Rs22.42 cr.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 66% under Mar 2021 is
//    FY20's: PBT 297, net profit 100; the 25% / 38% under TTM are FY26's): re-aligned, as NHPC.patch.js and RVNL.patch.js do.
//    Check (AR FY26): tax (216.53 + 34.98 - 2.64) / PBT 991.32 = 25.1%; dividend Rs1.00 / EPS Rs2.67 = 37.5%.
// Nothing else is changed. The share count needs no patch: 270 cr shares of Re1 since the 1:2 bonus of Oct-2024, and Screener's
// EPS history is restated for it (FY24: 402 / 270 = Rs1.49).
// Usage: node tools/authoring/NBCC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NBCC', 'screener.json');
const SHARES = 270; // crore shares of Re1 (AR FY26 note 21)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NBCC.patch.js: Net Profit rows replaced by Screener "Profit for EPS" (after minorities); annual Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NBCC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], R = pl.rows;
  if (pl.periods.indexOf('Mar 2026') < 0) throw new Error('NBCC patch: no Mar 2026 column');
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
  console.log('implied shares FY26 (cr):', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(1), 'vs', SHARES);
}
