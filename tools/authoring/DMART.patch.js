// DMART: daily price point for the Q2FY27 results update (12-Oct-2026, the trading day after the Saturday
// 10-Oct-2026 results). Rs3,364.90 is the 12-Oct-2026 close from Screener's daily series (api/company/1273670/chart,
// days=365, fetched 22-Dec-2026); inserted so a model as of 12-Oct prices on that day (the weekly series has no
// 12-Oct point). Points dated after an as-of are dropped by src/model.js as usual (HCLTECH.patch.js precedent).
// Loaded by src/model.js on every build (patchRaw). Idempotent.
const DAILY = [['2026-10-12', 3364.9]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };
