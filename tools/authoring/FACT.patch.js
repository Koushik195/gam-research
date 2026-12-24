// FACT: in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Basis: STANDALONE (node src/fetch-screener.js FACT --standalone). FACT stopped consolidating its only joint
// venture, FACT-RCF Building Products (FRBL), from FY26 after NCLT approved FRBL's resolution plan on 26-Sep-2025
// (Note 5 to the Q1FY27 results; Board's report FY26). Screener's consolidated page therefore stops at Dec-2025;
// the old consolidated copy is kept in data/raw/FACT/research/screener-consolidated.json.
// One fix: Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js, RCF.patch.js).
// Check: FY25 tax Rs12.51 cr on PBT Rs53.74 cr = 23% (Screener shows 23 under Mar 2026); FY24 Screener PAT 128 on
// PBT 42 = -206% (shown under Mar 2025); FY26 deferred tax Rs-0.31 cr on PBT Rs-39.91 cr ~ 1% (shown under TTM).
// Payout: FY23 dividend Re1 a share on EPS Rs9.47 = 11% (shown under Mar 2024); no dividend for FY26 (Board's report).
// No profit or share-count change: FACT has no minorities; 64.71 cr shares in issue (FY26 annual report).
// The Excel export reads raw screener.json and is not affected (the two rows are display-only history).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'FACT', 'screener.json');
// Q2FY27 results update: Rs793.95 is the 16-Nov-2026 close from Screener's daily series (api/company/1006/chart, days=90,
// fetched 22-Dec-2026); inserted so a model as of 16-Nov prices on that day (the weekly series has 13-Nov then 20-Nov).
// Points after an as-of are dropped by src/model.js as usual (3MINDIA.patch.js precedent).
const DAILY = [['2026-11-16', 793.95]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FACT.patch.js: Tax % and Dividend Payout % re-aligned by one column. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2025');
  if (j < 0) throw new Error('FACT patch: no Mar 2025 column');
  // Apply only when the misalignment is present (the Mar 2025 column should be FY25's ~23%, not FY24's -206%).
  if (pl.rows['Tax %'][j] < -100) {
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
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'Net Profit', 'EPS in Rs']) console.log(k, pl.rows[k].join(' | '));
}
