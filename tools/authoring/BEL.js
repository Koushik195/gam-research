// Authoring source for the Bharat Electronics initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (BEL.research.js + part2-6, shared BEL.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/BEL.js  (runs BEL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BEL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'BEL.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BEL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./BEL.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js BEL, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A decade of steady growth, then a margin step-up: EBITDA margin from ~22% to 29% in three years',
  blocks: [
    { p: `BEL's revenue grew from ₹${n0(A.sales[ix('FY16')])} cr in FY16 to ₹${n0(A.sales[b])} cr in FY26, about ${Math.round(cg('sales', 'FY16', 'FY26'))}% a year, and net profit from ₹${n0(A.pat[ix('FY16')])} cr to ₹${n0(A.pat[b])} cr, about ${Math.round(cg('pat', 'FY16', 'FY26'))}% a year. Growth was never spectacular: 7-17% a year with no down year. What changed after FY23 was profitability: EBITDA margin (Screener basis) was 21-23% in FY20-23, ${Math.round(A.ebitdaMargin[ix('FY24')])}% in FY24 and ${Math.round(A.ebitdaMargin[ix('FY25')])}% in FY25-26. Material cost fell from ${A.materialPct[ix('FY22')]}% of revenue in FY22 to ${A.materialPct[b]}% in FY26 and employee cost from ${A.employeePct[ix('FY20')]}% to ${A.employeePct[b]}%, which management attributes to indigenisation and scale. Profit grew faster than revenue: ${Math.round(cg('pat', 'FY23', 'FY26'))}% a year in FY23-26 against ${Math.round(cg('sales', 'FY23', 'FY26'))}% for revenue.` },
    { pair: [
      { type: 'column', title: 'Revenue: 14% a year, no down year in a decade', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit tripled in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Material cost: 58% of revenue in FY22, 51% now', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY16', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 40, max: 65, source: 'Screener.in' },
      { type: 'line', title: 'EBITDA margin: ~22% to 29% in three years', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 32, source: SRC.co },
    ] },
    { callout: '**Our view:** the margin step-up is real and has held for two years, but it came from cost (indigenised modules, operating leverage on a fixed workforce), not from price. MoD benchmarks prices, and a ten-yearly wage revision is due from Jan-2027. We assume the margin settles near 27.5%, a little below FY25-26 and in line with management\'s 28% guidance on its own basis.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'High returns on little capex; dividends take a third of profit, working capital took the rest',
  blocks: [
    { p: `Over FY15-26 BEL generated ₹${n0(A.cumulative.cfo)} cr of operating cash and spent only ₹${n0(A.cumulative.capex)} cr on capex: an asset-light assembler and integrator. Capex was ₹${n0(A.capex[ix('FY25')])} cr in FY25 and ₹${n0(A.capex[b])} cr in FY26 (Screener cash flow) and is guided above ₹1,200 cr in FY27 for new facilities at Palasamudram, Chitrakoot and Vellore. Returns are high: ROE ${Math.round(A.roe[b])}% and ROCE ${SCR.rows['ROCE %'].at(-1)}% in FY26, against our ${(6.5 + 0.9 * 6).toFixed(1)}% cost of equity. Dividends were ₹${n0(A.dividendsPaid[b])} cr in FY26 (₹2.50 a share declared, 30% of profit); the government, as 51% owner, receives half.` },
    { pair: [
      { type: 'column', title: 'Operating cash is lumpy and fell well short of profit in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 26-30% before the margin step-up, 35-39% since', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: cash and investments at the end', n0(A.cashAndInvestments[ix('FY23')]), n0(A.cashAndInvestments[b]), ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: `**The capital question:** BEL does not need much capital, but its customers have been paying more slowly and advancing less. In FY24-26 operating cash covered capex and dividends with almost nothing left, and cash and investments fell from ₹${n0(A.cashAndInvestments[ix('FY24')])} cr to ₹${n0(A.cashAndInvestments[b])} cr. On our forecasts (working capital held at FY26's share of revenue) free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and the dividend payout stays ~32%.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free with ~₹9,400 cr of cash, but customer advances are shrinking and receivables rising',
  blocks: [
    { p: `At Mar-2026 BEL had no borrowings (₹${n0(A.borrowings[b])} cr of lease liabilities) and ₹${n0(A.cash[b])} cr of cash and bank deposits plus ₹${n0(A.investments[b])} cr of investments (mostly its equity-accounted associates). All deposits sit in cash and bank balances; none are parked in other financial assets, so no adjustment is needed. The striking change is in working capital. Customer advances, which once funded BEL's inventory, fell from ₹${n0(A.customerAdvances[ix('FY24')])} cr (Mar-24) to ₹${n0(A.customerAdvances[b])} cr (Mar-26), while receivables rose from ₹${n0(A.receivables[ix('FY24')])} cr to ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days of revenue on Screener; management: 176 days at Mar-26, back to 140 days at Jun-26). New orders carry smaller advances: "it depends on the payment terms of every contract" (CFO, May-2026).` },
    { pair: [
      { type: 'column', title: 'Customer advances fell for two years while receivables jumped', unit: '₹ crore (year end)', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Advances from customers', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(l => A.customerAdvances[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(l => A.inventories[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedules; advances not split out before FY23)' },
      { type: 'line', title: 'Working-capital days: inventory and receivables both above 260/170', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (leases only)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of leases)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Advances from customers', ...L5.map(l => (A.customerAdvances[ix(l)] > 100 ? n0(A.customerAdvances[ix(l)]) : 'in other liabilities')), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E' } },
    { callout: `Cash is safe (BEL is a sovereign-backed, debt-free company with an AAA rating from ICRA), but it is no longer growing with profit. Our model holds operating working capital at FY26's ${Math.round(F.owcPct)}% of revenue, so cash rises to ₹{{F.treasury.2|num}} cr by Mar-29E. If QRSAM and other large orders bring meaningful advances, as older contracts did, cash would be higher; if they don't and receivables stay at 170 days, lower.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 51.14%, institutions 39%, retail ~10%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds trimmed, domestic funds added', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government unchanged at 51.14%', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 18 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = require('./BEL.research');
  const report = {
    symbol: 'BEL', listing: 'NSE: BEL · BSE: 500049', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
