// SAMMAANCAP: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (blank under FY15, FY25's
//    values under FY26: FY26 would show a −9% payout and a "DPS" of ₹5.55). We shift them back one column (NHPC.patch.js)
//    so the values sit under their own years (FY24 tax 26% = ₹432 cr ÷
//    ₹1,646 cr; FY24 payout 9% = ₹2 ÷ ₹21.98).
// 2. Signs and the FY25 payout on the company's facts: tax as a share of a loss is shown positive (FY25 ₹−569 cr on
//    PBT ₹−2,376 cr = 24%; FY26 ₹−1,640 cr on ₹−8,784 cr = 19%: deferred-tax credits on the losses), and FY25's payout
//    is 0: no dividend was declared for FY25 or FY26 (Annual Reports FY25 and FY26); Screener's −9% is the FY24
//    dividend of ₹2 paid during FY25, divided by FY25's loss per share.
// 3. Shareholding: the fetch carries an 'Oct 2026' column (a filing after the as-of date: promoter 33.32% after the
//    Tranche I warrants converted). The as-of freeze only recognises quarter-end months, so we drop it (360ONE.patch.js).
// 4. Market cap: Screener's share count (Market Cap ÷ price, ~124.6 cr) includes shares issued after 30-Sep-2026. We reset
//    it to the 116.15 cr fully paid shares at Jun-2026 (BSE pattern; AR FY26) so the freeze rescales the right count.
// Not changed: Screener's FY26 EPS (₹−61.66) uses the 115.9 cr year-end shares (after the 31-Mar-2026 allotment of
// 33.0 cr shares to Avenir); the reported basic EPS was ₹−91.50 on the weighted average. The engine needs year-end
// shares for book per share, so Screener's figure is kept and the difference is explained in the report.
const FIX = { 'Mar 2025': { 'Tax %': 24, 'Dividend Payout %': 0 }, 'Mar 2026': { 'Tax %': 19, 'Dividend Payout %': 0 } };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'SAMMAANCAP.patch.js: Tax % and Dividend Payout % re-aligned and FY25-FY26 set to company facts; post-as-of shareholding dropped; market cap on Jun-26 shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], n = pl.periods.length;
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k];
    if (!r) continue;
    keep.original[k] = r.slice();
    if (r.length === n && r[0] == null) pl.rows[k] = r.map((v, i) => (i < n - 1 ? r[i + 1] : v));
    for (const [p, v] of Object.entries(FIX)) { const j = pl.periods.indexOf(p); if (j >= 0) pl.rows[k][j] = v[k]; }
  }
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) {
    const late = p => !/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) || p === 'Sep 2026' || +p.slice(-4) > 2026;
    const ok = SQ.periods.map(p => !late(p)); keep.original.shareholdingPeriods = SQ.periods.filter((_, i) => !ok[i]);
    SQ.periods = SQ.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]);
  }
  const top = S.topRatios || {}, num = v => Number(String(v).replace(/[^0-9.]/g, ''));
  if (top['Market Cap'] && top['Current Price']) { keep.original.marketCap = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(116.154 * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'SAMMAANCAP', 'screener.json'), 'utf8')));
  const T = S.tables['profit-loss'];
  console.log(T.periods.join(' | '));
  for (const k of ['Tax %', 'Dividend Payout %', 'EPS in Rs']) console.log(k, T.rows[k].join(' '));
}
