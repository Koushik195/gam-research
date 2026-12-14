// CYIENT (Cyient): in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Attributable profit. Screener's "Net Profit" is before minority interests (FY26 Rs463 cr: Cyient owns 52.12% of the
//    listed Cyient DLM and 51% of Cyient Solutions & Systems; Kinetic Technologies is 74% owned from Apr-2026), while "EPS
//    in Rs" is after them (Rs38.51). We put Net Profit on Screener's own "Profit for EPS" basis (FY26 Rs428 cr; AR FY26:
//    profit attributable to owners Rs427.9 cr), as BHARATFORG.patch.js and UPL.patch.js do.
// 2) Post-buyback share count. Cyient bought back 64,00,000 shares at Rs1,125 (Rs720 cr, tender offer; board approval
//    Apr-2026, completed Jul-2026), so shares in issue fell from 11,11,26,188 (31-Mar-2026, AR FY26 note 30) to about
//    10,47,26,188 before our 30-Sep-2026 as-of date (Choice 24-Jul-2026: 104.7 mn; PL 26-Aug-2026: 104.75 mn). The engine
//    fixes shares at FY26 profit / EPS and has no buyback line, so FY27E-FY29E EPS would be understated by 5.8%. We restate
//    FY26 EPS to a pro forma Rs40.87 (Rs428 cr / 10.4726 cr); every forecast EPS and the target are then per post-buyback
//    share. The 6.5 lakh shares held by the employee trust are counted (0.6%, conservative). Reported FY26 EPS was Rs38.51
//    (Rs38.78 basic in the AR on 11.03 cr weighted shares). The house forward-P/E history reads Screener's unpatched EPS.
// 3) Cover market value: the same 10.4726 cr shares x Current Price (Screener's 10-Dec-2026 Market Cap is a later fact).
// Usage: node tools/authoring/CYIENT.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'CYIENT', 'screener.json');
const SHARES_POST_BB = 10.4726; // crore, after the Jul-2026 buyback

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CYIENT.patch.js: Net Profit = Screener "Profit for EPS" (after minorities); FY26 EPS pro forma on 10.4726 cr post-buyback shares; Market Cap = 10.4726 cr x Current Price. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CYIENT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_BB * 100) / 100;
  }
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_POST_BB * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_BB };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit (attributable)', pl.rows['Net Profit'][i], 'pre-minority', S._gamPatch.original['profit-loss'][i], 'EPS pro forma', pl.rows['EPS in Rs'][i], 'reported', S._gamPatch.original.eps[i]);
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
