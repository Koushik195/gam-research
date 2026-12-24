// UBL raw-data patch, loaded by src/model.js. Only adds the exact close for the Q2FY27 results-update date
// (Screener's stored series is weekly). Source: Screener daily chart API (api/company/3548/chart/?q=Price&days=90),
// fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-29', 1191.7]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return S;
}
module.exports = { patchRaw };
