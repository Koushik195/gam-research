// RPOWER: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Share count. The engine fixes forecast shares at FY26 net profit ÷ FY26 EPS. Screener rounds both
// (₹−337 cr ÷ ₹−0.81 = 416.0 cr), while 413.5771 cr shares were outstanding from 20-May-2025 to 30-Sep-2026
// (AR FY26 share-capital history: last allotment 1.33 cr warrant shares on 20-May-2025; the remaining 34.32 cr
// warrants lapsed unconverted after Mar-2026). We set FY26 net profit to the audited ₹−336.89 cr (AR FY26
// consolidated P&L: ₹−33,689 lakh) and FY26 EPS to −336.89 ÷ 413.5771 = ₹−0.8146 (reported basic EPS ₹−0.817 is on
// weighted shares), so every forecast EPS and the target use 413.58 cr shares. No minorities exist since FY24.
const SHARES = 413.5771; // crore, 20-May-2025 onward (AR FY26)
const PAT26 = -336.89;   // ₹ crore, AR FY26

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 net profit = audited ₹−336.89 cr; FY26 EPS on 413.5771 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('RPOWER patch: no Mar 2026 column');
  keep.original.pat = pl.rows['Net Profit'][j]; keep.original.eps = pl.rows['EPS in Rs'][j];
  pl.rows['Net Profit'][j] = PAT26;
  pl.rows['EPS in Rs'][j] = Math.round(PAT26 / SHARES * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, PAT26 };
