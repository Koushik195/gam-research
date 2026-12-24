// RATNAMANI: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Tax % and Dividend Payout % (annual) arrive one column late in this fetch (NHPC.patch.js / MAHSEAMLES.patch.js finding):
//    under Mar 2026 Screener shows 27% / 18%, which are FY25's; FY26's (24% / 15%) sit under TTM. Check: FY26 tax Rs172 cr on
//    PBT Rs706 cr = 24.4%; dividend Rs10 a share on EPS Rs68.85 = 14.5%. Both rows are moved one column back.
// 2) Attributable profit. Screener's consolidated "Net Profit" is BEFORE non-controlling interests; "EPS in Rs" is after them.
//    Minorities are now material: 49% of Ratnamani Finow Spooling Solutions (JV with Technoenergy AG; FY26 PAT Rs89.6 cr) and
//    25% of Ravi Technoforge (FY26 PAT Rs18.3 cr) (AR FY26, Board's report section 23). FY26: Net Profit Rs534 cr vs profit to
//    owners Rs483 cr; Q1FY27 Rs107 cr vs Rs82 cr (NCI Rs24.9 cr, MNCL 10-Aug-2026). The engine derives the share count from
//    FY26 profit / EPS, so Net Profit is put on Screener's "Profit for EPS" basis (UPL/JINDALSAW/WELCORP precedent): implied
//    shares 483 / 68.85 = 7.02 cr (7.009 cr in issue: equity capital Rs14.02 cr of Rs2 shares, after the 1:2 bonus of FY23;
//    Screener's per-share history is bonus-adjusted). Forecast minorities sit inside the tax line of assumptions.json.
// Usage: node tools/authoring/RATNAMANI.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'RATNAMANI.patch.js: annual Tax % and Dividend Payout % moved one column back; Net Profit = Screener "Profit for EPS" (after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const j = pl.periods.indexOf('Mar 2026'), pbt = pl.rows['Profit before tax'][j], np = pl.rows['Net Profit'][j];
  const trueTax = Math.round((pbt - np) / pbt * 100);
  if (pl.rows['Tax %'][j] !== trueTax && pl.rows['Tax %'][j + 1] === trueTax) {
    for (const k of ['Tax %', 'Dividend Payout %']) {
      const r = pl.rows[k]; keep.original[k] = r.slice();
      pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
    }
  }
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`RATNAMANI patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[`${tab} Net Profit`] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'RATNAMANI', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const p of ['Mar 2024', 'Mar 2025', 'Mar 2026']) { const i = pl.periods.indexOf(p); console.log(p, 'Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3), 'tax %', pl.rows['Tax %'][i], 'payout %', pl.rows['Dividend Payout %'][i]); }
  const q = S.tables.quarters; console.log('quarters NP', q.periods.slice(-5).join(','), q.rows['Net Profit'].slice(-5).join(','));
}
