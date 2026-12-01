// HINDUNILVR: two corrections to Screener's consolidated data, applied in memory by src/model.js on every build.
// (1) ATTRIBUTABLE PROFIT. Screener's "Net Profit" row is profit before minorities (FY26 Rs15,059 cr) while "EPS in Rs"
//     is after them (Rs64.01). The engine infers shares as Net Profit / EPS = 235.26 cr instead of the real 234.96 cr
//     (2,34,95,91,262 shares, AR FY26 note 17). Minorities are small (Rs19-22 cr a year: OZiva until Feb-2026, the 9.5%
//     of Minimalist not yet owned, Unilever Nepal's minority holders), but every per-share number would be 0.13% off. We
//     replace the annual and quarterly rows with Screener's own "Profit for EPS" schedule (= profit attributable to owners),
//     as ASIANPAINT.patch.js and TATACHEM.patch.js do. The TTM column is left as it is (it is not used after the freeze).
// (2) NON-OPERATING BALANCES OUT OF WORKING CAPITAL (engine workaround, as GLAXO.patch.js note 2). Screener's Mar-26
//     "Other Liabilities" (Rs29,521 cr) and "Other Assets" (Rs17,071 cr) carry items that are not working capital and do
//     not grow with sales (AR FY26 consolidated balance sheet and notes 8, 9, 19, 21, 22): deferred tax liabilities
//     Rs7,474 cr (mostly on the Horlicks/Boost brands bought with GSK Consumer Healthcare in 2020), non-current tax
//     liabilities Rs3,692 cr and current tax liabilities Rs4 cr, less non-current tax assets Rs1,146 cr, current tax assets
//     Rs156 cr and deferred tax assets Rs14 cr (net Rs9,854 cr); non-controlling interests Rs269 cr; the financial
//     liability for the 9.5% of Minimalist still to be bought Rs618 cr; other provisions (indirect tax, legal and other
//     matters) Rs1,143 + 188 = Rs1,331 cr; less the GSK indemnification asset Rs574 cr net of the Rs193 cr received against
//     it (Rs381 cr). Net X = Rs11,691 cr. Left in, the engine's working capital is -23% of sales and every rupee of growth
//     would release 23 paise of cash (inflating the DCF), when the trade cycle is about -5% to -6% of sales.
//     assumptions.json sets otherTreasury.base = -(X + 537 + 112 - 45) = -Rs12,295 cr: X, which the engine and the Excel
//     both take out of working capital; Rs537 cr of earmarked bank balances that are not treasury (unpaid dividends Rs252
//     cr, others Rs285 cr, note 14); Rs112 cr of strategic unquoted equity stakes in Screener's investments (Lucro
//     Plastecycle Rs100 cr, a captive solar SPV Rs12 cr, note 6); plus Rs45 cr of term deposits over twelve months held in
//     other financial assets (note 8). Investments are raised here by X so that the model's opening net cash equals the
//     company's Rs7,003 cr of cash, deposits, commercial paper, certificates of deposit and liquid funds less Rs1,478 cr of
//     leases (Rs5,525 cr); CWIP is lowered by the same amount (Rs880 cr - 11,691 = -Rs10,811 cr: the non-operating
//     balances netted against the asset base, a modelling line the engine holds flat) so the balance sheet still balances.
//     src/excel.js reads other assets/liabilities from the unpatched schedules and investments/CWIP from the model, so the
//     Excel model matches. Not changed: P&L (other than the Net Profit row), EPS, prices. forwardMedian / forwardSeries read
//     the unpatched file but use only "EPS in Rs" and prices. Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/HINDUNILVR.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDUNILVR', 'screener.json');
const NONWC = { dtl: 7474, taxLiabNc: 3692, taxLiabCur: 4, taxAssetNc: 1146, taxAssetCur: 156, dta: 14, nci: 269, acqLiability: 618, provisions: 1331, indemnityNet: 381 };
const TAXNET = NONWC.dtl + NONWC.taxLiabNc + NONWC.taxLiabCur - NONWC.taxAssetNc - NONWC.taxAssetCur - NONWC.dta; // 9,854
const X = TAXNET + NONWC.nci + NONWC.acqLiability + NONWC.provisions - NONWC.indemnityNet; // 11,691
const EARMARKED = 252 + 285, STRATEGIC = 112, DEPOSITS_OFA = 2 + 43;
const OT = -(X + EARMARKED + STRATEGIC - DEPOSITS_OFA); // -12,295 = assumptions.otherTreasury.base
const COMPANY_TREASURY = 2583 + 128 + 4247 + 45, LEASES = 1104 + 374; // 7,003 and 1,478 (AR FY26 notes 6, 8, 13, 14, 20)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit rows -> Screener "Profit for EPS" (attributable); Mar-26 Investments +${X} / CWIP -${X} (non-operating balances out of working capital). Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`HINDUNILVR patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('HINDUNILVR patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { Investments: bs.rows.Investments[k], CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] = bs.rows.Investments[k] + X;
  bs.rows.CWIP[k] = bs.rows.CWIP[k] - X;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NONWC, TAXNET, X, EARMARKED, STRATEGIC, DEPOSITS_OFA, OT, COMPANY_TREASURY, LEASES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows;
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  const tl = R['Equity Capital'][k] + R.Reserves[k] + R.Borrowings[k] + R['Other Liabilities'][k], ta = R['Fixed Assets'][k] + R.CWIP[k] + R.Investments[k] + R['Other Assets'][k];
  console.log(`FY26 Net Profit ${pl.rows['Net Profit'][i]} EPS ${pl.rows['EPS in Rs'][i]} implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} (actual 234.959)`);
  console.log(`Mar-26 X ${X} (tax ${TAXNET}) OT ${OT} | liabilities ${tl} assets ${ta} | engine net cash ${cash + R.Investments[k] + OT - R.Borrowings[k]} vs company ${COMPANY_TREASURY - LEASES}`);
  console.log(`working capital % of sales: patched ${((R['Other Assets'][k] - cash - OT - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)} | unpatched ${((R['Other Assets'][k] - cash - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)}`);
}
