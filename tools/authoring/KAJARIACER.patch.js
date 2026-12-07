// KAJARIACER: two in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// 1) Attributable profit. Screener's consolidated "Net Profit" row is before minority interests (FY26 Rs487 cr) while
//    "EPS in Rs" is after them (Rs30.48). Minorities are small (FY26 Rs1.6 cr, FY25 Rs5.7 cr; AR FY26 consolidated P&L) but
//    we put Net Profit on Screener's own "Profit for EPS" basis (FY26 Rs485 cr = profit attributable to owners, Rs485.41 cr
//    in the AR), as UPL.patch.js and BHARATFORG.patch.js do.
// 2) Post-buyback share count. Kajaria bought back 21,50,000 shares at Rs1,380 (Rs296.70 cr) by tender offer; the offer ran
//    3-9 Jul-2026 and settled on 16-Jul-2026, before our 30-Sep-2026 as-of date: paid-up shares fell from 15,92,93,050 to
//    15,71,43,050 (post-buyback public announcement, 17-Jul-2026). The engine fixes shares at FY26 profit / EPS, so FY27E-
//    FY29E EPS would be understated by 1.4%. We restate FY26 EPS to a pro forma Rs30.86 (Rs485 cr / 15.7143 cr); forecast
//    EPS and the target are then on the post-buyback count. Reported FY26 EPS was Rs30.48 (statement note in the report).
//    The house forward-P/E history reads Screener's unpatched EPS, so the multiple history is unaffected.
const SHARES_POST_BUYBACK = 15.7143; // crore (post-buyback public announcement, 17-Jul-2026)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit = Screener "Profit for EPS"; FY26 EPS pro forma on 15.7143 cr post-buyback shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`KAJARIACER patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_BUYBACK * 100) / 100;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_BUYBACK };
