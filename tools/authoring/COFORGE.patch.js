// COFORGE: three fixes to Screener's consolidated data, applied in memory by src/model.js on every build.
// 1. Net Profit on the attributable basis. Screener's "Net Profit" row is profit before minorities (FY26 Rs1,745 cr)
//    while "EPS in Rs" (Rs46.33) is on profit attributable to owners (Rs1,556 cr; minorities Rs189 cr, mostly the 46%
//    of Cigniti Coforge did not own until the merger took effect in Q4FY26). The row is replaced with Screener's own
//    "Profit for EPS" schedule, as LTM.patch.js and HCLTECH.patch.js do. Originals kept under _gamPatch.
// 2. FY26 EPS pro forma on the shares in issue at 30-Sep-2026 (BHARATFORG.patch.js precedent). The engine infers
//    shares as Net Profit / EPS and projects every forecast EPS on the base-year count. FY26 reported EPS (Rs46.44
//    basic incl. discontinued) is on ~33.5 cr weighted shares, but by 30-Sep-2026 Coforge had issued 9,37,96,508
//    shares to Encora's sellers (23-Apr-2026) and ~1.27 cr to Cigniti's minority holders (record date 16-May-2026).
//    Share check: 33,58,10,937 shares at 31-Mar-2026 (AR FY26 distribution table) + 9,37,96,508 (Encora) + ~1.27 cr
//    (Cigniti, 1:1 swap) = ~44.23 cr; Coforge's Jun-26 balance sheet shows equity capital Rs88.5 cr at FV Rs2 =
//    44.25 cr shares (Q1FY27 fact sheet). We use 44.25 cr. FY26 EPS becomes Rs1,556 cr / 44.25 cr = Rs35.16 (pro forma,
//    no Encora profit); reported Rs46.44 is shown alongside in the report. Screener prices and its EPS history are
//    already on the post-split (FV Rs2, 1:5 split, record date 4-Jun-2025) basis: FY24 EPS 26.14 = pre-split
//    Rs130.7 / 5, and the weekly price series has no break at Jun-2025. The house forward P/E history reads the raw,
//    unpatched EPS, so it is unaffected by fix 2.
// 3. Cover market value on 44.25 cr shares x Current Price (Screener's 21-Nov fetch implies ~44.3 cr after later
//    ESOP allotments).
// Idempotent. Usage: node tools/authoring/COFORGE.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'COFORGE', 'screener.json');
const SHARES_ASOF = 44.25; // crore, post-Encora and post-Cigniti merger

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (attributable); FY26 EPS pro forma on 44.25 cr post-Encora shares; Market Cap = 44.25 cr x Current Price. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`COFORGE patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_ASOF * 100) / 100;
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], '(reported', S._gamPatch.original.eps[i] + ')', 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
