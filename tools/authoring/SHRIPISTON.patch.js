// SHRIPISTON (SPR Auto Technologies, formerly Shriram Pistons & Rings): in-memory fixes applied by src/model.js and the
// Excel export on every build (patchRaw); idempotent.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is before minorities (FY26 Rs561 cr) while "EPS in Rs"
//    (Rs125.43) is on profit attributable to owners (Rs552 cr; 38% of SPR Takahata and 27.42% of SPR EMFi belong to
//    others). We put Net Profit on Screener's own "Profit for EPS" basis, as UPL/UNOMINDA/MINDACORP do. Implied FY26
//    shares = 552 / 125.43 = 4.40 cr, the 4,40,49,824 actually outstanding before the QIP.
// 2) QIP before the as-of date. On 20-Aug-2026 the company allotted 23,36,448 new shares at Rs4,280 to 45 qualified
//    institutional buyers (Rs999.99 cr gross); shares went to 4,63,86,272 (exchange filing summarised by Investywise,
//    20-Aug-2026; MOSL initiation 24-Sep-2026). The engine has no share-issue line for industrial companies (it fixes
//    shares at FY26 profit / EPS), so: FY26 EPS is restated to a pro forma Rs119.0 on 4.6386 cr shares, and the gross
//    proceeds are added to cash and reserves in the Mar-2026 balance sheet (pro forma). Issue expenses were not disclosed
//    by 30-Sep-2026 (gap); they are small (<2%). Reported FY26 EPS Rs125.43 is given in a statement note. The house
//    forward-P/E history reads Screener's unpatched EPS, so the multiple history is unaffected.
// Screener's quarters to Jun-2026 match the Q1FY27 deck (revenue Rs1,474 cr, PAT Rs148 cr, owners Rs144 cr); the
// Sep-2026 columns (Q2FY27 and the half-year balance sheet, filed Nov-2026) are dropped by the engine's as-of freeze.
const SHARES_POST_QIP = 4.6386272; // crore
const QIP_GROSS = 999.99; // Rs crore: 23,36,448 x Rs4,280

// 3) Q2FY27 results update (3-Nov-2026): Rs4,339.80 is the 3-Nov-2026 close from Screener's daily series
//    (api/company/1273371/chart, days=90, fetched 22-Dec-2026); the weekly series has 30-Oct then 8-Nov. Inserted so a
//    model as of 3-Nov prices on that day; src/model.js drops points after the as-of date as usual.
const DAILY = [['2026-11-02', 4241.4], ['2026-11-03', 4339.8]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 4.6386 cr post-QIP shares; Mar-2026 cash and reserves + Rs999.99 cr QIP proceeds. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SHRIPISTON patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('SHRIPISTON patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_QIP * 100) / 100;
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('SHRIPISTON patch: no Mar 2026 balance sheet');
  keep.original.bs = { reserves: bs.rows.Reserves[k], otherAssets: bs.rows['Other Assets'][k], totalLiab: bs.rows['Total Liabilities'][k], totalAssets: bs.rows['Total Assets'][k] };
  bs.rows.Reserves[k] += QIP_GROSS;
  bs.rows['Other Assets'][k] += QIP_GROSS;
  bs.rows['Total Liabilities'][k] += QIP_GROSS;
  bs.rows['Total Assets'][k] += QIP_GROSS;
  const cash = S.schedules?.['balance-sheet']?.['Other Assets']?.['Cash Equivalents'];
  if (!cash || typeof cash['Mar 2026'] !== 'number') throw new Error('SHRIPISTON patch: no Mar 2026 cash schedule');
  keep.original.cash = cash['Mar 2026'];
  cash['Mar 2026'] += QIP_GROSS;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_QIP, QIP_GROSS };
