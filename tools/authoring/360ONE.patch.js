// 360 ONE WAM: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): the value
//    under Mar 2026 is FY25's (25% / 23%), FY26's (23% / 40%) sits under TTM. Moved one column left. Checks (AR FY26
//    consolidated P&L, p.294): FY26 tax Rs360.71 cr on PBT Rs1,576.88 cr = 22.9%; FY25 Rs331.52 cr on Rs1,346.82 cr =
//    24.6%; FY26 dividend Rs12 a share (two interims of Rs6) on basic EPS Rs30.16 = 40% (Q1FY27 deck p.22).
// 2. Years before FY20 are dropped from the annual tables: FY15-FY17 are standalone, and Screener has no EPS for FY15-FY19
//    (AETHER / CROMPTON precedent: empty early years removed). The report starts its history at FY20.
// 3. Shareholding: the fetch carries an 'Oct 2026' column (a filing after the as-of date). The as-of freeze only recognises
//    quarter-end months, so it would pass; we drop every shareholding period not released by 30-Sep-2026 (GESHIP.patch.js).
// No minorities patch: Screener's Net Profit (FY26 Rs1,216 cr) equals the AR's profit for the year (Rs1,216.17 cr) and its
// EPS (Rs29.94) implies 40.62 cr shares against 40,61,38,438 in issue at 31-Mar-2026 (AR FY26 p.149).
// Usage: node tools/authoring/360ONE.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', '360ONE', 'screener.json');
const FIRST = 2020;
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: '360ONE.patch.js: Tax % and Dividend Payout % moved one column left; FY15-FY19 dropped; post-as-of shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('360ONE patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    if (r[0] != null && r[0] !== '') throw new Error(`360ONE patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  // FY23 payout: Screener shows 373% after the shift; the company's DPS Rs17.3 on basic EPS Rs18.5 is 94% (Q1FY27 deck p.22,
  // per-share figures restated for the 2023 split and bonus). Every other year matches the deck within 2 points.
  const p23 = pl.periods.indexOf('Mar 2023'); if (p23 >= 0) pl.rows['Dividend Payout %'][p23] = 94;
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    const ok = T.periods.map(p => yr(p) >= FIRST);
    T.periods = T.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => ok[i]);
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
  console.log('shareholding', S.shareholding.quarterly.periods.join(', '));
}
