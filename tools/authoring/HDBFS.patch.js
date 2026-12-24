// HDB Financial Services: daily closes on GAM report dates that Screener's weekly price series skips.
// Source: Screener daily chart API (company id 1285509), fetched 22-Dec-2026.
// 15-Oct-2026 = the Q2FY27 results update date (results filed 14-Oct-2026 after market hours).
// Applied in memory by src/model.js on every build; screener.json is never edited.
const EXTRA_CLOSES = [['2026-10-15', 539.1]];
function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (!Array.isArray(P)) return S;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(([x]) => x === d)) P.push([d, v]);
  P.sort((a, b) => a[0].localeCompare(b[0]));
  return S;
}
module.exports = { patchRaw };
