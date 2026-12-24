// HONAUT: drop Screener's first annual column 'Mar 2015 15m' (a 15-month period with no tax rate and negative other income).
// Why: its blank Tax % puts a #DIV/0! cell into the Excel Model sheet (FY15 column), and a 15-month year is not comparable
// with the twelve-month years that follow. History starts FY16. No minorities and no share changes.
// (2) FY26 Net Profit 525 -> 525.03 (within the AR's Rs5,250 million rounding): Screener rounds profit to Rs1 cr, so the
// implied share count (profit / EPS 593.79) is 0.884151 cr; the Excel model rounds shares to four decimals (0.8842), which
// moved Excel's target by Rs5. 525.03 / 593.79 = 0.8842 cr (88.42 lakh; actual 88.415 lakh), so the report and Excel agree.
// In memory only (src/model.js applies patchRaw on every build); screener.json itself is never edited.
// (3) Q2FY27 results update: daily closes from Screener's daily series (api/company/1366/chart, days=365, fetched 22-Dec-2026),
// inserted so a model as of 28-Oct-2026 prices on that day (the weekly series has 23-Oct then 30-Oct). Points after an as-of
// are dropped by src/model.js as usual (3MINDIA.patch.js precedent).
const DAILY = [['2026-10-27', 31520], ['2026-10-28', 30595]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Dropped the 15-month Mar 2015 column from the annual tables.', fetchedAt: S.fetchedAt, droppedPeriods: [] };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab];
    const idx = T?.periods.findIndex(p => /^Mar 2015/.test(p));
    if (idx == null || idx < 0) continue;
    keep.droppedPeriods.push(`${tab}: ${T.periods[idx]}`);
    T.periods = T.periods.filter((_, i) => i !== idx);
    for (const k2 of Object.keys(T.rows)) if (Array.isArray(T.rows[k2])) T.rows[k2] = T.rows[k2].filter((_, i) => i !== idx);
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0 && pl.rows['Net Profit'][j] === 525) { pl.rows['Net Profit'][j] = 525.03; keep.fy26NetProfit = '525 -> 525.03'; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
