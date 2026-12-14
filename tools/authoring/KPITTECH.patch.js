// KPITTECH (KPIT Technologies): in-memory fix to Screener's data, applied by src/model.js on every build (patchRaw). Idempotent;
// screener.json itself is never edited. Originals kept under S._gamPatch.
// (1) Net Profit: Screener shows profit before minorities. FY26 needs no fix (Rs637.37 cr total vs Rs637.34 cr attributable,
//     AR FY26), but Q1FY27 does: Rs116.41 cr total vs Rs117.18 cr attributable to shareholders (N-Dream's 10% minority took a
//     Rs0.77 cr share of loss; Q1FY27 investor update). Jun 2026 Net Profit is set to 117.
// (2) Cover market value on the shares in issue at the as-of date: 27,41,43,808 (AR FY26 note 19; no fresh allotment since -
//     ESOPs are met from the employee welfare trust, which held 19,16,589 shares at Mar-2026). Screener's 10-Dec-2026 Market
//     Cap / Current Price (Rs15,665 cr / Rs571 = 27.43 cr) is a later fact; the difference is under 0.1%.
// Usage: node tools/authoring/KPITTECH.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'KPITTECH', 'screener.json');
const SHARES_ASOF = 27.4144; // crore, issued
const NP_ATTRIB = { 'Jun 2026': 117 };

// (3) Drop the Mar-2018 stub column (JUBLINGREA.patch.js precedent): KPIT Technologies was incorporated
//     in 2018 (CIN ...2018PLC...) and received the demerged automotive business with effect from 1-Jan-2019 (AR FY26), so Screener's "Mar 2018 3m" column is zeros
//     (EPS -27 on a tiny loss) and would break growth formulas. FY19 (Jan-Mar 2019 only) stays, flagged in the notes.
const DROP = ['Mar 2018 3m', 'Mar 2018'];
function dropStub(S) {
  for (const t of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[t]; if (!T || !Array.isArray(T.periods)) continue;
    for (const d of DROP) { const i = T.periods.indexOf(d); if (i < 0) continue; T.periods.splice(i, 1); for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k]) && T.rows[k].length > i) T.rows[k].splice(i, 1); }
  }
  for (const sec of Object.values(S.schedules || {})) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {})) if (item && typeof item === 'object') for (const d of DROP) delete item[d];
}

function patchRaw(S) {
  dropStub(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'KPITTECH.patch.js: Market Cap set to 27.4144 cr issued shares (AR FY26) x Current Price; Jun 2026 Net Profit set to the Rs117 cr attributable to shareholders (Rs116 cr before minorities). Originals below.', fetchedAt: S.fetchedAt, netProfit: {} };
  const top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  const q = S.tables && S.tables.quarters;
  if (q && q.rows['Net Profit']) for (const [p, v] of Object.entries(NP_ATTRIB)) { const i = q.periods.indexOf(p); if (i >= 0) { keep.netProfit[p] = q.rows['Net Profit'][i]; q.rows['Net Profit'][i] = v; } }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 Net Profit', pl.rows['Net Profit'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied weighted shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4), '(issued 27.4144 cr)');
  console.log('Jun 2026 Net Profit', JSON.stringify(S._gamPatch.netProfit), '->', S.tables.quarters.rows['Net Profit'][S.tables.quarters.periods.indexOf('Jun 2026')]);
  console.log('Market Cap', S._gamPatch.marketCapOriginal, '->', S.topRatios['Market Cap']);
}
