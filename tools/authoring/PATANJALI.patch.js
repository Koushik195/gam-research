// PATANJALI: corrections to Screener's consolidated data, applied in memory by src/model.js on every build.
// (1) MISSING HISTORY. Patanjali Foods published no consolidated accounts from FY20 to FY24 (no subsidiaries until two small
//     wholly owned ones were set up in FY25), so Screener's consolidated page jumps from Mar-2019 (old Ruchi Soya) to Mar-2025,
//     and its quarters from Sep-2019 to Jun-2024. We splice in Screener's standalone figures (fetched 1-Dec-2026, saved in
//     data/raw/PATANJALI/research/screener-standalone.json) for every annual period up to Mar-2024 and every quarter up to
//     Mar-2024; Mar-2025 onward stays consolidated. FY25-FY26 standalone and consolidated profit differ by under ₹1 cr, so the
//     series is continuous. The same splice is applied to the schedules and ratio rows, and Screener's standalone P/E,
//     EV/EBITDA, P/B and market-cap/sales charts replace the consolidated ones (which are blank or meaningless for FY20-24).
//     The price chart is identical in both files and is kept, from the Jan-2020 relisting only (pre-insolvency prices belong
//     to the old capital structure). Data after the as-of date in either file is frozen out by the
//     engine; the standalone file is never used for Q2FY27.
// (2) NON-OPERATING BALANCES OUT OF WORKING CAPITAL (engine workaround, as TATACONSUM.patch.js). Screener's Mar-26 "Other
//     Assets" (₹13,361 cr) carry items that are not working capital and do not grow with sales (AR FY26 consolidated balance
//     sheet, notes 6(a), 6(b), 9(a), 10, 35): capital advances ₹792.19 cr (₹600 cr of it paid to Patanjali Ayurved for the
//     YEIDA biscuit plant), deferred tax assets ₹214.63 cr, income-tax assets ₹387.05 cr (mostly refunds due after the FY26
//     assessments) and assets held for sale ₹12.79 cr: X = ₹1,406.66 cr. They are moved to CWIP (a line the engine holds
//     flat), so working capital is trade working capital plus other current items. Not treasury either: the tax refund is
//     a memo upside in the DCF. Fixed deposits under lien (₹133.70 cr, margin money in other financial assets) are counted
//     as treasury through assumptions.otherTreasury.base. Not changed: P&L, EPS, prices, share data. Screener's EPS and prices
//     are already on the post-bonus basis (2:1, Sep-2025; both divided by 3 before it), so no share restatement is needed.
//     Originals are kept under _gamPatch. Idempotent.
// Usage: node tools/authoring/PATANJALI.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PATANJALI', 'screener.json');
const STAND = path.join(__dirname, '..', '..', 'data', 'raw', 'PATANJALI', 'research', 'screener-standalone.json');
const NONWC = { capitalAdvances: 792.19, deferredTaxAsset: 214.63, incomeTaxAssets: 387.05, heldForSale: 12.79 };
const X = +Object.values(NONWC).reduce((t, v) => t + v, 0).toFixed(2); // 1,406.66
const FD_LIEN = 133.70; // = assumptions.otherTreasury.base
const RELIST = '2020-01-27'; // shares relisted after the insolvency resolution (first post-relisting weekly close 1-Feb-2020)
const MON = { Mar: 3, Jun: 6, Sep: 9, Dec: 12 };
const key = p => { const m = /^(Mar|Jun|Sep|Dec) (\d{4})$/.exec(p); return m ? +m[2] * 100 + MON[m[1]] : null; };
const OLD = p => key(p) != null && key(p) <= 202403; // periods taken from the standalone file

function spliceTable(C, S) {
  const periods = [...S.periods.filter(OLD), ...C.periods.filter(p => !OLD(p) && !(key(p) != null && key(p) < 202403))];
  const rows = {};
  for (const r of new Set([...Object.keys(C.rows), ...Object.keys(S.rows)])) {
    rows[r] = periods.map(p => { const src = OLD(p) ? S : C, i = src.periods.indexOf(p); return i >= 0 && src.rows[r] ? src.rows[r][i] : null; });
  }
  return { ...C, periods, rows };
}
function spliceSched(C = {}, S = {}) {
  const out = {};
  for (const parent of new Set([...Object.keys(C), ...Object.keys(S)])) {
    out[parent] = {};
    for (const item of new Set([...Object.keys(C[parent] || {}), ...Object.keys(S[parent] || {})])) {
      const c = C[parent]?.[item] || {}, s = S[parent]?.[item] || {}, v = {};
      for (const [p, x] of Object.entries(s)) if (OLD(p)) v[p] = x;
      for (const [p, x] of Object.entries(c)) if (!OLD(p) && !(key(p) != null && key(p) < 202403)) v[p] = x;
      out[parent][item] = v;
    }
  }
  return out;
}

function patchRaw(R) {
  if (R._gamPatch && R._gamPatch.fetchedAt === R.fetchedAt) return R;
  const S = JSON.parse(fs.readFileSync(STAND, 'utf8'));
  const keep = { note: `Annual and quarterly periods to Mar-2024 spliced from Screener standalone (fetched ${S.fetchedAt.slice(0, 10)}); P/E, EV/EBITDA, P/B, mcap/sales charts from standalone; Mar-26 Other Assets -${X} / CWIP +${X} (non-operating balances). Originals below.`, fetchedAt: R.fetchedAt, original: { tables: {}, charts: {} } };
  for (const t of ['profit-loss', 'quarters', 'balance-sheet', 'cash-flow', 'ratios']) {
    if (!R.tables[t] || !S.tables[t]) throw new Error(`PATANJALI patch: table ${t} missing`);
    keep.original.tables[t] = { periods: R.tables[t].periods.slice() };
    R.tables[t] = spliceTable(R.tables[t], S.tables[t]);
  }
  for (const sec of Object.keys(S.schedules || {})) R.schedules[sec] = spliceSched(R.schedules?.[sec], S.schedules[sec]);
  for (const c of ['pe', 'evEbitda', 'pb', 'mcapSales']) if (S.charts?.[c]) { keep.original.charts[c] = Object.keys(R.charts[c] || {}); R.charts[c] = S.charts[c]; }
  // Price history starts at the Jan-2020 relisting: pre-insolvency Ruchi Soya prices (₹1-3 post-bonus basis) belong to a
  // capital structure the resolution plan replaced (old holders kept ~1%), so returns and the cover chart start there.
  for (const [s, arr] of Object.entries(R.charts.price || {})) if (Array.isArray(arr)) { keep.original.charts[`price.${s}.first`] = arr[0]?.[0]; R.charts.price[s] = arr.filter(([d]) => d >= RELIST); }
  const bs = R.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('PATANJALI patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { 'Other Assets': bs.rows['Other Assets'][k], CWIP: bs.rows.CWIP[k] };
  bs.rows['Other Assets'][k] = +(bs.rows['Other Assets'][k] - X).toFixed(2);
  bs.rows.CWIP[k] = +(bs.rows.CWIP[k] + X).toFixed(2);
  const oa = R.schedules['balance-sheet']?.['Other Assets']?.['Other asset items'];
  if (oa && typeof oa['Mar 2026'] === 'number') { keep.original.otherAssetItemsMar26 = oa['Mar 2026']; oa['Mar 2026'] = +(oa['Mar 2026'] - X).toFixed(2); }
  R._gamPatch = keep;
  return R;
}

module.exports = { patchRaw, NONWC, X, FD_LIEN, OLD };
if (require.main === module) {
  const R = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = R.tables['profit-loss'], q = R.tables.quarters, bs = R.tables['balance-sheet'], B = bs.rows, k = bs.periods.indexOf('Mar 2026');
  console.log('annual periods', pl.periods.join(' | '));
  console.log('quarter periods', q.periods.join(' | '));
  console.log('EPS', pl.periods.map((p, i) => `${p.slice(-4)}:${pl.rows['EPS in Rs'][i]}`).join(' '));
  const shares = pl.periods.map((p, i) => `${p.slice(-4)}:${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(1)}`);
  console.log('implied shares (cr, post-bonus basis)', shares.join(' '));
  const tl = B['Equity Capital'][k] + B.Reserves[k] + B.Borrowings[k] + B['Other Liabilities'][k], ta = B['Fixed Assets'][k] + B.CWIP[k] + B.Investments[k] + B['Other Assets'][k];
  const cash = R.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  console.log(`Mar-26 X ${X} | liabilities ${tl.toFixed(1)} assets ${ta.toFixed(1)} | engine net cash ${(cash + B.Investments[k] + FD_LIEN - B.Borrowings[k]).toFixed(1)} (company all-in net debt -1,853.2)`);
  console.log(`working capital % of sales: patched ${((B['Other Assets'][k] - cash - FD_LIEN - B['Other Liabilities'][k]) / pl.rows.Sales[pl.periods.indexOf('Mar 2026')] * 100).toFixed(2)}`);
}
