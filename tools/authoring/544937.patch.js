// 544937 (National Stock Exchange of India; BSE-only listing since 24-Sep-2026): in-memory fix applied by src/model.js on every
// build (patchRaw); idempotent. Never edit screener.json.
// Screener's quarterly table for NSE has Jun 2025, Sep 2025, Mar 2026, Jun 2026 and Sep 2026, but no Dec 2025 quarter (NSE was
// unlisted then). Without it the as-of TTM (four quarters to Jun-2026) would add up non-contiguous quarters. We insert Q3FY26
// (Dec 2025) as FY26 (Screener annual, = RHP restated consolidated FY26) less the three FY26 quarters Screener shows. Derived,
// not reported: flagged in the report. The Sep 2026 quarter (Q2FY27, published after 30-Sep-2026) is removed by the as-of
// freeze, not here. Annual statements are not touched. Price: Screener's daily BSE series already has the 30-Sep-2026 close
// (Rs1,763.05); NSE has no NSE listing, so data/market/closes has no entry for it.
const DEC = 'Dec 2025';
function patchRaw(S) {
  const Q = S.tables?.quarters, P = S.tables?.['profit-loss'];
  if (!Q || !P || Q.periods.includes(DEC)) return S;
  const iFy = P.periods.indexOf('Mar 2026'), at = Q.periods.indexOf('Mar 2026');
  if (iFy < 0 || at < 0) return S;
  const fy = k => P.rows[k]?.[iFy];
  const q = k => ['Jun 2025', 'Sep 2025', 'Mar 2026'].reduce((s, p) => s + (Q.rows[k]?.[Q.periods.indexOf(p)] || 0), 0);
  const d = k => Math.round((fy(k) - q(k)) * 100) / 100;
  const sales = d('Sales'), exp = d('Expenses'), op = sales - exp, oi = d('Other Income'), dep = d('Depreciation'), int = d('Interest');
  const pbt = d('Profit before tax'), np = d('Net Profit'), eps = d('EPS in Rs');
  const val = { Sales: sales, 'YoY Sales growth': null, Expenses: exp, 'Operating Profit': op, 'OPM %': Math.round(op / sales * 100), 'Other Income': oi,
    Interest: int, Depreciation: dep, 'Profit before tax': pbt, 'Tax %': Math.round((pbt - np) / pbt * 100), 'Net Profit': np, 'EPS in Rs': eps, 'Raw PDF': null };
  Q.periods.splice(at, 0, DEC);
  for (const k of Object.keys(Q.rows)) Q.rows[k].splice(at, 0, k in val ? val[k] : null);
  S._gamPatch = { note: 'Inserted Q3FY26 (Dec 2025) = FY26 less Screener\'s Jun-25, Sep-25 and Mar-26 quarters (derived; NSE was unlisted then).', src: 'https://www.screener.in/company/544937/consolidated/' };
  return S;
}
module.exports = { patchRaw, DEC };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', '544937', 'screener.json'), 'utf8')));
  const Q = S.tables.quarters; console.log(Q.periods); for (const [k, v] of Object.entries(Q.rows)) console.log(k, JSON.stringify(v));
}
