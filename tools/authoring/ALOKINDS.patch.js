// ALOKINDS: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) History starts at FY21. Screener's annual tables begin with "Mar 2015 18m" (an 18-month period) and run
//    through the insolvency years (FY16-FY20: provisions of up to ₹13,500 cr a year, a ₹7,051 cr write-back in
//    FY19, borrowings before the resolution plan). The plan closed on 14-Sep-2020 (AR FY26, note 32), so FY21 is
//    the first balance sheet of the company as it is today. Kept in the model the older columns break growth
//    rates, margins and every FY-axis chart. Dropped columns are kept under _gamPatch.
// 2) Shares. The engine takes shares as FY26 profit ÷ EPS. Screener rounds EPS to −1.50 (496.1 cr shares);
//    the paid-up count is 496,52,40,401 (AR FY26, shareholding table), so FY26 EPS is restated to
//    −744.11 ÷ 496.524 = −1.4986. No minorities (all subsidiaries are 100% owned).
const DROP = /^Mar 20(15|16|17|18|19|20)/;
const SHARES = 496.524; // crore, AR FY26

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Annual columns before Mar 2021 removed; FY26 EPS restated on 496.524 cr shares.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('ALOKINDS patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows["EPS in Rs"][j] = Math.round(pl.rows["Net Profit"][j] / SHARES * 100000) / 100000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
