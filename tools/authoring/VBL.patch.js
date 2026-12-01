// VBL: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json by hand.
// 1) Look-ahead: Screener's Sep-2025 and Jun-2026 quarters are the RESTATED figures from VBL's Q3CY26 filing (Oct-2026),
//    which pooled the common-control acquisition of Devyani Food Industries (Kenya) (a promoter-group company; business
//    transfer agreement 6-Jul-2026) into the comparatives: Screener shows Jun-26 sales Rs8,545 cr vs Rs8,451.2 cr reported on
//    28-Jul-2026, and Sep-25 Rs4,961 cr vs Rs4,896.7 cr reported in Oct-2025. Both quarters are restored to the figures as first
//    reported (Q2CY26 results presentation, 28-Jul-2026; Q3CY25 results presentation, Oct-2025; attributable profit from the
//    MOSL quarterly table of 28-Jul-2026, which reproduces reported PAT after minorities). Dec-25 and Mar-26 match reported.
// 2) Net Profit on the attributable basis: Screener's "Net Profit" is before minorities (CY25 Rs3,062 cr) while EPS is after
//    them (owners Rs3,036.5 cr, AR CY25 consolidated P&L; NCI Rs25.6 cr). Replaced by Screener's own "Profit for EPS"
//    (UPL / ASIANPAINT / JUBLFOOD precedent), so implied shares = 338.1 cr (actual 338.23 cr at 30-Jun-2026).
// 3) Per-share basis: Screener's CY24 EPS (Rs7.67) divides by the year-end share count after the Nov-2024 QIP; reported basic
//    EPS on the weighted count, restated to the Rs2 face value, is Rs7.95 (AR CY25, note 41). All other years already match
//    reported basic EPS restated for the 2021 and 2022 bonus issues and the 2023 and 2024 splits (Rs10 -> Rs5 -> Rs2).
const AS_REPORTED = {
  // quarter: [sales, ebitda, otherIncome, interest, dep, pbt, taxPct, netProfitInclNci, attributable, material%, employee%, other%]
  'Sep 2025': [4896.65, 1147.38, 148.03, 45.21, 307.60, 940.91, 20.80, 745.19, 739.6, 43.28, 11.30, 21.99],
  'Jun 2026': [8451.23, 2343.04, 104.38, 56.92, 409.04, 1977.18, 22.85, 1525.36, 1520.8, 45.04, 8.08, 19.15],
};
const PREV = { 'Sep 2025': 4804.68, 'Jun 2026': 7017.37 }; // same quarter a year earlier, as reported (net revenue, Rs cr)
const SHARES = { 'Sep 2025': 338.15, 'Jun 2026': 338.23 }; // crore shares (Rs2 face value)
const r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'VBL.patch.js: Sep-25/Jun-26 quarters as first reported; Net Profit -> Profit for EPS; CY24 EPS -> reported basic. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const Q = S.tables.quarters, QS = S.schedules.quarters;
  keep.original.quarters = JSON.parse(JSON.stringify(Q.rows));
  for (const [p, v] of Object.entries(AS_REPORTED)) {
    const i = Q.periods.indexOf(p); if (i < 0) continue;
    const [sales, ebitda, oi, int, dep, pbt, tax, np, att, mat, emp, oth] = v, set = (k, x) => { if (Q.rows[k]) Q.rows[k][i] = x; };
    set('Sales', sales); set('Expenses', r2(sales - ebitda)); set('Operating Profit', ebitda); set('OPM %', Math.round(ebitda / sales * 100));
    set('Other Income', oi); set('Interest', int); set('Depreciation', dep); set('Profit before tax', pbt); set('Tax %', Math.round(tax));
    set('Net Profit', np); set('EPS in Rs', r2(att / SHARES[p])); set('YoY Sales growth', Math.round((sales / PREV[p] - 1) * 100));
    const sched = (par, item, x) => { if (QS?.[par]?.[item]) QS[par][item][p] = x; };
    sched('Expenses', 'Material Cost %', mat); sched('Expenses', 'Employee Cost %', emp); sched('Expenses', 'Other Expenses %', oth);
    sched('Other Income', 'Other income normal', oi); sched('Net Profit', 'Minority share', r2(att - np));
    for (const it of ['Profit excl Excep']) sched('Net Profit', it, np);
    for (const it of ['Profit for PE', 'Profit for EPS']) sched('Net Profit', it, att);
    const d = p === 'Sep 2025' ? '2025-09-30' : '2026-06-30', M = S.charts?.margins || {};
    const put = (k, x) => { const pt = (M[k] || []).find(([dd]) => dd === d); if (pt) pt[1] = x; };
    put('Quarter Sales', sales); put('OPM', r2(ebitda / sales * 100)); put('NPM', r2(np / sales * 100)); put('GPM', r2(100 - mat));
  }
  // Attributable net profit (after minorities)
  keep.original.netProfit = {};
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`VBL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original.netProfit[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // CY24 EPS: reported basic (weighted shares), not Screener's year-end-share figure
  const PL = S.tables['profit-loss'], j = PL.periods.indexOf('Dec 2024');
  if (j >= 0) { keep.original.eps2024 = PL.rows['EPS in Rs'][j]; PL.rows['EPS in Rs'][j] = 7.95; }
  // 4) Cover market value on the 30-Jun-2026 share count (338.23 cr; Rs6,764.59 mn of Rs2 shares, Q2CY26 balance sheet), not
  //    Screener's rounded live figure (Rs1,45,108 cr / Rs428 = 339.0 cr). The as-of freeze multiplies this count by the 30-Sep close.
  const cp = Number(String(S.topRatios?.['Current Price'] || '').replace(/[^0-9.]/g, ''));
  if (cp > 0) { keep.original.marketCap = S.topRatios['Market Cap']; S.topRatios['Market Cap'] = `₹ ${Math.round(338.23 * cp)} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, AS_REPORTED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'VBL', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) { const T = S.tables[t]; console.log(t, T.periods.slice(-6).join(' | ')); for (const k of ['Sales', 'Operating Profit', 'Net Profit', 'EPS in Rs']) console.log('  ', k, T.rows[k].slice(-6).join(' | ')); }
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Dec 2025');
  console.log('CY25 implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), '(actual 338.23 cr at 30-Jun-2026)');
}
