// M&MFIN: exact close for the Q2FY27 results-update date (Screener's stored series is weekly).
// Rs287.60 is the 22-Oct-2026 close from Screener's daily series (api/company/98567/chart/?q=Price&days=120), fetched
// 22-Dec-2026. src/model.js drops points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
// Applied in memory by src/model.js on every build (patchRaw). Usage (check only): node tools/authoring/M&MFIN.patch.js
const EXTRA_CLOSES = [['2026-10-22', 287.6]];
function patchRaw(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}
module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(require('../../data/raw/M&MFIN/screener.json'));
  console.log(S.charts.price.Price.filter(p => p[0] >= '2026-10-15' && p[0] <= '2026-10-31'));
}
