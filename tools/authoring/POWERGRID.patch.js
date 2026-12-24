// POWERGRID: data correction applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo it).
// FY26 profit and loss restated to the company's own presentation (AR FY26 consolidated statement of profit and loss).
//   Screener puts the net movement in regulatory deferral account balances (net of tax, -Rs2,774.39 cr in FY26) inside
//   expenses, and grosses up Rs2,373 cr in both expenses and other income (its "exceptional items" Rs1,518 cr plus
//   Rs855 cr of "other income normal"). In FY26 that movement was unusually large: the expected move to the new tax
//   regime cut the deferred tax liability (a Rs4,580.61 cr deferred-tax credit) and, with it, the regulatory asset that
//   matched it (deferred asset for deferred tax liability, -Rs4,871.81 cr). Screener's FY26 EBITDA is therefore
//   Rs32,831 cr (70% margin) against Rs37,979 cr (81%) on the company's lines, and its other income Rs3,193 cr against
//   Rs819 cr. We restate FY26 only:
//     Expenses          = employee benefits 2,668.90 + other expenses 6,084.90 = 8,753.80
//     Operating Profit  = revenue 46,732.87 - 8,753.80 = 37,979.07 (OPM 81%)
//     Other Income      = other income 951.56 + share of joint ventures (132.34) = 819.22
//     Profit before tax = 17,321.03 (company: profit before tax and regulatory deferral account balances)
//     Tax %             = (17,321.03 - 15,927.95) / 17,321.03 = 8%: the tax line here carries tax (-1,381.31, incl. the
//                         one-off Rs832 cr remeasurement credit) plus the net regulatory deferral movement (+2,774.39).
//   Net Profit and EPS are unchanged (Rs15,927.95 cr; Rs17.13). FY22-FY25 are left on Screener's basis (the movements
//   were small: FY25 +Rs276 cr). The FY26 exceptional-item schedule values (Exceptional items, AT, Profit excl Excep, for PE) are removed (the
//   items they described are now outside other income). Quarters are not restated (Q4FY26 on Screener carries the same
//   reversal: PBT Rs155 cr, tax credit), so quarterly margins are not used in the report.
// No minorities (every subsidiary is wholly owned): Net Profit is attributable. Shares: 930.06 crore since the second 1:3 bonus (FY24;
// the first was in FY22; the engine implies 929.83 crore from rounded EPS, 0.02% off; not patched).
// Usage (check only): node tools/authoring/POWERGRID.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERGRID', 'screener.json');
const FY26 = { Expenses: 8753.80, 'Operating Profit': 37979.07, 'Other Income': 819.22, 'Profit before tax': 17321.03, pat: 15927.95 };

// Exact closes for later report dates (Screener's stored series is weekly; data/market/closes has no file for them).
// Source: Screener daily chart API (api/company/2523/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops
// points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-04', 262.05]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) { P.push([d, v]); }
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'POWERGRID.patch.js: FY26 P&L on the company presentation (regulatory deferral movement out of expenses; Screener gross-up removed). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('POWERGRID patch: no Mar 2026 column');
  for (const k of ['Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Profit before tax', 'Tax %']) keep.original[k] = pl.rows[k][j];
  pl.rows.Expenses[j] = Math.round(FY26.Expenses);
  pl.rows['Operating Profit'][j] = Math.round(FY26['Operating Profit']);
  pl.rows['OPM %'][j] = Math.round(FY26['Operating Profit'] / pl.rows.Sales[j] * 100);
  pl.rows['Other Income'][j] = Math.round(FY26['Other Income']);
  pl.rows['Profit before tax'][j] = Math.round(FY26['Profit before tax']);
  pl.rows['Tax %'][j] = Math.round((FY26['Profit before tax'] - FY26.pat) / FY26['Profit before tax'] * 100);
  const sc = S.schedules?.['profit-loss'] || {};
  const oi = sc['Other Income'] || {};
  if (oi['Other income normal']) { keep.original.oiNormal = oi['Other income normal']['Mar 2026']; oi['Other income normal']['Mar 2026'] = Math.round(FY26['Other Income']); }
  if (oi['Exceptional items']) { keep.original.exceptional = oi['Exceptional items']['Mar 2026']; delete oi['Exceptional items']['Mar 2026']; }
  for (const k of ['Profit excl Excep', 'Exceptional items AT', 'Profit for PE']) {
    const ex = sc['Net Profit']?.[k];
    if (ex && 'Mar 2026' in ex) { keep.original[k] = ex['Mar 2026']; delete ex['Mar 2026']; }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k][j]);
  const c = pl.rows['Operating Profit'][j] + pl.rows['Other Income'][j] - pl.rows.Interest[j] - pl.rows.Depreciation[j];
  console.log('check PBT from lines', c, 'vs', pl.rows['Profit before tax'][j], '| originals', JSON.stringify(S._gamPatch.original));
}
