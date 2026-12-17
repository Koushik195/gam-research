// NEWGEN (Newgen Software Technologies): in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's 22% / 22%; FY26's 22% / 28% sits under TTM; Mar 2025 carries FY24's 17% tax). We move both rows one column to
//    the left (NHPC.patch.js / SONATSOFTW.patch.js precedent). Checks against the annual report: FY26 tax Rs86.71 cr on PBT
//    Rs387.29 cr = 22.4%; FY25 Rs86.73 cr on Rs401.97 cr = 21.6%; FY26 dividend Rs6 a share / EPS Rs21.12 = 28%.
// 2) Cover market value on the shares in issue at the latest count published by the as-of date: 14,23,17,787 shares of Rs10
//    at 31-Mar-2026 (AR FY26 note 17), not Screener's later Market Cap / Current Price. 11.58 lakh of them sit in the ESOP and
//    RSU trusts; like Screener we count shares in issue (FY26 EPS Rs21.12; the company's own basic EPS of Rs21.38 nets the
//    trusts off). Allotments to the trusts between April and September 2026 are not in it (a gap; 6.9 lakh shares in all of
//    FY26, under 0.5%).
// Net Profit needs no change: every subsidiary is wholly owned (no minority interest; AR FY26). The FY26 exceptional items
// (Labour Codes Rs30.06 cr, Qatar legal claim Rs13.37 cr) stay where Screener puts them (netted in Other Income); the
// valuation files restate FY26 EPS before them.
// Usage: node tools/authoring/NEWGEN.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NEWGEN', 'screener.json');
const SHARES_ASOF = 14.2318; // crore, in issue at 31-Mar-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NEWGEN.patch.js: Tax % and Dividend Payout % moved one column left (they arrive one year late); Market Cap on 14.2318 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('NEWGEN patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`NEWGEN patch: no ${k} row`);
    keep.original[k] = r.slice();
    if (r[0] !== '' && r[0] != null) throw new Error(`NEWGEN patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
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
