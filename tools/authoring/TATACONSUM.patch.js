// TATACONSUM: two corrections to Screener's consolidated data, applied in memory by src/model.js on every build.
// (1) ATTRIBUTABLE PROFIT. Screener's "Net Profit" row is profit before minorities (FY26 Rs1,547 cr = profit for the year
//     Rs1,546.80 cr) while "EPS in Rs" is after them (Rs15.59). The engine infers shares as Net Profit / EPS = 99.2 cr instead
//     of the real 98.96 cr (98,95,61,780 shares, AR FY26 note 14). Minorities are small now (Rs4.50 cr in FY26: the 25% of
//     Capital Foods not yet owned, Joekels 25%, TRIL 19.5%) but were Rs65-116 cr a year before the Jan-2024 Tata Coffee
//     scheme. We replace the annual and quarterly rows with Screener's own "Profit for EPS" schedule (= profit attributable
//     to owners), as HINDUNILVR.patch.js and TATACHEM.patch.js do. The TTM column is left as it is (not used after the freeze).
// (2) NON-OPERATING BALANCES OUT OF WORKING CAPITAL (engine workaround, as HINDUNILVR.patch.js note 2). Screener's Mar-26
//     "Other Liabilities" (Rs9,672 cr) and "Other Assets" (Rs10,336 cr) carry items that are not working capital and do not
//     grow with sales (AR FY26 consolidated balance sheet and notes 16, 20, 35): non-controlling interests Rs1,401.33 cr
//     (Rs1,287.81 cr of it Capital Foods' 25%, at fair value); deferred tax liabilities Rs2,199.44 cr (mostly on acquired
//     brands) less deferred tax assets Rs174.22 cr; the purchase commitment for the remaining 25% of Capital Foods
//     Rs1,330.90 cr; contingent consideration Rs59.68 cr; current tax liabilities Rs6.78 cr less non-current and current tax
//     assets Rs200.24 cr and Rs14.33 cr. Net X = Rs4,609.34 cr. Left in, the engine's working capital is -13.6% of sales and
//     every rupee of growth would release 14 paise of cash (inflating the DCF), when the company reports 21 days (~5.8% of
//     sales). Investments are raised by X and CWIP lowered by X (a modelling line the engine holds flat), and
//     assumptions.json sets otherTreasury.base = -(X) + Rs585.81 cr of inter-corporate deposits + Rs247.28 cr of
//     inter-corporate loans (both inside Screener's other assets; the company counts them in net cash) - Rs23.98 cr of
//     unclaimed-dividend balances = -Rs3,800.23 cr. Separately, the Rs285.70 cr of strategic equity and preference stakes
//     (Tata Investment Corp, Tata Capital, Amalgamated Plantations preference shares) and the Rs288.72 cr of equity-accounted
//     investments (Tata Starbucks JV Rs267.93 cr, associates Rs20.79 cr) are moved from Investments to the same CWIP line,
//     so they are neither treasury nor working capital. Result: opening net cash = the company's Rs2,977.49 cr of net cash
//     (Q4FY26 deck: Rs2,978 cr) less Rs699.20 cr of lease liabilities = Rs2,278.29 cr; the Capital Foods commitment and the
//     contingent consideration are debt-like items shown as a memo in the DCF. Not changed: P&L (other than the Net Profit
//     row), EPS, prices. forwardMedian / forwardSeries read the unpatched file but use only "EPS in Rs" and prices.
//     Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/TATACONSUM.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATACONSUM', 'screener.json');
const NONWC = { nci: 1401.33, dtl: 2199.44, dta: 174.22, commitment: 1330.90, contingent: 59.68, taxLiabCur: 6.78, taxAssetNc: 200.24, taxAssetCur: 14.33 };
const X = +(NONWC.nci + NONWC.dtl - NONWC.dta + NONWC.commitment + NONWC.contingent + NONWC.taxLiabCur - NONWC.taxAssetNc - NONWC.taxAssetCur).toFixed(2); // 4,609.34
const ICD = 585.81, ICL = 247.28, UNCLAIMED = 23.98;
const STRATEGIC = 285.70, EQUITY_METHOD = 288.72, MOVE = +(STRATEGIC + EQUITY_METHOD).toFixed(2); // 574.42
const OT = +(-X + ICD + ICL - UNCLAIMED).toFixed(2); // -3,800.23 = assumptions.otherTreasury.base
const COMPANY_NET_CASH = 2977.49, LEASES = 699.20, DEBT_LIKE = NONWC.commitment + NONWC.contingent; // AR FY26 notes 13-16, 34

// Q2FY27 results update: Rs1,000.00 is the 27-Oct-2026 close from Screener's daily series (api/company/3367/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 27-Oct prices on that day (the weekly series has no 27-Oct point). Points
// dated after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent). Idempotent.
const DAILY = [['2026-10-27', 1000.0]];
function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit rows -> Screener "Profit for EPS" (attributable); Mar-26 Investments +${X} -${MOVE} / CWIP -${X} +${MOVE} (non-operating balances out of working capital; strategic and equity-accounted stakes out of treasury). Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`TATACONSUM patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('TATACONSUM patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { Investments: bs.rows.Investments[k], CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] = +(bs.rows.Investments[k] + X - MOVE).toFixed(2);
  bs.rows.CWIP[k] = +(bs.rows.CWIP[k] - X + MOVE).toFixed(2);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NONWC, X, ICD, ICL, UNCLAIMED, STRATEGIC, EQUITY_METHOD, MOVE, OT, COMPANY_NET_CASH, LEASES, DEBT_LIKE };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows;
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  const tl = R['Equity Capital'][k] + R.Reserves[k] + R.Borrowings[k] + R['Other Liabilities'][k], ta = R['Fixed Assets'][k] + R.CWIP[k] + R.Investments[k] + R['Other Assets'][k];
  console.log(`FY26 Net Profit ${pl.rows['Net Profit'][i]} EPS ${pl.rows['EPS in Rs'][i]} implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} (actual 98.956)`);
  console.log(`Mar-26 X ${X} OT ${OT} | liabilities ${tl.toFixed(1)} assets ${ta.toFixed(1)} | engine net cash ${(cash + R.Investments[k] + OT - R.Borrowings[k]).toFixed(1)} vs company ${(COMPANY_NET_CASH - LEASES).toFixed(1)}`);
  console.log(`working capital % of sales: patched ${((R['Other Assets'][k] - cash - OT - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)} | unpatched ${((R['Other Assets'][k] - cash - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)}`);
}
