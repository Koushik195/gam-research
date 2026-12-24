// POLICYBZR (PB Fintech): in-memory fixes applied by src/model.js on every build (patchRaw); screener.json is never edited.
// 1. Drop the FY15 and FY16 columns. Screener has no Mar-2017 column for PB Fintech, so FY16 sits next to FY18 and the growth
//    and ratio formulas (and Excel's Model sheet) would treat a two-year gap as one year. The two early years were tiny
//    pre-IPO venture years (sales Rs78 cr and Rs90 cr); history now starts in FY18. Precedents: AETHER, CROMPTON.
// 2. Screener's annual "Tax %" row arrives one column late in this fetch (it shows 9% under Mar-2026, which is FY25's rate;
//    FY26 was (707 - 670) / 707 = 5%, as the TTM column also shows). We recompute every year's rate from the same table:
//    (profit before tax - net profit) / profit before tax, rounded (NHPC.patch.js re-aligns the same row).
// 3. Q2FY27 results update: Rs931 is the 2-Nov-2026 close from Screener's daily series (api/company/1275091/chart, days=365,
//    fetched 22-Dec-2026); inserted so a model as of 2-Nov prices on that day (the weekly series has no 2-Nov point). Points
//    after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
// Idempotent; originals kept under S._gamPatch.
const DROP = /^Mar 201[56]\b/;
const DAILY = [['2026-11-02', 931]];

function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Dropped FY15-FY16 (no FY17 column on Screener); Tax % recomputed from PBT and net profit (Screener row one column late).', fetchedAt: S.fetchedAt, dropped: [], taxOriginal: null };
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  const pl = S.tables['profit-loss'];
  keep.taxOriginal = pl.rows['Tax %'].slice();
  pl.rows['Tax %'] = pl.periods.map((p, i) => {
    const pbt = pl.rows['Profit before tax'][i], np = pl.rows['Net Profit'][i];
    return typeof pbt === 'number' && typeof np === 'number' && pbt !== 0 ? Math.round((pbt - np) / pbt * 100) : pl.rows['Tax %'][i];
  });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'POLICYBZR', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(', '));
  console.log('Tax %', pl.rows['Tax %'].join(', '), '| was', S._gamPatch.taxOriginal.join(', '));
}
