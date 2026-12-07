// INDIACEM: one in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Share count. The engine fixes shares at FY26 Net Profit ÷ EPS. Screener rounds India Cements' FY26 consolidated loss
// to ₹67 cr, which with EPS of −₹2.17 implies 30.88 cr shares; the company has 30,98,97,201 (AR FY26). The loss in the
// accounts is ₹6,725.04 lakh = ₹67.25 cr (AR FY26 consolidated P&L, attributable to owners), which gives 30.99 cr. We
// put that unrounded figure into FY26 Net Profit; nothing else changes. Minorities are nil (FY26).
const FY26_LOSS = -67.2504; // ₹ crore, AR FY26 consolidated statement of profit and loss

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  const keep = { note: 'FY26 Net Profit unrounded to ₹67.25 cr loss (AR FY26) so that profit ÷ EPS gives 30.99 cr shares. Original below.', fetchedAt: S.fetchedAt, original: {} };
  if (j >= 0) { keep.original.netProfitFY26 = pl.rows['Net Profit'][j]; pl.rows['Net Profit'][j] = FY26_LOSS; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, FY26_LOSS };
