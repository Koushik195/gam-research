// Nuvama Wealth Management: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js / 360ONE.patch.js precedent):
//    the value under Mar 2026 is FY25's and FY26's sits under TTM. Moved one column left. Checks (AR FY26 consolidated P&L,
//    p.235): FY26 tax Rs344.71 cr on PBT Rs1,384.97 cr = 24.9%; FY25 Rs333.24 cr on Rs1,318.30 cr = 25.3%; FY26 dividend Rs28 a
//    share (Rs14 interim Nov-2025 + Rs14 final May-2026, split-adjusted; Q1FY27 deck p.23) on basic EPS Rs57.59 = 49%.
// 2. Years before FY24 are dropped from the annual tables. Screener has no EPS for FY20-FY23 (the empty-early-years precedent:
//    AETHER, CROMPTON) and those years are the old Edelweiss Securities legal entity before the 2023 demerger restructuring
//    (FY21 loss of Rs475 cr, FY22 other income of Rs638 cr), not like-for-like with today's Nuvama. FY15-FY19 are standalone.
// 3. The balance sheet carries a 'Sep 2026' half-year column (filed with Q2FY27 results, after the as-of date): dropped. Quarterly
//    and shareholding columns after Jun-2026 are dropped too (GESHIP.patch.js / 360ONE.patch.js).
// No minorities patch: non-controlling interest is Rs-0.78 cr in FY26 (AR p.235); Screener's Net Profit Rs1,040 cr and EPS Rs57.19
// imply 18.19 cr shares against 18.21 cr in issue at 31-Mar-2026 (equity capital Rs36.41 cr at Rs2 face value).
// Usage: node tools/authoring/NUVAMA.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NUVAMA', 'screener.json');
const FIRST = 2024;
const keepPeriod = p => p === 'TTM' || (/^Mar \d{4}$/.test(p) && +p.slice(4, 8) >= FIRST);
const lateQ = p => { const m = /^(\w{3}) (\d{4})$/.exec(p); if (!m) return true; const y = +m[2], mo = ['Mar', 'Jun', 'Sep', 'Dec'].indexOf(m[1]); return mo < 0 || y > 2026 || (y === 2026 && mo > 1); };

function filterCols(T, ok) {
  T.periods = T.periods.filter((_, i) => ok[i]);
  for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => ok[i]);
}

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NUVAMA.patch.js: Tax % and Dividend Payout % moved one column left; FY15-FY23 dropped; post-as-of balance-sheet, quarterly and shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('NUVAMA patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    if (r[0] != null && r[0] !== '') throw new Error(`NUVAMA patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    filterCols(T, T.periods.map(keepPeriod));
  }
  const Q = S.tables.quarters;
  if (Q) { keep.original.quarterPeriods = Q.periods.filter(lateQ); filterCols(Q, Q.periods.map(p => !lateQ(p))); }
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) { keep.original.shareholdingPeriods = SQ.periods.filter(lateQ); filterCols(SQ, SQ.periods.map(p => !lateQ(p))); }
  const SY = S.shareholding && S.shareholding.yearly;
  if (SY) filterCols(SY, SY.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) <= 2026));
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  for (const n of ['profit-loss', 'balance-sheet', 'quarters']) {
    const T = S.tables[n]; console.log('==', n, T.periods.join(' | '));
    for (const k of Object.keys(T.rows)) console.log(k.padEnd(22), T.rows[k].join(' | '));
  }
  console.log('shareholding', S.shareholding.quarterly.periods.join(', '));
}
