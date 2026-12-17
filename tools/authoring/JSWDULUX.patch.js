// JSWDULUX: two corrections to Screener's consolidated data, applied in memory by src/model.js on every build (a fresh
// Screener fetch cannot undo them; screener.json is never edited). Originals are kept under _gamPatch. Idempotent.
// 1) THE 1:10 SPLIT IS UNDONE, SO EVERY PER-SHARE FIGURE IS ON THE SHARES THAT TRADED ON 30-SEP-2026. The board approved the
//    sub-division of each Rs10 share into ten Re1 shares on 11-Aug-2026 (Reg. 30 disclosure, NSE/BSE, 11-Aug-2026), subject to a
//    postal ballot; the record/ex-date falls after our as-of date. Screener (fetched 17-Nov-2026) has restated EPS,
//    prices, moving averages and book value for the split (FY26 EPS Rs43.34; weekly close Rs302 on 1-Oct-2026), but the exact NSE
//    close on 30-Sep-2026 that the engine appends is the pre-split Rs3,079 on 4,55,40,314 shares (AR FY26 note 29). Mixing the two
//    would put every multiple out by 10x. We multiply EPS (annual, TTM, quarterly), the weekly price series and moving averages,
//    the TTM EPS and book-value chart series and the headline price, book value and 52-week range by 10, and divide traded volume
//    by 10. Market value, profit, P/E and EV/EBITDA are unchanged. FY26 EPS becomes Rs433.4 (AR FY26: Rs433.42, FV Rs10).
// 2) THE ISOLATED 'Mar 2009' COLUMN IS DROPPED. Screener carries one FY09 column and then nothing until FY16 (no FY10-FY15
//    columns), so the engine would read FY09 -> FY16 as one year of growth. History starts at FY16.
// Not changed: sales, EBITDA, the balance sheet, net profit (FY26 reported profit includes Rs1,845.9 cr of exceptional items,
// mostly the Rs1,892.5 cr gain on the slump sale of the powder-coatings and research-centre businesses; the valuation uses EPS
// before one-offs, computed in JSWDULUX.ctx.js).
// Note for authoring: tools/authoring/valuation-blend.js (forwardSeries/forwardMedian) and asof-peers.js read the UNPATCHED
// screener.json (split-adjusted), so JSWDULUX.ctx.js builds JSW Dulux's own forward P/E and peer row from patchRaw() output.
// Usage (check only): node tools/authoring/JSWDULUX.patch.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWDULUX', 'screener.json');
const SPLIT = 10;               // 1 share of Rs10 -> 10 shares of Re1, record date after 30-Sep-2026
const SHARES_PRE = 4.5540314;   // crore shares on 30-Sep-2026 (AR FY26 note 29: 45,540,314)
const num = s => (s ? Number(String(s).replace(/[^0-9.\-]/g, '')) : null);

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: '1:10 split (record date after 30-Sep-2026) undone on every per-share series; isolated Mar 2009 column dropped. Originals below.', fetchedAt: S.fetchedAt, split: SPLIT, original: {}, droppedPeriods: [] };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], eps = T.rows['EPS in Rs'];
    keep.original[`${tab}.EPS`] = eps.slice();
    T.rows['EPS in Rs'] = eps.map(v => (typeof v === 'number' ? Math.round(v * SPLIT * 100) / 100 : v));
  }
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[tab]; const idx = T?.periods.indexOf('Mar 2009');
    if (idx == null || idx < 0) continue;
    keep.droppedPeriods.push(`${tab}: Mar 2009`);
    T.periods = T.periods.filter((_, i) => i !== idx);
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => i !== idx);
  }
  for (const sec of Object.values(S.schedules || {})) for (const par of Object.values(sec || {})) for (const item of Object.values(par || {}))
    if (item && typeof item === 'object' && 'Mar 2009' in item) delete item['Mar 2009'];
  const ch = S.charts || {}, mul = (arr, k) => (arr || []).map(([d, v]) => [d, typeof v === 'number' ? Math.round(v * k * 100) / 100 : v]);
  for (const k of ['Price', 'DMA50', 'DMA200']) if (ch.price?.[k]) ch.price[k] = mul(ch.price[k], SPLIT);
  if (ch.price?.Volume) ch.price.Volume = mul(ch.price.Volume, 1 / SPLIT);
  if (ch.pe?.EPS) ch.pe.EPS = mul(ch.pe.EPS, SPLIT);
  if (ch.pb?.['Book value']) ch.pb['Book value'] = mul(ch.pb['Book value'], SPLIT);
  const top = S.topRatios || {};
  keep.original.topRatios = { ...top };
  if (num(top['Current Price'])) top['Current Price'] = `₹ ${Math.round(num(top['Current Price']) * SPLIT * 100) / 100}`;
  if (num(top['Book Value'])) top['Book Value'] = `₹ ${Math.round(num(top['Book Value']) * SPLIT * 100) / 100}`;
  if (num(top['Face Value'])) top['Face Value'] = '₹ 10.00';
  const hl = String(top['High / Low'] || '').replace(/[₹,\s]/g, '').split('/').map(Number);
  if (hl.length === 2 && hl.every(Number.isFinite)) top['High / Low'] = `₹ ${hl[0] * SPLIT} / ${hl[1] * SPLIT}`;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SPLIT, SHARES_PRE };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log('annual periods', pl.periods.join(', '), '| dropped', S._gamPatch.droppedPeriods.join('; '));
  for (const p of ['Mar 2024', 'Mar 2025', 'Mar 2026']) {
    const i = pl.periods.indexOf(p), np = pl.rows['Net Profit'][i], eps = pl.rows['EPS in Rs'][i];
    console.log(`${p} | Net Profit ${np} | EPS ${eps} | implied shares ${(np / eps).toFixed(3)} cr (actual ${SHARES_PRE.toFixed(3)})`);
  }
  const q = S.tables.quarters, j = q.periods.indexOf('Jun 2026');
  console.log(`Q1FY27 | Net Profit ${q.rows['Net Profit'][j]} | EPS ${q.rows['EPS in Rs'][j]} | implied shares ${(q.rows['Net Profit'][j] / q.rows['EPS in Rs'][j]).toFixed(2)} cr`);
  const px = S.charts.price.Price.filter(([d]) => d <= '2026-09-30').at(-1);
  console.log(`Last weekly close to 30-Sep (pre-split) ${px[0]} Rs${px[1]} | headline ${S.topRatios['Current Price']} / mcap ${S.topRatios['Market Cap']}`);
}
