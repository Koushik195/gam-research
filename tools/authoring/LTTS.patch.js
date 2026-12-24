// LTTS (L&T Technology Services): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Net Profit = profit attributable to owners. Screener's Net Profit is before minority interest (FY26 Rs1,281 cr vs
//    "Profit for EPS" Rs1,279 cr), so FY26 Net Profit / EPS (Rs120.68) implies 10.615 cr shares instead of the 10.598 cr
//    weighted shares; the engine infers the share count from that ratio. Replaced by Screener's "Profit for EPS" schedule
//    in the annual and quarterly tables (TTM kept). Both include SWC's discontinued profit (FY26 Rs51.1 cr), which is in
//    reported EPS.
// 2. Cover market value on the shares in issue at the as-of date. Screener's 21-Nov-2026 Market Cap / Current Price
//    (Rs43,313 cr / Rs4,082 = 10.611 cr) includes ESOP allotments after 30-Sep-2026 (later facts). We use 10.608 cr:
//    106.08 mn shares outstanding in PL's Q1FY27 note (15-Jul-2026), the last count published by 30-Sep-2026 (10.5998 cr
//    at 31-Mar-2026 per AR FY26 plus Q1 allotments; Q1FY27 continuing PAT / EPS = 10.606 cr weighted).
// Usage: node tools/authoring/LTTS.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'LTTS', 'screener.json');
const SHARES_ASOF = 10.608; // crore

// 3. Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
//    (api/company/1273505/chart/?q=Price&days=365), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the
//    30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-21', 3996.3]];
function addCloses(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'LTTS.patch.js: Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners); Market Cap set to 10.608 cr shares (106.08 mn, PL 15-Jul-2026) x Current Price. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LTTS patch: no Profit for EPS schedule for ${tab}`);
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
  console.log('in-memory check | FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), '(weighted 10.597 cr; in issue 10.608 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
