// Authoring source for the TD Power Systems initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities; FY26 EPS on the
// post-allotment share count via TDPOWERSYS.patch.js). Part B (TDPOWERSYS.research.js + part2-6, shared TDPOWERSYS.ctx.js /
// ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TDPOWERSYS.js  (runs TDPOWERSYS.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TDPOWERSYS', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'TDPOWERSYS.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TDPOWERSYS: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./TDPOWERSYS.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js TDPOWERSYS, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const OT = MOD.forecast.assumptions.otherTreasury.base;
const nc = l => (A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - (A.borrowings[ix(l)] || 0);
const T = C.fy26, Q = C.q1fy27;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue 3.1x in five years and margins up from 12% to 18%; FY26 was the step-change year`,
  blocks: [
    { p: `Revenue went from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26, ${Math.round(cg('sales', 'FY21', 'FY26'))}% a year, with FY26 alone +${Math.round(A.salesGrowth[b])}% as US gas-engine and gas-turbine orders for data-centre power shipped. EBITDA margin (Screener basis, excluding other income) rose from ${Math.round(A.ebitdaMargin[ix('FY21')])}% in FY21-22 to ${A.ebitdaMargin[ix('FY24')].toFixed(1)}% in FY24 and ~18% in FY25-26, on scale and an export mix that went from 63% to 84% of revenue in one year (MNCL). Net profit grew from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr. Before FY20 the story was different: Screener shows losses in FY15-FY18, so the record since 2021 is a recovery that turned into a boom.` },
    { pair: [
      { type: 'column', title: 'Revenue: 3.1x from FY21 to FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: from 2-3% to 18% in a decade', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: from losses to ₹239 cr', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Gross margin: 33-36%, set by pass-through pricing', unit: 'Gross margin (%, company)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Gross margin', values: [33.4, 29.3, 33.2, 34.8, 35.6, 33.6], fmt: 'pct' }], labels: 'all', min: 20, max: 40, source: 'Q1FY27 presentation (historical P&L)' },
    ] },
    { callout: '**Our view:** the margin gain came from operating leverage, not pricing: gross margin has stayed in a 33-36% band (cost is ~two-thirds copper, steel and bought-in parts, passed through by price clauses), while fixed costs spread over 3x the revenue. That makes the next step narrower: management guides 18-19%, and we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: 'High returns, weak cash conversion: working capital eats most of the profit',
  blocks: [
    { p: `Return on equity rose from ${Math.round(A.roe[ix('FY22')])}% in FY22 to ${Math.round(A.roe[b])}% in FY26; ROCE (Screener) ${SCR.rows['ROCE %'].at(-1)}%. Capex rose to ₹${n0(A.capex[b])} cr in FY26 for the third plant at Tumkur (₹${n0(T.capexPpe)} cr of PP&E additions, MNCL), from ₹${n0(A.capex[ix('FY24')])}-${n0(A.capex[ix('FY25')])} cr in FY24-25. The issue is cash: over FY22-26 TD Power earned ₹${n0(sumR('pat', 'FY22', 'FY26'))} cr but generated only ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr from operations, because receivables and inventory grew with export volumes (Screener working-capital days ${SCR.rows['Working Capital Days'].at(-1)}). In Aug-2026 the company chose to raise equity (₹75 cr from promoters, a QIP of up to ₹600 cr approved) rather than tighten terms: "we will lose business" (Q1FY27 call). On our forecasts ROE is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E (before any QIP).` },
    { pair: [
      { type: 'column', title: 'Cash from operations lags profit', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'A.pat', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 12% to 34%', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (cash from operations less capex and dividends)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: `**The capital question:** growth now needs cash up front. We model operating working capital at ~${Math.round(MOD.forecast.F.owcPct)}% of revenue (the FY26 level), so free cash flow is only ₹{{F.fcf.0|num}} cr in FY27E and ₹{{F.fcf.1|num}} cr in FY28E on profit of ₹{{F.pat.0|num}} / {{F.pat.1|num}} cr. Payout stays ~12%.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net cash of ~₹${n0(nc('FY26'))} cr, under 1% of the market value; receivables are the watch-point`,
  blocks: [
    { p: `At Mar-2026 TD Power had ₹${n0(T.cashAndBank)} cr of cash and bank balances and ₹${n0(T.borrowings)} cr of working-capital borrowings (no term debt; CRISIL AA/Stable). Trade receivables were ₹${n0(T.receivables)} cr (+70%) and inventory ₹${n0(T.inventory)} cr (+34%), against trade payables of ₹${n0(T.tradePayables)} cr (MNCL). At Jun-2026 cash and bank were ₹${n0(Q.cash + Q.otherBank)} cr, receivables ₹${n0(Q.receivables)} cr and borrowings ₹${n0(Q.borrowings)} cr (Q1FY27 presentation); customer advances rose. On 21-Sep-2026 promoters paid ₹${n0(OT)} cr for new shares, which we add to opening net cash. Contingent liabilities: performance guarantees of ₹${n0(T.performanceGuarantees)} cr (standalone) and a ₹${n0(T.transferPricingDispute)} cr transfer-pricing demand (AY2017-18) stayed by the Karnataka High Court (MNCL).` },
    { pair: [
      { type: 'column', title: 'Cash flat near ₹200 cr while the business doubled', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Cash and investments', values: L5.map(l => (A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0)), fmt: 'num' }, { name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)] || 0), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Debtor days up to 146 in FY26', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)] || 0)), '', ''],
      ['Cash and investments', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash, incl. ₹75 cr preferential proceeds)**', ...L5.map(l => `**${n0(nc(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E (before any QIP: up to ₹600 cr approved at the 10-Sep-2026 EGM)' } },
    { callout: 'Solvency is not the question; cash conversion is. Net cash is ~₹7 a share against a ₹786 price, so the valuation rests entirely on earnings growth. If receivables keep growing faster than revenue, the equity raised in 2026 goes into customers\' balance sheets.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 26.9%, foreign funds 26%, domestic funds 24%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic and foreign funds each hold about a quarter', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.34 lakh at Jun-2026, up from 1.09 lakh at Sep-2025', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./TDPOWERSYS.partA2'));

if (require.main === module) {
  const B = require('./TDPOWERSYS.research');
  const report = {
    symbol: 'TDPOWERSYS', listing: 'NSE: TDPOWERSYS · BSE: 533553', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
