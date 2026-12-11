// GALLANTT: data corrections applied in memory by src/model.js on every build (a fresh Screener fetch cannot undo them).
// 1. Drop FY15-FY21. The listed company (BSE 532726 / NSE GALLANTT) was Gallantt Metal Ltd (Kutch plant). Under the NCLT
//    scheme (Kolkata 22-Sep-2021, New Delhi 20-May-2022; appointed date 1-Apr-2019) Gallantt Ispat Ltd (Gorakhpur plant)
//    and four promoter holding companies merged into it and it took the name Gallantt Ispat. Screener's FY15-FY21 columns
//    are the old Gallantt Metal alone (FY21 revenue Rs1,007 cr, with Gallantt Ispat as an associate); FY22 onwards are the
//    merged company (FY22 revenue Rs3,017 cr). AR FY2021-22 restates FY21 for the merged company (revenue Rs2,105 cr,
//    PAT Rs148 cr), but Screener does not carry it, so the old years are not comparable and history starts in FY22
//    (AETHER / CROMPTON precedent for dropping years). Restated FY21 figures are quoted in the report from the AR.
// 2. FY22 EPS on the post-merger share count. Screener shows Rs21.62, the AR's BASIC EPS on the 8.13 cr pre-merger shares.
//    The 22.55 cr new shares (6.55 cr cross-held shares cancelled; 24.13 cr after) were allotted on 10-Jun-2022 but were
//    already "shares to be issued" for FY22; the AR's DILUTED EPS on 24.13 cr is Rs7.29 (AR FY2021-22 and FY2022-23,
//    note 35/36). We use Rs7.29 so that per-share history is on one basis (FY23 onwards is already on 24.13 cr shares).
// Share count needs no patch: FY26 profit Rs484 cr / EPS Rs20.07 = 24.13 cr, the actual 24,12,80,945 shares.
// No minorities (one wholly owned subsidiary, Suryalaxmi Technologies). In-memory only; idempotent.
// Usage (check only): node tools/authoring/GALLANTT.patch.js
const DROP = /^Mar 20(1[5-9]|20|21)\b/;
const FY22_EPS = 7.29;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY15-FY21 (pre-merger Gallantt Metal alone) dropped; FY22 EPS on the post-merger 24.13 cr shares (AR diluted Rs7.29).', fetchedAt: S.fetchedAt, dropped: [], original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2022');
  if (j >= 0) { keep.original['FY22 EPS'] = pl.rows['EPS in Rs'][j]; pl.rows['EPS in Rs'][j] = FY22_EPS; }
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const keepIdx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (keepIdx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = keepIdx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = keepIdx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'GALLANTT', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) console.log(t, S.tables[t].periods.join(', '));
  console.log('EPS', S.tables['profit-loss'].rows['EPS in Rs'].join(' '));
}
