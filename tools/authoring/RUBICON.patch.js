// RUBICON: one correction to Screener's consolidated data, applied in memory by src/model.js on every build (patchRaw).
// TAX % AND DIVIDEND PAYOUT % RE-ALIGNED. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in
// this fetch (NHPC.patch.js precedent): the value under Mar 2026 (31%) is FY25's (PBT Rs195 cr, PAT Rs134 cr), and FY26's
// 23% (AR FY26: tax Rs73.80 cr on PBT Rs320.53 cr = 23.0%) sits under TTM. Each row is shifted one column left. FY26
// payout = DPS Rs1.50 / diluted EPS Rs15.31 = 9.8%, "a 10.0% payout ratio" (CEO, Q4FY26 call, 2-Jun-2026); set to 10.
// Not changed (checked): Net Profit equals Screener's "Profit for EPS" in every year and quarter (minority share nil; the
// 15% minority in Arinna Lifesciences, bought 30-Apr-2026, took no share of Q1FY27 profit); implied FY26 shares =
// 247 / 14.95 = 16.52 cr vs 16.509 cr in issue at Mar-26 and 16.538 cr at Jun-26 (Q1FY27 results). FY22 and FY23 were
// loss years (R&D ~40% of revenue in FY22); they stay in the history (no zero-rounded rows). The TTM column is recomputed
// by the as-of freeze. Originals are kept under _gamPatch. Idempotent. Usage: node tools/authoring/RUBICON.patch.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RUBICON', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RUBICON.patch.js: annual Tax % and Dividend Payout % shifted one column left (Screener lag); FY26 payout 10%. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('RUBICON patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 10;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => console.log(p.padEnd(9), 'PBT', pl.rows['Profit before tax'][i], 'NP', pl.rows['Net Profit'][i], 'implied tax', pl.rows['Profit before tax'][i] ? Math.round((1 - pl.rows['Net Profit'][i] / pl.rows['Profit before tax'][i]) * 100) : '-', 'Tax %', pl.rows['Tax %'][i], 'payout', pl.rows['Dividend Payout %'][i]));
}
