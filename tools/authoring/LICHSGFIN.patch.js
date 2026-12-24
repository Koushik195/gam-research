// LIC Housing Finance: add daily closes on GAM report dates that Screener's weekly price series skips
// (Screener daily chart API, fetched 22-Dec-2026). 2-Nov-2026 = the Q2FY27 results update date (results
// 30-Oct-2026, earnings call 2-Nov-2026 11:30 IST). Applied in memory by src/model.js; screener.json is not edited.
const EXTRA_CLOSES = [['2026-11-02', 495.3]];
function patchRaw(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price;
  if (!Array.isArray(P)) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(([x]) => x === d)) P.push([d, v]);
  P.sort((a, b) => a[0].localeCompare(b[0]));
  return S;
}
module.exports = { patchRaw };
