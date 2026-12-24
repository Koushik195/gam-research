// CHOLAHLDNG (Cholamandalam Financial Holdings): in-memory fixes to Screener's STANDALONE data (the report's basis; the
// consolidated fetch is kept in data/raw/CHOLAHLDNG/research/screener-consolidated.json and read by CHOLAHLDNG.ctx.js).
// 1) FY15-FY17 are dropped: until the demerger of the manufacturing businesses, this
//    company (then Tube Investments of India) ran cycles, metal-formed products and tubes (FY16 revenue Rs4,769 cr); the scheme
//    (appointed date 1-Apr-2016, NCLT order 17-Jul-2017, effective 1-Aug-2017) moved them to the new Tube Investments of India,
//    so those years are a different company (AETHER / BAJAJHLDNG precedent for dropping non-comparable years).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js): e.g. FY25 tax 22.0%
//    (Rs18.17 cr / Rs82.57 cr) sits under Mar 2026. Re-aligned; FY26 tax set from the FY26 annual report (Rs15.49 cr / Rs85.90 cr
//    = 18.0%); payout then set from the dividends declared per share (annual reports FY21-FY26): FY21-FY24 Rs0.55, FY25-FY26 Rs1.30.
// 3) FY26 profit pinned to the filed Rs70.41 cr and EPS to profit / 18.7777 crore shares (Screener rounds EPS to Rs3.75).
// 4) FY18-FY20 are dropped and FY21-FY26 depreciation set to the audited standalone figures: Screener rounds depreciation to
//    Rs0 cr in every year, which makes capex / depreciation 0/0 in the Excel model (TATAINVEST precedent). Audited: FY21 Rs0.01 cr,
//    FY22 0.02, FY23 0.01, FY24 0.01, FY25 0.03, FY26 0.03 (annual reports FY22, FY24, FY26, standalone P&L). History starts FY21,
//    the start of our valuation window. The Rs0.01-0.03 cr is left inside profit before tax as filed. Applied in memory by src/model.js on every build; screener.json itself is never edited.
// Check: node tools/authoring/CHOLAHLDNG.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'CHOLAHLDNG', 'screener.json');
const SHARES = 18.7777462, FY26TAX = 18.0, FY26 = { pat: 70.41 };
const DPS = { 'Mar 2021': 0.55, 'Mar 2022': 0.55, 'Mar 2023': 0.55, 'Mar 2024': 0.55, 'Mar 2025': 1.30, 'Mar 2026': 1.30 };
const DROP = /^Mar 20(1[5-9]|20)\b/;
const DEP = { 'Mar 2021': 0.01, 'Mar 2022': 0.02, 'Mar 2023': 0.01, 'Mar 2024': 0.01, 'Mar 2025': 0.03, 'Mar 2026': 0.03 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  if (S.basis !== 'standalone') throw new Error('CHOLAHLDNG patch: expected the standalone fetch (node src/fetch-screener.js CHOLAHLDNG --standalone)');
  const keep = { note: 'CHOLAHLDNG.patch.js: FY15-FY17 (pre-demerger) and FY18-FY20 (zero depreciation) dropped; depreciation FY21-26 as audited; Tax % and payout re-aligned; FY26 as filed.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('CHOLAHLDNG patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j] = FY26TAX;
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = Math.round(FY26.pat / SHARES * 10000) / 10000;
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); if (i >= 0 && pl.rows['EPS in Rs'][i] > 0) pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 1000) / 10; }
  for (const [p, d] of Object.entries(DEP)) { const i = pl.periods.indexOf(p); if (i >= 0) pl.rows.Depreciation[i] = d; }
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
  console.log(`FY26 implied shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES} cr)`);
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
}
