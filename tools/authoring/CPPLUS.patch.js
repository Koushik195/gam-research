// CPPLUS (Aditya Infotech): in-memory fix applied by src/model.js on every build (patchRaw); idempotent.
// Post-QIP share count (BHARATFORG.patch.js precedent). Aditya Infotech allotted 43,26,507 new shares at Rs3,467 in a
// Rs1,500 cr QIP that closed on 25-Sep-2026 (NSE filing, 25-Sep-2026), before our 30-Sep-2026 as-of date: shares went from
// 11,83,00,435 to 12,26,26,942. The engine has no share-issue line (it fixes shares at FY26 profit / FY26 EPS = 11.78 cr), so
// FY27E-FY29E EPS would be overstated by ~4%. We restate FY26 EPS to a pro forma Rs30.01 (Rs368 cr / 12.2627 cr); every
// forecast EPS and the target are then on the post-QIP count. Reported FY26 EPS was Rs31.24 (statement note in the report).
// No profit patch is needed: all subsidiaries (AIL Dixon, Shenzhen CP Plus, Aditya Infotech Taiwan) are 100% owned, so
// Screener's Net Profit equals profit to owners. The QIP cash itself is not in the FY26 balance sheet: its interest is in
// assumptions.json otherIncome (engine gap; the DCF and EV cross-checks exclude it, see the report).
const SHARES_POST_QIP = 12.2626942; // crore

// Exact close for the Q2FY27 results-update date, 6-Nov-2026 (Screener's stored series is weekly). Source: Screener daily chart
// API (api/company/1285570/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date, so the
// 30-Sep-2026 initiation build is unaffected (ABB.patch.js precedent).
const EXTRA_CLOSES = [['2026-11-06', 4131.4]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const pl = S.tables?.['profit-loss']; if (!pl) return S;
  const j = pl.periods.indexOf('Mar 2026');
  const keep = { note: 'FY26 EPS pro forma on 12.26 cr post-QIP shares (QIP allotted 25-Sep-2026). Original below.', fetchedAt: S.fetchedAt, original: {} };
  if (j >= 0) {
    keep.original.eps = pl.rows['EPS in Rs'].slice();
    pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_POST_QIP * 100) / 100;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_QIP };
