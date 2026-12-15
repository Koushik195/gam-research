// DCMSHRIRAM (DCM Shriram): in-memory correction to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; the original kept under _gamPatch.
// FY26 Net Profit -> profit attributable to owners. Screener's FY26 "Net Profit" (₹856 cr) is before the ₹2.57 cr minority
// share of DNV Global (53% owned since May-2025), while "EPS in Rs" (₹54.73) is after it. The engine infers the share count as
// Net Profit ÷ EPS (15.64 cr instead of the real 15.594 cr: 15,59,42,296 shares, AR FY26 note 13). We set FY26 Net Profit to
// ₹853.41 cr (₹855.98 cr less ₹2.57 cr non-controlling interest, AR FY26 consolidated P&L), which gives 15.593 cr shares.
// Earlier years have no minorities. Quarterly rows, the balance sheet, prices and shareholding are not changed.
const FY26_PAT_OWNERS = 853.41;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('DCMSHRIRAM patch: no Mar 2026 column');
  const keep = { note: 'FY26 Net Profit set to profit attributable to owners (₹853.41 cr; DNV Global minority ₹2.57 cr removed). Original below.', fetchedAt: S.fetchedAt, original: { netProfit: pl.rows['Net Profit'].slice() } };
  pl.rows['Net Profit'][j] = FY26_PAT_OWNERS;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
