// TEJASNET (Tejas Networks): in-memory additions to Screener's data, applied by src/model.js on every build
// (screener.json itself is never edited).
// Q2FY27 results update: Rs453.25 is the 19-Oct-2026 close from Screener's daily series (api/company/1274086/chart,
// days=365, fetched 22-Dec-2026); inserted so a model as of 19-Oct prices on that day (the weekly series has no 19-Oct
// point). Points dated after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
const DAILY = [['2026-10-19', 453.25]];
function patchRaw(S) {
  const P = S.charts?.price?.Price; if (!P) return S;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  return S;
}
module.exports = { patchRaw };
