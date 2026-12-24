// Larsen & Toubro: in-memory fix to Screener's CONSOLIDATED data, applied by src/model.js on every build (patchRaw).
// Idempotent; data/raw/LT/screener.json itself is never edited (BHEL, NCC, KIRLOSENG and others read it as a peer).
// 1. Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 Rs18,954 cr; minorities
//    Rs2,870 cr: outside shareholders own ~31% of LTM, ~26% of L&T Technology Services and ~34% of L&T Finance) while
//    "EPS in Rs" (Rs116.92) is after them. The engine fixes the share count at FY26 profit / EPS and has no minority
//    line, so without this patch it would count 162 cr shares instead of the 137.56 cr in issue. Net Profit is put on
//    Screener's own "Profit for EPS" schedule (FY26 Rs16,084 cr = AR FY26 profit attributable to owners), annual and
//    quarterly (RELIANCE / NHPC precedent). TTM is left as fetched.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's; FY26's sits under TTM): re-aligned (NHPC.patch.js). FY26 payout = DPS Rs38 / EPS Rs116.93 = 32%.
// Usage: node tools/authoring/LT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LT', 'screener.json');
const SHARES = 137.5632; // crore shares of Rs2 at 31-Mar-2026 (AR FY26 note on share capital: 1,37,56,32,190)

// 3. Q2FY27 results update (28-Oct-2026): Screener's price series is weekly, and data/market/closes has no 28-Oct-2026
//    file, so the NSE close on the update date (Rs3,801.30, Screener daily series) is added to the price series.
const EXTRA_CLOSES = [['2026-10-28', 3801.3]];

function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of EXTRA_CLOSES) if (!P.some(([x]) => x === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'LT.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests); Tax % and payout rows re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('LT patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  if (pl.rows['Dividend Payout %']) pl.rows['Dividend Payout %'][j] = 32;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'].forEach(p => { const i = pl.periods.indexOf(p); console.log(p, 'NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'tax%', pl.rows['Tax %'][i], 'payout', pl.rows['Dividend Payout %']?.[i]); });
  const k = q.periods.indexOf('Jun 2026'); console.log('Q1FY27 NP', q.rows['Net Profit'][k], 'pre-minority', S._gamPatch.original.quarters[k]);
}
