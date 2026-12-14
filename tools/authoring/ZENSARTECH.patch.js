// ZENSARTECH (Zensar Technologies): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Net Profit on the attributable basis. Screener's consolidated Net Profit includes the minority share in FY16-FY22
//    (its 'Minority share' schedule: Rs3-8 cr a year; Rs5 cr in FY22, when a 51%-owned subsidiary still had outside
//    holders). EPS is already attributable (FY22: Rs417 cr / 22.6 cr shares = Rs18.4). We set Net Profit = Net Profit +
//    Minority share (the schedule carries it as a negative) so profit and EPS agree. FY23-FY26 carry no minority (every
//    subsidiary is 100% owned, AR FY26), so the FY26 base (Rs775 cr / Rs34.05 = 22.76 cr weighted shares) is unchanged.
// 2) Cover market value on the shares in issue at the as-of date. Screener's 14-Dec-2026 Market Cap / Current Price
//    (Rs13,106 cr / Rs575 = 22.79 cr) is a later fact and may include ESOP allotments after 30-Sep-2026. We use 22.7494 cr:
//    22,74,94,454 shares at 31-Mar-2026 (AR FY26), the last count published by 30-Sep-2026. 7,81,257 of them sit in the
//    employee welfare trust as treasury shares; like Screener and the brokers, we count shares in issue.
// Usage: node tools/authoring/ZENSARTECH.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ZENSARTECH', 'screener.json');
const SHARES_ASOF = 22.7494; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ZENSARTECH.patch.js: Net Profit + Minority share (attributable) for years with a minority; Market Cap set to 22.7494 cr shares (AR FY26, 31-Mar-2026) x Current Price. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], mi = S.schedules?.['profit-loss']?.['Net Profit']?.['Minority share'] || {};
  keep.original.netProfit = pl.rows['Net Profit'].slice();
  pl.periods.forEach((p, i) => { const m = mi[p]; if (typeof m === 'number' && m !== 0 && p !== 'TTM') pl.rows['Net Profit'][i] = pl.rows['Net Profit'][i] + m; });
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => { if (S._gamPatch.original.netProfit[i] !== pl.rows['Net Profit'][i]) console.log(p, 'Net Profit', S._gamPatch.original.netProfit[i], '->', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)); });
  const i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied weighted shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(in issue 22.7494 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
