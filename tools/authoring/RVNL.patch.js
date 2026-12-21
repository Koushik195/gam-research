// Rail Vikas Nigam: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (other reports read it as a peer). Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
//    FY25's 22% / 28%; FY26's 26% / 41% sits under TTM): re-aligned, as NHPC.patch.js and KEC.patch.js do.
//    Check (AR FY26 consolidated P&L): FY26 tax 310.58 / PBT 1,181.24 = 26.3%; FY25 368.58 / 1,646.37 = 22.4%.
//    FY26 dividend Rs1.71 a share (interim Rs1.00 + final Rs0.71) / EPS Rs4.20 = 41%.
// Nothing else is changed. Net profit: Screener's FY26 "Net Profit" (Rs871 cr) is before a Rs-4 cr minority share and "Profit for
// EPS" is Rs875 cr; profit / EPS = 207.4 cr shares against 208.50 cr in issue (0.5% apart), so no minority or share-count patch.
// Usage: node tools/authoring/RVNL.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'RVNL', 'screener.json');
const SHARES = 208.50201; // crore (2,08,50,20,100 shares of Rs10; AR FY26 note 15)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RVNL.patch.js: annual Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  if (pl.periods.indexOf('Mar 2026') < 0) throw new Error('RVNL patch: no Mar 2026 column');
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
