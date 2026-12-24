// NLCINDIA: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 Rs3,769 cr; NCI Rs247 cr: UPRVUNL's
// 49% of NUPPL (Ghatampur) and TNPGCL's 11% of NTPL), while "EPS in Rs" (Rs25.40) is after them. The engine fixes shares at
// FY26 profit / EPS and has no minority line, so without this patch it would count 148.4 cr shares instead of the 138.66 cr
// in issue (7% too many). We put Net Profit on Screener's own "Profit for EPS" basis (FY26 Rs3,522 cr = AR FY26 profit
// attributable to owners Rs3,522.20 cr; Q1FY27 Rs484 cr = owners' share Rs484.27 cr, above PAT of Rs436 cr because NUPPL's
// minorities took a Rs48 cr loss), as NTPC.patch.js and NHPC.patch.js do. Shares in issue have been 138,66,36,609 since the
// 2019 buyback, so EPS and market value need no change. The house forward-P/E history reads Screener's unpatched EPS
// (already attributable). Screener's Sep-2026 columns (Q2FY27) are frozen out by the engine's as-of rule; never used.
// Usage: node tools/authoring/NLCINDIA.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NLCINDIA', 'screener.json');
const SHARES = 138.6637;
// Q2FY27 results update: Rs241.47 is the 5-Nov-2026 close from Screener's daily series (api/company/2251/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day (the weekly series has no 5-Nov point).
// Points after an as-of are dropped by src/model.js as usual (APOLLOHOSP.patch.js precedent).
const DAILY = [['2026-11-05', 241.47]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
} // crore (1,38,66,36,609 shares of Rs10; AR FY26)

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NLCINDIA.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NLCINDIA patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch: the value under Mar 2026
  // is FY25's (27% = Rs983.56 cr / Rs3,696.93 cr; payout 16%) and FY26's sits under TTM (3% = Rs105.94 cr / Rs3,875.12 cr;
  // payout 15% = DPS Rs3.85 / EPS Rs25.40). Re-align them one column left (as NHPC.patch.js); TTM keeps its own value.
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  for (const p of ['Mar 2022', 'Mar 2023', 'Mar 2024', 'Mar 2025', 'Mar 2026']) { const i = pl.periods.indexOf(p);
    console.log(p, 'NP (attrib)', pl.rows['Net Profit'][i], 'pre-minority', S._gamPatch.original['profit-loss'][i], 'EPS', pl.rows['EPS in Rs'][i], 'shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2)); }
  console.log('Q1FY27 Net Profit (attributable)', q.rows['Net Profit'][j], 'pre-minority', S._gamPatch.original.quarters[j], 'EPS', q.rows['EPS in Rs'][j]);
}
