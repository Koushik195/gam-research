// STLTECH: in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Fully diluted share count. Profit to owners = Screener "Net Profit" (minorities nil in FY25-FY26, Screener schedule), so no
// profit restatement is needed. Shares, however, changed before the 30-Sep-2026 as-of date:
//   48.8168 cr  outstanding at 30-Jun-2026 (Q1FY27 results note 3: 488,167,635 shares)
//  + 2.5729 cr  QIP allotted after 30-Jun-2026 at Rs583.01 (Rs1,500 cr; results note 5; post-QIP pattern dated 3-Jul-2026)
//  + 4.5300 cr  convertible warrants allotted to Twin Star Overseas (promoter) on 30-Mar-2026 at Rs110, 25% paid, exercisable
//               within 18 months (AR FY26 Board's report); deep in the money at Rs909.9, so counted (HFCL precedent)
//  + 0.1500 cr  employee stock options (AR FY26 consolidated EPS note: dilutive options 0.15 cr)
//  = 56.07 cr fully diluted.
// The engine fixes shares at FY26 profit / EPS, so FY26 EPS is restated pro forma to Rs56 cr / 56.07 cr (reported basic Rs1.15,
// diluted Rs1.11; statement note in the report). The house forward-P/E history reads Screener's unpatched EPS, so the multiple
// history is unaffected. The QIP cash (Rs1,500 cr) and the warrant balance due (Rs373.7 cr) are NOT in the FY26 balance sheet:
// they enter the valuation as a cited adjustment line in assumptions.json (not as a balance-sheet patch, which Excel would ignore).
const fs = require('fs');
const path = require('path');
const SHARES_DILUTED = 56.07; // crore

// Q2FY27 results update (26-Oct-2026): exact close from Screener's daily series (api/company/3209/chart/?q=Price&days=90,
// fetched 22-Dec-2026); the stored series is weekly. src/model.js drops points after the as-of date, so the 30-Sep-2026
// initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-26', 867.55]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS pro forma on 56.07 cr fully diluted shares (QIP Jul-2026, promoter warrants Mar-2026, ESOPs). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = pl.rows['Net Profit'][j] / SHARES_DILUTED; // unrounded so implied shares = 56.07 exactly
  }
  // Lead review 22-Dec-2026: Screener's FY15 profit before tax is exactly 0, which makes Excel's "other income % of PBT"
  // divide by zero. FY15 is outside every window used (turnaround window from Apr-2026), so the Mar 2015 column is dropped.
  keep.dropped = {};
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab]; if (!T) continue;
    const i = T.periods.indexOf('Mar 2015'); if (i < 0) continue;
    keep.dropped[tab] = ['Mar 2015'];
    T.periods = T.periods.filter((_, k) => k !== i);
    for (const r of Object.keys(T.rows)) if (Array.isArray(T.rows[r])) T.rows[r] = T.rows[r].filter((_, k) => k !== i);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_DILUTED };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'STLTECH', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
