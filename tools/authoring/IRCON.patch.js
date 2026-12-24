// Ircon International: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (other reports read it as a peer). Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
//    FY25's 22% / 31%; FY26's 23% / 30% sits under TTM): re-aligned, as NHPC.patch.js, KEC.patch.js and RVNL.patch.js do.
//    Check (AR FY26 consolidated P&L): FY26 tax 174.58 / PBT 766.50 = 22.8%; FY25 211.19 / 939.02 = 22.5%; FY24 Screener PBT 1,261
//    and net profit 930 = 26% (shown under Mar 2025 before the fix). FY26 dividend Rs1.90 a share / EPS Rs6.33 = 30%.
// Nothing else is changed. Net profit: Screener's FY26 "Net Profit" (Rs592 cr) is before a Rs-3.55 cr minority share; profit to
// owners is Rs595.47 cr; Screener profit / EPS = 93.5 cr shares against 94.05 cr in issue (0.6% apart), so no minority or
// share-count patch (Excel reads the raw file, so the two stay identical).
// Usage: node tools/authoring/IRCON.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'IRCON', 'screener.json');
const SHARES = 94.05157; // crore (94,05,15,740 shares of Rs2; AR FY26 note 18)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IRCON.patch.js: annual Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  if (pl.periods.indexOf('Mar 2026') < 0) throw new Error('IRCON patch: no Mar 2026 column');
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
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].join(' | '));
}
