// HEXT (Hexaware Technologies): in-memory fixes applied by src/model.js on every build (patchRaw); idempotent.
// Never edit screener.json by hand.
// 1) Net Profit on the attributable basis: Screener's "Net Profit" is before minorities (CY25 Rs1,368 cr; NCI ~Rs1-2 cr a
//    year) while EPS is after them. Replaced by Screener's own "Profit for EPS" schedule (VBL / UPL precedent), annual and
//    quarterly. The Dec-2025 quarter is after the Rs111 cr Labour Codes charge (exceptional; Rs73 cr after tax).
// 2) Per-share basis: Hexaware split each Rs2 share into two Rs1 shares (record date 27-May-2024; AR CY25 note 16.7.2).
//    Screener restated CY24 onwards but not earlier years: CY23 EPS Rs33.22 = profit / ~30 cr Rs2 shares. EPS for CY14-CY23
//    and the Sep-2020, Dec-2023 and Mar-2024 quarters is halved to the Rs1 face value (CY23 Rs16.61; reported, restated in
//    the RHP: Rs16.39 basic on the weighted count). Screener's CY25 EPS (Rs22.41, ~61.1 cr shares) is kept rather than the
//    reported basic Rs22.51 (weighted 60.8 cr) so that the forecast share count matches the 30-Jun-2026 count (61.0 cr).
// 3) Cover market value on the 30-Jun-2026 share count: equity share capital Rs610 mn of Rs1 shares (Q2CY26 balance sheet;
//    609,342,863 at 31-Dec-2025, net of 1,673,129 treasury shares held by the ESOP trust, AR CY25 note 16.3) = 61.00 cr,
//    not Screener's live figure (Rs30,943 cr / Rs505 = 61.27 cr, which includes ESOP allotments after the as-of date).
//    The as-of freeze multiplies this count by the 30-Sep-2026 close (Rs494.10).
// 4) Price history from the relisting (19-Feb-2025) only. The old listing ended on 9-Nov-2020 (Baring delisting) and its
//    prices are on Rs2 shares, not restated by Screener (Rs465.5 on 1-Oct-2020 = ~Rs233 on Rs1 shares). Kept, the cover's
//    3-, 5- and 10-year returns would compound across a four-year private gap and a change of share basis (10y +10.1%, 5y
//    -9.6%, both meaningless). Those returns are left blank; HEXT.mult.js reads the unpatched file for the old-listing stat.
const SHARES_JUN26 = 61.0; // crore
const RELIST = '2025-02-19';
const HALVE_Q = ['Sep 2020', 'Dec 2023', 'Mar 2024'];
const r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HEXT.patch.js: Net Profit -> Profit for EPS; pre-split EPS halved to the Rs1 face value; market cap on 61.00 cr shares; prices from the 2025 relisting. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  // 1) attributable net profit
  keep.original.netProfit = {};
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`HEXT patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original.netProfit[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // 2) EPS before the May-2024 split, restated to Rs1 shares
  const PL = S.tables['profit-loss'], Q = S.tables.quarters;
  keep.original.eps = { annual: PL.rows['EPS in Rs'].slice(), quarters: Q.rows['EPS in Rs'].slice() };
  PL.periods.forEach((p, i) => { const y = +String(p).slice(-4); if (/^Dec \d{4}$/.test(p) && y <= 2023 && typeof PL.rows['EPS in Rs'][i] === 'number') PL.rows['EPS in Rs'][i] = r2(PL.rows['EPS in Rs'][i] / 2); });
  Q.periods.forEach((p, i) => { if (HALVE_Q.includes(p) && typeof Q.rows['EPS in Rs'][i] === 'number') Q.rows['EPS in Rs'][i] = r2(Q.rows['EPS in Rs'][i] / 2); });
  // 4) price history from the relisting only
  const PC = S.charts?.price;
  if (PC) { keep.original.pricePointsBeforeRelisting = (PC.Price || []).filter(([d]) => d < RELIST).length; for (const k of Object.keys(PC)) if (Array.isArray(PC[k])) PC[k] = PC[k].filter(([d]) => d >= RELIST); }
  // 3) cover market value on the as-of share count
  const cp = Number(String(S.topRatios?.['Current Price'] || '').replace(/[^0-9.]/g, ''));
  if (cp > 0) { keep.original.marketCap = S.topRatios['Market Cap']; S.topRatios['Market Cap'] = `₹ ${Math.round(SHARES_JUN26 * cp)} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_JUN26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'HEXT', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) { const T = S.tables[t]; console.log(t, T.periods.slice(-7).join(' | ')); for (const k of ['Sales', 'Net Profit', 'EPS in Rs']) console.log('  ', k, T.rows[k].slice(-7).join(' | ')); }
  const pl = S.tables['profit-loss'];
  console.log('EPS all years', pl.periods.map((p, i) => `${p}:${pl.rows['EPS in Rs'][i]}`).join(' '));
  const i = pl.periods.indexOf('Dec 2025');
  console.log('CY25 implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(2), '(61.00 cr at 30-Jun-2026); market cap', S.topRatios['Market Cap']);
}
