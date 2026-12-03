// EMAMILTD: two corrections to Screener's consolidated data, applied in memory by src/model.js on every build (patchRaw);
// idempotent. Never edit screener.json: a re-fetch would undo it.
// (1) ATTRIBUTABLE PROFIT. Screener's "Net Profit" row is profit before non-controlling interests while "EPS in Rs" is the
//     owners' EPS. FY23: Net Profit Rs627 cr vs owners Rs640 cr (minorities shared the losses of the then part-owned start-ups);
//     FY25: Rs803 cr vs Rs806.5 cr; Q1FY27: Rs138.9 cr vs Rs137.3 cr (Axiom's outside shareholders in its profitable summer
//     quarter, less IncNut's 40% minority; Q1FY27 deck). The engine infers shares as Net Profit / EPS, so both rows are
//     replaced by Screener's own "Profit for EPS" schedule (UPL / TATACHEM / DABUR precedent). TTM is left as it is.
// (2) NON-TREASURY INVESTMENTS AND THE MAT-CREDIT DISCOUNT OUT OF TREASURY (table rows only, as TATACONSUM.patch.js does, so the
//     Excel model, which reads these rows from the built model, stays in step). Screener's Mar-26 Investments (Rs834 cr)
//     include Rs174.85 cr that is not treasury (AR FY26 consolidated note 3.5): equity-accounted associates Rs86.59 cr (Axiom
//     Rs83.33 cr, a subsidiary from 1-Apr-2026; TruNative Rs3.25 cr), Emami Paper Mills shares Rs44.97 cr (a promoter-group
//     company), Cannis Lupus preference shares and debentures Rs6.51 cr, gold and silver ETFs held as hedges Rs36.75 cr and
//     a co-operative bank deposit Rs0.03 cr. They move to the CWIP line, which the engine holds flat.
//     Separately, "Other Assets" carry the MAT credit of Rs618.38 cr (note 3.50). assumptions.otherTreasury counts it at
//     face value so that it leaves working capital (the engine would otherwise grow it with sales); the same Investments ->
//     CWIP move takes out the discount to present value (Rs214.38 cr), so engine net treasury holds the credit at its present
//     value of Rs404 cr. Present value: under the Finance Act 2026 a company in the new regime may set brought-forward MAT
//     credit against at most one quarter of the year's tax; Emami used Rs13.5 cr in Q1FY27 (24% of the tax charge). We assume
//     Rs60 / 65 / 71 / 78 / 85 / 92 / 100 / 67 cr over FY27-FY34, mid-year, discounted at the 11.3% cost of equity.
//     Result: Investments Rs834 cr -> Rs444.77 cr, CWIP Rs1 cr -> Rs390.23 cr; engine opening net treasury = cash and bank
//     Rs410 cr + Rs444.77 cr + otherTreasury Rs640.27 cr - borrowings and leases Rs162 cr = Rs1,333 cr = gross earning treasury
//     Rs1,091.2 cr + MAT credit at present value Rs404 cr - debt Rs161.9 cr (EMAMILTD.ctx.js checks it).
// Not changed: P&L other than the Net Profit rows, EPS, prices, the share count (43.65 cr; Screener's market cap / price
// already gives 43.65 cr). The Sep-2026 quarter and balance sheet in the 26-Nov fetch are dropped by the engine's as-of freeze.
// Usage: node tools/authoring/EMAMILTD.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'EMAMILTD', 'screener.json');
const NONTREAS = { associates: 86.59, emamiPaper: 44.97, cannisLupus: 6.51, etfHedges: 36.75, coopDeposit: 0.03 };
const NT = +Object.values(NONTREAS).reduce((s, v) => s + v, 0).toFixed(2); // 174.85
const MAT_FACE = 618.38, MAT_USE = [60, 65, 71, 78, 85, 92, 100, 67.38], KE = 11.3;
const MAT_PV = Math.round(MAT_USE.reduce((s, u, i) => s + u / Math.pow(1 + KE / 100, i + 0.5), 0)); // 404
const MAT_DISC = +(MAT_FACE - MAT_PV).toFixed(2); // 214.38
const MOVE = +(NT + MAT_DISC).toFixed(2); // 389.23 out of Investments, into the flat CWIP line
// Treasury held outside Screener's cash and investments, and earmarked balances inside them (AR FY26 notes 3.14, 3.16)
const DEPOSITS_OFA = 26.53, UNPAID_DIV = 4.44, ESCROW = 0.20;
const OT = +(MAT_FACE + DEPOSITS_OFA - UNPAID_DIV - ESCROW).toFixed(2); // 640.27 = assumptions.otherTreasury.base
const GROSS_TREASURY = 1091.2, DEBT = 161.92; // cash 176.75 + bank 233.09 - 4.64 + deposits 26.53 + MF/CP 471.88 + NCD 101.21 + AIF 86.38; borrowings 122.38 + leases 39.54

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit rows -> Screener "Profit for EPS" (owners' share); Mar-26 Investments -${MOVE} / CWIP +${MOVE} (non-treasury investments ${NT} and the MAT-credit discount ${MAT_DISC} out of treasury). Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`EMAMILTD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('EMAMILTD patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { Investments: bs.rows.Investments[k], CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] = +(bs.rows.Investments[k] - MOVE).toFixed(2);
  bs.rows.CWIP[k] = +(bs.rows.CWIP[k] + MOVE).toFixed(2);
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NONTREAS, NT, MAT_FACE, MAT_USE, MAT_PV, MAT_DISC, MOVE, OT, DEPOSITS_OFA, UNPAID_DIV, ESCROW, GROSS_TREASURY, DEBT, KE };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows;
  for (const p of ['Mar 2023', 'Mar 2025', 'Mar 2026']) { const i = pl.periods.indexOf(p); console.log(p, 'Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)); }
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  console.log(`MAT PV ${MAT_PV} disc ${MAT_DISC} | NT ${NT} | MOVE ${MOVE} | OT ${OT} | Investments ${R.Investments[k]} CWIP ${R.CWIP[k]}`);
  console.log(`engine net treasury ${(cash + R.Investments[k] + OT - R.Borrowings[k]).toFixed(1)} vs build ${(GROSS_TREASURY + MAT_PV - DEBT).toFixed(1)}`);
  console.log(`working capital % of sales: with otherTreasury ${((R['Other Assets'][k] - cash - OT - R['Other Liabilities'][k]) / pl.rows.Sales[pl.periods.indexOf('Mar 2026')] * 100).toFixed(2)} | without ${((R['Other Assets'][k] - cash - R['Other Liabilities'][k]) / pl.rows.Sales[pl.periods.indexOf('Mar 2026')] * 100).toFixed(2)}`);
}
