// MUTHOOTFIN: in-memory addition to Screener's price series. Q2FY27 results update: Rs2,514.70 is the 2-Nov-2026 close
// from Screener's daily series (api/company/2168/chart, days=365, fetched 22-Dec-2026); inserted so a model as of 2-Nov-2026
// prices on that day (the weekly series has no 2-Nov point). Points after an as-of are dropped by src/model.js as usual.
// Applied by src/model.js on every build; screener.json itself is never edited.
const DAILY = [['2026-11-02', 2514.7]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };
