// SCHAEFFLER: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Labels. Screener's consolidated page shows CY22 onward as consolidated (KRSV Innovative Auto Solutions, "Koovers",
//    a 100% subsidiary bought in 2023) and CY14-CY21 as standalone, labelled "Dec 2021 (S)". The balance-sheet
//    and cash-flow schedules are keyed "Dec 2021", so the suffix is stripped (TIMKEN.patch.js precedent). Before CY23 there
//    was no subsidiary, so standalone = the whole company and the figures are unchanged.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the value under Dec 2025 is CY24's 27% /
//    47%; CY25's 26% / 48% sits under TTM). Re-aligned (NHPC.patch.js). Check: CY25 tax = 1 - 1,150 / 1,562 = 26.4%;
//    payout = DPS Rs35 / EPS Rs73.6 = 47.6% (AR CY2025).
// No minorities (KRSV is 100% owned), so Net Profit = attributable profit; shares 15.63 cr (156,303,670 of Rs2; AR CY2025),
// unchanged since the 2020 split, so the engine's profit / EPS share count is right.
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SCHAEFFLER', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SCHAEFFLER.patch.js: stripped " (S)" from period labels; re-aligned Tax % and Dividend Payout % (one column late).', fetchedAt: S.fetchedAt, original: {}, relabelled: 0 };
  for (const tab of Object.keys(S.tables || {})) {
    const T = S.tables[tab];
    if (!Array.isArray(T?.periods)) continue;
    T.periods = T.periods.map(p => { const q = String(p).replace(/ \(S\)$/, ''); if (q !== p) keep.relabelled++; return q; });
  }
  const pl = S.tables['profit-loss'];
  if (pl.periods.at(-1) !== 'TTM' || pl.periods.at(-2) !== 'Dec 2025') throw new Error('SCHAEFFLER patch: unexpected P&L columns ' + pl.periods.slice(-2));
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' '));
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].join(' '));
  const i = pl.periods.indexOf('Dec 2025');
  console.log('implied shares (cr)', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'relabelled', S._gamPatch.relabelled);
}
