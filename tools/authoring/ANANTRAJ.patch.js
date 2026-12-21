// ANANTRAJ: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch. Same shape as PRESTIGE.patch.js.
// 1. Minorities and associates. Screener's "Net Profit" row is profit before the minority holders' share (FY26 Rs559 cr)
//    while "EPS in Rs" is after it (Rs15.42 = Rs555 cr / 35.99 cr shares; FY26 annual report: profit attributable to owners
//    Rs554.85 cr). The engine infers shares as Net Profit / EPS, which would give 36.25 cr instead of 35.99 cr. We replace the
//    row, annual and quarterly, with Screener's own "Profit for EPS" schedule. Small here, but it keeps the share count right.
// 2. "Tax %" is recomputed as (PBT - net profit attributable to owners) / PBT. Screener's own annual "Tax %" row arrives one
//    column late in this fetch (FY26's 16% sits under TTM; "97%" under Mar 2022 is FY21's), which the recompute removes.
//    FY21 (PBT Rs8 cr, rounded) is left as Screener shows it.
// 3. Screener's annual "Dividend Payout %" row arrives one column late (FY25's 6% sits under Mar 2026, TTM shows 0). Shifted
//    back one column; FY26 = Rs1.00 a share / Rs15.42 = 6.5% (FY26 annual report, note 12(c): final dividend Re1).
// Shares: 35.99 crore (35,98,76,930 shares of Rs2; FY26 annual report, note 12).
// Usage: node tools/authoring/ANANTRAJ.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ANANTRAJ', 'screener.json');
const SHARES = 35.987693; // crore
const r1 = v => Math.round(v * 10) / 10;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ANANTRAJ.patch.js: Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners); Tax % recomputed from PBT and that profit; annual Dividend Payout % shifted back one column, FY26 set to 6.5%. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], R = T && T.rows, pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`ANANTRAJ patch: no Profit for EPS schedule for ${tab}`);
    keep.original[tab] = { 'Net Profit': R['Net Profit'].slice(), 'Tax %': R['Tax %'].slice() };
    R['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? R['Net Profit'][i] : typeof pfe[p] === 'number' ? pfe[p] : R['Net Profit'][i]));
    R['Tax %'] = T.periods.map((p, i) => { const pbt = R['Profit before tax'][i], np = R['Net Profit'][i]; return p !== 'TTM' && typeof pbt === 'number' && pbt > 20 && typeof np === 'number' ? r1((pbt - np) / pbt * 100) : keep.original[tab]['Tax %'][i]; });
  }
  const pl = S.tables['profit-loss'], po = pl.rows['Dividend Payout %'], i26 = pl.periods.indexOf('Mar 2026');
  keep.original.payout = po.slice();
  pl.rows['Dividend Payout %'] = po.map((v, i) => (i === i26 ? 6.5 : i < po.length - 1 ? po[i + 1] : null));
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].slice(i - 5, i + 1).join(' | '), '| Q1FY27', q.rows[k]?.[j]);
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'actual', SHARES.toFixed(2));
}
