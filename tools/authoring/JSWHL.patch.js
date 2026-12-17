// JSWHL: pin FY26 profit and EPS to the filed consolidated figures so the engine's share count is right.
// Screener rounds FY26 consolidated net profit to Rs147 cr and shows diluted EPS Rs132.12, which implies 1.1126 cr shares.
// The company has 1,10,99,625 shares issued less 1,187 held by its ESOP trust = 1.1098 cr outstanding (FY26 annual report,
// note 18). The filed consolidated profit is Rs146.65 cr and basic EPS Rs132.14 (FY26 annual report, consolidated P&L,
// published 15-Jul-2026), which gives 1.1098 cr.
// Depreciation: Screener rounds every year to 0, so the Excel capex/depreciation ratio divides by zero. We put back the
// audited figures (Rs lakh / 100 = Rs cr): FY15 3.09, FY16 1.88, FY17 1.54 (AR 2016-17, five-year highlights and P&L,
// bseindia.com/bseplus/AnnualReport/532642/5326420317.pdf); FY18 3.00, FY19 3.81, FY20 2.53, FY21 2.59, FY22 1.47 (AR 2021-22,
// financial highlights, published 30-Jun-2022); FY23 0.47, FY24 0.27, FY25 nil, FY26 0.63 (AR 2025-26, financial highlights
// and P&L, published 15-Jul-2026). FY25 is audited nil (no fixed assets at Mar-24 or Mar-25): we use Rs0.0001 cr (Rs1,000),
// a placeholder that is not an audited number, as the least-distorting way to keep the ratio defined. No other row changes.
// Applied in memory by src/model.js on every build; this file never rewrites screener.json.
// Check: node tools/authoring/JSWHL.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWHL', 'screener.json');
const SHARES = 1.1098438, FY26 = { pat: 146.65, eps: 132.14 };
const DEP = { 'Mar 2015 (S)': 0.0309, 'Mar 2016 (S)': 0.0188, 'Mar 2017': 0.0154, 'Mar 2018': 0.03, 'Mar 2019': 0.0381, 'Mar 2020': 0.0253,
  'Mar 2021': 0.0259, 'Mar 2022': 0.0147, 'Mar 2023': 0.0047, 'Mar 2024': 0.0027, 'Mar 2025': 0.0001, 'Mar 2026': 0.0063 }; // Rs cr; FY25 placeholder

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('JSWHL patch: no Mar 2026 column');
  S._gamPatch = { note: 'FY26 consolidated net profit and EPS set to the filed figures (Rs146.65 cr, Rs132.14).', fetchedAt: S.fetchedAt, original: { pat: pl.rows['Net Profit'][j], eps: pl.rows['EPS in Rs'][j] } };
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  S._gamPatch.original.dep = pl.rows.Depreciation.slice(); S._gamPatch.note += ' Depreciation set to audited figures (FY25 placeholder Rs0.0001 cr; audited nil).';
  for (const [p, v] of Object.entries(DEP)) { const k = pl.periods.indexOf(p); if (k >= 0 && pl.rows.Depreciation[k] === 0) pl.rows.Depreciation[k] = v; }
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  const b = pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]; patchRaw(S);
  console.log(`FY26 implied shares: before ${b.toFixed(4)} cr, after ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES} cr)`);
}
