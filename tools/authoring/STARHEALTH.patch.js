// Star Health and Allied Insurance: in-memory fixes to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" row arrives one column late (NHPC.patch.js precedent): FY20's 35% (PBT Rs413 cr, profit Rs268 cr) sits
//    under Mar 2021 and FY26's 26% under TTM. Moved one column left.
// 2. FY25 and FY26 profit on Ind AS. The company restated both years on Ind AS 117 (audited by the joint statutory auditors; FY26
//    deck p.18 and p.24, Q1FY27 deck p.7) and all our forecasts are Ind AS, so the history the cover and statements show next to the
//    forecasts uses the same basis: PBT Rs1,054 / 1,234 cr, profit Rs787 / 911 cr, EPS Rs13.39 / 15.49 (AR FY26 p.91: FY26 basic
//    Rs15.49; FY25 Rs787 cr / 58.78 cr shares), tax % recomputed. Revenue, expenses and the balance sheet stay IGAAP (Screener): the
//    company did not publish an Ind AS balance sheet or IGAAP-style revenue lines for FY25. FY24 and earlier stay IGAAP (FY24 Ind AS
//    profit Rs1,103 cr was given without PBT). IGAAP profit stays visible as kpi.patIgaap. Excel reads the raw file (IGAAP history).
// 3. Columns after the as-of date (balance sheet 'Sep 2026', quarter 'Sep 2026', shareholding 'Sep 2026') are dropped.
// Quarterly note: Screener's Jun-2025 quarter (Rs438 cr) is the Ind AS comparative published with Q1FY27 (29-Jul-2026); Sep-2025 to
// Mar-2026 are IGAAP as first reported (Q4FY26 IGAAP Rs111 cr vs Ind AS -Rs55 cr). The company did not split Q2/Q3FY26 on Ind AS, so
// those quarters are left as reported and flagged in the statement notes.
// Usage: node tools/authoring/STARHEALTH.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'STARHEALTH', 'screener.json');
const IND = { 'Mar 2025': { pbt: 1054, pat: 787, eps: 13.39 }, 'Mar 2026': { pbt: 1234, pat: 911, eps: 15.49 } };
const late = p => /Sep 2026|Dec 2026|Mar 2027/.test(p);
function filterCols(T, ok) { T.periods = T.periods.filter((_, i) => ok[i]); for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => ok[i]); }

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'STARHEALTH.patch.js: Tax % moved one column left; FY25-FY26 PBT, profit and EPS on Ind AS (company restatement); post-as-of columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('STARHEALTH patch: unexpected profit-loss periods');
  const tax = pl.rows['Tax %']; keep.original['Tax %'] = tax.slice();
  if (tax[pl.periods.indexOf('Mar 2021')] !== 35) throw new Error('STARHEALTH patch: Tax % no longer looks shifted; re-check');
  pl.rows['Tax %'] = tax.map((_, i) => (i < t ? tax[i + 1] : tax[i]));
  for (const [p, v] of Object.entries(IND)) {
    const i = pl.periods.indexOf(p);
    keep.original[p] = { pbt: pl.rows['Profit before tax'][i], pat: pl.rows['Net Profit'][i], eps: pl.rows['EPS in Rs'][i] };
    pl.rows['Profit before tax'][i] = v.pbt; pl.rows['Net Profit'][i] = v.pat; pl.rows['EPS in Rs'][i] = v.eps;
    pl.rows['Tax %'][i] = Math.round((v.pbt - v.pat) / v.pbt * 100);
  }
  // 4. Q2FY27 results update: Rs519.25 is the 28-Oct-2026 close from Screener's daily series (api/company/1275115/chart,
  //    days=365, fetched 22-Dec-2026); inserted so a model as of 28-Oct prices on that day (the weekly series has no 28-Oct point).
  //    Points dated after an as-of are dropped by src/model.js as usual.
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of [['2026-10-28', 519.25]]) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  for (const name of ['balance-sheet', 'quarters']) { const T = S.tables[name]; if (T) filterCols(T, T.periods.map(p => !late(p))); }
  for (const k of ['quarterly', 'yearly']) { const T = S.shareholding?.[k]; if (T) filterCols(T, T.periods.map(p => !late(p))); }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-5).join(' | '));
  for (const k of ['Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k].slice(-5).join(' | '));
  console.log('BS', S.tables['balance-sheet'].periods.slice(-2), 'Q', S.tables.quarters.periods.slice(-2), 'SH', S.shareholding.quarterly.periods.slice(-1));
}
