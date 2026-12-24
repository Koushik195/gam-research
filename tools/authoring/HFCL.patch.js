// HFCL: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26
//    Rs329 cr; Q1FY27 Rs246 cr) while "EPS in Rs" is AFTER them. Minorities are growing: HTL Ltd (74% owned; 26% outside
//    holders) houses the fast-growing data-centre connectivity business, and the defence platform HASPL will be 51% owned
//    once the deal approved on 25-Mar-2026 closes. Profit to minorities was Rs17.7 cr in FY26 and Rs17 cr in Q1FY27 alone.
//    We put Net Profit on Screener's own "Profit for EPS" basis (= profit to owners; FY26 Rs312 cr), as UPL/DIXON do.
//    Forecast minorities sit inside the tax line of assumptions.json (the engine has no minority line).
// 2) Fully diluted share count. On 25-May-2026 (before the 30-Sep-2026 as-of date) HFCL allotted 7,50,00,000 warrants to
//    promoter entities at Rs74 (25% paid; exercisable within 18 months). At Rs227 they are deep in the money, so we count
//    them: 153.06 cr shares (Mar-2026, after the Dec-2025 QIP) + 7.50 cr = 160.56 cr. The engine fixes shares at FY26
//    profit / EPS, so FY26 EPS is restated pro forma to Rs312 cr / 160.56 cr = Rs1.94 (reported Rs2.04; statement note).
//    The Rs555 cr of warrant money (Rs138.75 cr received May-2026, Rs416 cr due on exercise) is NOT added to treasury:
//    it is ~1.5% of market value and the engine's otherTreasury input would also lower working capital; we say so in
//    the report. The house forward-P/E history reads Screener's unpatched EPS, so the multiple history is unaffected.
const fs = require('fs');
const path = require('path');
const SHARES_DILUTED = 160.56; // crore: 153.06 cr outstanding (AR FY26) + 7.50 cr promoter warrants (allotted 25-May-2026)

// 3) Q2FY27 results update (21-Oct-2026): Rs264.78 is the 21-Oct-2026 close from Screener's daily series
//    (api/company/1319/chart, days=365, fetched 22-Dec-2026); the stored series is weekly. 20-Oct-2026 was a market
//    holiday (Dussehra). src/model.js drops points after the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-21', 264.78]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (after minorities); FY26 EPS pro forma on 160.56 cr fully diluted shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`HFCL patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows["EPS in Rs"][j] = pl.rows["Net Profit"][j] / SHARES_DILUTED; // unrounded so implied shares = 160.56 exactly
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_DILUTED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'HFCL', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
