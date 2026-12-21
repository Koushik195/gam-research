// CESC: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 ₹1,618 cr; minorities ₹76 cr:
//    Noida Power 27.27%, Crescent Power 32.17%, Purvah Green 3.86%), while "EPS in Rs" (₹11.63) is after them. The engine
//    fixes shares at FY26 profit ÷ EPS and has no minority line, so without this patch it would count ~139 cr shares
//    instead of 132.56 cr. Net Profit is put on Screener's own "Profit for EPS" basis (FY26 ₹1,542 cr = AR FY26 profit
//    attributable to owners ₹1,542.35 cr), annual and quarterly, as TORNTPOWER/NHPC do. TTM is left as fetched.
// 2. EPS restated as owners' profit ÷ 132,55,70,430 shares (3 decimals) for every year: the count has not changed since
//    the 1:10 split of 2023 (face value ₹10 → ₹1; Screener's history is already split-adjusted: FY21 ₹10.04 = ₹1,331 cr ÷
//    132.56 cr), so the engine's share count is exact (AR FY26 note 17: 1,32,55,70,430 shares of ₹1).
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's 20% / 44%; FY26's 24% / 52% sits under TTM). Re-aligned by one column, as NHPC.patch.js does.
// Not patched: Screener's annual table moves "Interest on Consumers' Security Deposits" (FY26 ₹171.70 cr, FY25 ₹155.26 cr;
//    AR note 39) from other expenses into interest, and puts the net regulatory income (FY26 ₹902.57 cr) inside other
//    income. We keep both placements for all years (the forecast uses the same basis); quarterly rows are on the company's
//    lines (deposit interest inside expenses). The Sep-2026 quarter and balance sheet (published after 30-Sep-2026) are cut
//    by the engine's as-of rule.
// Usage: node tools/authoring/CESC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'CESC', 'screener.json');
const SHARES = 132.557043; // crore (1,32,55,70,430 shares of ₹1)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CESC.patch.js: Net Profit = Screener "Profit for EPS" (owners); EPS on 132.56 cr shares; Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CESC.patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], eps = pl.rows['EPS in Rs'];
  keep.original.eps = eps.slice();
  pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && +p.slice(-4) >= 2016) eps[i] = Math.round(pl.rows['Net Profit'][i] / SHARES * 1000) / 1000; });
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k, pl.rows[k][i]);
  console.log('implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '| Q1FY27 NP', q.rows['Net Profit'][j], 'pre-minority', S._gamPatch.original.quarters[j]);
  console.log('Tax % row', pl.rows['Tax %'].join(' '), '| payout', pl.rows['Dividend Payout %'].join(' '));
}
