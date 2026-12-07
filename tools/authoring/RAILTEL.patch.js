// RailTel: start the annual history at FY16. Screener's standalone P&L and cash flow begin in Mar-2015 but the balance sheet
// begins in Mar-2016, so FY15 has no net worth or debt and the Excel Model sheet's Debt/equity ratio (no IFERROR) divides by
// zero in the FY15 column. Dropping the FY15 column (in every annual table and schedule) changes no forecast input: the base
// year is FY26 and the forward P/E history starts in Apr-2021. Applied by src/model.js on every build.
const DROP = 'Mar 2015';
function patchRaw(raw) {
  for (const t of ['profit-loss', 'cash-flow', 'ratios', 'balance-sheet']) {
    const T = raw.tables?.[t]; if (!T) continue;
    const i = T.periods.indexOf(DROP); if (i < 0) continue;
    T.periods.splice(i, 1);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k].splice(i, 1);
  }
  for (const sec of ['profit-loss', 'cash-flow', 'balance-sheet']) {
    for (const par of Object.values(raw.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') delete item[DROP];
  }
  return raw;
}
module.exports = { patchRaw };
