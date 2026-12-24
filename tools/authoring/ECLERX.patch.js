// ECLERX (eClerx Services): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the 25% under Mar 2026 is FY25's:
//    Rs177.27 cr on PBT Rs718.53 cr = 24.7%; FY26's 24.45% = Rs228.66 cr on Rs935.12 cr sits under TTM; AR FY26 MD&A and
//    consolidated P&L). Moved one column left (NHPC / NEWGEN / LATENTVIEW precedent). FY26 payout = DPS Rs1 / EPS Rs75.09 = 1.3%.
// 2) Net profit needs no minority patch: non-controlling interests are Rs0.3 cr in FY26 (Emkay 7-Aug-2026: Rs3 mn), and
//    Screener's EPS (Rs75.09) is the company's basic EPS after the 1:1 bonus of 16-Mar-2026 (AR FY26: FY26 EPS Rs76.2 on a
//    different share base; see below). The engine's share count is FY26 profit / EPS = 9.40 cr.
// 3) Cover market value on the shares in issue at the latest count published by the as-of date: 9,40,50,718 shares of Rs10
//    at 31-Mar-2026 (AR FY26, Board's report: 4,76,50,359 at 1-Apr-2025, less 6,25,000 bought back on 2-Jan-2026, plus
//    4,70,25,359 bonus shares allotted on 16-Mar-2026), not Screener's later Market Cap. Emkay and Prabhudas Lilladher both
//    show 94.1 mn shares (7-Aug / 3-Sep-2026). Shares held by the eClerx Employee Welfare Trust (bought in the market) are
//    eliminated from share capital in the accounts (92.03 mn net at Mar-26), which is why Screener's equity capital is Rs92 cr.
// Usage: node tools/authoring/ECLERX.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ECLERX', 'screener.json');
const SHARES_ASOF = 9.4051; // crore, in issue at 31-Mar-2026

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ECLERX.patch.js: Tax % and payout rows moved one column left; Market Cap on 9.4051 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j < 0 || t !== j + 1) throw new Error('ECLERX patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) throw new Error(`ECLERX patch: no ${k} row`);
    if (r[0] !== '' && r[0] != null) throw new Error(`ECLERX patch: ${k} no longer looks shifted (first column ${r[0]}); re-check before building`);
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price'])).toLocaleString('en-IN')} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].join(' | '));
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
