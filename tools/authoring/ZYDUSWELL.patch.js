// ZYDUSWELL: two corrections to Screener's consolidated data, applied in memory by src/model.js on every build.
// (1) SHARE COUNT. Screener rounds FY26 net profit to Rs197 cr and EPS to Rs6.20, so the engine infers 31.77 cr shares.
//     The real count is 31,81,60,720 (31.816 cr) shares of Rs2 after the 1:5 sub-division (record date 18-Sep-2025;
//     AR FY26 note 44; Q1FY27 deck slide 46). We set the Mar-2026 column to the audited figures: profit attributable to
//     owners Rs1,972 mn = Rs197.2 cr and EPS Rs1,972 mn / 318.16 mn = Rs6.198, so profit / EPS = 31.816 cr. There are no
//     minorities (all subsidiaries are wholly owned), so Net Profit is already attributable profit. Screener's prices and
//     EPS are already on the post-split basis for every year (checked against NSE bhavcopies: 28-Mar-2025 Rs1,680.50 and
//     12-Sep-2025 Rs2,537.00 on the old ISIN = Screener's Rs336.10 and Rs507.40 x 5; 19-Sep-2025 Rs515.90 on the new ISIN).
// (2) NON-OPERATING BALANCES OUT OF WORKING CAPITAL (engine workaround, as TATACONSUM.patch.js note 2). Screener's Mar-26
//     "Other Liabilities" (Rs1,161 cr) carries items that are not working capital and do not grow with sales (AR FY26
//     consolidated balance sheet and notes 7, 9, 20): deferred tax liabilities Rs632.0 cr (Rs620.7 cr of it created on
//     the Comfort Click brands at acquisition) less deferred tax assets Rs117.9 cr (incl. MAT credit Rs93.2 cr), which
//     Screener nets off; the deferred consideration for Comfort Click Rs30.3 cr; current tax liabilities Rs0.1 cr; less
//     assets for tax Rs10.1 cr inside "Other Assets". Net X = Rs534.4 cr. Left in, the engine's working capital is 7.4%
//     of sales when inventories + receivables - payables alone are Rs686 cr (17% of FY26 sales), and every rupee of
//     growth would need too little cash. assumptions.json sets otherTreasury.base = -X (out of working capital), and
//     this patch raises Mar-26 Investments by X less the deferred consideration (Rs504.1 cr) and lowers CWIP (a line
//     the engine holds flat) by the same amount, so the balance sheet still balances. Result: opening net debt =
//     the company's Rs3,071.1 cr (AR FY26 MD&A) + lease liabilities Rs16.4 cr + deferred consideration Rs30.3 cr =
//     Rs3,117.8 cr (engine: Rs3,117.3 cr on Screener's rounded balances).
// Not changed: P&L other than the Mar-2026 Net Profit and EPS cells, quarters, prices, borrowings. forwardMedian /
// forwardSeries read the unpatched file (EPS Rs6.20). Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/ZYDUSWELL.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ZYDUSWELL', 'screener.json');
const PAT_FY26 = 197.2, SHARES = 31.816072, EPS_FY26 = +(PAT_FY26 / SHARES).toFixed(4); // 6.1981
const NONWC = { dtl: 632.0, dta: 117.9, deferredConsideration: 30.3, taxLiabCur: 0.1, taxAssets: 10.1 };
const X = +(NONWC.dtl - NONWC.dta + NONWC.deferredConsideration + NONWC.taxLiabCur - NONWC.taxAssets).toFixed(1); // 534.4
const MOVE = +(X - NONWC.deferredConsideration).toFixed(1); // 504.1 into Investments, out of CWIP
const OT = -X; // assumptions.otherTreasury.base
const COMPANY_NET_DEBT = 3071.1, LEASES = 16.4, DEBT_LIKE = NONWC.deferredConsideration;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Mar-2026 Net Profit -> ${PAT_FY26}, EPS -> ${EPS_FY26} (31.816 cr shares); Mar-26 Investments +${MOVE} / CWIP -${MOVE} (non-operating balances out of working capital). Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  if (i < 0) throw new Error('ZYDUSWELL patch: no Mar 2026 P&L column');
  keep.original.plMar26 = { 'Net Profit': pl.rows['Net Profit'][i], 'EPS in Rs': pl.rows['EPS in Rs'][i] };
  if (Math.abs(pl.rows['Net Profit'][i] - PAT_FY26) > 0.6 || Math.abs(pl.rows['EPS in Rs'][i] - EPS_FY26) > 0.01) throw new Error('ZYDUSWELL patch: Screener FY26 profit/EPS no longer match the audited figures; re-check');
  // (3) Screener's annual 'Tax %' and 'Dividend Payout %' rows arrive shifted one year to the right in our fetch (blank
  //     first cell; the FY26 value sits in the TTM column). Checked against (PBT - net profit) / PBT and the Rs1.2 FY26
  //     dividend (19% of EPS); realigned here so the statements and DPS series show the right year.
  const tx = pl.rows['Tax %'], fy26Tax = (pl.rows['Profit before tax'][i] - pl.rows['Net Profit'][i]) / pl.rows['Profit before tax'][i] * 100;
  if (tx && tx[0] == null && Math.abs(tx[i + 1] - fy26Tax) < 2 && Math.abs(tx[i] - fy26Tax) > 5) {
    for (const rk of ['Tax %', 'Dividend Payout %']) { const r = pl.rows[rk]; if (r && r[0] == null) { keep.original[rk] = r.slice(); pl.rows[rk] = [...r.slice(1), null]; } }
  }
  pl.rows['Net Profit'][i] = PAT_FY26; pl.rows['EPS in Rs'][i] = EPS_FY26;
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('ZYDUSWELL patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { Investments: bs.rows.Investments[k], CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] = +(bs.rows.Investments[k] + MOVE).toFixed(1);
  bs.rows.CWIP[k] = +(bs.rows.CWIP[k] - MOVE).toFixed(1);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, PAT_FY26, SHARES, EPS_FY26, NONWC, X, MOVE, OT, COMPANY_NET_DEBT, LEASES, DEBT_LIKE };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows;
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  const tl = R['Equity Capital'][k] + R.Reserves[k] + R.Borrowings[k] + R['Other Liabilities'][k], ta = R['Fixed Assets'][k] + R.CWIP[k] + R.Investments[k] + R['Other Assets'][k];
  console.log(`FY26 Net Profit ${pl.rows['Net Profit'][i]} EPS ${pl.rows['EPS in Rs'][i]} implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES})`);
  console.log(`Mar-26 X ${X} MOVE ${MOVE} OT ${OT} | liabilities ${tl.toFixed(1)} assets ${ta.toFixed(1)} | engine net cash ${(cash + R.Investments[k] + OT - R.Borrowings[k]).toFixed(1)} vs -(company net debt + leases + deferred consideration) ${(-(COMPANY_NET_DEBT + LEASES + DEBT_LIKE)).toFixed(1)}`);
  console.log(`working capital % of sales: patched ${((R['Other Assets'][k] - cash - OT - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)} | unpatched ${((R['Other Assets'][k] - cash - R['Other Liabilities'][k]) / pl.rows.Sales[i] * 100).toFixed(2)}`);
}
