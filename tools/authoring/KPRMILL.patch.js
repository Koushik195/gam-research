// KPRMILL: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026 is
// FY25's 23% / 21%; FY26's 24% / 20% sits under TTM). Checked against the audited consolidated accounts (AR FY26 p155):
// FY26 tax Rs267.50 cr on profit before tax Rs1,134.00 cr = 23.6%; FY25 Rs247.67 cr on Rs1,062.78 cr = 23.3%; and against
// profit before tax and net profit in the same Screener table for earlier years (FY22 26.3%, FY23 24.9%, FY24 22.6%:
// Screener shows 26 / 25 / 23 one column to the right). Dividend: FY26 Rs5.00 a share (Rs170.9 cr) on profit Rs866.5 cr =
// 19.7%; FY25 Rs170.9 cr on Rs815.1 cr = 21.0%. Re-aligned as NHPC.patch.js and CERA.patch.js do.
// Shares: 34,18,14,000 of Re1 (AR FY26 note 41); FY26 profit Rs866.50 cr / EPS Rs25.35 = 34.18 cr: no share-count patch.
// No minorities (all subsidiaries wholly owned). The Sep 2026 quarter in Screener is cut off by the model's as-of freeze.
// Usage: node tools/authoring/KPRMILL.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'KPRMILL', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'KPRMILL.patch.js: annual Tax % and Dividend Payout % re-aligned (one column late). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('KPRMILL patch: no Mar 2026 column');
  const pbt = pl.rows['Profit before tax'], np = pl.rows['Net Profit'];
  const trueTax = Math.round((1 - np[j] / pbt[j]) * 100), trueTaxPrev = Math.round((1 - np[j - 2] / pbt[j - 2]) * 100);
  // shifted fetch: the column for FY24 (j-2) shows FY23's rate, not its own
  if (pl.rows['Tax %'][j - 2] !== trueTaxPrev && pl.rows['Tax %'][j - 1] === trueTaxPrev && pl.rows['Tax %'][j + 1] === trueTax) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-6).join(' | '));
  console.log('Tax %', pl.rows['Tax %'].slice(-6).join(' | '));
  console.log('true', pl.rows['Profit before tax'].slice(-6).map((p, i) => Math.round((1 - pl.rows['Net Profit'].slice(-6)[i] / p) * 100)).join(' | '));
  console.log('Payout %', pl.rows['Dividend Payout %'].slice(-6).join(' | '));
  console.log('patched:', Object.keys(S._gamPatch.original).join(', ') || 'nothing');
}
