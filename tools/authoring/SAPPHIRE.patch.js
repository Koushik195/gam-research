// SAPPHIRE: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1. Net Profit on the attributable basis. Screener's consolidated "Net Profit" is before non-controlling interests (the
//    25.26% of Gamma Island Food, Maldives), while "EPS in Rs" is after them. Minorities are tiny (FY25 -Rs2.5 cr, FY26
//    +Rs0.01 cr) but the engine infers shares as FY26 Net Profit / EPS, so the annual row is put on Screener's own
//    "Profit for EPS" schedule (DEVYANI / UPL precedent) and the quarters on Net Profit + Screener's "Minority share"
//    (keeps the decimals; only Sep-2024 and Dec-2024 change).
// 2. Base-year precision: Screener's rounded FY26 figures (-32 / -0.99) imply 32.3 cr shares. AR FY26: loss attributable
//    to owners Rs319.63 mn on 32,13,85,000 shares of Rs2 outstanding (equity capital Rs642.77 mn), so EPS -0.9945.
// 3. Screener's annual "Tax %" row arrives one column late in this fetch (FY23's -115%, the deferred-tax credit, sits
//    under Mar 2024): re-aligned as in NHPC.patch.js. FY26 = tax credit Rs5.31 cr on a pre-tax loss of Rs37.26 cr = 14%.
// The Sep-2026 quarter and balance-sheet columns are dropped by the as-of freeze.
const SHARES_MAR26 = 32.1385; // crore (AR FY26 consolidated balance sheet: equity share capital Rs642.77 mn, Rs2 face value)
const PAT_OWNERS_FY26 = -31.963; // Rs crore (AR FY26 consolidated P&L)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SAPPHIRE.patch.js: Net Profit after minorities; FY26 owners\' loss and EPS from the AR; Tax % re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], q = S.tables.quarters;
  const pfe = S.schedules?.['profit-loss']?.['Net Profit']?.['Profit for EPS'], qmi = S.schedules?.quarters?.['Net Profit']?.['Minority share'];
  if (!pfe || !qmi) throw new Error('SAPPHIRE patch: Profit for EPS / Minority share schedules missing');
  keep.original['profit-loss'] = pl.rows['Net Profit'].slice();
  pl.rows['Net Profit'] = pl.periods.map((p, i) => (p === 'TTM' ? pl.rows['Net Profit'][i] : typeof pfe[p] === 'number' ? pfe[p] : pl.rows['Net Profit'][i]));
  keep.original.quarters = q.rows['Net Profit'].slice();
  q.rows['Net Profit'] = q.periods.map((p, i) => Math.round((q.rows['Net Profit'][i] + (qmi[p] || 0)) * 100) / 100);
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('SAPPHIRE patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = PAT_OWNERS_FY26;
  pl.rows['EPS in Rs'][j] = PAT_OWNERS_FY26 / SHARES_MAR26;
  const tx = pl.rows['Tax %']; keep.original.tax = tx.slice();
  pl.rows['Tax %'] = tx.map((v, i) => (i < tx.length - 1 ? tx[i + 1] : v));
  pl.rows['Tax %'][j] = 14;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_MAR26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'SAPPHIRE', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) console.log(t, S.tables[t].periods.join(' | '), '\n', S.tables[t].rows['Net Profit'].join(' | '), '\n', S.tables[t].rows['EPS in Rs'].join(' | '));
  console.log('Tax %', S.tables['profit-loss'].rows['Tax %'].join(' | '));
}
