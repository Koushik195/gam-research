// NTPC: in-memory fix to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Attributable profit. Screener's "Net Profit" is before non-controlling interests (FY26 Rs27,546 cr; NCI Rs493 cr:
// THDC 25.5% UP government, BRBCL 26% Railways, PVUNL 26% JBVNL, RGPPL and the 10.99% public float of NTPC Green Energy),
// while "EPS in Rs" (Rs27.90) is after them. The engine fixes shares at FY26 profit / EPS and has no minority line, so
// without this patch it would count 987 cr shares instead of the 969.67 cr in issue (1.8% too many). We put Net Profit on
// Screener's own "Profit for EPS" basis (FY26 Rs27,053 cr = AR FY26 profit attributable to owners Rs27,052.52 cr), as
// CYIENT.patch.js, BHARATFORG.patch.js and UPL.patch.js do. Shares in issue are unchanged since FY19 (969.67 cr), so
// EPS and market value need no change. The house forward-P/E history reads Screener's unpatched EPS (already attributable).
// Usage: node tools/authoring/NTPC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'NTPC', 'screener.json');
const SHARES = 969.6667; // crore (9,69,66,66,134 shares of Rs10; AR FY26)

// Q2FY27 update (2-Nov-2026): Screener's stored price series is weekly (30-Oct, 8-Nov). The 2-Nov-2026 close of
// Rs323.00 is from Screener's daily series (api/company/2303/chart, days=365, fetched 22-Dec-2026); inserted so a
// model as of 2-Nov prices on that day (HDFCBANK.patch.js precedent). Points after an as-of are dropped by src/model.js.
const DAILY = [['2026-11-02', 323.0]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'NTPC.patch.js: Net Profit = Screener "Profit for EPS" (after non-controlling interests). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`NTPC patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log('FY26 Net Profit (attributable)', pl.rows['Net Profit'][i], 'pre-minority', S._gamPatch.original['profit-loss'][i], 'EPS', pl.rows['EPS in Rs'][i], 'implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2));
  console.log('Q1FY27 Net Profit (attributable)', q.rows['Net Profit'][j], 'pre-minority', S._gamPatch.original.quarters[j]);
}
