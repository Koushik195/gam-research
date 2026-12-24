// ICICILIFE (ICICI Prudential Life Insurance; renamed ICICI Life Insurance): in-memory fixes to Screener's standalone data
// (SBILIFE.patch.js / NHPC.patch.js pattern). Applied by src/model.js on every build; screener.json itself is never edited.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late: FY26's tax of -3% (deferred-tax credit in
//    Q4FY26: profit Rs1,600 cr on profit before tax Rs1,554 cr) sits under TTM and FY25's 25% (Rs398 cr on Rs1,587 cr) under
//    Mar 2026. Both rows are shifted one column left.
// 2. The app symbol is ICICILIFE (Screener's new name), but the NSE close file for 30-Sep-2026 carries the trading symbol
//    ICICIPRULI (the symbol changed later). src/model.js looks the close up by app symbol and finds none, so the report would
//    use Screener's weekly price of 25-Sep-2026 (Rs463). We add the exact NSE close of 30-Sep-2026 (Rs443.80, ICICIPRULI,
//    data/market/closes/2026-09-30.json, NSE bhavcopy) to the price series.
// 3. Display name set to the name in use on 30-Sep-2026 (Screener carries the later one).
// 4. FY16 depreciation Rs45.5 cr (FY2016 annual report, Schedule 10) moved out of expenses; Screener shows 0.
// Nothing else is changed: standalone basis, as the company reports EV and the brokers forecast (subsidiaries are small: Screener
// consolidated FY26 profit Rs1,608 cr against standalone Rs1,600 cr; copy in research/screener-consolidated.json); Net Profit / EPS gives 144.93 crore shares
// (144.9 crore at Mar-26; 145.08 crore by Jul-2026 per PL Capital). Check: node tools/authoring/ICICILIFE.patch.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const F = path.join(ROOT, 'data', 'raw', 'ICICILIFE', 'screener.json');
const ASOF = '2026-09-30', NSE_SYM = 'ICICIPRULI';

// 5. Q2FY27 results update (14-Oct-2026): Screener's stored series is weekly (9-Oct, then 16-Oct), so we add the daily closes
//    around the results from Screener's daily series (api/company/1273517/chart, days=365, fetched 22-Dec-2026): 13-Oct
//    Rs447.00 (results and call that afternoon), 14-Oct Rs445.00. Only matters for as-of dates after 30-Sep; the initiation is untouched.
const DAILY = [['2026-10-13', 447.0], ['2026-10-14', 445.0]];
function addDaily(S) {
  const P = S.charts && S.charts.price && S.charts.price.Price; if (!Array.isArray(P)) return;
  for (const [d, c] of DAILY) if (!P.some(([x]) => x === d)) { const i = P.findIndex(([x]) => x > d); if (i < 0) P.push([d, c]); else P.splice(i, 0, [d, c]); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ICICILIFE.patch.js: Tax % and Dividend Payout % re-aligned one column left (Screener lag); 30-Sep-2026 NSE close added (symbol ICICIPRULI).', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; if (!r) continue;
    keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  let close = null;
  try { close = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes[NSE_SYM]; } catch (e) { close = null; }
  const px = S.charts && S.charts.price && S.charts.price.Price;
  if (Number.isFinite(close) && Array.isArray(px) && !px.some(([d]) => d === ASOF)) {
    const i = px.findIndex(([d]) => d > ASOF);
    if (i < 0) px.push([ASOF, close]); else px.splice(i, 0, [ASOF, close]);
    keep.close = [ASOF, close];
  }
  // 4. FY16 depreciation: Screener leaves it at 0 (no split of other income, interest or depreciation that year, so PBT =
  //    operating profit). FY2016 annual report, Schedule 10 (fixed assets), depreciation for the period Rs455,396 thousand
  //    (FY15 Rs396,133 thousand = Screener's 40, so same basis). Moved out of expenses; PBT unchanged.
  const iy = pl.periods.indexOf('Mar 2016'), dep = pl.rows['Depreciation'];
  if (iy >= 0 && dep && !dep[iy]) {
    keep.original.fy16 = { dep: dep[iy], exp: pl.rows['Expenses'][iy], op: pl.rows['Operating Profit'][iy] };
    dep[iy] = 45.5; pl.rows['Expenses'][iy] = Math.round((pl.rows['Expenses'][iy] - 45.5) * 10) / 10; pl.rows['Operating Profit'][iy] = Math.round((pl.rows['Operating Profit'][iy] + 45.5) * 10) / 10;
    if (pl.rows['OPM %']) pl.rows['OPM %'][iy] = Math.round(pl.rows['Operating Profit'][iy] / pl.rows['Sales'][iy] * 1000) / 10;
  }
  // 3. Screener shows the later name; on 30-Sep-2026 the listed name was still ICICI Prudential Life Insurance Company Ltd.
  if (S.name && S.name !== 'ICICI Prudential Life Insurance Company Ltd') { keep.originalName = S.name; S.name = 'ICICI Prudential Life Insurance Company Ltd'; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8'))), pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | ')); console.log('Tax %', pl.rows['Tax %'].join(' | ')); console.log('Payout %', pl.rows['Dividend Payout %'].join(' | '));
  const i = pl.periods.indexOf('Mar 2026'); console.log('FY26 implied shares', (pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3));
  console.log('price around as-of', JSON.stringify(S.charts.price.Price.filter(([d]) => d >= '2026-09-20' && d <= '2026-10-05')));
}
