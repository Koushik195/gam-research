// APLLTD (Alembic Pharmaceuticals): two corrections to Screener's consolidated data, applied in memory by src/model.js on
// every build: (1) the Tax % / Dividend Payout % re-alignment (code below) and (2) NET PROFIT ON THE ATTRIBUTABLE BASIS. Screener's "Net Profit" row is profit for the year BEFORE minorities
// (FY26 Rs670.83 cr), while "EPS in Rs" (Rs34.33) is on profit attributable to owners (Rs674.77 cr: the non-controlling
// interests in loss-making subsidiaries absorbed Rs3.94 cr of losses; AR FY26 consolidated P&L items XI-XIII and note 28(1),
// 19,65,63,124 shares). The engine infers shares as Net Profit / EPS, which gives 19.54 cr instead of the real 19.656 cr.
// We replace the annual and quarterly rows with Screener's own "Profit for EPS" schedule, as ALKEM.patch.js does.
// Not changed: EPS, sales, EBITDA, the balance sheet; the TTM column (the as-of freeze recomputes it from the four quarters
// released by 30-Sep-2026). forwardMedian reads only "EPS in Rs", which this patch does not touch.
// Originals are kept under _gamPatch. Idempotent. Usage: node tools/authoring/APLLTD.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'APLLTD', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS" (attributable to owners). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`APLLTD patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value under Mar 2026
  // is FY25's 18% / 37%; FY26's 3% / 35% sits under TTM; check: FY25 tax (707-582)/707 = 17.7%, FY26 DPS 12 / EPS 34.33 =
  // 35%). Re-align them, as NHPC.patch.js does.
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2022', 'Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p);
    console.log(p, 'NP', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'shares (cr)', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'tax %', pl.rows['Tax %'][i], 'payout %', pl.rows['Dividend Payout %'][i]);
  }
}
