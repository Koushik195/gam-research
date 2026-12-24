// INTELLECT (Intellect Design Arena): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// (1) Net Profit: Screener shows profit before minorities (Sonali Intellect 49% and Digivation ~59% minorities). AR FY26
//     consolidated P&L: FY26 profit Rs343.25 cr total, Rs345.43 cr attributable (minorities took a Rs2.18 cr loss, mostly
//     Digivation); FY25 Rs334.42 cr total, Rs332.77 cr attributable. Screener's EPS (24.73 / 23.97) is already attributable
//     profit / year-end shares, so after the fix the implied share count is the year-end count (13.968 cr Mar-26, 13.885 cr
//     Mar-25; AR FY26 note 12). Q1FY27: Rs102.07 cr total, Rs101.82 cr attributable (rounds to the same 102).
// (2) Cover market value on the shares outstanding at Jun-2026, the latest count published by 30-Sep-2026: 14,01,75,678
//     (Q1FY27 investor presentation, 31-Jul-2026). ESOP allotments between July and September are not in it (a gap; under 0.2%
//     a quarter on the FY26 pace of 8.25 lakh shares a year). Screener's Dec-2026 Market Cap is a later fact.
// (3) Q2FY27 results update: Rs531.05 is the 2-Nov-2026 close from Screener's daily series (api/company/1199533/chart, days=365,
//     fetched 22-Dec-2026); inserted so a model as of 2-Nov prices on that day (the weekly series has no 2-Nov point). Points dated
//     after an as-of are dropped by src/model.js as usual (AIAENG.patch.js precedent).
// Usage: node tools/authoring/INTELLECT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'INTELLECT', 'screener.json');
const SHARES_ASOF = 14.0176; // crore, outstanding at 30-Jun-2026
const DAILY = [['2026-11-02', 531.05]];
const NP_ATTRIB = { 'Mar 2026': 345.43, 'Mar 2025': 332.77 };

function patchRaw(S) {
  const P = S.charts?.price?.Price;
  if (P) for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'INTELLECT.patch.js: FY25-FY26 Net Profit set to profit attributable to shareholders (AR FY26); Market Cap set to 14.0176 cr shares (Jun-2026) x Current Price. Originals below.', fetchedAt: S.fetchedAt, netProfit: {} };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  const pl = S.tables && S.tables['profit-loss'];
  if (pl && pl.rows['Net Profit']) for (const [p, v] of Object.entries(NP_ATTRIB)) { const i = pl.periods.indexOf(p); if (i >= 0) { keep.netProfit[p] = pl.rows['Net Profit'][i]; pl.rows['Net Profit'][i] = v; } }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2025', 'Mar 2026']) { const i = pl.periods.indexOf(p); console.log(p, 'Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)); }
  console.log('originals', JSON.stringify(S._gamPatch.netProfit), 'Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
