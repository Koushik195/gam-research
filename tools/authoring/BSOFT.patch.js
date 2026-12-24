// BSOFT (Birlasoft): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// Net Profit needs no fix: Screener's 'Minority share' is 0 in every year from FY20 (schedules), so consolidated Net Profit
// is the profit attributable to shareholders (FY26 Rs518 cr, EPS Rs18.55; company Rs518.4 cr, Rs18.54).
// Cover market value on the shares in issue at the as-of date. Screener's 14-Dec-2026 Market Cap / Current Price
// (Rs7,962 cr / Rs285 = 27.94 cr) is a later fact. We use 27.9506 cr: 279,506,288 shares at 31-Mar-2026 (AR FY26,
// share capital Rs559.01 m), the last count published by 30-Sep-2026 (equity capital Rs55.9 cr at Jun-2026, Q1FY27
// balance sheet; Emkay 29-Jul-2026: 279.6 m). The difference from Screener's count is under 0.1%.
// Usage: node tools/authoring/BSOFT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'BSOFT', 'screener.json');
const SHARES_ASOF = 27.9506; // crore

// Q2FY27 update (29-Oct-2026): Screener's stored price series is weekly (23-Oct, 30-Oct). The 29-Oct-2026 close of
// Rs342.50 is from Screener's daily series (api/company/1826/chart, days=180, fetched 22-Dec-2026); inserted so a
// model as of 29-Oct prices on that day (ADANIENT/HDFCBANK.patch.js precedent).
const DAILY = [['2026-10-29', 342.5]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'BSOFT.patch.js: Market Cap set to 27.9506 cr shares (AR FY26, 31-Mar-2026) x Current Price. Net Profit unchanged (no minorities). Original below.', fetchedAt: S.fetchedAt };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied weighted shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(in issue 27.9506 cr)');
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
