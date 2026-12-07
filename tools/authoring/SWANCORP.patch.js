// SWANCORP: put Screener's "Net Profit" on the attributable basis (profit after minorities).
// Why: Screener's consolidated "Net Profit" row is profit BEFORE minorities (FY25 Rs874 cr) while "EPS in Rs"
// is AFTER minorities (Rs24.10). The engine infers shares as Net Profit / EPS, which gives ~36 cr shares in
// FY25 instead of the real 31.35 cr. Swan's minorities are large: 45% of Veritas (India), ~10% of Swan
// Defence and Heavy Industries, 37% of Swan LNG and 1% of Hazel Infra belong to other shareholders
// (FY24 Rs285 cr and FY25 Rs119 cr of profit). We replace the row with Screener's own "Profit for EPS"
// schedule (profit attributable to owners), as GODREJIND.patch.js, TATACHEM.patch.js and UPL.patch.js do.
// The original row is kept under _gamPatch. Applied in memory by src/model.js on every build.
// Check: node tools/authoring/SWANCORP.patch.js  (prints implied shares before and after)
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'SWANCORP', 'screener.json');

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (attributable to owners, after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`SWANCORP patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // FY16: Screener rounds profit to Rs0 cr while EPS is Rs-0.01; a zero profit breaks ratio formulas in the
  // Excel model (free cash flow / net profit). Use EPS x shares (equity capital at Re1 face value) instead.
  const PL = S.tables['profit-loss'], BS = S.tables['balance-sheet'];
  PL.periods.forEach((p, i) => { const j = BS.periods.indexOf(p), eps = PL.rows['EPS in Rs'][i];
    if (PL.rows['Net Profit'][i] === 0 && eps && j >= 0) PL.rows['Net Profit'][i] = Math.round(eps * BS.rows['Equity Capital'][j] * 100) / 100; });
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = JSON.parse(fs.readFileSync(F, 'utf8'));
  const pl = S.tables['profit-loss'];
  const imp = y => { const i = pl.periods.indexOf(y); return (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2); };
  const before = ['Mar 2024', 'Mar 2025', 'Mar 2026'].map(imp);
  patchRaw(S);
  console.log(`implied shares FY24/25/26: before ${before.join('/')} cr, after ${['Mar 2024', 'Mar 2025', 'Mar 2026'].map(imp).join('/')} cr (actual 31.35 cr from Feb-2024; 26.39 cr before)`);
}
