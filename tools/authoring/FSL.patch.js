// FSL (Firstsource Solutions): in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (first column blank; the value
//    under Mar 2026 is FY25's 20% / 47%, FY26's 21% / 57% sits under TTM). Both rows move one column left (NHPC.patch.js /
//    SONATSOFTW.patch.js precedent). Check after the move: FY26 tax Rs1,754.3 cr on PBT Rs8,498.4 mn = 20.6% (AR FY26);
//    FY26 dividend Rs5.50 a share (interim, Feb-2026) / diluted EPS Rs9.56 = 57.5%; FY25 47% (Screener, after the move).
// 2) Cover market value on the 69.699 cr shares in issue (696,990,826; AR FY26 shareholding pattern at 31-Mar-2026; unchanged
//    at Jun-2026, equity capital Rs6,970 mn), not Screener's later Market Cap / Current Price.
// Net Profit needs no change: the only minority is 26% of a small Sri Lankan subsidiary (Rs0.4 cr; AR FY26 MD&A). Screener's
// EPS is the company's diluted EPS (FY26 Rs9.54 vs Rs9.56 reported; basic Rs9.77 excludes the 0.66 cr ESOP-trust shares).
// Usage: node tools/authoring/FSL.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'FSL', 'screener.json');
const SHARES_ASOF = 69.699; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FSL.patch.js: Tax % and Dividend Payout % moved one column left (they arrive one year late); Market Cap on 69.699 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('FSL patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`FSL patch: no ${k} row`);
    keep.original[k] = r.slice();
    if (r[0] !== '' && r[0] != null) throw new Error(`FSL patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) console.log(k, '\n  was', S._gamPatch.original[k].join(' | '), '\n  now', pl.rows[k].join(' | '));
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
