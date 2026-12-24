// TATAINVEST (Tata Investment Corporation): in-memory fixes to Screener's consolidated data.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): e.g. the FY25 dividend
//    of Rs27 a share (pre-split; Rs2.70 after the Oct-2025 1:10 split) / EPS Rs6.17 = 44% sits under Mar 2026. Re-aligned; FY26
//    tax set from the FY26 annual report (consolidated tax Rs40.41 cr / profit before tax Rs474.09 cr = 8.5%); payout then set
//    from the dividends declared per share (annual reports FY21-FY26, per Re1 share): FY21 2.4, FY22 5.5, FY23 4.8, FY24 2.8,
//    FY25 2.7, FY26 3.4.
// 2) FY15-FY19 are dropped. FY15-FY17: before Ind AS (adopted FY19, Mar-2018 restated) investments were carried at cost (Rs2,480 cr in
//    Mar-2017 against Rs9,816 cr at fair value in Mar-2018) and realised gains went through profit, so those years are not
//    comparable (BAJAJHLDNG precedent). FY18-FY19: depreciation and capex both round to Rs0 cr in Screener, so capex /
//    depreciation is 0/0 in the Excel model (verify-xlsx error); history starts FY20.
// 3) FY26 profit pinned to the filed Rs433.68 cr and EPS to profit / 50.5953 cr shares (Screener rounds EPS to Rs8.57, which
//    implies 50.64 cr shares).
// Net profit needs no minority fix: the only subsidiary (Simto Investment) is 100% owned; paid-up capital Rs50.5953 cr of Re1
// shares since the Oct-2025 split (5.0595 cr shares of Rs10 since the 2019 buyback). Applied in memory by src/model.js; screener.json itself is never edited.
// Check: node tools/authoring/TATAINVEST.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAINVEST', 'screener.json');
const SHARES = 50.5953, FY26TAX = 8.5, FY26 = { pat: 433.68 };
const DPS = { 'Mar 2021': 2.4, 'Mar 2022': 5.5, 'Mar 2023': 4.8, 'Mar 2024': 2.8, 'Mar 2025': 2.7, 'Mar 2026': 3.4 };
const DROP = /^Mar 201[56789]\b/;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'TATAINVEST.patch.js: Tax % and payout re-aligned (FY26 tax from the annual report); FY15-FY19 dropped.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('TATAINVEST patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j] = FY26TAX;
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = Math.round(FY26.pat / SHARES * 10000) / 10000;
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); if (i >= 0 && pl.rows['EPS in Rs'][i] > 0) pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 1000) / 10; }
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
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} cr (actual ${SHARES} cr)`);
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
}
