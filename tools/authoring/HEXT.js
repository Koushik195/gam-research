// Authoring source for the Hexaware Technologies initiating-coverage report (as of 30-Sep-2026; results basis Q2CY26 =
// Apr-Jun 2026). Part A (this file): chapters built on reported financials (Screener consolidated, patched by HEXT.patch.js:
// Net Profit attributable; pre-split EPS on Rs1 shares; cover market value on 61.0 cr shares). Part B (HEXT.research.js +
// part2-4b, shared HEXT.ctx.js / HEXT.mult.js) adds the research chapters. HEXT.val.js first syncs the derived multiples.
// Hexaware reports January-December: our exhibits relabel the engine's Dec14...Dec25 as CY14...CY25.
// Usage: node tools/authoring/HEXT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HEXT', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, neither re-derive the multiples nor rewrite the frozen 30-Sep text.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HEXT: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keep = SCR.periods.map(p => /^Dec 20(1[6-9]|2[0-5])$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'CY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; Net Profit attributable; EPS on Rs1 shares), GAM Research' };

function partA() {
  const X = require('./HEXT.ctx');
  const { A, n0, n1, b, ai, AL, fin, Y25, H1 } = X;
  const at = (k, y) => A[k][ai(y)], sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const ebitPct = y => (at('ebitda', y) - at('dep', y)) / at('sales', y) * 100;
  const S = fin('sales', 'CY16'), P = fin('pat', 'CY16'), E = fin('ebitdaMargin', 'CY16'), EPS = fin('eps', 'CY16');
  const cagr = (k, a, z) => (Math.pow(at(k, z) / at(k, a), 1 / (ai(z) - ai(a))) - 1) * 100;
  const yrs = ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'];
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Twelve years of steady compounding: revenue ~15% a year, but margins have drifted down',
    blocks: [
      { p: `Revenue grew from ₹${n0(at('sales', 'CY16'))} cr in CY16 to ₹${n0(at('sales', 'CY25'))} cr in CY25 (${n1(cagr('sales', 'CY16', 'CY25'))}% a year) and attributable profit from ₹${n0(at('pat', 'CY16'))} cr to ₹${n0(at('pat', 'CY25'))} cr (${n1(cagr('pat', 'CY16', 'CY25'))}%). In US dollars Hexaware went from US$1,256 m (CY23) to US$1,429 m (CY24, +13.8% incl. the Softcrylic acquisition) and US$1,537 m (CY25, +7.6%; +7.1% in constant currency). Growth has been unusually steady: profit fell only once in a decade (CY20, Covid, −3%). The weak spot is margin. EBITDA margin on Screener's basis slid from ~17% (CY14-15) to ${n1(at('ebitdaMargin', 'CY22'))}% in CY22 (wage inflation after Covid), recovered to ${n1(at('ebitdaMargin', 'CY24'))}% in CY24 and fell to ${n1(at('ebitdaMargin', 'CY25'))}% in CY25. EBIT after depreciation, the measure Hexaware now guides on, was ${n1(ebitPct('CY23'))}% in CY23, ${n1(ebitPct('CY24'))}% in CY24 and ${n1(ebitPct('CY25'))}% in CY25 (14.3% before one-offs), and ${n1(H1.ebitCr / H1.revenueCr * 100)}% in H1CY26.` },
      { pair: [
        { type: 'column', title: `Revenue: ₹${n0(at('sales', 'CY16'))} cr (CY16) to ₹${n0(at('sales', 'CY25'))} cr (CY25)`, unit: 'Revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates CY26-28E' },
        { type: 'column', title: 'Attributable profit: up every year except CY20', unit: 'Net profit, attributable (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates CY26-28E' },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: ~16-17% before CY22, 14-15% since', unit: 'EBITDA margin (%), Screener basis (before other income)', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: SRC.co + '; GAM estimates CY26-28E' },
        { type: 'column', title: 'EPS (₹, on today\'s ₹1 shares): ₹6.9 to ₹22.4 in nine years', unit: 'EPS (₹)', x: EPS.x, series: [{ name: 'EPS', values: EPS.v, fmt: 'n1' }], labels: 'all', source: SRC.co + ' (pre-2024 EPS halved for the May-2024 split); GAM estimates CY26-28E' },
      ] },
      { callout: `**Our view:** Hexaware is a dependable compounder rather than a fast grower: ${n1(cagr('pat', 'CY21', 'CY25'))}% a year profit growth in CY21-25 with ROE of 21-24% and no debt. But the margin has drifted down for a decade, CY25's reported profit (+${n1(A.patGrowth[b])}%) was flattered by a ₹${n0(Y25.oneOffs.earnoutWritebackCr)} cr earn-out write-back booked as other income, and H1CY26 EBIT (${n1(H1.ebitCr / H1.revenueCr * 100)}%) is below CY25's 14.3% normalised level. The story the market buys is AI-led share gains; the record shows steady 7-8% dollar growth.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: 'Asset-light and cash-rich: most of the cash goes out as dividends to a leveraged owner',
    blocks: [
      { p: `Hexaware needs little capital: capex was ₹${n0(sum('capex', 'CY21', 'CY25'))} cr over CY21-25 (~1% of revenue; offices are leased) against operating cash flow of ₹${n0(sum('cfo', 'CY21', 'CY25'))} cr. It paid ₹${n0(sum('dividendsPaid', 'CY21', 'CY25'))} cr in dividends (Screener cash flow), ~${Math.round(sum('dividendsPaid', 'CY21', 'CY25') / sum('cfo', 'CY21', 'CY25') * 100)}% of operating cash, and spent on acquisitions: Softcrylic (2024, ₹1,231 cr incl. an earn-out), SMC Squared and CyberSolve (2025, ₹1,334 cr incl. ₹619 cr of earn-outs at fair value; ₹745 cr paid in CY25). Cash and funds were ₹${n0(A.cashAndInvestments[b])} cr at Dec-25 and ₹1,660 cr at Jun-26 (US$176 m) after ₹518 cr of dividends and ₹279 cr of acquisition payments in H1CY26. Dividends have climbed: ₹8.75 a share for CY24, ₹11.50 for CY25 and a first CY26 interim of ₹8.50 (vs ₹5.75 a year earlier).` },
      { pair: [
        { type: 'column', title: 'Operating cash vs capex and dividends', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: yrs.map(y => at('cfo', y)), fmt: 'num' }, { name: 'Dividends paid', values: yrs.map(y => at('dividendsPaid', y)), fmt: 'num' }, { name: 'Capex', values: yrs.map(y => at('capex', y)), fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'line', title: 'ROCE ~27-30%: high, but diluted by acquisition goodwill', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...yrs, 'Five years'], rows: [
        ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), n0(sum('cfo', 'CY21', 'CY25'))],
        ['Capex', ...yrs.map(y => n0(at('capex', y))), n0(sum('capex', 'CY21', 'CY25'))],
        ['Dividends paid', ...yrs.map(y => n0(at('dividendsPaid', y))), n0(sum('dividendsPaid', 'CY21', 'CY25'))],
        { hl: true, cells: ['**Dividends as % of cash from operations**', ...yrs.map(y => `**${Math.round(at('dividendsPaid', y) / at('cfo', y) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'CY21', 'CY25') / sum('cfo', 'CY21', 'CY25') * 100)}%**`] },
        ['Cash and investments at year-end', ...yrs.map(y => n0(at('cashAndInvestments', y))), ''],
      ], source: 'Screener.in cash flow and balance sheet (consolidated). Acquisition payments (Softcrylic 2024; SMC Squared and CyberSolve 2025: ₹745 cr) are not in the capex line.' } },
      { callout: '**The capital question:** the owner matters here. Carlyle\'s CA Magnum holds 74.3% and has pledged all of it against a ~US$1.26 bn loan (Nov-2025), so dividends service debt one level up. That is good for minority holders as long as it lasts (a ~3% yield at today\'s price), but it also means Hexaware will not hoard cash for large deals, and the stake will be sold down over time: an overhang on a stock with only ~26% free float.' },
    ],
  };
  return { financials, capital, at, sum, ebitPct };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./HEXT.val').syncMultiples();
  const pa = partA(), pb = require('./HEXT.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'HEXT.research.js')) ? require('./HEXT.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'HEXT', listing: 'NSE: HEXT · BSE: 544362', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — IT Services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
