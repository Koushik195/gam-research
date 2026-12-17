// SONATSOFTW (Sonata Software): in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
//    is FY25's 26% / 29%; FY26's 26% / 47% sits under TTM; Mar 2025 carries FY24's 33% tax on the exceptional year). We
//    move both rows one column to the left (NHPC.patch.js precedent). FY24's payout is then set from the annual report:
//    dividend Rs7.90 a share (AR FY26 five-year table, after the 1:1 bonus) / EPS Rs11.00 = 72% (Screener's 103% looks
//    like a pre-bonus dividend over a post-bonus EPS). FY25 29% (Rs4.40 / Rs15.14) and FY26 48% (Rs7.90 / Rs16.56) check.
// 2) Cover market value on the shares in issue at the as-of date: 28,04,24,816 shares of Re1 (AR FY26; unchanged in FY26),
//    not Screener's later Market Cap / Current Price. About 0.30 cr of them sit in the employee welfare trust; like
//    Screener and the brokers we count shares in issue (FY26 EPS Rs16.56; the company's own Rs16.74 nets the trust off).
// Net Profit needs no change: every subsidiary is 100% owned (no minority interest; AR FY26).
// Usage: node tools/authoring/SONATSOFTW.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SONATSOFTW', 'screener.json');
const SHARES_ASOF = 28.0425; // crore
const PAYOUT_FIX = { 'Mar 2024': 72, 'Mar 2026': 48 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SONATSOFTW.patch.js: Tax % and Dividend Payout % moved one column left (they arrive one year late); FY24 payout 72% and FY26 48% from the annual report; Market Cap on 28.0425 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('SONATSOFTW patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`SONATSOFTW patch: no ${k} row`);
    keep.original[k] = r.slice();
    if (r[0] !== '' && r[0] != null) throw new Error(`SONATSOFTW patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  for (const [p, v] of Object.entries(PAYOUT_FIX)) pl.rows['Dividend Payout %'][pl.periods.indexOf(p)] = v;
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
