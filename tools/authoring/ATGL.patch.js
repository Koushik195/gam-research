// ATGL: data correction applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo it).
// The CCD backstop obligation is treated as debt. In FY26 ATGL agreed to back the repayment of ₹689 cr of principal on
// compulsorily convertible debentures (CCDs) issued by its 50:50 JV Indian Oil-Adani Gas (IOAGPL), payable in four
// tranches from FY27 to FY30. It booked a non-cash "deemed investment" in the JV of ₹579.80 cr (AR FY26 note 9(b),
// consolidated) and a financial liability of the same size, carried inside Screener's Other Liabilities. Screener counts
// the asset in Investments (₹1,690 cr at Mar-26 = JV equity ₹789.61 cr + deemed investment ₹579.80 cr + mutual funds
// ₹291.87 cr + IGX stake ₹28.31 cr), so the engine's net-treasury figure would count the asset but not the obligation.
// We move the ₹579.80 cr liability from Other Liabilities to Borrowings at Mar-2026. Total liabilities, profit and
// EPS do not change; net debt is ₹580 cr higher (as it economically is), and operating working capital is no longer
// flattered by the obligation (owc −13.7% of sales instead of −23.6%).
// Usage (check only): node tools/authoring/ATGL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ATGL', 'screener.json');
const CCD = { 'Mar 2026': 579.80 }; // AR FY26 consolidated note 9(b): deemed investment = backstop liability at inception

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IOAGPL CCD backstop obligation (₹579.80 cr at Mar-26) moved from Other Liabilities to Borrowings. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const bs = S.tables['balance-sheet'];
  for (const [p, x] of Object.entries(CCD)) {
    const j = bs.periods.indexOf(p); if (j < 0) continue;
    keep.original[p] = { Borrowings: bs.rows.Borrowings[j], 'Other Liabilities': bs.rows['Other Liabilities'][j] };
    bs.rows.Borrowings[j] = Math.round(bs.rows.Borrowings[j] + x);
    bs.rows['Other Liabilities'][j] = Math.round(bs.rows['Other Liabilities'][j] - x);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, CCD };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const bs = S.tables['balance-sheet'];
  console.log(bs.periods.slice(-4).join(' | '));
  for (const k of ['Borrowings', 'Other Liabilities', 'Investments', 'Total Liabilities']) console.log(k, bs.rows[k].slice(-4).join(' | '));
}
