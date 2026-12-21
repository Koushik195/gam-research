// REC Ltd: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Net Profit needs no change: REC has no non-controlling interests (its one subsidiary, REC Power Development and
// Consultancy, is wholly owned), so Screener's Net Profit (FY26 Rs16,308 cr) = AR FY26 consolidated profit
// (Rs16,308.17 cr) = profit attributable to owners. Shares need no change either: 263.32 crore shares in issue
// since the 1:3 bonus (Aug-2022), unchanged to 30-Sep-2026 (Q1FY27 presentation: PFC 1,38,59,93,662 of
// 2,63,32,24,000 shares = 52.63%). Screener's EPS, price and book series are already on the post-bonus basis
// (FY22 EPS Rs38.11 = Rs10,036 cr / 263.32 cr), so the history is on one basis without any change.
// The only fix: Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the
// value under Mar 2015 is blank and FY14's sits under FY15 and so on: FY15 tax = 1 - 5,344/7,552 = 29%, shown
// under Mar 2016). They are shifted back one column; FY26 is set from the audited accounts: tax 4,458.16 /
// 20,766.33 = 21.5% (shown 21) and payout = DPS Rs18.55 / EPS Rs61.93 = 30%.
// Usage: node tools/authoring/RECLTD.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'RECLTD', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RECLTD.patch.js: annual Tax % and Dividend Payout % re-aligned one column (Screener late by a year). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('RECLTD patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (!r) throw new Error(`RECLTD patch: no ${k} row`);
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j] = 21;
  pl.rows['Dividend Payout %'][j] = 30;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  const show = k => pl.periods.map((p, i) => `${p.slice(4)}:${pl.rows[k][i]}`).join(' ');
  console.log('Tax %   ', show('Tax %'));
  console.log('Payout %', show('Dividend Payout %'));
  const i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 NP / EPS =', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'cr shares');
}
