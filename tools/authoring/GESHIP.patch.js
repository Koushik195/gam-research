// GESHIP: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2019 is FY18's 367% tax on a loss year; FY26's 3% / 17% sit under TTM). Re-align them (NHPC.patch.js precedent).
//    FY26 check: tax 83 / PBT 3,026 = 2.7%; payout = DPS Rs35.10 / EPS Rs206.11 = 17% (AR FY26; Q1FY27 presentation).
// 2. Share count after the open-market buyback. The board approved a buyback of up to Rs900 cr at up to Rs1,530 a share on
//    27-Aug-2026 (first ever; opened 4-Sep-2026). By 30-Sep-2026 the company had bought 18,58,941 shares for Rs262.72 cr
//    (daily exchange disclosures; total for the quarter to 30-Sep-2026 as later restated in the Q2FY27 filing). Shares
//    went from 14,27,67,161 (AR FY26) to 14,09,08,220. The engine fixes shares at FY26 profit / EPS and has no
//    share-issue or buyback line, so FY26 EPS is restated to a pro forma Rs208.86 (Rs2,943 cr / 14.0908 cr); every
//    forecast EPS, book value per share and the target are then on the post-buyback count (BHARATFORG.patch.js
//    precedent). Reported FY26 EPS Rs206.11 (statement note). The Rs262.72 cr of cash spent is taken out of FY27E
//    book and cash through the FY27E payout (assumptions.json), not here.
//    No minorities: every subsidiary is wholly owned (AR FY26 note 1), so Screener's Net Profit is already attributable.
// 3. Shareholding: the fetch carries a 'Nov 2026' column (a post-buyback filing after the as-of date). The as-of freeze
//    only recognises quarter-end months, so it would pass; we drop every shareholding period not released by 30-Sep-2026.
// Usage: node tools/authoring/GESHIP.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'GESHIP', 'screener.json');
const SHARES_AR = 14.2767161, BOUGHT = 0.1858941, SHARES = SHARES_AR - BOUGHT, BUYBACK_CR = 262.72; // crore shares; Rs cr

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'GESHIP.patch.js: Tax % and payout re-aligned; FY26 EPS pro forma on 14.0908 cr post-buyback shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('GESHIP patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES * 100) / 100;
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) {
    const late = p => !/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) || p === 'Sep 2026' || +p.slice(-4) > 2026;
    const ok = SQ.periods.map(p => !late(p)); keep.original.shareholdingPeriods = SQ.periods.filter((_, i) => !ok[i]);
    SQ.periods = SQ.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, SHARES_AR, BOUGHT, BUYBACK_CR };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => console.log(p, 'tax', pl.rows['Tax %'][i], 'payout', pl.rows['Dividend Payout %'][i], 'eps', pl.rows['EPS in Rs'][i], 'np', pl.rows['Net Profit'][i]));
}
