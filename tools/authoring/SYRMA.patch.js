// SYRMA (Syrma SGS Technology): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Why: Screener's consolidated "Net Profit" row is profit BEFORE non-controlling interests (FY26 Rs346 cr) while "EPS in Rs"
// is AFTER them (Rs16.48). Syrma's minorities are material and rising: Syrma Johari Medtech (51% owned), Elcome Integrated
// Systems (60% from 16-Dec-2025; remaining 40% to be bought in three milestone tranches), Shinhyup Syrma Circuits (PCB JV,
// 75%), SGS Solutions GmbH (66%), and from FY27 the Elemaster (60%) and Kaga (60%) JVs (AR FY26 subsidiaries list and note 54).
// Minorities took Rs28 cr of FY26 profit and Rs6 cr in Q1FY27 (Screener schedules). The engine infers shares as Net Profit /
// EPS, which would give 21.0 cr shares instead of 19.28 cr, so we replace the row with Screener's own "Profit for EPS"
// schedule (profit attributable to owners; FY26 Rs318 cr). Originals kept under _gamPatch.
// Share count: the Rs1,000 cr QIP (1,43,06,151 shares at Rs699, allotted 12-Aug-2025) is already inside FY26; implied FY26
// shares 318 / 16.48 = 19.30 cr vs 19.28 cr outstanding at Mar-2026 (AR FY26 directors' report; PL 30-Jul-2026: 192.83 mn):
// 0.1% apart (Screener rounds Profit for EPS to whole crores), so no share-count patch.
// Forecasts carry minorities inside the tax line (assumptions.json taxRate; the engine has no minority line).
const fs = require('fs');
const path = require('path');

// Q2FY27 results update: Rs1,512.00 is the 2-Nov-2026 close from Screener's daily series (api/company/1275268/chart/
// ?q=Price&days=90, fetched 22-Dec-2026); the stored series is weekly (30-Oct then 8-Nov). src/model.js drops points after
// the as-of date, so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-11-02', 1512.0]];
function addCloses(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SYRMA patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'SYRMA', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  pl.periods.forEach((p, i) => { if (/^Mar/.test(p)) console.log(p, 'Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)); });
}
