// NHPC: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 Rs4,220 cr; NCI Rs455 cr:
//    NHDC 49% Govt of Madhya Pradesh, CVPPL 49% JKSPDC/PTC, LDHCL 26% Manipur, Bundelkhand Saur 26% UPNEDA), while
//    "EPS in Rs" (Rs3.75) is after them. The engine fixes shares at FY26 profit / EPS and has no minority line, so
//    without this patch it would count 1,125 cr shares instead of the 1,004.50 cr in issue (12% too many). Net Profit
//    is put on Screener's own "Profit for EPS" basis (FY26 Rs3,766 cr = AR FY26 profit attributable to owners
//    Rs3,765.74 cr), annual and quarterly, as NTPC.patch.js does. TTM is left as fetched.
// 2. FY26 profit and loss on the company's lines (AR FY26 consolidated statement of profit and loss). Screener grosses
//    up ~Rs1,140 cr in both expenses and other income in FY26. Company lines:
//      Expenses         = generation 820.74 + employee benefits 1,498.34 + other expenses 4,060.30 = 6,379.38
//                         (other expenses include Rs822.19 cr of Subansiri Lower transmission (GNA) charges that CERC
//                         lets NHPC recover later: booked again as a regulatory deferral credit, so PAT-neutral)
//      Operating Profit = revenue 11,615.29 - 6,379.38 = 5,235.91 (OPM 45%)
//      Other Income     = other income 1,070.80 + share of JV/associates 2.48 + net regulatory deferral movement 983.36
//                         = 2,056.64 (Screener's own placement of the regulatory movement, kept for all years)
//      Profit before tax = 3,893.68 (unchanged); Tax % = (3,893.68 - 4,220.46) / 3,893.68 = -8% (deferred-tax
//                         remeasurement credit on moving to the new tax regime and MAT credit; see NHPC.mult.js).
//    FY21-FY25 are left on Screener's basis (FY25 gross-up ~Rs111 cr). Quarters are on the company's lines already.
// (Point 3, the Tax % / payout re-alignment, is described in the code below.)
// Shares: 1,004.50 crore (unchanged since FY19 on Screener); the government sold 6.01% in the Jun-2026 OFS (no new shares).
// Usage: node tools/authoring/NHPC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NHPC', 'screener.json');
const SHARES = 1004.5035; // crore (10,04,50,34,805 shares of Rs10; AR FY26)
const FY26 = { Expenses: 6379.38, 'Operating Profit': 5235.91, 'Other Income': 2056.64, 'Profit before tax': 3893.68, patPreMi: 4220.46 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NHPC.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests); FY26 P&L on company lines (gross-up removed). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NHPC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('NHPC patch: no Mar 2026 column');
  // 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
  //    Mar 2026 is FY25's 28% / 64%; FY26's sits under TTM). Re-align them; FY26 payout = DPS Rs1.61 / EPS Rs3.75 = 43%.
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 43;
  keep.original.fy26 = {};
  for (const k of ['Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Profit before tax', 'Tax %']) keep.original.fy26[k] = pl.rows[k][j];
  pl.rows.Expenses[j] = Math.round(FY26.Expenses);
  pl.rows['Operating Profit'][j] = Math.round(FY26['Operating Profit']);
  pl.rows['OPM %'][j] = Math.round(FY26['Operating Profit'] / pl.rows.Sales[j] * 100);
  pl.rows['Other Income'][j] = Math.round(FY26['Other Income']);
  pl.rows['Profit before tax'][j] = Math.round(FY26['Profit before tax']);
  pl.rows['Tax %'][j] = Math.round((FY26['Profit before tax'] - FY26.patPreMi) / FY26['Profit before tax'] * 100);
  const oi = S.schedules?.['profit-loss']?.['Other Income'] || {};
  if (oi['Other income normal']) { keep.original.oiNormal = oi['Other income normal']['Mar 2026']; oi['Other income normal']['Mar 2026'] = Math.round(FY26['Other Income']); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k][i]);
  const c = pl.rows['Operating Profit'][i] + pl.rows['Other Income'][i] - pl.rows.Interest[i] - pl.rows.Depreciation[i];
  console.log('check PBT from lines', c, '| implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(1), '| Q1FY27 NP', q.rows['Net Profit'][j], 'pre-minority', S._gamPatch.original.quarters[j]);
}
