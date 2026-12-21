// INDIGO: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (FY26 shows 4%, which is
//    FY25's 335/7,593; FY25 shows FY24's -2%; the TTM column holds FY26's value; FY25's Rs10 dividend = 5.3% of EPS shows
//    under FY26): re-aligned as in NHPC.patch.js / PVRINOX.patch.js.
// 2. Shareholding: the as-of freeze keeps Screener's 'Sep 2026' column, filed in October 2026 (after the as-of date): dropped.
// No minority interests (Net Profit = Profit for EPS; FY26 implied shares 2,393.6 / 61.87 = 38.69 cr = shares in issue), no
// share issue other than ESOP allotments, so no profit or share-count patch is needed. The Sep-2026 quarter and balance-sheet
// columns are dropped by the as-of freeze (Q2FY27 results came out after 30-Sep-2026).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'INDIGO.patch.js: Tax % and Dividend Payout % re-aligned; post-as-of shareholding columns dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const r of ['Tax %', 'Dividend Payout %']) {
    const x = pl.rows[r]; if (!x) continue;
    keep.original[r] = x.slice();
    pl.rows[r] = x.map((v, i) => (i < x.length - 1 ? x[i + 1] : v));
  }
  for (const k of ['quarterly', 'yearly']) {
    const sh = S.shareholding?.[k]; if (!sh?.periods) continue;
    const cut = sh.periods.map((p, i) => (/^(Sep|Oct|Nov|Dec) 2026$|20(2[7-9]|[3-9]\d)$/.test(p) ? i : -1)).filter(i => i >= 0);
    if (!cut.length) continue;
    const ok = (_, i) => !cut.includes(i);
    sh.periods = sh.periods.filter(ok);
    for (const r of Object.keys(sh.rows)) sh.rows[r] = sh.rows[r].filter(ok);
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'INDIGO', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const r of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(r.padEnd(18), pl.rows[r].join(' | '));
  console.log(S.shareholding.quarterly.periods.join(' | '));
}
