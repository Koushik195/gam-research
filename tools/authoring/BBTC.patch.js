// BBTC (Bombay Burmah): put Screener's consolidated "Net Profit" on the attributable basis and re-align two rows.
// 1) Screener's "Net Profit" is profit BEFORE minorities (FY26 Rs2,499 cr) while "EPS in Rs" is AFTER them. Britannia's
//    other shareholders own 49.46% of it, so the engine's Net Profit / EPS would give ~14 cr shares instead of the
//    6.97719 cr in issue. The row is replaced by Screener's own "Profit for EPS" schedule (annual and quarterly), as
//    TVSHLTD.patch.js and GODREJIND.patch.js do. FY26 is pinned to the filed figure (Rs1,242.67 cr, EPS Rs178.10;
//    FY26 annual report, consolidated statement of profit and loss).
// 2) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the 290% under
//    Mar 2024 is FY23's: tax Rs815 cr on a profit before tax of Rs281 cr after the Go Air write-offs). Re-aligned, as
//    NHPC.patch.js does; FY24-FY26 payout set from the dividends declared (Rs1.20, Rs17, Rs17 a share; annual reports).
// Applied in memory by src/model.js on every build; this file never rewrites screener.json.
// Check: node tools/authoring/BBTC.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'BBTC', 'screener.json');
const SHARES = 6.97719, FY26 = { pat: 1242.67, eps: 178.10 }, DPS = { 'Mar 2022': 1.2, 'Mar 2024': 1.2, 'Mar 2025': 17, 'Mar 2026': 17 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'BBTC.patch.js: Net Profit = Screener "Profit for EPS" (after minorities); FY26 as filed; Tax % and payout rows re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BBTC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('BBTC patch: no Mar 2026 column');
  pl.rows['Net Profit'][j] = FY26.pat; pl.rows['EPS in Rs'][j] = FY26.eps;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  for (const [p, d] of Object.entries(DPS)) { const i = pl.periods.indexOf(p); if (i >= 0 && pl.rows['EPS in Rs'][i] > 0) pl.rows['Dividend Payout %'][i] = Math.round(d / pl.rows['EPS in Rs'][i] * 1000) / 10; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8')), pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  const b = pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]; patchRaw(S);
  console.log(`FY26 implied shares: before ${b.toFixed(4)} cr, after ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (actual ${SHARES} cr)`);
  console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
}
