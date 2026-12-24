// LLOYDSME: data corrections applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo them).
// 1. Net Profit on the attributable basis (UPL / JSWSTEEL precedent). Screener's consolidated "Net Profit" is before
//    minorities (FY26 Rs3,829 cr) while "EPS in Rs" is after them (Rs65.40). Since TEIPL (75.62%, from 1-Jul-2025) and the
//    DRC copper companies (Surya 50%, Chemaf 49%) are consolidated, minorities are no longer nil (FY26 Rs148 cr). The engine
//    infers shares as Net Profit / EPS: 3,829 / 65.40 = 58.5 cr instead of the actual 56.28 cr. We replace the row with
//    Screener's own "Profit for EPS" schedule (FY26 Rs3,681 cr; 3,681 / 65.40 = 56.28 cr shares, matching AR FY26).
// 2. The Jun-2026 quarter as reported on 10-Aug-2026. Screener now shows restated figures from the Q2FY27 filing
//    (Nov-2026, after our as-of date): revenue Rs7,150 cr, EBITDA Rs2,791 cr, PAT Rs1,768 cr. As reported (Q1FY27 deck and
//    results, 10/11-Aug-2026): revenue Rs7,354.4 cr, EBITDA Rs2,781.5 cr, other income Rs128.3 cr, depreciation
//    Rs261.5 cr, finance cost Rs275.5 cr, PBT Rs2,372.7 cr + associates Rs32.7 cr = Rs2,405.4 cr, tax Rs671.5 cr,
//    PAT Rs1,733.9 cr, EPS Rs30.68 (=> ~Rs1,727 cr to owners on ~56.3 cr shares).
// 3. FY21 profit before tax unrounded (SUZLON precedent). Screener rounds the consolidated FY21 PBT to exactly Rs0 cr, and
//    the Excel model rebuilds PBT as EBITDA - depreciation + other income - interest from the rounded rows
//    (11 - 14 + 20 - 17 = 0), which divides by zero (Model sheet, other income / PBT). In FY21 LMEL had no subsidiary or
//    JV, so consolidated = standalone (identical columns in the AR). Audited consolidated FY21, Rs lakh: other income
//    1,990.25, finance cost 1,682.22, depreciation 1,382.53, PBT 12.68 (no tax; PAT 12.68). AR FY2020-21, Directors' report
//    financial-performance table and consolidated P&L (signed 12-Apr-2021; notice 17-May-2021),
//    https://lloyds.in/wp-content/uploads/2025/02/Annual-Report-Financial-Year-2020-21.pdf (company.json src "ar21").
//    We set PBT Rs0.13 cr, depreciation Rs13.83 cr, interest Rs16.82 cr and other income Rs19.90 cr (row and the
//    "Other income normal" schedule). Excel takes depreciation and interest from the model but other income from the raw
//    file's schedule (Rs20 cr), so its FY21 PBT becomes 11 - 13.83 + 20 - 16.82 = Rs0.35 cr (Screener's EBITDA stays
//    rounded at Rs11 cr; audited EBITDA Rs10.87 cr, audited PBT Rs0.13 cr). Net Profit FY21 is also rounded to Rs0 cr,
//    which divides by zero in Excel's cash-flow / net-profit ratio (SWANCORP precedent): we use the audited PAT Rs0.13 cr
//    (Rs12.68 lakh; nil tax, no minorities, so also the profit to owners). EPS stays Rs0.01 as reported.
// In-memory only; idempotent. Excel reads the raw file (only the profit line's minorities and the Q1 column differ there).
// Usage (check only): node tools/authoring/LLOYDSME.patch.js
const path = require('path');
const FY21 = { pbt: 0.13, dep: 13.83, interest: 16.82, oi: 19.90, pat: 0.13 }; // Rs crore, consolidated = standalone, AR FY2020-21

const Q1 = { Sales: 7354, 'YoY Sales growth': 208, Expenses: 4572, 'Operating Profit': 2782, 'OPM %': 38, 'Other Income': 128, Interest: 276, Depreciation: 262, 'Profit before tax': 2405, 'Tax %': 28, 'Net Profit': 1734, 'EPS in Rs': 30.68 };
const Q1SCHED = { 'Minority share': -7, 'Profit excl Excep': 1734, 'Profit for PE': 1727, 'Profit for EPS': 1727, 'Other income normal': 128.3 };
const Q1MARGINS = { 'Quarter Sales': 7354.4, OPM: 37.82, NPM: 23.58 };

// 4. Q2FY27 results update: Rs1,810.50 is the 5-Nov-2026 close from Screener's daily series (api/company/1902/chart,
//    days=90, fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day (the weekly series has no 5-Nov
//    point). Points dated after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
const DAILY = [['2026-11-05', 1810.5]];

function patchRaw(S) {
  const PX = S.charts?.price?.Price;
  if (PX) for (const [d, v] of DAILY) if (!PX.some(p => p[0] === d)) { PX.push([d, v]); PX.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Jun-2026 quarter as reported on 10-Aug-2026 (Screener shows Nov-2026 restated figures); Net Profit rows = Screener "Profit for EPS" (to owners); FY21 PBT, depreciation, interest, other income and net profit unrounded (AR FY21). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  // 2. Q1FY27 as reported (before step 1, so the Profit-for-EPS swap picks up the as-reported Rs1,727 cr)
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  if (j >= 0) {
    keep.original['q.Jun 2026'] = {};
    for (const [k, v] of Object.entries(Q1)) if (q.rows[k]) { keep.original['q.Jun 2026'][k] = q.rows[k][j]; q.rows[k][j] = v; }
    for (const par of Object.values(S.schedules?.quarters || {}))
      for (const [it, obj] of Object.entries(par || {})) if (obj && typeof obj === 'object' && it in Q1SCHED && 'Jun 2026' in obj) obj['Jun 2026'] = Q1SCHED[it];
    for (const [k, v] of Object.entries(Q1MARGINS)) { const s = S.charts?.margins?.[k]; const pt = s && s.find(x => x[0] === '2026-06-30'); if (pt) pt[1] = v; }
  }
  // 1. Net Profit -> Profit for EPS (P&L and quarters; TTM column left as Screener's)
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`LLOYDSME patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // 3. FY21 PBT, depreciation, interest and other income unrounded (only while Screener still shows the rounded set)
  const pl = S.tables['profit-loss'], k = pl.periods.indexOf('Mar 2021');
  if (k >= 0 && pl.rows['Profit before tax'][k] === 0 && pl.rows.Depreciation[k] === 14 && pl.rows.Interest[k] === 17 && pl.rows['Other Income'][k] === 20) {
    keep.original.fy21 = { pbt: 0, dep: 14, interest: 17, oi: 20 };
    pl.rows['Profit before tax'][k] = FY21.pbt; pl.rows.Depreciation[k] = FY21.dep; pl.rows.Interest[k] = FY21.interest; pl.rows['Other Income'][k] = FY21.oi;
    const oin = S.schedules?.['profit-loss']?.['Other Income']?.['Other income normal'];
    if (oin && oin['Mar 2021'] === 20) oin['Mar 2021'] = FY21.oi;
  }
  // Net Profit FY21: Screener's Rs0 cr (and Profit for EPS 0) breaks Excel's cash-flow / net-profit ratio; audited PAT Rs0.13 cr
  if (k >= 0 && pl.rows['Net Profit'][k] === 0) { (keep.original.fy21 ||= {}).pat = 0; pl.rows['Net Profit'][k] = FY21.pat; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, FY21 };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'LLOYDSME', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'shares (cr)', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2));
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log('Q1FY27', Object.fromEntries(Object.keys(Q1).map(k => [k, q.rows[k][j]])));
  const k = pl.periods.indexOf('Mar 2021'), r = n => pl.rows[n][k];
  console.log('FY21', { op: r('Operating Profit'), dep: r('Depreciation'), oi: r('Other Income'), int: r('Interest'), pbt: r('Profit before tax'),
    rebuiltPbt: +(r('Operating Profit') - r('Depreciation') + S.schedules['profit-loss']['Other Income']['Other income normal']['Mar 2021'] - r('Interest')).toFixed(2) });
}
