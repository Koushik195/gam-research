// CIEINDIA: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. screener.json is never edited;
// the originals are kept under S._gamPatch.
// 1. Changed year-end (PLAYBOOK §7d). Mahindra CIE Automotive used April-March years until 31-Mar-2015. The Company Law
//    Board (order of 15-Oct-2015) allowed a change to calendar years, so the next period ran nine months, 1-Apr-2015 to
//    31-Dec-2015, and CY16 (Jan-Dec 2016) was the first full calendar year (AR CY2016, note 1.2 "Change in Financial Year").
//    Screener's annual tables start "Mar 2015" (FY15) and "Dec 2015 9m" (balance sheet "Dec 2015"). Kept in the model they
//    show a fake -28% / +33% revenue swing and break growth rates and ratios. Screener's quarters start only in Sep-2023, so
//    a calendar CY15 cannot be rebuilt from them; we drop both columns (MRF.patch.js pattern) and the history starts at CY16
//    (ten calendar years). forwardMedian skips the 9-month column on its own.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (wave34 known issue; NHPC
//    precedent): the value under "Dec 2016" is the nine-month 2015 period's 24% (PBT ₹101 cr, profit ₹77 cr) and CY25's 24% /
//    32% sit under TTM. Re-aligned: value(i) = row(i+1). Checks: CY25 tax (1,087-828)/1,087 = 24%; CY25 payout = DPS ₹7 /
//    EPS ₹21.83 = 32%; CY23 = ₹5 / ₹29.66 = 17%; CY22 = ₹2.5 / -₹3.59 = -70%.
// Net Profit is profit attributable to owners (non-controlling interests are "below the rounding norm", Q2CY26 results);
// EPS = Net Profit / 37.936 cr shares (379,362,377 shares of ₹10, unchanged since CY22). No share-count patch needed.
const DROP = /^(Mar 2015|Dec 2015)/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Mar 2015 (March year) and Dec 2015 (nine-month transition period) removed from annual tables; Tax % and Dividend Payout % re-aligned one column.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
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

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'CIEINDIA', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  console.log('BS', S.tables['balance-sheet'].periods.join(' | '));
}
