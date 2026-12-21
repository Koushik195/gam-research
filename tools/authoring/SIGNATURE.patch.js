// SIGNATURE: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent; screener.json is never edited.
// 1. Drop the "Mar 2019 (S)" column. Screener's consolidated page shows FY19 on a STANDALONE basis (sales Rs365 cr, borrowings
//    Rs749 cr, other liabilities Rs98 cr) next to consolidated years from FY20 (other liabilities Rs2,043 cr). The two are not
//    comparable, and the " (S)" suffix stops the engine matching the column to the schedules (TIMKEN / ATHERENERG notes in
//    WORK-SPLIT). History therefore starts in FY20. Precedents: AETHER, CROMPTON, JUBLINGREA.
// 2. Screener's annual "Tax %" row arrives one column late in this fetch: the value under Mar 2026 (4%) is FY25's
//    (tax Rs38.6 mn x10 on PBT Rs1,050.7 mn = 3.7%), and FY26's (Rs2,155 mn on Rs13,102 mn = 16.4%) sits under TTM.
//    Re-aligned as NHPC.patch.js does (AR FY26, consolidated statement of profit and loss, p.385).
// 3. Look-ahead guard: shareholding columns later than Jun 2026 (quarterly) / Mar 2026 (yearly) are dropped (EMBDL precedent),
//    so ownership is shown to 30-Jun-2026 only.
// Not changed: FY26 "Other Income" (Rs1,449 cr) includes the Rs1,267 cr exceptional gain on the RMZ joint venture (AR FY26
// note 53); the report explains it and the valuation does not use FY26 profit. Share count: FY26 profit / EPS = 14.05 cr,
// equal to the 14.051 cr shares in issue (equity capital Rs140.51 mn of Re1). No minorities at 31-Mar-2026.
// Check: node tools/authoring/SIGNATURE.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SIGNATURE', 'screener.json');
const DROP = /\(S\)$/;
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const ym = p => { const [m, y] = p.split(' '); return +y * 100 + MON[m]; };
const SHARES = 14.0510; // crore (Rs140.51 mn of Re1 shares; AR FY26 consolidated balance sheet, p.384)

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
  const dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') delete item['Mar 2019'];
  const pl = S.tables['profit-loss'], r = pl.rows['Tax %'], orig = r.slice();
  pl.rows['Tax %'] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  const q = trim(S.shareholding?.quarterly, 202606), y = trim(S.shareholding?.yearly, 202603);
  S._gamPatch = { note: 'SIGNATURE.patch.js: standalone FY19 column dropped; Tax % re-aligned by one column; shareholding after Jun 2026 dropped.', fetchedAt: S.fetchedAt, dropped, taxOriginal: orig, shareholdingDropped: [q, y] };
  return S;
}
module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
  console.log('Tax %', S.tables['profit-loss'].rows['Tax %'].join(', '), '| shareholding', S.shareholding.quarterly.periods.slice(-2), S.shareholding.yearly.periods.slice(-2));
}
