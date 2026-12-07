// APARINDS (Apar Industries): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Post-QIP share count. Apar allotted 16,88,618 new shares at ₹14,805 (₹2,500 cr gross, ₹2,472 cr net) in a QIP that
// opened on 10-Aug-2026 and closed on 13-Aug-2026 (Share Issue Committee outcome, BSE 13-Aug-2026; CARE Ratings
// 9-Sep-2026), before our 30-Sep-2026 as-of date. Shares went from 4,01,74,235 (after 5,920 ESAR shares allotted on
// 28-May-2026; AR FY26 Board's report) to 4,18,62,853. The engine has no share-issue line for industrial companies (it
// fixes shares at FY26 profit ÷ EPS), so FY27E-FY29E EPS would be overstated by 4.2%. As in BHARATFORG.patch.js, we restate
// FY26 EPS to a pro forma ₹233.37 (₹976.93 cr ÷ 4.1863 cr); every forecast EPS and the target are then on the post-QIP
// count. Reported FY26 EPS was ₹243.21 (statement note). There are no minorities (Screener "Minority share" is nil), so
// Net Profit is left as reported. House forward-P/E history reads Screener's unpatched EPS, so the multiple history is
// unaffected. The QIP cash itself is NOT added to the base-year balance sheet (Excel reads raw screener.json, and a
// balance-sheet patch would make Excel's DCF disagree with the report); the report adds it to the DCF and EV/EBITDA
// cross-checks in text and lists it as an engine gap.
// Usage: applied automatically by src/model.js; `node tools/authoring/APARINDS.patch.js` prints the effect.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'APARINDS', 'screener.json');
const SHARES_PRE_QIP = 4.0174235; // crore, after the 28-May-2026 ESAR allotment
const QIP_SHARES = 0.1688618; // crore
const SHARES_POST_QIP = Math.round((SHARES_PRE_QIP + QIP_SHARES) * 1e6) / 1e6; // 4.186285 crore

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `FY26 EPS pro forma on ${SHARES_POST_QIP} cr post-QIP shares (Aug-2026 QIP). Original below.`, fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('APARINDS patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_QIP * 100) / 100;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_QIP, SHARES_PRE_QIP, QIP_SHARES };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log('FY26 net profit', pl.rows['Net Profit'][i], 'EPS pro forma', pl.rows['EPS in Rs'][i], 'reported', S._gamPatch.original.eps[i], 'shares', SHARES_POST_QIP);
}
