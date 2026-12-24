// NH: Q2FY27 results update. Rs1,834.2 is the 2-Nov-2026 close from Screener's daily series (api/company/1273196/chart,
// days=90, fetched 22-Dec-2026; "Prices from NSE"); inserted so a model as of 2-Nov prices on that day (the weekly series
// has no 2-Nov point). Points after an as-of are dropped by src/model.js as usual (APOLLOHOSP.patch.js precedent).
// Applied in memory by src/model.js on every build; nothing is written to screener.json. Idempotent.
const DAILY = [['2026-11-02', 1834.2]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };
