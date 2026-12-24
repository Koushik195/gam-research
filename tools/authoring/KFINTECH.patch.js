// KFin Technologies (KFINTECH): in-memory fix to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js precedent):
//    the value under Mar 2026 (26% / 39%) is FY25's (AR FY26: tax Rs1,149.65 mn on PBT Rs4,475.90 mn = 25.7%; dividend
//    Rs7.50 on EPS Rs19.33 = 39%), and FY26's sits under TTM (tax Rs1,240.85 mn on PBT Rs4,677.97 mn = 26.5%; dividend
//    Rs12.00 on EPS Rs19.92 = 60%). Re-align by one column; the TTM column keeps its own value.
// No minority patch is needed: Ascent Fund Services (51% bought on 13-Oct-2025) is consolidated at 100% under the
// anticipated-acquisition method, the remaining 49% being a financial liability (AR FY26 note 42A), so there is no
// non-controlling interest and Screener's Net Profit (Rs344 cr) equals profit for EPS (EPS Rs19.92 x 17.27 cr shares).
// Screener's FY26 other income (Rs30 cr) is net of the Rs12.6 cr labour-code exceptional charge (company: other income
// Rs42.4 cr, exceptional -Rs12.6 cr); left as fetched and explained in the report.
// 2. Drop Mar 2018 (an empty standalone shell year, all zeros) and Mar 2019 (a part year: the General Atlantic buyout
//    of the Karvy registry business in 2018; sales Rs162 cr against Rs450 cr in FY20), so growth rates and ratios start with FY20, the first full year (AETHER.patch.js).
// Usage: node tools/authoring/KFINTECH.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'KFINTECH', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'KFINTECH.patch.js: Tax % and Dividend Payout % re-aligned by one column (Screener lag); FY18 shell and FY19 stub dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const DROP = /^Mar 201[89]\b/; keep.dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = S.tables['profit-loss'];
  if (pl.periods.at(-1) !== 'TTM' || pl.periods.at(-2) !== 'Mar 2026') throw new Error('KFINTECH patch: unexpected profit-loss columns ' + pl.periods.join(','));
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
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k].join(' | '));
}
