// CRISIL: in-memory fixes to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent; screener.json is
// never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC / CAMS precedent): the value under
//    Dec 2025 is CY24's. Check, tax: CY24 PBT 926 / PAT 684 = 26.1% (Screener shows 26 under Dec 2025 and 24 under Dec 2024,
//    which is CY23's 24.2%); CY20 458 / 355 = 22.5% sits under Dec 2021. Payout: CY24 DPS Rs56 / EPS 93.54 = 59.9% sits under
//    Dec 2025. Moved one column left; the TTM column keeps its value.
// 2) CY25 payout set to the company figure: DPS Rs61 (interims 8 + 9 + 16, final 28; AR 2025 Directors' Report) / basic EPS
//    104.75 = 58.23%. Screener's shifted value (57) is a TTM figure.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CRISIL', 'screener.json');
const PAYOUT = { 'Dec 2025': 58.23 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CRISIL.patch.js: Tax % and Dividend Payout % moved one column left; CY25 payout set to 58.23% (DPS Rs61). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) keep.original[k] = pl.rows[k].slice();
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Dec 2025');
  if (j < 0 || t !== j + 1) throw new Error('CRISIL patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (r[0] != null && r[0] !== '') throw new Error(`CRISIL patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  pl.periods.forEach((p, i) => { if (PAYOUT[p] != null) pl.rows['Dividend Payout %'][i] = PAYOUT[p]; });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
}
