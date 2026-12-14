// NETWEB: one in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Post-QIP share count. Netweb allotted 25,05,219 new shares at ₹4,790 (₹1,200 cr) to qualified institutional buyers
// on or about 20-Aug-2026 (reported 21-Aug-2026), before our 30-Sep-2026 as-of date: paid-up capital went from
// 5,69,40,687 to 5,94,45,906 shares of ₹2 (₹11.39 cr → ₹11.89 cr; Business Today, 21-Aug-2026, from the exchange
// filing). The engine has no share-issue line (it fixes shares at FY26 profit ÷ EPS), so FY27E-FY29E EPS would be
// overstated by 4.4%. We therefore restate FY26 EPS to a pro forma ₹34.65 (Screener's ₹206 cr ÷ 5.9446 cr shares), as
// BHARATFORG.patch.js does for its Sep-2026 QIP; every forecast EPS and the target are then on the post-QIP count.
// Reported FY26 EPS was ₹36.15 (diluted ₹36.30). Net Profit is attributable already (standalone; no subsidiaries'
// minorities), and Screener's live share count (₹26,342 cr ÷ ₹4,431 = 5.945 cr) is the post-QIP count, so the cover
// market value needs no patch. The QIP cash itself is not on the engine's balance sheet (no share-issue line; the
// otherTreasury route would move it out of working capital in the Excel); its interest is in other income and the
// cross-checks show it separately (NETWEB.ctx.js).
const SHARES_PRE_QIP = 5.6940687, SHARES_POST_QIP = 5.9445906; // crore
const PAT_FY26 = 205.816; // ₹ cr, AR FY26 (₹2,058.16 mn)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY26 EPS pro forma on 5.9446 cr post-QIP shares (QIP allotted ~20-Aug-2026). Original below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('NETWEB patch: no Mar 2026 column');
  if (Math.abs(pl.rows['Net Profit'][j] - PAT_FY26) > 1) throw new Error(`NETWEB patch: FY26 Net Profit ${pl.rows['Net Profit'][j]} vs ${PAT_FY26}`);
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  // Net Profit stays at Screener's ₹206 cr (₹205.82 cr exact) so the Excel schedules tie; implied shares 5.945 cr
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_QIP * 100) / 100;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_PRE_QIP, SHARES_POST_QIP, PAT_FY26 };
