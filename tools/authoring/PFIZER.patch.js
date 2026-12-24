// PFIZER: in-memory fix to Screener's standalone data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (as in NHPC.patch.js):
// the value under Mar 2016 (66%) is FY15's tax rate (PBT ₹207 cr, profit ₹70 cr), the value under Mar 2026 (24% / 98%) is
// FY25's (tax ₹248.49 cr on PBT ₹1,016.09 cr; dividend ₹165 on EPS ₹167.79), and FY26's (26% / 48%: tax ₹253.24 cr on
// ₹975.67 cr; ₹75 on ₹157.92) sits under TTM. We shift both rows one column to the left; TTM keeps its value. Nothing else
// changes (P&L, EPS, balance sheet, quarters). Usage: node tools/authoring/PFIZER.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PFIZER', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PFIZER.patch.js: Tax % and Dividend Payout % re-aligned one column left. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => { const pbt = pl.rows['Profit before tax'][i], np = pl.rows['Net Profit'][i]; console.log(p, 'tax', pl.rows['Tax %'][i], 'calc', pbt ? Math.round((pbt - np) / pbt * 100) : '-', 'payout', pl.rows['Dividend Payout %'][i]); });
}
