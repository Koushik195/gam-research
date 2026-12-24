// SBILIFE (SBI Life Insurance): in-memory fixes to Screener's standalone data (NHPC.patch.js / MFSL.patch.js pattern).
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late: FY26's tax of 8% (Rs227 cr on profit before tax
// of Rs2,697 cr) sits under TTM and FY25's 10% (Rs280 cr on Rs2,693 cr) under Mar 2026; FY20's nil dividend sits under Mar 2021
// and FY21's 17% (Rs2.50 on EPS Rs14.56) under Mar 2022. Both rows are shifted one column left. Nothing else is changed:
// SBI Life has no subsidiaries with minorities, and Net Profit / EPS gives 100.28 crore shares (100.33 crore in issue, Jun-2026).
// Applied in memory by src/model.js on every build; screener.json itself is never edited. Check: node tools/authoring/SBILIFE.patch.js
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SBILIFE', 'screener.json');

// Q2FY27 update (28-Oct-2026): Screener's stored price series is weekly (23-Oct, 30-Oct). The 28-Oct-2026 close of
// Rs1,666.70 is from Screener's daily series (api/company/1274150/chart, days=90, fetched 22-Dec-2026); inserted so a
// model as of 28-Oct prices on that day (HDFCBANK.patch.js pattern). Points after an as-of are dropped by src/model.js.
const DAILY = [['2026-10-28', 1666.7]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SBILIFE.patch.js: Tax % and Dividend Payout % re-aligned one column left (Screener lag).', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
  const i = pl.periods.indexOf('Mar 2026'); console.log('FY26 implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
}
