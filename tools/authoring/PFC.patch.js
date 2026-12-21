// Power Finance Corporation: in-memory switch to the STANDALONE Screener file, applied by src/model.js on every
// build (patchRaw). data/raw/PFC/screener.json stays consolidated (other reports read it as a peer and for the
// consolidated cross-checks); the model uses data/raw/PFC/research/screener-standalone.json, fetched with
// `node src/fetch-screener.js PFC --standalone --out <dir>` on 21-Dec-2026 and copied here (as GAIL.patch.js does).
// Why standalone: the street values PFC as standalone PFC on price to book plus the REC stake at market less a
// holding discount. Consolidated figures include 100% of REC with its 47.37% outside shareholders as minorities;
// the lender engine has one loan line and cannot value REC at market. On the standalone basis there are no
// minorities at all, and REC enters our SOTP only at PFC's 52.63%, so REC's outside shareholders are deducted
// once (they are simply never counted).
// Also fixed: Screener's yearly "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (the value
// under Mar 2026 is FY25's; FY26's sits under TTM): FY21 tax 1,763 / 10,207 = 17% shows under Mar 2022. Re-aligned,
// as in NHPC.patch.js. The Sep-2026 (Q2FY27) columns are frozen out by the engine's as-of rule.
// Usage: node tools/authoring/PFC.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const SA_FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PFC', 'research', 'screener-standalone.json');

function patchRaw(S) {
  if (S._gamPatch && S.basis === 'standalone') return S;
  const SA = JSON.parse(fs.readFileSync(SA_FILE, 'utf8'));
  if (SA.basis !== 'standalone') throw new Error('PFC patch: screener-standalone.json is not on the standalone basis');
  const keep = { note: 'PFC.patch.js: model on the STANDALONE Screener file (research/screener-standalone.json); consolidated screener.json kept for peers. Tax % and Dividend Payout % re-aligned one column (originals below).', consolidatedFetchedAt: S.fetchedAt, standaloneFetchedAt: SA.fetchedAt, original: {} };
  const pl = SA.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  SA._gamPatch = keep;
  return SA;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'PFC', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  console.log('basis', S.basis, '| FY26 revenue', pl.rows.Revenue[j], 'PAT', pl.rows['Net Profit'][j], 'EPS', pl.rows['EPS in Rs'][j], 'shares', (pl.rows['Net Profit'][j] / pl.rows['EPS in Rs'][j]).toFixed(2));
  console.log('Tax % FY22-FY26', pl.rows['Tax %'].slice(j - 4, j + 1).join(' / '), '| payout', pl.rows['Dividend Payout %'].slice(j - 4, j + 1).join(' / '));
}
