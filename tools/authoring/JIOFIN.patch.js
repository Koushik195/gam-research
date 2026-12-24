// JIOFIN (Jio Financial Services): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build.
// 1) Share count after the promoter warrants. 50 crore warrants were allotted to promoter-group companies on 3-Sep-2025 at
//    Rs316.50 (25% paid up front, Rs3,956 cr). In Q1FY27 the second tranche of Rs5,934 cr was received and 25 crore warrants
//    were converted (Q1FY27 call, 16-Jul-2026): shares went from 635.33 cr to 660.33 cr before our 30-Sep-2026 as-of date.
//    The engine fixes shares at FY26 profit / EPS, so FY26 EPS is restated pro forma on 660.33 cr shares (Rs1,560.90 cr /
//    660.33 cr = Rs2.364; reported Rs2.46 on 635.33 cr). The other 25 crore warrants (Rs1,978 cr paid, Rs5,934 cr due by
//    3-Mar-2027) are not counted: at Rs316.50 they were out of the money at the 30-Sep-2026 close (see the sensitivity rows).
//    FY26 profit pinned to the audited Rs1,560.90 cr (FY26 annual report, consolidated P&L).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): re-aligned. FY26 tax set
//    to the audited 18.3% (Rs350.76 cr / Rs1,911.66 cr); FY26 payout from the Rs0.60 dividend (Rs0.50 for FY25, none for FY24).
// 3) FY18-FY23 are dropped: before the Jul-2023 demerger the company was Reliance Strategic Investments, a small standalone
//    investment company (FY23 revenue Rs45 cr), not comparable; several years round to zero (AETHER / JSWHL precedent).
// screener.json itself is never edited. Check: node tools/authoring/JIOFIN.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'JIOFIN', 'screener.json');
const SHARES = 660.3284188, FY26 = { pat: 1560.90, tax: 18.3, dps: 0.6 };
const DROP = /^Mar 20(1[89]|2[0123])\b/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'JIOFIN.patch.js: FY26 EPS pro forma on 660.33 cr shares; Tax % and payout re-aligned; FY18-FY23 dropped; non-quarter shareholding columns dropped.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('JIOFIN patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice(); keep.original.np = pl.rows['Net Profit'].slice();
  pl.rows['Net Profit'][j] = FY26.pat;
  pl.rows['EPS in Rs'][j] = FY26.pat / SHARES;
  pl.rows['Tax %'][j] = FY26.tax;
  pl.rows['Dividend Payout %'][j] = Math.round(FY26.dps / (FY26.pat / SHARES) * 1000) / 10;
  keep.dropped = [];
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? -1 : i)).filter(i => i >= 0);
    if (idx.length === T.periods.length) continue;
    T.periods.forEach(p => DROP.test(p) && keep.dropped.push(`${t}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = idx.map(i => T.rows[k][i]);
  }
  for (const sec of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) for (const par of Object.values(S.schedules?.[sec] || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const p of Object.keys(item)) if (DROP.test(p)) delete item[p];
  // 4) Screener's shareholding carries an "Oct 2026" column (a post-as-of filing, not a quarter-end); the engine's as-of
  //    freeze lets non-quarter labels through, so it is dropped here (engine gap).
  for (const k of ['quarterly', 'yearly']) {
    const T = S.shareholding?.[k]; if (!T) continue;
    const idx = T.periods.map((p, i) => (/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) ? i : -1)).filter(i => i >= 0);
    T.periods.forEach(p => !/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) && keep.dropped.push(`shareholding ${k}: ${p}`));
    T.periods = idx.map(i => T.periods[i]);
    for (const r of Object.keys(T.rows)) T.rows[r] = idx.map(i => T.rows[r][i]);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (target ${SHARES})`);
  console.log(pl.periods.join(' | ')); for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].join(' | '));
  console.log('BS', S.tables['balance-sheet'].periods.join(' | '));
}
