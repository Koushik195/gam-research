// Nava Ltd: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Attributable profit. Screener's "Net Profit" is before non-controlling interests (ZCCM-IH owns 35% of Maamba
//    Energy Ltd and Maamba Solar Energy Ltd in Zambia): FY26 Rs1,039 cr vs Rs786.67 cr to owners (AR FY26). Its EPS is on
//    owners' profit. The engine fixes the share count at FY26 profit / EPS and has no minority line, so without this patch
//    it would count ~37 cr shares instead of 28.30 cr. Net Profit is put on Screener's "Profit for EPS" basis (owners),
//    annual and quarterly, as TORNTPOWER.patch.js does. TTM is left as fetched.
// 2. FY23 and FY24. Screener's minority line is 0 in both years, so its "Profit for EPS" (Rs1,222 / 1,256 cr) and EPS
//    (Rs42.10 / 43.28, split-adjusted) are on total profit. Owners' profit per the annual reports: FY23 Rs927.67 cr
//    (minorities Rs294.02 cr), FY24 Rs943.73 cr (minorities Rs312.35 cr); reported EPS Rs63.93 / 65.04 on Rs2 shares =
//    Rs31.97 / 32.52 after the 1:2 split (record date 20-Jan-2025). FY25 EPS is put back to the reported Rs37.63 (Screener
//    shows Rs38.57, owners' profit over year-end shares; the Feb-Mar 2025 tender buyback cut shares mid-year).
//    FY26: Net Profit Rs786.67 cr and EPS Rs27.797 (= Rs786.67 cr / 28,30,01,276 shares, reported Rs27.80; no change in
//    shares to 30-Sep-2026), so the engine's share count is exact.
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's; FY26's sits under TTM: tax 31% = Rs462 cr / Rs1,501 cr; payout 31% = DPS Rs8.50 / EPS Rs27.80). Re-aligned.
// The Sep-2026 quarter and half-year balance sheet (published after 30-Sep-2026) are cut by the engine's as-of rule.
// Usage: node tools/authoring/NAVA.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const SHARES = 28.3001276; // crore, Mar-2026 and 30-Sep-2026 (AR FY26 note on share capital)
const OWNERS = { 'Mar 2023': 927.67, 'Mar 2024': 943.73, 'Mar 2026': 786.67 };
const EPS = { 'Mar 2023': 31.97, 'Mar 2024': 32.52, 'Mar 2025': 37.63, 'Mar 2026': Math.round(786.67 / SHARES * 1000) / 1000 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NAVA.patch.js: Net Profit = owners (Profit for EPS; FY23/FY24 from the annual reports); EPS FY23-FY26 as reported (split-adjusted); Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NAVA.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    const own = tab === 'profit-loss' ? OWNERS : {};
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : own[p] ?? (typeof pfe[p] === 'number' ? pfe[p] : row[i])));
  }
  const pl = S.tables['profit-loss'], eps = pl.rows['EPS in Rs'];
  keep.original.eps = eps.slice();
  pl.periods.forEach((p, i) => { if (EPS[p] != null) eps[i] = EPS[p]; });
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'NAVA', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  console.log('periods', pl.periods.slice(-6).join(' | '));
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].slice(-6).join(' | '));
  console.log('implied shares FY26', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(3), 'cr');
}
