// PNB Housing Finance: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited.
// Exact close for the Q2FY27 results-update date (Screener's stored price series is weekly). Results: board meeting 28-Oct-2026,
// earnings call the same day; update dated 29-Oct-2026. ₹1,110.00 is the 29-Oct-2026 close from Screener's daily series
// (api/company/1273561/chart/?q=Price&days=365, fetched 22-Dec-2026). src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-29', 1110]];
function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (!Array.isArray(P)) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(([x]) => x === d)) P.push([d, v]);
  P.sort((a, b) => a[0].localeCompare(b[0]));
  return S;
}
module.exports = { patchRaw };
