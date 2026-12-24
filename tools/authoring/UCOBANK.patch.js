// UCOBANK (UCO Bank): in-memory fix to Screener's STANDALONE data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Basis: Screener's consolidated UCO page stopped at FY25 (stale; its only group entity is an associate, Paschim Banga
// Gramin Bank), so data/raw/UCOBANK/screener.json is the standalone fetch (--standalone, 22-Dec-2026); the consolidated
// copy is kept in research/screener-consolidated.json. The bank reports and brokers forecast standalone.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js / IOB.patch.js pattern):
//    the 36 under Mar 2026 is FY25's (1 − 2,445 ÷ 3,834 = 36.2%); FY26 = 1 − 2,768 ÷ 4,373 = 36.7% sits under TTM.
//    Re-aligned one column left; the TTM cell recomputed from its own PBT and profit. Payout FY24-FY26 = 20% after the
//    shift (FY26: 44 paise per share, "a dividend payout of approximately 20%", Q4FY26 call p2).
// Nothing else changes: statements, EPS and the share count (FY26 profit ÷ EPS = 1,252 cr vs 1,254.0 cr in issue).
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'UCOBANK.patch.js: Tax % and Dividend Payout % re-aligned one column left.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  const t = pl.periods.indexOf('TTM');
  if (t >= 0) { const pbt = pl.rows['Profit before tax'][t], np = pl.rows['Net Profit'][t]; pl.rows['Tax %'][t] = pbt > 0 ? Math.round((1 - np / pbt) * 100) : null; }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'UCOBANK', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Profit before tax', 'Net Profit', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' '));
}
