// HONASA (Honasa Consumer): two corrections applied in memory by src/model.js on every build (patchRaw); idempotent. Never
// edit screener.json by hand: a re-fetch would undo it. Originals are kept under _gamPatch.
// (1) STRAY STANDALONE COLUMNS. Screener's annual tables start with "Mar 2019 (S)" and "Mar 2020 (S)" (standalone years)
//     before the consolidated series begins at Mar 2021. Kept, they mix bases and FY19 has zero depreciation, so the Excel
//     Model sheet's capex/depreciation ratio returns #DIV/0! in that column. We drop them (ABDL / RADICO / MRF precedent);
//     history starts at FY21. The schedules keyed "Mar 2019"/"Mar 2020" are left as they are (unused once the columns go).
// (2) COVER SHARE COUNT AS OF 30-SEP-2026. The engine infers the cover's share count as Screener's live Market Cap /
//     Current Price. The 7-Dec-2026 fetch shows Rs18,117 cr / Rs555 = 32.64 cr shares, a post-as-of figure (it includes
//     the 2,55,984 ESOP shares allotted on 6-Nov-2026). The count in issue on 30-Sep-2026 is 32,60,24,216 shares: the
//     32,53,69,794 shares at 31-Mar-2026 (AR FY26 corporate governance report) plus 6,54,422 ESOP shares allotted on
//     15-Jun-2026 (NSE/BSE filing of that date: "32,53,69,794 -> 32,60,24,216"); no allotment between then and 30-Sep.
//     We restate Market Cap on that count (DABUR / OLAELEC precedent).
// Not patched, and why:
//  - Net Profit is already attributable: FY26 profit after tax Rs200.19 cr, owners Rs199.95 cr, minorities Rs0.25 cr
//    (AR FY26 consolidated P&L); Screener shows 200 for both "Net Profit" and "Profit for EPS". The engine's forecast share
//    count (FY26 profit / basic EPS 6.15 = 32.52 cr, the weighted average) is 0.25% below the 30-Sep count; we leave it,
//    because src/excel.js reads the unpatched file and a Net Profit patch would make the Excel target differ (GAIL/VAML
//    issue in WORK-SPLIT). The effect on the target is under Rs1 and is stated in the report.
//  - The "Sep 2026" quarter, balance sheet and shareholding in the fetch are dropped by the engine's as-of freeze.
// Usage: node tools/authoring/HONASA.patch.js (prints the checks).
const SHARES_ASOF = 32.6024216; // crore, 30-Sep-2026
const DROP = /\(S\)$/;
const num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Standalone (S) annual columns removed; cover Market Cap restated on the 32,60,24,216 shares in issue at 30-Sep-2026. Originals below.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = { periods: idx.map(i => T.periods[i]), rows: Object.fromEntries(Object.keys(T.rows).map(k => [k, Array.isArray(T.rows[k]) ? idx.map(i => T.rows[k][i]) : null])) };
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  const top = S.topRatios || {};
  if (num(top['Current Price']) > 0) {
    keep.original.marketCap = top['Market Cap'];
    top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'HONASA', 'screener.json'), 'utf8'));
  const before = num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price']);
  patchRaw(S);
  const after = num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price']);
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`periods: ${pl.periods.join(' | ')}; dropped ${JSON.stringify(S._gamPatch.dropped['profit-loss']?.periods)}`);
  console.log(`shares implied by Market Cap: ${before.toFixed(3)} cr -> ${after.toFixed(3)} cr | FY26 Net Profit ${pl.rows['Net Profit'][i]} / EPS ${pl.rows['EPS in Rs'][i]} = ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} cr (engine forecast count)`);
}
