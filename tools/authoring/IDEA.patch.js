// IDEA: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Fully diluted share count. Vodafone Idea had 10,834.3 cr shares at 30-Jun-2026 (Quarterly Report Q1FY27 p.16;
// unchanged since the Apr-2025 allotment of 3,695 cr shares to the Government). In Jun-2026, before our 30-Sep-2026
// as-of date, it allotted 430 cr warrants at ₹11 to Suryaja Investments (Aditya Birla Group; board 16-May-2026,
// shareholders 11-Jun-2026; 25% = ₹1,183 cr received in June, the rest due on exercise within 18 months). They are
// in the money (₹12.95 on 30-Sep-2026), so we value the equity on 11,264.3 cr shares and add the ₹4,730 cr of
// warrant money to the sum of the parts (assumptions.json). The engine fixes shares at FY26 profit ÷ EPS, so we
// restate FY26 EPS to ₹34,552 cr ÷ 11,264.3 cr = ₹3.07 (reported ₹3.19 on 10,831 cr weighted-average shares).
// Our EV/EBITDA history (IDEA.ctx.js) uses the actual shares outstanding at each date, not this figure.
const SHARES_DILUTED = 11264.3; // crore: 10,834.3 outstanding + 430 warrants

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS on 11,264.3 cr fully diluted shares (430 cr ABG warrants, Jun-2026). Original below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('IDEA patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_DILUTED * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_DILUTED };
