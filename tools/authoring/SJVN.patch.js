// SJVN: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Attributable profit. Screener's "Net Profit" is already close to profit attributable to owners (non-controlling
//    interests are tiny: FY26 -Rs0.23 cr, FY25 -Rs1.64 cr; AR FY26 consolidated statement of P&L). It is still put on
//    Screener's own "Profit for EPS" basis (FY26 Rs642 cr = owners Rs642.08 cr), annual and quarterly, as NHPC/NTPC do.
// 2. Share count. The engine fixes shares at FY26 Net Profit / "EPS in Rs"; Screener's EPS is rounded to two decimals
//    (FY26 Rs1.63, so 642 / 1.63 = 393.9 cr shares). SJVN has had 392.98 crore shares (3,92,97,95,175 of Rs10; AR FY26)
//    since the 2017 buyback, unchanged at 30-Sep-2026 (the GoI and GoHP hold 55.00% and 26.85%; no OFS or QIP since).
//    Annual EPS from FY18 is restated to Profit for EPS / 392.98 so the engine counts the shares in issue.
// 3. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under
//    Mar 2026 is FY25's 26% / 70%; FY26's 47% / 92% sits under TTM). Re-aligned as NHPC.patch.js does. FY26 "tax"
//    on Screener includes the net regulatory-deferral movement (-Rs53.26 cr after tax), which the company shows below
//    tax: (1,201 - 642) / 1,201 = 47%. FY26 payout = DPS Rs1.50 / EPS Rs1.63 = 92%.
// FY26 P&L lines are left on Screener's basis: they differ from the company's by ~Rs11-15 cr (Screener moves the
// Rs14.63 cr loss on disposal of assets to exceptional items and nets the -Rs3.64 cr JV share into other income).
// Usage: node tools/authoring/SJVN.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SJVN', 'screener.json');
const SHARES = 392.9795175; // crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SJVN.patch.js: Net Profit = Screener "Profit for EPS"; annual EPS from FY18 = Profit for EPS / 392.98 cr shares; Tax % and payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SJVN patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('SJVN patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'] = pl.periods.map((p, i) => (p !== 'TTM' && +p.slice(-4) >= 2018 ? Math.round(pl.rows['Net Profit'][i] / SHARES * 10000) / 10000 : pl.rows['EPS in Rs'][i]));
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k, pl.rows[k].slice(-6).join(' | '));
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
