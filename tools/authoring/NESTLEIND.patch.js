// NESTLEIND: corrections to Screener's consolidated data, applied in memory by src/model.js on every build.
// (1) FY24 PERIOD LABEL. Nestlé India moved its year-end from December to March; FY2023-24 covered the 15 months
//     Jan-2023 to Mar-2024. Screener names that P&L column "Mar 2024 15m" while the balance sheet, cash flow and ratio
//     tables call it "Mar 2024". The model matches tables by period name, so FY24 had no balance sheet. We rename the
//     P&L period to "Mar 2024"; values are unchanged (FY24 stays a 15-month year, flagged in the report, which uses
//     12-month April-March years rebuilt from quarters wherever growth is shown).
// (2) PER-SHARE BASIS: checked, no change needed. Screener's EPS and prices are restated for the 1:10 split (record
//     date 5-Jan-2024) and the 1:1 bonus (record date 8-Aug-2025), i.e. on today's 192.83 cr shares, the same basis as
//     the 30-Sep-2026 NSE close of ₹1,310 (unadjusted bhavcopy closes ÷ 20 before Jan-2024 and ÷ 2 before Aug-2025 equal
//     Screener's points). No split, bonus or buy-back happened between 30-Sep-2026 and the fetch (26-Nov-2026): Screener's
//     market cap ÷ price is 192.5 cr shares. FY26 Net Profit ÷ EPS = 192.8 cr shares. Net Profit is attributable profit
//     (no subsidiaries, no minorities; the 49% associate is equity-accounted), so no attributable-profit patch.
// Not changed: all values, quarterly data and the TTM column. Screener's Q2FY27 quarter and Sep-2026 half-year balance
// sheet are dropped by the engine's as-of freeze. Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/NESTLEIND.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NESTLEIND', 'screener.json');
const SHARES = 192.8314; // AR26 note 16: 1,928,314,320 equity shares of ₹1

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2024 15m');
  const keep = { note: 'P&L period "Mar 2024 15m" renamed "Mar 2024" (15-month FY24) so it matches the balance sheet. Values unchanged.', fetchedAt: S.fetchedAt, original: {} };
  if (j >= 0) { keep.original.plPeriod = pl.periods[j]; pl.periods[j] = 'Mar 2024'; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], k = pl.periods.indexOf('Mar 2026');
  const num = s => Number(String(s).replace(/[^0-9.]/g, ''));
  console.log('P&L periods:', pl.periods.join(' | '));
  console.log(`FY26 PAT/EPS = ${(pl.rows['Net Profit'][k] / pl.rows['EPS in Rs'][k]).toFixed(2)} cr shares; Screener mcap/price = ${(num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price'])).toFixed(2)} cr; AR26 ${SHARES} cr`);
  const P = S.charts.price.Price, at = d => P.find(x => x[0] === d)?.[1];
  console.log(`price checks: 29-Dec-23 ${at('2023-12-29')} vs NSE 26580.30/20 = ${(26580.30 / 20).toFixed(2)}; 1-Aug-25 ${at('2025-08-01')} vs 2276.50/2 = ${(2276.50 / 2).toFixed(2)}; 8-Aug-25 ${at('2025-08-08')} vs ex-bonus 1096.50`);
}
