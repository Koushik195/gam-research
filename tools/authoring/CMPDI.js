// Authoring source for the CMPDI (Central Mine Planning & Design Institute) initiating-coverage report (as of 30-Sep-2026,
// Q1FY27 basis). STANDALONE data (the whole company). Part A (this file): chapters built on reported financials (Screener
// standalone after CMPDI.patch.js; AR FY26; results presentations). Part B: CMPDI.research.js + part2-6, shared CMPDI.ctx.js.
// Usage: node tools/authoring/CMPDI.js  (runs CMPDI.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CMPDI', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'CMPDI.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CMPDI.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CMPDI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./CMPDI.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js CMPDI, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, AS = MOD.forecast.assumptions, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research', ar: 'CMPDI Annual Report 2025-26 (standalone notes)' };
const b = A.labels.length - 1;
const FY = CO.fy26, B = FY.balance, OI = FY.otherIncomeBreakup, CF = FY.cashflow;
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];
const ebitdaX = A.ebitda[b] + FY.oneOff.payRevisionArrears;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue grew 23% a year in FY23-25 and 10% in FY26; profit fell in FY26 on back pay',
  blocks: [
    { p: `CMPDI's revenue was ₹${n0(A.sales[ix('FY21')])} cr in FY21, fell to ₹${n0(A.sales[ix('FY22')])} cr in FY22 (Covid and lower drilling) and then rose to ₹${n0(A.sales[ix('FY25')])} cr in FY25, ${n1(cagr(A.sales[ix('FY23')], A.sales[ix('FY25')], 2))}% a year from FY23, as Coal India opened mines and the Ministry of Coal paid for more exploration. FY26 grew ${n1((A.sales[b] / A.sales[b - 1] - 1) * 100)}% to ₹${n0(A.sales[b])} cr. EBITDA margin jumped from ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23 to ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24, then fell to ${n1(A.ebitdaMargin[ix('FY25')])}% and ${n1(A.ebitdaMargin[b])}%. FY26 carries ₹${n1(FY.oneOff.payRevisionArrears)} cr of back pay for a revision of executives' pay scales across the Coal India group (payable from August 2023, ordered by the Jabalpur High Court in January 2026); before it the margin was ${n1(ebitdaX / A.sales[b] * 100)}%. Net profit fell ${n1((1 - A.pat[b] / A.pat[b - 1]) * 100)}% to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,208 cr (FY22) to ₹2,317 cr (FY26)', unit: 'Revenue from operations, net of levies (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹667 cr in FY25, ₹613 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `**Where the cost goes.** Of FY26's ₹${n0(FY.revenue - A.ebitda[b])} cr of operating costs, employees took ₹${n0(FY.employee)} cr (₹${n0(FY.employeePrev)} cr in FY25: the arrears, ₹${FY.oneOff.revisedPay3m} cr for three months on the new scales and ₹${n1(FY.oneOff.actuarialIncrease)} cr more of actuarial charges), outsourced drilling and other contract work ₹${n0(FY.contractual)} cr (+${n1((FY.contractual / FY.contractualPrev - 1) * 100)}%), materials ₹${n1(FY.materials)} cr and other expenses ₹${n0(FY.otherExp)} cr. **Other income** was ₹${n1(FY.otherIncome)} cr, ${Math.round(FY.otherIncome / FY.pbt * 100)}% of profit before tax: ₹${n1(OI.interest)} cr of interest on deposits, ₹${n1(OI.misc)} cr of miscellaneous income and ₹${n1(OI.liabilitiesWrittenBack)} cr of liabilities written back (₹${n1(OI.liabilitiesWrittenBackPrev)} cr in FY25).` },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 42% in FY24, 33.6% in FY26 (37.5% before the back pay)', unit: 'EBITDA margin (%, before other income)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: SRC.co },
      { type: 'stacked', title: 'Where profit before tax comes from', unit: '₹ crore', x: A.labels, series: [{ name: 'EBITDA less depreciation', values: A.labels.map(l => Math.round(A.ebitda[ix(l)] - A.dep[ix(l)])), fmt: 'num' }, { name: 'Other income', values: A.labels.map(l => Math.round(A.otherIncome[ix(l)] - A.interest[ix(l)])), fmt: 'num' }], labels: 'none', source: 'Screener.in (standalone)' },
    ] },
    { callout: `**Our view:** the FY24-25 margins (40-42%) were helped by pay scales that had not yet been revised; the new scales are permanent. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} for FY27-29E and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, below FY26's ${n1(ebitdaX / A.sales[b] * 100)}% before the back pay, because outsourced drilling grows fastest. EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A people-and-rigs business: little capex, cash piling up, half of profit paid out',
  blocks: [
    { p: `CMPDI's fixed assets are ₹${n0(A.fixedAssets[b])} cr net (gross block ₹${n0(A.grossBlock[b])} cr): drill rigs, seismic equipment, laboratories and offices. Capex was ₹${n1(CF.capexPrev)} cr in FY25 and ₹${n1(CF.capex)} cr in FY26 (company figures). Over FY21-26 it made ₹${n0(sumR('pat', 'FY21', 'FY26'))} cr of net profit and ₹${n0(sumR('cfo', 'FY21', 'FY26'))} cr of operating cash, and paid ₹${n0(sumR('dividendsPaid', 'FY21', 'FY26'))} cr of dividends, nearly all to Coal India. Operating cash swings with what Coal India and the Ministry pay: ₹${n0(A.cfo[ix('FY24')])} cr in FY24, ₹${n0(A.cfo[ix('FY25')])} cr in FY25, ₹${n0(A.cfo[b])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash and profit', unit: '₹ crore (standalone)', x: A.labels, series: [{ name: 'Net profit', values: A.pat, fmt: 'num' }, { name: 'Cash from operations', values: A.cfo, fmt: 'num' }], labels: 'none', source: 'Screener.in (standalone cash flow)' },
      { type: 'line', title: 'ROCE: 52% in FY24, 38% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (standalone; before tax)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow and profit and loss (standalone); capex on Screener\'s basis (purchase of fixed assets)' } },
    { callout: `**The capital question:** ROE was ${n1(A.roe[ix('FY25')])}% in FY25 and ${n1(A.roe[b])}% in FY26, and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts: well above our ${n1(MOD.forecast.dcf.ke)}% cost of equity, but falling because cash builds up at about 6%. The FY26 dividend was ₹${FY.dividend.total.toFixed(2)} a share (${FY.dividend.payoutPct}% of profit); we assume ${AS.payout[0]}%. A higher payout is the obvious use of the cash, and Coal India (85%) would receive most of it. **An engine limit:** our model holds working capital (receivables, deposits with clients and other assets less payables) at FY26's share of revenue, about ${Math.round(F.owcPct)}%, and grows it with revenue; that is close to FY24-26, when receivables were 164-207 days of sales.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(B.cash + B.deposits)} cr of cash and deposits, no debt, ₹${n0(B.receivables)} cr owed by clients`,
  blocks: [
    { p: `At 31-Mar-2026 CMPDI had total assets of ₹${n0(B.totalAssets)} cr and net worth of ₹${n0(B.netWorth)} cr. It has no borrowings (₹${n1(B.leases)} cr of lease liabilities). Cash was ₹${n1(B.cash)} cr and bank deposits ₹${n1(B.deposits)} cr (₹${n1(B.cashPrev + B.depositsPrev)} cr a year earlier); deposits reached ₹${n0(CO.q1fy27.fdBalance)} cr by June 2026. **Not all of it is CMPDI's to spend:** other liabilities include ₹${n1(B.govtFunds)} cr of funds received from the Ministry of Coal and the Ministry of Mines (an R&D fund of ₹${n1(B.rdFund)} cr, science-and-technology grants and advances; ₹${n1(B.govtFundsPrev)} cr a year earlier). We take them out of treasury. Employee liabilities rose to ₹${n1(B.employeeLiab)} cr (₹${n1(B.employeeLiabPrev)} cr) as the back pay was provided and not yet paid.` },
    { p: `**Receivables** were ₹${n0(B.receivables)} cr (₹${n0(B.receivablesPrev)} cr), ${Math.round(B.receivables / A.sales[b] * 365)} days of FY26 revenue. On the company's analysis, ₹${n0(B.debtors.cil)} cr was owed by the Coal India group, ₹${n0(B.debtors.ministry)} cr by ministries and ₹${n0(B.debtors.others)} cr by others; ₹${n0(B.debtors.over6m)} cr was more than six months old. Coal India's dues were ${n1(B.cilDebtorDays)} days of its gross billing in FY26 (${n1(B.cilDebtorDaysPrev)} days in FY25). By June 2026 debtors had fallen to ₹${n0(CO.q1fy27.debtors.total)} cr.` },
    { pair: [
      { type: 'column', title: 'Cash and deposits: ₹470 cr (Mar-23) to ₹1,430 cr (Mar-26)', unit: '₹ crore at year end', x: A.labels, series: [{ name: 'Cash and bank', values: A.cash, fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); AR FY26 notes 4.4-4.5' },
      { type: 'column', title: 'Trade receivables: ₹1,075 cr at Mar-26', unit: '₹ crore at year end', x: A.labels, series: [{ name: 'Trade receivables', values: A.receivables, fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...A.labels.slice(-4).map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...A.labels.slice(-4).map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Cash and bank balances', ...A.labels.slice(-4).map(l => n0(A.cash[ix(l)])), '', ''],
      ['Trade receivables', ...A.labels.slice(-4).map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Other liabilities (incl. payables, government funds, employee dues)', ...A.labels.slice(-4).map(l => n0(A.otherLiab[ix(l)])), '', ''],
      { hl: true, cells: ['**Net treasury in our model** (cash − government funds − leases)', '', '', '', `**${n0(TRE0)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (standalone); ${SRC.ar}, notes 4.4, 4.5, 10.2.1; GAM estimates` } },
    { callout: `**Risks on the asset side:** (1) receivables depend on Coal India and the Ministry paying on time; ₹${n0(B.debtors.over6m)} cr was over six months old at March 2026. (2) The Ministry's exploration money arrives as funds released to CMPDI; the annual report notes bills passed but unpaid "due to fund receivable is awaited from Ministry". (3) Current tax assets of ₹${n1(B.currentTaxAssets)} cr (refunds due). Nothing here threatens solvency: CMPDI has no debt and cash of about half its net worth.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Coal India 85%, institutions about 8%, 77,000 shareholders the rest',
  blocks: [
    { pair: [
      { type: 'column', title: 'Domestic institutions: 11.1% (Mar-26) to 7.9% (Jun-26)', unit: '% of shares', x: ['Mar-26', 'Jun-26'], series: [{ name: 'FIIs', values: [1.21, 0.5], fmt: 'pct' }, { name: 'DIIs', values: [11.12, 7.85], fmt: 'pct' }, { name: 'Public', values: [2.58, 6.64], fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in (Mar-2026 and Jun-2026 quarters)' },
      { type: 'column', title: 'Shareholders: 90,963 after the IPO, 76,622 in June', unit: 'Number of shareholders', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Shareholders', values: [90963, 76622], fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone)',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./CMPDI.research');
  const report = {
    symbol: 'CMPDI', listing: 'NSE: CMPDI · BSE: 544739', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
