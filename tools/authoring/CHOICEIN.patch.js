// CHOICEIN (Choice International): in-memory corrections to Screener's consolidated data, applied by src/model.js on every build
// (a fresh Screener fetch cannot undo them). Originals are kept under _gamPatch. Idempotent. screener.json is never edited.
// 1) NET PROFIT ON THE ATTRIBUTABLE BASIS. Choice owns 90% of Choice Equity Broking and of Choice Consultancy Services (10% of each
//    was issued to their directors in FY26; AR FY26 consolidated note 45, Part A notes 1-2) and 51% of Fintoo Wealth. Screener's
//    "Net Profit" row is before minorities (FY26 Rs238 cr = the company's Rs237.89 cr), while "EPS in Rs" is on profit to owners
//    (FY26 "Profit for EPS" Rs218 cr). The engine infers shares as Net Profit / EPS, so Net Profit = Screener's own "Profit for EPS"
//    schedule (UPL / CONCORDBIO precedent), annual and quarterly. The minority share then sits inside the engine's "tax" line in
//    history, and assumptions.json taxRate carries tax plus minorities in the forecast (see _taxWhy there).
// 2) TAX % AND PAYOUT ROWS one column late (NHPC / ANGELONE precedent): the 26% under Mar 2026 is FY25's (Rs58.6 cr on Rs221.3 cr
//    = 26.5%, AR FY26 note 44); FY26's 25% (Rs78.5 cr on Rs316.4 cr = 24.8%) sits under TTM. Moved one column left. Payout is 0%
//    (no dividend since FY17; AR FY26 Board's report: entire profit retained).
// 3) SHARE BASIS = THE COUNT THAT TRADED ON 30-SEP-2026. Screener has since restated EPS, prices and book value for a later 1:1
//    bonus (its weekly close on 25-Sep-2026 is Rs375.5; implied 44.7 cr shares), but the exact NSE close the engine appends for
//    30-Sep-2026 is Rs726.25 on the 22.33 cr shares then in issue (22,27,76,500 at 31-Mar-2026 per AR FY26 Board's report, plus
//    ESOP allotments). Mixing the two would double every multiple. As CONCORDBIO.patch.js does, we multiply EPS (annual, TTM,
//    quarterly), the weekly price series and moving averages, the TTM-EPS and book-value chart series and the headline price,
//    book value and 52-week range by 2, and halve traded volume. Market value, profit, P/E and P/B are unchanged.
//    The bonus was proposed and approved after our as-of date; the report does not mention it.
// Note for authoring: valuation-blend.js (forwardSeries / forwardMedian) and asof-peers.js read the UNPATCHED screener.json
// (bonus-adjusted EPS with our pre-bonus forecasts), so CHOICEIN.ctx1.js builds the own forward P/E from patchRaw() output.
// Usage (check only): node tools/authoring/CHOICEIN.patch.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CHOICEIN', 'screener.json');
const BONUS = 2;
const SHARES_PRE = 22.2777; // crore shares at 31-Mar-2026 (AR FY26 Board's report, share capital table)
const num = s => (s ? Number(String(s).replace(/[^0-9.\-]/g, '')) : null);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'CHOICEIN.patch.js: Net Profit = Screener "Profit for EPS"; Tax %/payout re-aligned; per-share series on the share count of 30-Sep-2026. Originals below.', fetchedAt: S.fetchedAt, factor: BONUS, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`CHOICEIN patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'], eps = T.rows['EPS in Rs'];
    keep.original[`${tab}.Net Profit`] = row.slice(); keep.original[`${tab}.EPS`] = eps.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
    T.rows['EPS in Rs'] = eps.map(v => (typeof v === 'number' ? Math.round(v * BONUS * 100) / 100 : v));
  }
  const pl = S.tables['profit-loss'], j26 = pl.periods.indexOf('Mar 2026'), t = pl.periods.indexOf('TTM');
  if (j26 < 0 || t !== j26 + 1) throw new Error('CHOICEIN patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < t ? r[i + 1] : v));
  }
  pl.rows['Tax %'][j26] = 25; pl.rows['Dividend Payout %'][j26] = 0;
  const ch = S.charts || {}, mul = (arr, k) => (arr || []).map(([d, v]) => [d, typeof v === 'number' ? Math.round(v * k * 100) / 100 : v]);
  for (const k of ['Price', 'DMA50', 'DMA200']) if (ch.price?.[k]) ch.price[k] = mul(ch.price[k], BONUS);
  if (ch.price?.Volume) ch.price.Volume = mul(ch.price.Volume, 1 / BONUS);
  if (ch.pe?.EPS) ch.pe.EPS = mul(ch.pe.EPS, BONUS);
  if (ch.pb?.['Book value']) ch.pb['Book value'] = mul(ch.pb['Book value'], BONUS);
  const SQ = S.shareholding?.quarterly;
  if (SQ) { const keepIdx = SQ.periods.map(p => /^(Mar|Jun|Sep|Dec) \d{4}$/.test(p)); keep.original.shareholdingPeriods = SQ.periods.slice();
    SQ.periods = SQ.periods.filter((_, i) => keepIdx[i]); for (const r of Object.keys(SQ.rows)) SQ.rows[r] = SQ.rows[r].filter((_, i) => keepIdx[i]); }
  const top = S.topRatios || {};
  keep.original.topRatios = { ...top };
  if (num(top['Current Price'])) top['Current Price'] = `₹ ${Math.round(num(top['Current Price']) * BONUS * 100) / 100}`;
  if (num(top['Book Value'])) top['Book Value'] = `₹ ${Math.round(num(top['Book Value']) * BONUS * 100) / 100}`;
  const hl = String(top['High / Low'] || '').replace(/[₹,\s]/g, '').split('/').map(Number);
  if (hl.length === 2 && hl.every(Number.isFinite)) top['High / Low'] = `₹ ${hl[0] * BONUS} / ${hl[1] * BONUS}`;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, BONUS, SHARES_PRE };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], o = S._gamPatch.original;
  for (const p of ['Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p), np = pl.rows['Net Profit'][i], eps = pl.rows['EPS in Rs'][i];
    console.log(`${p} | Net Profit ${np} (was ${o['profit-loss.Net Profit'][i]}) | EPS ${eps} | implied shares ${(np / eps).toFixed(3)} cr | Tax % ${pl.rows['Tax %'][i]}`);
  }
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log(`Q1FY27 | Net Profit ${q.rows['Net Profit'][j]} | EPS ${q.rows['EPS in Rs'][j]} | implied ${(q.rows['Net Profit'][j] / q.rows['EPS in Rs'][j]).toFixed(2)} cr`);
  const px = S.charts.price.Price.filter(([d]) => d <= '2026-09-30').at(-1);
  console.log(`Last weekly close to 30-Sep (pre-bonus basis) ${px[0]} Rs${px[1]} | shares ${(num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price'])).toFixed(3)} cr`);
}
