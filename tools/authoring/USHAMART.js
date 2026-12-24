// Authoring source for the Usha Martin initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities negligible, no patch).
// Part B (USHAMART.research.js + part2-6, shared USHAMART.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/USHAMART.js  (runs USHAMART.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'USHAMART', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'USHAMART.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/USHAMART.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('USHAMART: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./USHAMART.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js USHAMART, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const nd = l => A.borrowings[ix(l)] - A.cashAndInvestments[ix(l)];
const roce = l => SCR.rows['ROCE %'][RL.indexOf(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Since the steel sale: revenue up 76%, margin from 14% to 19%, profit tripled',
  blocks: [
    { p: `The numbers before FY20 include the steel business sold to Tata Steel in Apr-2019 (FY15-18 losses; revenue ₹${n0(A.sales[ix('FY15')])} cr in FY15). On the continuing wire-rope business, revenue rose from ₹${n0(A.sales[ix('FY21')])} cr (FY21) to ₹${n0(A.sales[b])} cr (FY26), ${cg('sales', 'FY21', 'FY26').toFixed(1)}% a year, but most of that came in FY22-23; FY24-26 grew only ${cg('sales', 'FY23', 'FY26').toFixed(1)}% a year as LRPC (the commodity strand) shrank and rope volume crawled. EBITDA margin (Screener basis, excluding other income) rose from ${A.ebitdaMargin[ix('FY21')].toFixed(1)}% (FY21) to ${A.ebitdaMargin[b].toFixed(1)}% (FY26) on a richer rope mix and cost cuts, and net profit from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr (EPS ₹${n1(A.eps[b])}; ₹16.5 before the FY26 labour-code charge and the legacy steel-land loss).` },
    { pair: [
      { type: 'column', title: 'Revenue: steel gone after FY19; wire-rope business +76% since FY21', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 11% (FY20) to 19% (FY26)', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹152 cr (FY21) to ₹466 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Interest cost: ₹564 cr (FY17) to ₹20 cr (FY26)', unit: 'Finance cost (₹ crore, Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Interest', ref: 'A.interest', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Our view:** the transformation is done; the question now is growth. FY24-26 revenue growth was low single digits, carried by price and mix rather than tonnes. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} for FY27-29E and EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, giving FY27E profit of ₹{{F.pat.0|num}} cr.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'From paying banks to paying for capacity: debt repaid, ROCE ~20%, capex rising to ₹250-300 cr a year',
  blocks: [
    { p: `Usha Martin generated ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash in FY22-26 (Screener) and spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on capex and ₹${n0(sumR('dividendsPaid', 'FY22', 'FY26'))} cr on dividends; the rest went to repay debt and build cash. ROCE (Screener) rose from ${roce('FY21')}% (FY21) to ${roce('FY24')}% (FY24) and was ${roce('FY26')}% in FY26 (company: 20.6%, 21.4% at Jun-2026). Capex rose to ₹245-278 cr a year in FY24-25 (Ranchi high-performance rope lines, Saudi rigging) and is guided at ₹250-300 cr a year including maintenance, led by 6,000 t of elevator-rope capacity due between Oct-2026 and Q1FY28. ROE is {{F.roe.0|pct}} in FY27E on our numbers against a 12.5% cost of equity.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 7% (FY20) to ~20%', unit: 'Return on capital employed (%)', x: RL, from: 'FY20', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: '**The capital question:** with net cash and ~₹450-650 cr a year of operating cash, the business funds its own growth. Management is also "evaluating selective inorganic opportunities" abroad (Q4FY26 call): given the group\'s history of debt-funded expansion into steel, any acquisition is the thing to watch. We model none.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹4,000 cr+ of debt (FY15-18) to ₹332 cr of net cash; inventory still runs at ~190 days',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(A.borrowings[b])} cr (including ₹83 cr of leases), down from ₹${n0(A.borrowings[ix('FY25')])} cr, against cash and investments of ₹${n0(A.cashAndInvestments[b])} cr (Screener): net cash ₹${n0(-nd('FY26'))} cr (company: ₹332 cr; ₹465 cr at Jun-2026). The standalone company is debt-free. India Ratings upgraded the long-term rating to IND AA-/Stable in Jul-2026. Working capital is heavy, because ropes come in thousands of sizes and are stocked across the world: inventory ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days) and receivables ₹${n0(A.receivables[b])} cr against payables of ₹${n0(A.payables[b])} cr; net working capital ~33% of revenue (company).` },
    { pair: [
      { type: 'column', title: 'Net debt to net cash', unit: '₹ crore (year end; positive = net cash)', x: L5, series: [{ name: 'Net cash', values: L5.map(l => Math.round(-nd(l))), fmt: 'num' }, { name: 'Borrowings', values: L5.map(l => A.borrowings[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'line', title: 'Inventory ~190-200 days', unit: 'Days', x: RL, from: 'FY20', series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Working-capital days', values: SCR.rows['Working Capital Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, bank and investments', ...L5.map(l => n0(A.cashAndInvestments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0(-nd(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); Q4FY26 and Q1FY27 presentations; GAM estimates for Mar-27E/28E' } },
    { callout: 'Balance-sheet risk is low. Two things to watch: contingent liabilities of ₹220 cr (standalone, a key audit matter) and the ED\'s attachment of ₹190 cr of Ranchi land linked to the old iron-ore business; and inventory, which absorbs much of the cash when steel prices rise. Our model holds working capital at FY26\'s share of revenue.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 40.3% and selling; domestic funds 15% and buying',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters down from 47% to 40%; DIIs up from 3% to 15%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~104,000', unit: 'Number of shareholders', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./USHAMART.partA2'));

if (require.main === module) {
  const B = require('./USHAMART.research');
  const report = {
    symbol: 'USHAMART', listing: 'NSE: USHAMART · BSE: 517146', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Engineering',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
