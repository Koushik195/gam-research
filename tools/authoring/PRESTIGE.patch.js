// PRESTIGE: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Minorities. Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs1,305 cr)
//    while "EPS in Rs" is AFTER them (Rs27.76 = Rs1,196 cr / 43.07 cr shares; FY26 annual report: profit attributable to
//    owners Rs1,195.5 cr, non-controlling interests Rs109.9 cr). The engine has no minority line and infers shares as
//    Net Profit / EPS, which would give 47.0 cr shares instead of 43.07 cr. We replace the row, annual and quarterly,
//    with Screener's own "Profit for EPS" schedule (profit attributable to owners). Sales, operating profit, PBT and
//    the balance sheet are NOT changed (Screener's reserves are owners' equity; minorities sit in other liabilities).
// 2. "Tax %" is recomputed as (PBT - net profit attributable to owners) / PBT, i.e. tax PLUS the minorities' share, so
//    that every year reads PBT less this charge = net profit. Screener's own annual "Tax %" row also arrives one column
//    late in this fetch (FY26's 24% sits under TTM), which the recompute removes.
// 3. Screener's annual "Dividend Payout %" row arrives one column late (FY25's 17% = Rs1.80 / Rs10.85 sits under
//    Mar 2026; FY26's 7% = Rs2.00 / Rs27.76 sits under TTM). Shifted back one column.
// Shares: 43.07 crore (43,07,30,232 shares of Rs10; FY26 annual report, Board's report). FY26 patched profit / EPS = 43.08.
// Usage: node tools/authoring/PRESTIGE.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'PRESTIGE', 'screener.json');
const SHARES = 43.0730232; // crore
const r1 = v => Math.round(v * 10) / 10;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PRESTIGE.patch.js: Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners); Tax % recomputed as tax plus minorities over PBT; annual Dividend Payout % shifted back one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], R = T && T.rows, pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`PRESTIGE patch: no Profit for EPS schedule for ${tab}`);
    keep.original[tab] = { 'Net Profit': R['Net Profit'].slice(), 'Tax %': R['Tax %'].slice() };
    R['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? R['Net Profit'][i] : typeof pfe[p] === 'number' ? pfe[p] : R['Net Profit'][i]));
    R['Tax %'] = T.periods.map((p, i) => { const pbt = R['Profit before tax'][i], np = R['Net Profit'][i]; return p !== 'TTM' && typeof pbt === 'number' && pbt > 0 && typeof np === 'number' ? r1((pbt - np) / pbt * 100) : keep.original[tab]['Tax %'][i]; });
  }
  const pl = S.tables['profit-loss'], po = pl.rows['Dividend Payout %'];
  keep.original.payout = po.slice();
  pl.rows['Dividend Payout %'] = po.map((v, i) => (i < po.length - 1 ? po[i + 1] : null));
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const k of ['Sales', 'Operating Profit', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(20), pl.rows[k].slice(i - 4, i + 1).join(' | '), '| Q1FY27', q.rows[k]?.[j]);
  console.log('implied shares FY26', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), 'actual', SHARES.toFixed(2));
}
