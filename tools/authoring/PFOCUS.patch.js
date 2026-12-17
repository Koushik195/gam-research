// PFOCUS: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json by hand.
// 1) Minorities. Screener's consolidated "Net Profit" is profit BEFORE minorities (FY26 Rs301 cr) while "EPS in Rs" is after
//    them. Outside holders own part of DNEG S.a.r.l. (41.30% effective at Mar-2025, 7.79% at Mar-2026: AR FY26 note 36.c,
//    PDF p356), so minorities took Rs82.67 cr of FY26 profit (AR FY26 consolidated P&L: owners Rs218.74 cr). The engine
//    infers shares as Net Profit / EPS, so we replace Net Profit (annual and quarterly) with Screener's own "Profit for EPS"
//    schedule (profit attributable to owners), as UPL.patch.js and INOXWIND.patch.js do. The tax line in assumptions.json
//    then carries tax plus minorities.
// 2) FY26 EPS on the share count in issue at 30-Sep-2026. 77,59,90,547 shares at 31-Mar-2026 (AR FY26 PDF p150-151: 29.999 cr
//    + 1.333 cr ESOP shares + 46.267 cr preferential shares allotted 17 and 23-Sep-2025), + 5,00,000 ESOP shares allotted
//    25-Jun-2026 + 22,83,333 ESOP shares allotted 6-Aug-2026 (exchange filings of those dates) = 77,87,73,880. The audited
//    FY26 basic EPS of Rs3.94 divides by the weighted 55.5 cr shares; on today's count FY26 EPS is Rs218.74 cr / 77.877 cr
//    = Rs2.81, so every forecast EPS is on the actual count.
// 3) Tax %. Screener's yearly "Tax %" row does not line up with its own profit rows for this company (FY26 shows 12 against
//    (334 - 301) / 334 = 10%; FY23 shows 111 against 21%). We recompute it from Screener's own profit before tax and profit
//    before minorities, year by year.
const SHARES_ASOF = 77.877388; // crore
const PAT_OWNERS_FY26 = 218.74; // Rs crore, AR FY26 consolidated P&L (owners of the company)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (after minorities); FY26 EPS on 77.877 cr shares; yearly Tax % recomputed. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  // 4) Screener labels the nine-month year to March 2016 'Mar 2016 9m' in the P&L but 'Mar 2016' elsewhere, so the model
  //    finds no FY16 balance sheet (and the Excel debt/equity cell divides by zero). The label is aligned here.
  const nine = pl.periods.indexOf('Mar 2016 9m');
  if (nine >= 0) {
    pl.periods[nine] = 'Mar 2016';
    for (const grp of Object.values(S.schedules?.['profit-loss'] || {})) for (const item of Object.values(grp || {})) if (item && typeof item === 'object' && 'Mar 2016 9m' in item) { item['Mar 2016'] = item['Mar 2016 9m']; delete item['Mar 2016 9m']; }
  }
  const before = pl.rows['Net Profit'].slice(), pbt = pl.rows['Profit before tax'];
  keep.original.tax = pl.rows['Tax %'].slice();
  pl.rows['Tax %'] = pl.periods.map((p, i) => (typeof pbt[i] === 'number' && pbt[i] !== 0 && typeof before[i] === 'number' ? Math.round((pbt[i] - before[i]) / pbt[i] * 100) : pl.rows['Tax %'][i]));
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`PFOCUS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('PFOCUS patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  // Screener's rounded Rs219 cr is used so that the engine's implied share count (Net Profit / EPS) is exactly 77.877 cr.
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_ASOF * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, PAT_OWNERS_FY26 };
