// AEGISLOG: put Screener's "Net Profit" on the attributable basis (profit after minority interests).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY26 Rs1,107 cr) while "EPS in Rs" is
// AFTER them (Rs25.59). The engine infers shares as Net Profit / EPS, which would give ~43 cr shares instead of the real
// ~35.10 cr (Huron Holdings' 11,11,70,570 shares = 31.67% at Mar-2026, AR FY26), and every per-share value would be wrong. Aegis's minorities are
// large and rising: since the AVTL IPO (Jun-2025) Aegis owns 44.71% of Aegis Vopak Terminals (55.29% minorities), 33.53%
// of Hindustan Aegis LPG and 38.45% of Aegis Terminal Pipavav (both now under AVTL), and 60% of Aegis Group
// International (AR FY26 note on non-controlling interests: FY26 minority share Rs208 cr, FY25 Rs124 cr). We replace
// the row with Screener's own "Profit for EPS" schedule (= profit attributable to owners), as UPL.patch.js,
// MOTHERSON.patch.js and TIINDIA.patch.js do. FY26: 898 / 25.59 = 35.09 cr shares. EPS needs no patch. Applied in
// memory by src/model.js on every build (patchRaw); the original row is kept under _gamPatch.
// Second correction: non-controlling interests (NCI) are inside Screener's Other Liabilities (Rs2,729 cr at Mar-26 after
// the AVTL IPO; Rs1,091 cr Mar-25; Rs568 cr Mar-24; Q1FY27 presentation p.27). Left there, the engine reads them as
// operating working capital (-34% of sales), so every rupee of revenue growth would release spurious cash. We move NCI to
// Borrowings, i.e. treat the minority claim as a debt-like item in the net-cash bridge (EV less net debt less minorities).
// P&L and EPS are unchanged; net cash falls by the NCI. Earlier years carry small NCI not split out by Screener.
// Third correction (as-of discipline): Aegis allotted 2.89 cr shares in a Rs3,500 cr QIP on 16-Nov-2026, AFTER our
// 30-Sep-2026 as-of date, and Screener added an off-quarter "Nov 2026" shareholding column. The engine reads shares from
// Screener's live market cap / price (37.96 cr) and its as-of filter cannot date a "Nov" column. We (a) restate the market
// cap at the 35.10 cr shares outstanding on 30-Sep-2026 and (b) drop shareholding columns that are not quarter-ends.
// Side effect: the live library page also shows the pre-QIP count until this patch is retired (engine gap reported).
// Usage (check only): node tools/authoring/AEGISLOG.patch.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AEGISLOG', 'screener.json');

const NCI = { 'Mar 2024': 568, 'Mar 2025': 1091, 'Mar 2026': 2729 }; // Q1FY27 presentation p.27; Q4FY26/Q1FY26 presentations

// Exact close for the Q2FY27 results-update date (Screener's stored series is weekly). Source: Screener daily chart API
// (api/company/84/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-04', 1224.9]];
function addCloses(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`AEGISLOG patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const bs = S.tables['balance-sheet']; keep.nci = {};
  for (const [p, x] of Object.entries(NCI)) { const j = bs.periods.indexOf(p); if (j < 0) continue;
    keep.nci[p] = { Borrowings: bs.rows.Borrowings[j], 'Other Liabilities': bs.rows['Other Liabilities'][j] };
    bs.rows.Borrowings[j] += x; bs.rows['Other Liabilities'][j] -= x; }
  const SH_ASOF = 35.0976; // cr shares at 30-Sep-2026 (FY26 Profit for EPS / EPS; Huron 11,11,70,570 = 31.67%)
  const num = x => Number(String(x).replace(/[^0-9.]/g, ''));
  const tr = S.topRatios; if (tr && tr['Current Price']) { keep.marketCap = tr['Market Cap']; tr['Market Cap'] = '₹ ' + Math.round(SH_ASOF * num(tr['Current Price'])).toLocaleString('en-IN') + ' Cr.'; }
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) { const ok = SQ.periods.map(p => /^(Mar|Jun|Sep|Dec) \d{4}$/.test(p)); keep.droppedShareholding = SQ.periods.filter((_, i) => !ok[i]);
    SQ.periods = SQ.periods.filter((_, i) => ok[i]); for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]); }
  keep.note += ' Non-controlling interests moved from Other Liabilities to Borrowings (debt-like claim).';
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NCI };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => { if (/Mar 202/.test(p)) console.log(p, 'NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)); });
}
