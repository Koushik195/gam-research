// Motilal Oswal Financial Services: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build
// (patchRaw). Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js / 360ONE.patch.js precedent):
//    the value under Mar 2026 is FY25's (22% / 12%) and FY26's (24% / 19%) sits under TTM. Checks from Screener's own lines:
//    FY26 PBT Rs2,472 cr, net profit Rs1,872 cr = 24.3% tax; FY25 Rs3,226 cr / Rs2,508 cr = 22.3%; FY24 Rs3,032 cr / Rs2,446 cr
//    = 19.3%. Moved one column left (the first column, Mar 2015, is blank in the fetch).
// 2. Net Profit -> Screener's "Profit for EPS" (after minorities; FY26 Rs1,869 cr vs Rs1,872 cr), annual and quarterly, so the
//    engine's share count (profit / EPS) is the count behind EPS: 1,869 / 31.06 = 60.2 cr (Rs1 shares; 60 cr equity capital).
// 3. Shareholding: the fetch carries a 'Sep 2026' column (filed in October, after the as-of date) in both the quarterly and
//    yearly tables; every period not released by 30-Sep-2026 is dropped (360ONE / GESHIP precedent).
// Usage: node tools/authoring/MOTILALOFS.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'MOTILALOFS', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'MOTILALOFS.patch.js: Tax % and Dividend Payout % moved one column left; Net Profit = Profit for EPS; post-as-of shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('MOTILALOFS patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    if (r[0] != null && r[0] !== '') throw new Error(`MOTILALOFS patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`MOTILALOFS patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit']; keep.original[`np_${tab}`] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) {
    const late = p => !/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) || p === 'Sep 2026' || +p.slice(-4) > 2026;
    const ok = SQ.periods.map(p => !late(p)); keep.original.shareholdingPeriods = SQ.periods.filter((_, i) => !ok[i]);
    SQ.periods = SQ.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]);
  }
  const SY = S.shareholding && S.shareholding.yearly;
  if (SY) {
    const ok = SY.periods.map(p => /^Mar \d{4}$/.test(p));
    SY.periods = SY.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SY.rows)) SY.rows[k] = SY.rows[k].filter((_, i) => ok[i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  const j = pl.periods.indexOf('Mar 2026');
  console.log('implied shares FY26', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2), '| shareholding', S.shareholding.quarterly.periods.join(', '));
}
