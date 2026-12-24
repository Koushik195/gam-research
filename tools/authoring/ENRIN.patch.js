// ENRIN (Siemens Energy India): in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is
// never edited; the dropped columns are kept under S._gamPatch.
// Siemens Energy India Ltd was incorporated in Feb-2024 to receive the Energy business of Siemens Ltd (demerger: appointed date
// 1-Mar-2025, effective 25-Mar-2025, listed 19-Jun-2025). It keeps a September year (FY25 = Oct-2024 to Sep-2025). Screener's
// annual tables therefore start with two columns that are not twelve-month years of the business:
//   "Sep 2024 8m" (balance sheet "Sep 2024"): the shell company's first period, Feb-2024 to Sep-2024, all zeros;
//   "Feb 2025 5m" (balance sheet "Feb 2025"): the Energy business for Oct-2024 to Feb-2025 before the transfer (revenue
//   ₹2,653 cr, profit ₹409 cr). It overlaps "Sep 2025", which is the full twelve months Oct-2024 to Sep-2025 (revenue ₹7,827 cr
//   = the sum of Screener's quarters Dec-2024 to Sep-2025, ₹7,828 cr).
// Kept in the model they would show a fake +195% revenue jump into FY25, break growth rates, ratios and the FY-axis charts, and
// the engine would read "Feb 2025" as an off-month year (PLAYBOOK §7d, CIEINDIA). Both are dropped (MRF.patch.js pattern): the
// engine's history is FY25 only. Longer history of the business (Siemens Ltd's Energy segment, FY2017-FY2024 September years)
// is shown separately in the report from segments.json, labelled as Siemens Ltd segment data.
// Quarters: Screener's quarterly table starts "Mar 2024" (all zeros: the shell) and "Jun 2024" (the Energy business,
// Apr-Jun 2024), then jumps to "Dec 2024" (no Sep-2024 quarter). Both are dropped so that the engine's year-on-year growth
// (it compares each quarter with the one four columns earlier) never compares Sep-2025 with Jun-2024. Quarterly history:
// Dec-2024 (Q1FY25) onward.
// Net Profit = profit attributable to owners (no subsidiaries, standalone only: Screener has no consolidated figures);
// EPS = Net Profit / 35.61 cr shares (356,120,255 shares of ₹2 allotted 1:1 to Siemens Ltd shareholders). Tax % and Dividend
// Payout % are aligned in this fetch (FY25 tax (1,488-1,100)/1,488 = 26%; payout 13%), so no re-alignment is needed.
const DROP = /^(Sep 2024|Feb 2025)/;
const DROPQ = /^(Mar 2024|Jun 2024)$/;

function dropCols(T, re, keep, tab) {
  if (!T) return;
  const idx = T.periods.map((p, i) => (re.test(p) ? i : -1)).filter(i => i >= 0);
  if (!idx.length) return;
  keep.dropped[tab] = idx.map(i => T.periods[i]);
  T.periods = T.periods.filter((_, i) => !idx.includes(i));
  for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Sep 2024 (shell company, 8 months, zeros) and Feb 2025 (Energy business Oct-2024 to Feb-2025, 5 months, overlapping FY25) removed from annual tables; Mar-2024 and Jun-2024 quarters removed.', fetchedAt: S.fetchedAt, dropped: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) dropCols(S.tables?.[tab], DROP, keep, tab);
  dropCols(S.tables?.quarters, DROPQ, keep, 'quarters');
  // September-year gap: when the latest quarter closes the fiscal year, Screener's P&L has no "TTM" column (TTM = the year), so
  // the engine's as-of freeze has no column to refill with the last four released quarters and the headline "Stock P/E" stays at
  // the live (post-as-of) value. Add an empty TTM column; src/model.js fills it from the released quarters (to Jun-2026).
  const pl = S.tables?.['profit-loss'];
  if (pl && !pl.periods.includes('TTM')) { pl.periods.push('TTM'); for (const k of Object.keys(pl.rows)) if (Array.isArray(pl.rows[k])) pl.rows[k].push(null); keep.ttmAdded = true; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ENRIN', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios', 'quarters']) console.log(t, S.tables[t].periods.join(' | '));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
}
