// SOBHA: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. "Tax %": Screener's annual row arrives one column late in this fetch (FY25's 29% = Rs38 cr / Rs133 cr sits under
//    Mar 2026; FY26's 26% = Rs66.5 cr / Rs259.9 cr sits under TTM). Recomputed for every year and quarter as
//    (PBT - net profit) / PBT. Sobha has no minority interests, so this is the tax charge alone.
// 2. "Dividend Payout %": the annual row also arrives one column late (FY24's 58% = Rs3.00 / Rs5.04 sits under Mar 2025;
//    FY25's 34% = Rs3.00 / Rs8.86 under Mar 2026; FY26's 33% = Rs6.00 / Rs18.09 under TTM). Shifted back one column.
// Net profit is NOT changed: no minorities (FY26 annual report: non-controlling interest nil), and Net Profit / EPS gives
// 10.67 crore shares against 10.695 crore in issue (10,69,53,834 shares of Rs10, of which 20,857 partly paid at Rs5).
// Usage: node tools/authoring/SOBHA.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SOBHA', 'screener.json');
const SHARES = 10.6953834; // crore
const r1 = v => Math.round(v * 10) / 10;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SOBHA.patch.js: Tax % recomputed as (PBT - net profit) / PBT; annual Dividend Payout % shifted back one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], R = T && T.rows;
    if (!T || !R['Tax %']) throw new Error(`SOBHA patch: no Tax % row for ${tab}`);
    keep.original[tab] = { 'Tax %': R['Tax %'].slice() };
    R['Tax %'] = T.periods.map((p, i) => { const pbt = R['Profit before tax'][i], np = R['Net Profit'][i]; return p !== 'TTM' && typeof pbt === 'number' && pbt > 0 && typeof np === 'number' ? r1((pbt - np) / pbt * 100) : keep.original[tab]['Tax %'][i]; });
  }
  const pl = S.tables['profit-loss'], po = pl.rows['Dividend Payout %'];
  keep.original.payout = po.slice();
  pl.rows['Dividend Payout %'] = po.map((v, i) => (i < po.length - 1 ? po[i + 1] : null));
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].slice(i - 4, i + 1).join(' | '), '| Q1FY27', q.rows[k]?.[j]);
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'actual', SHARES.toFixed(2));
}
