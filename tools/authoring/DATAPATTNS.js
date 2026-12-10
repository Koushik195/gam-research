// Authoring source for the Data Patterns (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener; standalone = whole company).
// Part B (DATAPATTNS.research.js + part2-6, shared DATAPATTNS.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/DATAPATTNS.js  (runs DATAPATTNS.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DATAPATTNS', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'DATAPATTNS.json');
if (require.main === module && require('./DATAPATTNS.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js DATAPATTNS, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in, GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = C.fy26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue tripled in four years at a ~40% EBITDA margin, but profit grew more slowly than revenue',
  blocks: [
    { p: `Data Patterns' revenue rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26, about ${Math.round(cg('sales', 'FY21', 'FY26'))}% a year, and net profit from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[b])} cr, about ${Math.round(cg('pat', 'FY21', 'FY26'))}% a year. Before FY19 it was a ₹50 cr business with a 16-22% margin. The margin is the striking feature: EBITDA has been ${Math.round(Math.min(...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => A.ebitdaMargin[ix(l)])))}-${Math.round(Math.max(...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => A.ebitdaMargin[ix(l)])))}% of revenue every year since FY21, twice BEL's level, because Data Patterns sells its own designs and a large share of development contracts (37% of FY26 revenue), where the customer pays for engineering hours. Material cost swings with the mix (${A.materialPct[ix('FY22')]}% of revenue in FY22, ${A.materialPct[ix('FY25')]}% in FY25, ${A.materialPct[b]}% in FY26). Since FY23 profit has grown more slowly than revenue (${Math.round(cg('pat', 'FY23', 'FY26'))}% vs ${Math.round(cg('sales', 'FY23', 'FY26'))}% a year) only because FY24-25 carried large other income on the IPO and QIP cash.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹156 cr (FY20) to ₹925 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹21 cr to ₹271 cr in six years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 38-45% every year since FY21', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
      { type: 'line', title: 'Staff cost fell from 46% to 17% of revenue with scale', unit: '% of revenue', x: 'A.labels', from: 'FY16', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }, { name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'last', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the margin is structural (own IP, development work, high gross margin: 63% in FY26 and 79% in Q1FY27) but it swings a lot by quarter (22% to 56% in FY26) and is drifting down as the company hires ahead of orders: management cut its FY27 range from 38-40% (May) to 35-40% (July). We assume {{F.ebitdaMargin.0|pct}} for FY27-28E and {{F.ebitdaMargin.2|pct}} for FY29E, a little under the middle of the range and ~3pp below the street.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns are only mid-teens: the IPO and QIP cash and slow-paying customers dilute a high-margin business',
  blocks: [
    { p: `Since FY21 Data Patterns has raised ₹800 cr of equity (₹300 cr in FY22 around the Dec-2021 IPO, whose fresh issue was ₹240 cr, and ₹500 cr in the Mar-2023 QIP; cash-flow statement) and generated only ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr of operating cash in FY22-26 against ₹${n0(sumR('pat', 'FY22', 'FY26'))} cr of net profit. Capex, including development cost capitalised as intangible assets, was ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr over the same five years (₹${n0(A.capex[ix('FY25')])} cr in FY25, ₹${n0(A.capex[b])} cr in FY26). Most of the QIP went into working capital (₹168 cr) and product development (₹131 cr used, ₹${F26.qipUnspent} cr left at Mar-26). The result: ROE ${Math.round(A.roe[b])}% and ROCE ${SCR.rows['ROCE %'].at(-1)}% in FY26 (39% ROCE in FY21, before the equity raises), against our ${(6.5 + 1.1 * 6).toFixed(1)}% cost of equity. Dividends are small: ₹10 a share for FY26 (21% of profit).` },
    { pair: [
      { type: 'column', title: 'Operating cash fell far short of profit in four of five years', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 33-39% before the equity raises, ~20% since', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex (incl. capitalised development)', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (before equity raised)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Equity raised (IPO fresh issue, QIP)', '800', '0', '800'],
      ['Memo: cash and investments at the end (Screener)', n0(A.cashAndInvestments[ix('FY23')]), n0(A.cashAndInvestments[b]), ''],
    ], source: 'Screener.in cash flow ("proceeds from shares": ₹300 cr FY22 incl. pre-IPO, ₹500 cr FY23)' } },
    { callout: `**The capital question:** the business has not yet funded itself. Free cash flow was negative over FY22-26 and cash and investments (Screener basis, excluding ₹${n0(F26.marginMoney)} cr of margin money under lien) fell from ₹${n0(A.cashAndInvestments[ix('FY24')])} cr at Mar-24 to ₹${n0(A.cashAndInvestments[b])} cr at Mar-26. Our model holds operating working capital at FY26's ${Math.round(F.owcPct)}% of revenue, so free cash flow stays thin: ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E with ₹150-200 cr of capex guided over two years.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free with ~₹517 cr of cash, but receivables of ₹728 cr are the biggest asset',
  blocks: [
    { p: `At Mar-2026 Data Patterns had no borrowings (₹${n0(A.borrowings[b])} cr of leases), ₹${n0(A.cash[b])} cr of cash and bank balances, ₹${n0(A.investments[b])} cr in debt mutual funds and ₹${n0(F26.marginMoney)} cr of bank deposits held as margin money for ₹${n0(F26.bankGuarantees)} cr of bank guarantees: ₹${n0(F26.cashDepositsInvestments)} cr in the company's definition (₹${n0(C.q1fy27.cashDepositsInvestments)} cr at Jun-26). We count the margin money as treasury but note it is under lien. Working capital dominates the balance sheet: trade receivables were ₹${n0(A.receivables[b])} cr (${F26.receivableDays} days of revenue, company) and inventory ₹${n0(A.inventories[b])} cr (${F26.inventoryDays} days), against payables of ₹${n0(A.payables[b])} cr. The cash conversion cycle improved to ${F26.cashConversionDays} days in FY26 from 428 in FY25 (CFO), and contract liabilities (customer advances) fell ₹136 cr in FY26 as an advance-funded radar project was delivered (AR).` },
    { pair: [
      { type: 'column', title: 'Receivables more than tripled in four years', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Working-capital days: receivables ~290, inventory ~300', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net, incl. margin money)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in; GAM estimates for Mar-27E/28E (forecast treasury adds ₹93 cr of margin money, AR note 7)' } },
    { callout: `Balance-sheet risk is low: no debt, customers are the government and DPSUs, and receivables are "considered good and recoverable" (AR; a ₹2 cr provision on long-standing receivables in Q1FY27). The cost is opportunity: ~₹1,000 cr is tied up in receivables and inventory to earn ₹${n0(A.pat[b])} cr of profit, and growth at our forecast pace absorbs most of the profit it creates.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder family at 42.4%, institutions ~24%, individuals a third',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic funds each hold ~12%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters unchanged at 42.41% since the QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 35 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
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
  const B = require('./DATAPATTNS.research');
  const report = {
    symbol: 'DATAPATTNS', listing: 'NSE: DATAPATTNS · BSE: 543428', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
