// ABB: in-memory fix applied by src/model.js and src/excel.js on every build (patchRaw); idempotent. screener.json is never edited.
// Basis: ABB India's Screener "consolidated" page carries only CY11-12 and CY24-25 (one small subsidiary, ABB Robotics India Pvt Ltd,
// existed Sep-2025 to Jan-2026), so data/raw/ABB/screener.json is the STANDALONE fetch (`node src/fetch-screener.js ABB --standalone`,
// 22-Dec-2026). Standalone equals consolidated to the crore for CY24, CY25 and every quarter Mar-2024 to Jun-2026; the 4-Dec
// consolidated fetch is kept in research/screener-consolidated-fetched-2026-12-04.json.
// What we change:
//  1. CY25 P&L -> continuing operations. ABB India sold its Robotics business (slump sale to ABB Robotics India Pvt Ltd, a company
//     transferred to ABB Robotics Schweiz AG, for Rs1,568.20 cr; board approval 26-Jan-2026, transfer 1-Mar-2026). The Q1CY26 and
//     Q2CY26 filings restate the CY25 quarters without Robotics (Robotics profit after tax moves into "other income" on Screener).
//     Screener's annual CY25 column is the original Feb-2026 report WITH Robotics (revenue Rs13,203 cr incl. Rs701 cr Robotics).
//     We rebuild CY25 as the sum of the four restated quarters (Mar-2025 ... Dec-2025): revenue Rs12,503 cr. Net profit and EPS are
//     unchanged (Rs1,669 cr; Rs78.73), because Robotics' profit after tax (~Rs49 cr) stays in other income, as reported.
//     CY24 and earlier still include Robotics (Rs444 cr revenue in CY24): CY25 growth is understated by ~3.5 points (flagged).
//  2. Mar-2026 quarter: Screener puts the Rs1,442 cr discontinued-operations profit (Robotics sale gain after tax plus Jan-Feb
//     trading) into other income (Rs1,541 cr) and net profit (Rs1,784 cr, EPS Rs84.17). We show continuing operations: other income
//     Rs99 cr, PBT Rs462 cr, net profit Rs342 cr, EPS Rs16.14 (matches PL and MOSL "adjusted"). The originals are kept in _gamPatch.
//  3. Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC precedent). Tax % is recomputed from PBT and
//     net profit; payout is shifted back one column and CY25 = Rs39.36 DPS / Rs78.73 EPS = 50%.
const CY25Q = ['Mar 2025', 'Jun 2025', 'Sep 2025', 'Dec 2025'];
const Q1GAIN = 1442; // Screener quarterly schedule "Exceptional items AT", Mar-2026 (= MOSL Q1CY26 reported less adjusted PAT, Rs14,417 mn)

// Exact close for the Q3CY26 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/<id>/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-16', 6895]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  const keep = { note: 'CY25 rebuilt from the four restated quarters (continuing operations, ex-Robotics); Mar-2026 quarter shown before the Robotics sale; Tax %/payout realigned.', fetchedAt: S.fetchedAt, originalCY25: {}, originalQ1CY26: {} };
  const j = pl.periods.indexOf('Dec 2025');
  const qi = CY25Q.map(p => q.periods.indexOf(p));
  if (j < 0 || qi.some(i => i < 0)) throw new Error('ABB.patch: CY25 columns missing');
  // (3) realign the late rows first (they refer to the original columns)
  const r2 = v => Math.round(v * 100) / 100;
  if (pl.rows['Dividend Payout %']) {
    const d = pl.rows['Dividend Payout %'], last = pl.periods.length - 1; // last = TTM
    keep.payoutRow = [...d];
    for (let i = 0; i < j; i++) d[i] = d[i + 1];
    d[j] = 50; // 39.36 / 78.73
    if (pl.periods[last] === 'TTM') d[last] = null;
  }
  // (1) CY25 = sum of the restated quarters
  const qsum = k => r2(qi.reduce((s, i) => s + (q.rows[k][i] || 0), 0));
  const set = (k, v) => { if (pl.rows[k]) { keep.originalCY25[k] = pl.rows[k][j]; pl.rows[k][j] = v; } };
  const sales = qsum('Sales'), exp = qsum('Expenses'), op = qsum('Operating Profit'), pbt = qsum('Profit before tax'), np = qsum('Net Profit');
  set('Sales', sales); set('Expenses', exp); set('Operating Profit', op); set('OPM %', Math.round(op / sales * 1000) / 10);
  set('Other Income', qsum('Other Income')); set('Interest', qsum('Interest')); set('Depreciation', qsum('Depreciation'));
  set('Profit before tax', pbt); set('Net Profit', np); set('EPS in Rs', qsum('EPS in Rs'));
  set('Sales growth', Math.round((sales / pl.rows.Sales[j - 1] - 1) * 100));
  // Tax % for every year from PBT and net profit
  if (pl.rows['Tax %']) { keep.taxRow = [...pl.rows['Tax %']]; pl.rows['Tax %'] = pl.rows['Tax %'].map((_, i) => { const p = pl.rows['Profit before tax'][i], n = pl.rows['Net Profit'][i]; return p > 0 && n != null ? Math.round((p - n) / p * 100) : null; }); }
  // (2) Mar-2026 quarter without the Robotics gain
  const m = q.periods.indexOf('Mar 2026');
  if (m >= 0 && q.rows['Other Income'][m] > 1000) {
    const sh = 21.191; // crore shares (21,19,08,375), unchanged since the 2019 demerger
    for (const k of ['Other Income', 'Profit before tax', 'Net Profit', 'EPS in Rs', 'Tax %']) keep.originalQ1CY26[k] = q.rows[k][m];
    q.rows['Other Income'][m] = r2(q.rows['Other Income'][m] - Q1GAIN);
    q.rows['Profit before tax'][m] = r2(q.rows['Profit before tax'][m] - Q1GAIN);
    q.rows['Net Profit'][m] = r2(q.rows['Net Profit'][m] - Q1GAIN);
    q.rows['EPS in Rs'][m] = r2(q.rows['Net Profit'][m] / sh);
    q.rows['Tax %'][m] = Math.round((q.rows['Profit before tax'][m] - q.rows['Net Profit'][m]) / q.rows['Profit before tax'][m] * 100);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, Q1GAIN };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ABB', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], q = S.tables.quarters, i = pl.periods.indexOf('Dec 2025'), m = q.periods.indexOf('Mar 2026');
  for (const k of Object.keys(pl.rows)) console.log(k.padEnd(20), pl.rows[k].slice(-6).join(' | '));
  console.log('Q1CY26', ['Other Income', 'Profit before tax', 'Net Profit', 'EPS in Rs', 'Tax %'].map(k => `${k} ${q.rows[k][m]}`).join('; '));
  console.log('implied shares CY25', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
