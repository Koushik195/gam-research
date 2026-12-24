// MTARTECH: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited;
// the originals are kept under S._gamPatch.
// 1. Screener's annual tables start with five STANDALONE columns, "Mar 2015 (S)" to "Mar 2019 (S)", before the consolidated
//    series from Mar 2020. They mix bases, carry a loss year (FY17) and a profit Screener rounds to exactly 0 (FY16), which
//    breaks Excel growth formulas (#DIV/0!, BRIEF). The house window starts in Apr-2021 and the IPO was in Mar-2021, so we drop
//    the five (S) columns (MRF / CIEINDIA pattern); the history starts at FY20 (consolidated).
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC / CIEINDIA known issue):
//    re-aligned, value(i) = row(i+1). Checks against the Q1FY27 presentation: FY24 tax Rs 16.9 cr / PBT Rs 73.0 cr = 23%
//    (row shows 23 under Mar 2025); FY25 Rs 18.7 / Rs 71.6 = 26%; FY26 Rs 32.1 / Rs 126.1 = 25%.
// Net profit: the two subsidiaries are 100% owned and immaterial (AR FY26 note 41), so no minorities. Shares: 3,07,59,591
// (Q1FY27 presentation); Screener's implied FY26 count (Rs 94.0 cr / Rs 30.57) is 3.075 cr: no share patch needed.
const DROP = /\(S\)\s*$/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Standalone Mar 2015-Mar 2019 (S) columns removed from annual tables; Tax % and Dividend Payout % re-aligned one column.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  const pl = S.tables?.['profit-loss'];
  if (pl) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; if (!Array.isArray(r)) continue;
      keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = idx.map(i => T.periods[i]);
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
