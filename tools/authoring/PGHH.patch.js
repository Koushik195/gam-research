// PGHH: corrections to Screener's standalone data, applied in memory by src/model.js on every build (patchRaw).
// Never edit screener.json by hand. Idempotent; originals are kept under _gamPatch.
//
// Why. P&G Hygiene and Health Care changed its financial year from July-June to April-March (board approval 23-Jan-2025). Its FY2024-25
// was therefore a NINE-month period (1-Jul-2024 to 31-Mar-2025: revenue Rs3,374.42 cr, PAT Rs636.59 cr, EPS Rs196.11), and
// Screener carries that short period in the "Mar 2025" column. The engine labels it "FY25" and compares it with the 12-month
// "Mar 2026" column (revenue +27%, EPS +35%) on the cover, in every growth chart and in Excel. The company itself reports
// FY2025-26 against "the comparable 12-month period" (sales flat, PAT +19%).
//
// (1) FY25 P&L -> the comparable TWELVE months April 2024 to March 2025 = the sum of the four reported quarters
//     (Jun-24, Sep-24, Dec-24, Mar-25) as Screener carries them, the same way the engine builds a TTM column. Checked
//     against the filings: Q4 of the June-2024 year (results 28-Aug-2024) + the audited nine months = revenue Rs4,306.17 cr,
//     PBT Rs974.44 cr, PAT Rs717.65 cr, EPS Rs221.08. The Apr-Jun 2024 quarter is therefore in both the "Jun 2024" year and
//     FY25; the report says so wherever growth is shown. Cost-mix schedules and Screener's day ratios / ROCE for Mar-2025
//     (which Screener computed on nine-month sales) are restated on the same 12 months.
//     NOT changed: the Mar-2025 balance sheet (a point in time) and the FY25 cash-flow column, which stays the reported
//     nine months (no cash flow was published for Apr-Jun 2024 alone); the report flags it.
// (2) "Dividend Payout %" row: Screener's row has one cell fewer than the period list, so the parser shifted it one
//     column to the right (Jun-2024 showed the June-2023 year's figure). Realigned, then FY25 is set so that DPS = Rs175, the
//     dividend actually declared for the nine-month year (89% of its EPS of Rs196.11; 79% of the 12-month EPS).
// Not changed: all other years (June years stay June years, labelled Jun22, Jun23, Jun24 by the engine), the quarterly
// table, prices. Screener's Sep-2026 quarter and half-year balance sheet are dropped by the engine's as-of freeze.
// Usage: node tools/authoring/PGHH.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PGHH', 'screener.json');
const SHARES = 3.2460736; // crore; 3,24,60,736 equity shares of Rs10 (AR FY26, equity share capital note), unchanged for more than ten years
const FY25_Q = ['Jun 2024', 'Sep 2024', 'Dec 2024', 'Mar 2025'];
const FILED = { sales: 4306.17, pbt: 974.44, pat: 717.65, eps: 221.08, materials: 1635.46 }; // Rs cr, from the filings (see above)
const NINE_M = { sales: 3374.42, pbt: 862.16, pat: 636.59, eps: 196.11, dps: 175, cfo: 598.17, capex: 55.03, dividendsPaid: 665.45 }; // as reported
const DPS = { 'Jun 2022': 160, 'Jun 2023': 185, 'Jun 2024': 255, 'Mar 2025': 175, 'Mar 2026': 255 }; // Rs per share declared for the year
const r0 = v => Math.round(v), r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PGHH.patch.js: FY25 P&L = 12 months Apr-2024 to Mar-2025 (sum of four quarters); payout row realigned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const PL = S.tables['profit-loss'], Q = S.tables.quarters, RT = S.tables.ratios, BS = S.tables['balance-sheet'];
  const j = PL.periods.indexOf('Mar 2025'), prev = PL.periods.indexOf('Jun 2024'), next = PL.periods.indexOf('Mar 2026');
  const qi = FY25_Q.map(p => Q.periods.indexOf(p));
  if (j < 0 || prev < 0 || qi.some(i => i < 0)) throw new Error('PGHH patch: expected periods not found (Mar 2025 / Jun 2024 / the four FY25 quarters)');
  const sumQ = k => qi.reduce((s, i) => s + Q.rows[k][i], 0);
  // (2) payout row: realign first
  const pay = PL.rows['Dividend Payout %'];
  keep.original.payout = pay.slice();
  if (pay[0] == null && pay.length === PL.periods.length) { pay.shift(); pay.push(null); }
  // (1) FY25 P&L column = sum of the four quarters
  keep.original.pl = Object.fromEntries(Object.keys(PL.rows).map(k => [k, PL.rows[k][j]]));
  const sales = sumQ('Sales'), op = sumQ('Operating Profit'), oi = sumQ('Other Income'), int = sumQ('Interest'), dep = sumQ('Depreciation'), pbt = sumQ('Profit before tax'), np = sumQ('Net Profit'), eps = r2(sumQ('EPS in Rs'));
  if (Math.abs(sales - FILED.sales) > 2 || Math.abs(pbt - FILED.pbt) > 2 || Math.abs(np - FILED.pat) > 2 || Math.abs(eps - FILED.eps) > 0.05) throw new Error(`PGHH patch: quarter sums ${sales}/${pbt}/${np}/${eps} do not match the filings`);
  const set = (k, v) => { if (PL.rows[k]) PL.rows[k][j] = v; };
  set('Sales', sales); set('Expenses', sales - op); set('Operating Profit', op); set('OPM %', r0(op / sales * 100)); set('Other Income', oi); set('Interest', int);
  set('Depreciation', dep); set('Profit before tax', pbt); set('Tax %', r0((1 - FILED.pat / FILED.pbt) * 100)); set('Net Profit', np); set('EPS in Rs', eps);
  set('Sales growth', r0((sales / PL.rows.Sales[prev] - 1) * 100));
  if (next >= 0 && PL.rows['Sales growth']) PL.rows['Sales growth'][next] = r0((PL.rows.Sales[next] / sales - 1) * 100);
  set('Dividend Payout %', r0(DPS['Mar 2025'] / eps * 100));
  // schedules for Mar 2025 on the same 12 months
  const SP = S.schedules['profit-loss'], SQ = S.schedules.quarters;
  keep.original.schedules = {};
  const wavg = item => { const s = SQ?.Expenses?.[item]; if (!s || FY25_Q.some(p => typeof s[p] !== 'number')) return null; return r2(FY25_Q.reduce((t, p, n) => t + s[p] * Q.rows.Sales[qi[n]], 0) / sales); };
  for (const item of ['Material Cost %', 'Employee Cost %', 'Other Expenses %']) { const v = wavg(item), tgt = SP?.Expenses?.[item]; if (v != null && tgt) { keep.original.schedules[item] = tgt['Mar 2025']; tgt['Mar 2025'] = v; } }
  const oin = SQ?.['Other Income']?.['Other income normal'], oiT = SP?.['Other Income']?.['Other income normal'];
  if (oin && oiT && FY25_Q.every(p => typeof oin[p] === 'number')) { keep.original.schedules.oiNormal = oiT['Mar 2025']; oiT['Mar 2025'] = r2(FY25_Q.reduce((t, p) => t + oin[p], 0)); }
  for (const item of ['Profit excl Excep', 'Profit for PE', 'Profit for EPS']) { const tgt = SP?.['Net Profit']?.[item]; if (tgt) { keep.original.schedules[item] = tgt['Mar 2025']; tgt['Mar 2025'] = np; } }
  // Screener's Mar-2025 day ratios and ROCE were computed on nine-month sales: restate on 12 months
  const rj = RT.periods.indexOf('Mar 2025'), bj = BS.periods.indexOf('Mar 2025'), bp = BS.periods.indexOf('Jun 2024');
  if (rj >= 0 && bj >= 0) {
    keep.original.ratios = Object.fromEntries(Object.keys(RT.rows).map(k => [k, RT.rows[k][rj]]));
    const SB = S.schedules['balance-sheet'], rec = SB['Other Assets']['Trade receivables']['Mar 2025'], inv = SB['Other Assets'].Inventories['Mar 2025'], payb = SB['Other Liabilities']['Trade Payables']['Mar 2025'];
    const dd = r0(rec / sales * 365), idays = r0(inv / FILED.materials * 365), pd = r0(payb / FILED.materials * 365);
    const nw = i => BS.rows['Equity Capital'][i] + BS.rows.Reserves[i] + (BS.rows.Borrowings[i] || 0);
    const setR = (k, v) => { const key = Object.keys(RT.rows).find(x => x === k || x.startsWith(k + ' ')); if (key) RT.rows[key][rj] = v; };
    setR('Debtor Days', dd); setR('Inventory Days', idays); setR('Days Payable', pd); setR('Cash Conversion Cycle', dd + idays - pd);
    setR('Working Capital Days', r0(keep.original.ratios['Working Capital Days'] * NINE_M.sales / sales)); setR('ROCE %', r0((pbt + int) / ((nw(bj) + nw(bp)) / 2) * 100));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES, FY25_Q, FILED, NINE_M, DPS };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const PL = S.tables['profit-loss'], n = PL.periods.length;
  console.log('periods:', PL.periods.slice(-6).join(' | '));
  for (const k of ['Sales', 'Sales growth', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), PL.rows[k].slice(n - 6).join(' | '));
  const RT = S.tables.ratios, m = RT.periods.length;
  for (const k of Object.keys(RT.rows)) console.log(k.slice(0, 22).padEnd(22), RT.rows[k].slice(m - 4).join(' | '));
  const i = PL.periods.indexOf('Mar 2026');
  console.log(`FY26 PAT/EPS = ${(PL.rows['Net Profit'][i] / PL.rows['EPS in Rs'][i]).toFixed(4)} cr shares vs ${SHARES} in issue; DPS check: ${Object.entries(DPS).map(([p, d]) => `${p} ${(PL.rows['EPS in Rs'][PL.periods.indexOf(p)] * PL.rows['Dividend Payout %'][PL.periods.indexOf(p)] / 100).toFixed(0)} vs ${d}`).join(', ')}`);
  console.log('originals:', JSON.stringify(S._gamPatch.original.pl), JSON.stringify(S._gamPatch.original.ratios), JSON.stringify(S._gamPatch.original.schedules));
}
