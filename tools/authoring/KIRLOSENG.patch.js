// KIRLOSENG (Kirloskar Oil Engines): in-memory additions to Screener's data, applied by src/model.js on every build
// (screener.json itself is never edited).
// Q2FY27 results update: Rs1,592.40 is the 5-Nov-2026 close from Screener's daily series (api/company/1792/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day (the weekly series has no 5-Nov point). Points dated
// after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
const DAILY = [['2026-11-05', 1592.4]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };
