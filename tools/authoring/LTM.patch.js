// LTM (LTIMindtree): two fixes to Screener's consolidated data, applied in memory by src/model.js on every build.
// 1. Net Profit on the attributable basis. Screener's "Net Profit" row is profit before minorities (FY26 Rs4,983 cr)
//    while "EPS in Rs" (Rs169.25) is on profit attributable to owners (Rs5,018 cr; the Saudi JV LTIM Aramco Digital
//    Solutions made a loss, so minorities were negative Rs35 cr). The engine infers shares as Net Profit / EPS, which
//    gives 29.44 cr shares instead of the 29.65 cr in issue (29,64,61,217 at Mar-26, AR FY26). The row is replaced with
//    Screener's own "Profit for EPS" schedule, as HCLTECH.patch.js and INFY.patch.js do. Originals kept under _gamPatch.
// 2. Cover market value on the shares in issue at the as-of date. The engine infers shares as Screener's current
//    Market Cap / Current Price (21-Nov-2026 fetch: Rs1,23,593 cr / Rs4,166 = 29.67 cr shares, which includes ESOP
//    allotments made after 30-Sep). We use 29.662 cr: 296.62 mn shares per Prabhudas Lilladher's Q1FY27 note
//    (12-Jul-2026), the latest count published before 30-Sep-2026 (Mar-26: 296.46 mn; ESOP allotments add ~0.2 mn a year).
// Note: FY22 EPS on Screener (Rs225.27) divides the restated LTI+Mindtree profit by the old LTI share count (~17.5 cr),
// so the inferred FY22 share count is wrong; the forecast and valuation never use FY22 shares (see LTM.ctx.js).
// Idempotent. Usage: node tools/authoring/LTM.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'LTM', 'screener.json');
const SHARES_ASOF = 29.662; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners). Market Cap set to 29.662 cr shares (296.62 mn, PL 12-Jul-2026) x Current Price. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LTM patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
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
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '(in issue 29.646 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
