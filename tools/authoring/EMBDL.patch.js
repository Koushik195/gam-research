// EMBDL: one in-memory fix applied by src/model.js on every build (patchRaw); idempotent; never rewrites screener.json.
// Look-ahead guard on the shareholding table. Screener carries an off-quarter column, "Oct 2026" (a shareholding pattern
// filed after the promoter warrants were allotted on 12-Oct-2026), next to the normal quarter-ends. The as-of freeze in
// src/model.js drops "Sep 2026" but keeps "Oct 2026", which is after our 30-Sep-2026 as-of date. We drop every shareholding
// column later than Jun 2026 (quarterly) and Mar 2026 (yearly), so the report shows ownership to 30-Jun-2026 only.
// No financial row is changed. The engine's share count (FY26 loss / EPS = 138.85 cr, the weighted average) is left as it
// is: 139.06 cr shares were in issue at 31-Mar-2026 and 30-Jun-2026 (FY26 annual report, share capital note), 0.15% more.
// Check: node tools/authoring/EMBDL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'EMBDL', 'screener.json');
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES_ISSUED = 139.0633433; // crore, 31-Mar-2026 and 30-Jun-2026

function trim(T, last) {
  if (!T) return 0;
  const keep = T.periods.map(p => ym(p) <= last), n = keep.filter(k => !k).length;
  if (!n) return 0;
  T.periods = T.periods.filter((_, i) => keep[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => keep[i]);
  return n;
}
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  S._gamPatch = { note: `Shareholding columns after Jun 2026 dropped (as-of 30-Sep-2026): ${q} quarterly, ${y} yearly.`, fetchedAt: S.fetchedAt };
  return S;
}
module.exports = { patchRaw, SHARES_ISSUED };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')); patchRaw(S);
  console.log(S._gamPatch.note, S.shareholding.quarterly.periods.slice(-3), S.shareholding.yearly.periods.slice(-2));
}
