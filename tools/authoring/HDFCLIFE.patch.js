// HDFCLIFE (HDFC Life Insurance): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build.
// 1) Share count after the preferential issue. HDFC Life allotted 1,45,23,906 shares to HDFC Bank at Rs688.52 (Rs1,000 cr) on
//    16-Jun-2026, before our 30-Sep-2026 as-of date: 2,17,24,74,981 shares in issue (Rs2,172.47 cr paid-up capital; Angel One
//    report of the exchange filing, 16-Jun-2026). The engine fixes shares at FY26 profit / EPS (1,912 / 8.86 = 215.8 cr), so we
//    restate FY26 EPS pro forma on 217.25 cr (BHARATFORG.patch.js precedent). Reported FY26 EPS was Rs8.86.
// 2) Screener's annual "Tax %" row arrives one column late (NHPC.patch.js): FY26's 7% (net profit 1,912 on PBT 2,057) sits under
//    TTM and FY25's -40% under Mar 2026. Re-aligned so each year carries its own rate.
// 3) Screener's annual "Dividend Payout %" row is also one column late: the 0% for FY20 (no final dividend in the Covid year)
//    sits under Mar 2021. Re-aligned the same way.
// screener.json itself is never edited. Check: node tools/authoring/HDFCLIFE.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'HDFCLIFE', 'screener.json');
const SHARES = 217.2475;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HDFCLIFE.patch.js: FY26 EPS pro forma on 217.25 cr shares (Jun-2026 preferential issue); Tax % and Dividend Payout % re-aligned one column.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('HDFCLIFE patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')); patchRaw(S);
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (target ${SHARES})`);
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
}
