// BAGMANE (Bagmane Prime Office REIT): in-memory fix applied by src/model.js and src/excel.js on every build (patchRaw); idempotent.
// Never edit screener.json. Why: the REIT was formed in 2025 and bought its assets on 8-May-2026 (listed 14-May-2026), so Screener's
// "Mar 2026" P&L column is the empty trust (zeros), its cash-flow rows sit one year late, the balance sheet has no Mar-2023 or Mar-2026
// column but a "Sep 2026" column filed in November 2026 (after our as-of date), and there is no per-unit EPS.
// What we do (all sources are the Final Offer Document of 11-May-2026, "FOD", and the Q1FY27 earnings update of 11/12-Aug-2026):
//  - FY23-FY25: the audited Special Purpose Combined Financial Statements of the portfolio (FOD pp.313-316), as Screener already shows
//    for the P&L; cash flow realigned to the right years.
//  - FY26 = PRO-FORMA run-rate: the audited nine months to 31-Dec-2025 (FOD p.314-316) x 4/3. The combined accounts for the full year
//    to Mar-2026 were never published (the REIT took over the assets in May-2026). GAM arithmetic, flagged in the report.
//  - Mar-2026 balance sheet = PRO-FORMA REIT opening balance sheet after the formation and the IPO: unit capital 340 crore units x Rs100
//    less fresh-issue expenses Rs78.3 cr (FOD p.320); gross debt Rs2,300 cr and net debt about Rs1,600 cr at 30-Jun-2026 (Q1 deck p.8:
//    gross debt Rs23 bn, LTV 4% of the Dec-2025 GAV of Rs40,263 cr); other assets and other liabilities = the combined 31-Dec-2025
//    figures (FOD p.313; deferred tax left out); investment property = the balancing figure (about the IPO value of the assets).
//  - EPS = profit / 340 crore units (pro-forma per unit), so the engine's unit count is 340.0 crore.
//  - Quarters: drop "Mar 2026" (empty trust) and "Sep 2026" (after the as-of date). Jun 2026 = statutory 8-May to 30-Jun-2026.
const U = 340; // crore units
const PER = ['Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026'];
const k = 4 / 3; // nine months to Dec-2025 annualised
const r2 = v => Math.round(v * 100) / 100;
// P&L, Rs crore (FOD p.314; Rs mn / 10). Expenses = sub-contractor + employee + other expenses.
const PL = {
  Sales: [1979.31, 2205.37, 2370.75, r2(1942.937 * k)],
  Expenses: [r2((46.709 + 60.752 + 307.984)), r2((15.021 + 71.758 + 410.249)), r2((12.537 + 0 + 471.67)), r2((1.682 + 0 + 328.019) * k)],
  'Other Income': [23.21, 31.96, 20.13, r2(16.857 * k)],
  Interest: [284.39, 353.11, 394.03, r2(251.091 * k)],
  Depreciation: [159.95, 161.66, 168.83, r2(136.415 * k)],
  'Profit before tax': [1142.74, 1225.53, 1343.81, r2(1242.587 * k)],
  'Net Profit': [758.70, 809.36, 897.10, r2(829.018 * k)],
};
PL['Operating Profit'] = PL.Sales.map((s, i) => r2(s - PL.Expenses[i]));
PL['OPM %'] = PL.Sales.map((s, i) => r2(PL['Operating Profit'][i] / s * 100));
PL['Tax %'] = PL['Profit before tax'].map((p, i) => r2((p - PL['Net Profit'][i]) / p * 100));
PL['EPS in Rs'] = PL['Net Profit'].map(p => p / U); // unrounded so that profit / EPS = 340.0 crore units exactly
PL['Dividend Payout %'] = [null, null, null, null]; // no distributions before the REIT existed
PL['Sales growth'] = PL.Sales.map((s, i) => (i ? r2((s / PL.Sales[i - 1] - 1) * 100) : null));
// Balance sheet, Rs crore. Mar-23 to Mar-25 combined (FOD p.313; fixed assets = PPE + investment property + IP under development,
// as Screener groups them); Mar-26 pro-forma REIT (see header).
const BS = {
  'Equity Capital': [6.08, 6.08, 6.04, 33921.70],
  Reserves: [1288.74, 1224.27, 1579.71, 0],
  Borrowings: [3456.35, 3873.71, 3765.53, 2300],
  'Other Liabilities': [1545.72, 1711.97, 1887.20, 1330.21],
  'Fixed Assets': [5256.27, 5574.31, 6066.15, 35938.86],
  CWIP: [0, 4.89, 28.50, 0],
  Investments: [0, 0, 0, 0],
  'Other Assets': [1040.62, 1236.83, 1143.83, 1613.05],
};
BS['Total Liabilities'] = PER.map((_, i) => r2(BS['Equity Capital'][i] + BS.Reserves[i] + BS.Borrowings[i] + BS['Other Liabilities'][i]));
BS['Total Assets'] = BS['Total Liabilities'].slice();
// Cash flow, Rs crore (FOD pp.315-316); FY26 = nine months x 4/3.
const capex = [216.354, 409.800, 458.612, r2(535.460 * k)];
const CF = {
  'Cash from Operating Activity': [1073.24, 1215.27, 1595.89, r2(1247.501 * k)],
  'Cash from Investing Activity': [-214.37, -434.57, -488.37, r2(-510.639 * k)],
  'Cash from Financing Activity': [-815.61, -790.55, -951.85, r2(-626.459 * k)],
};
CF['Net Cash Flow'] = PER.map((_, i) => r2(CF['Cash from Operating Activity'][i] + CF['Cash from Investing Activity'][i] + CF['Cash from Financing Activity'][i]));
CF['Free Cash Flow'] = PER.map((_, i) => r2(CF['Cash from Operating Activity'][i] - capex[i]));
const obj = a => Object.fromEntries(PER.map((p, i) => [p, a[i]]));

function patchRaw(S) {
  if (S._gamPatch?.bagmane) return S;
  const T = S.tables;
  T['profit-loss'] = { periods: PER.slice(), rows: Object.fromEntries(Object.entries(PL).map(([kk, v]) => [kk, v.slice()])) };
  T['balance-sheet'] = { periods: PER.slice(), rows: Object.fromEntries(Object.entries(BS).map(([kk, v]) => [kk, v.slice()])) };
  T['cash-flow'] = { periods: PER.slice(), rows: Object.fromEntries(Object.entries(CF).map(([kk, v]) => [kk, v.slice()])) };
  T.ratios = { periods: PER.slice(), rows: { 'Debtor Days': PER.map(() => null), 'Working Capital Days': PER.map(() => null), 'ROCE %': PER.map(() => null) } };
  const Q = T.quarters;
  if (Q) {
    const keep = Q.periods.map(p => p === 'Jun 2025' || p === 'Jun 2026');
    Q.periods = Q.periods.filter((_, i) => keep[i]);
    for (const kk of Object.keys(Q.rows)) Q.rows[kk] = Q.rows[kk].filter((_, i) => keep[i]);
  }
  for (const sec of Object.values(S.schedules || {})) for (const par of Object.values(sec)) for (const it of Object.values(par)) if (it && typeof it === 'object') { delete it['Sep 2026']; delete it['Mar 2026']; }
  const sch = S.schedules;
  sch['balance-sheet'] ||= {};
  sch['balance-sheet']['Other Assets'] ||= {};
  sch['balance-sheet']['Other Assets']['Cash Equivalents'] = obj([225.17, 147.21, 244.75, 700]);
  sch['balance-sheet']['Fixed Assets'] ||= {};
  sch['balance-sheet']['Fixed Assets']['Gross Block'] = { 'Mar 2024': 6692, 'Mar 2025': 7352, 'Mar 2026': 35938.86 };
  sch['cash-flow'] ||= {};
  sch['cash-flow']['Cash from Investing Activity'] ||= {};
  sch['cash-flow']['Cash from Investing Activity']['Fixed assets purchased'] = obj(capex.map(v => -v));
  if (sch['cash-flow']['Cash from Financing Activity']) delete sch['cash-flow']['Cash from Financing Activity']['Dividends paid'];
  S._gamPatch = { bagmane: true, note: 'Combined FY23-25, FY26 pro-forma (9M x 4/3), Mar-2026 pro-forma REIT balance sheet; quarters Jun-2025 and Jun-2026 only; EPS on 340 crore units.' };
  return S;
}
module.exports = { patchRaw, PL, BS, CF, capex, U };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'BAGMANE', 'screener.json'), 'utf8')));
  console.log(JSON.stringify(S.tables['profit-loss'].rows), '\n', JSON.stringify(S.tables['balance-sheet'].rows), '\n', JSON.stringify(S.tables.quarters));
}
