// TATAELXSI (Tata Elxsi): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// Net Profit needs no fix: Tata Elxsi has no subsidiaries, associates or minorities (AR FY26), so Screener's standalone
// Net Profit is the profit attributable to shareholders and FY26 Net Profit / EPS (Rs628 cr / Rs100.88) gives 6.225 cr
// weighted shares.
// Cover market value on the shares in issue at the as-of date. Screener's 10-Dec-2026 Market Cap / Current Price
// (Rs25,288 cr / Rs4,059 = 6.230 cr) is a later fact and may include PSOP allotments after 30-Sep-2026. We use 6.2297 cr:
// 6,22,96,683 shares at 31-Mar-2026 (AR FY26 note 14), the last count published by 30-Sep-2026 (PL's 15-Jul-2026 note:
// 62.3 mn). The difference is under 0.01%.
// Usage: node tools/authoring/TATAELXSI.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAELXSI', 'screener.json');
const SHARES_ASOF = 6.2297; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'TATAELXSI.patch.js: Market Cap set to 6.2297 cr shares (AR FY26, 31-Mar-2026; PL 15-Jul-2026: 62.3 mn) x Current Price. Net Profit unchanged (no minorities). Original below.', fetchedAt: S.fetchedAt };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied weighted shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(in issue 6.2297 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
