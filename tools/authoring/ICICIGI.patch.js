// ICICI Lombard (ICICIGI): in-memory fixes to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited (other reports read it as a peer). Originals kept under S._gamPatch.
// 1. Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC / NIACL note): the Mar 2026 column shows
//    FY25's 25% tax and 25% payout, TTM shows FY26's. Moved one column left (FY26: PBT Rs3,659 cr, profit Rs2,772 cr = 24.2%;
//    DPS Rs13.50 / EPS Rs55.74 = 24.2%).
// 2. Nothing else: ICICI Lombard reports on Indian GAAP in FY27 too (Q1FY27 audited under AS 25), so Screener's history and our
//    forecasts are on one basis. Columns after 30-Sep-2026 (Sep-2026 quarter, balance sheet and shareholding; TTM) are removed by
//    the engine's as-of freeze (src/model.js freezeAsOf), which rebuilds TTM from the four quarters released by the as-of date.
// Note: Screener's net worth (Rs16,633 cr at Mar-2026) is ~Rs214 cr below the company's (Rs16,847 cr; BVPS Rs337.94); the forecast
//    starts from the company figure (assumptions.base.netWorth).
// Usage: node tools/authoring/ICICIGI.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ICICIGI', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ICICIGI.patch.js: Tax % and Dividend Payout % moved one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('ICICIGI patch: unexpected profit-loss periods');
  const tax = pl.rows['Tax %'];
  if (tax[pl.periods.indexOf('Mar 2024')] !== 18) throw new Error('ICICIGI patch: Tax % no longer looks shifted; re-check');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((_, i) => (i < r.length - 1 ? r[i + 1] : null));
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-6).join(' | '));
  for (const k of ['Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k, pl.rows[k].slice(-6).join(' | '));
}
