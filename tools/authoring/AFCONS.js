// Authoring source for the Afcons Infrastructure initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, after AFCONS.patch.js; company presentations).
// Part B (AFCONS.research.js + part2-6, shared AFCONS.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/AFCONS.js  (runs AFCONS.val.js first; if multiples or finance costs change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AFCONS', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'AFCONS.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AFCONS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AFCONS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./AFCONS.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js AFCONS, then this script again.'); process.exit(0); }
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; statutory lines: operating profit before other income and bank charges), GAM Research', ppt: 'Afcons investor presentations (Q3FY25 to Q1FY27)' };
const b = A.labels.length - 1;
const SA = SG.annual, SQ = SG.quarterly, B = CO.fy26.balance, K = CO.fy26;
const ND = [(A.borrowings[b] || 0) - (A.cash[b] || 0), ...F.treasury.map(t => -t)];
const roe = A.labels.map((_, i) => (i ? Math.round(A.pat[i] / ((A.netWorth[i] + A.netWorth[i - 1]) / 2) * 1000) / 10 : null));
const oiShare = A.labels.map((_, i) => Math.round(A.otherIncome[i] / A.pbt[i] * 100));

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has gone nowhere since FY23, and FY26 profit halved',
  blocks: [
    { p: `Afcons's revenue grew from ₹${n0(A.sales[0])} cr in FY20 to ₹${n0(A.sales[ix('FY24')])} cr in FY24 and has fallen for two years since, to ₹${n0(A.sales[b])} cr in FY26 (${n1((Math.pow(A.sales[b] / A.sales[0], 1 / 6) - 1) * 100)}% a year over six years). Operating profit on the statutory lines (before other income, and before bank guarantee commission, which the accounts show inside finance costs) was ₹${n0(A.ebitda[ix('FY23')])}-${n0(A.ebitda[ix('FY24')])} cr in FY23-25, a margin of 10.4-10.8%, and ₹${n0(A.ebitda[b])} cr in FY26. Finance costs rose every year, from ₹${n0(A.interest[ix('FY22')])} cr in FY22 to ₹${n0(A.interest[b])} cr in FY26, as working capital was funded with debt and clients began charging interest on their advances. Net profit, ₹${n0(A.pat[ix('FY25')])} cr in FY25, fell to ₹${n0(A.pat[b])} cr in FY26 (EPS ₹${A.eps[b].toFixed(2)}), with a loss of ₹89 cr in the fourth quarter.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY24')])} cr in FY24, ₹${n0(A.sales[b])} cr in FY26`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹487 cr to ₹251 cr in one year', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Operating margin: 10.4-10.8% since FY23', unit: 'Operating margin (%, statutory, before other income)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Operating margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co },
      { type: 'column', title: `Finance costs take ${Math.round(A.interest[b] / A.ebitda[b] * 100)}% of operating profit`, unit: 'Finance costs ÷ operating profit (%)', x: A.labels, series: [{ name: 'Share of operating profit', values: A.labels.map((_, i) => Math.round(A.interest[i] / A.ebitda[i] * 100)), fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Two sets of numbers, one company.** Afcons reports "EBITDA" of ₹${n0(K.companyEbitda)} cr and a margin of ${K.companyEbitdaMargin}% for FY26. That measure adds other income (₹${n0(K.otherIncome)} cr: foreign-exchange gains, interest on arbitration awards, write-backs, insurance claims) and takes bank guarantee commission (₹${n0(K.financeNote.bankGuaranteeCommission)} cr) out of finance costs. The statutory lines, which Screener and this report's model use, show operating profit of ₹${n0(A.ebitda[b])} cr (${n1(A.ebitdaMargin[b])}%), other income separately and finance costs of ₹${n0(A.interest[b])} cr. Both reach the same profit before tax. We forecast operating margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E on the statutory lines.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Heavy equipment and heavier working capital: two years of negative operating cash',
  blocks: [
    { p: `Afcons owns its tunnel boring machines, barges and cranes: gross fixed assets are ₹${n0(A.grossBlock[b])} cr, and it spent ₹${n0(sumR('capex', 'FY20', 'FY26'))} cr in cash on capex over FY20-26 (about ${n1(sumR('capex', 'FY20', 'FY26') / sumR('sales', 'FY20', 'FY26') * 100)}% of revenue), with a further ₹700 cr or so of machines bought in Q4FY26 still to be paid for. Until FY24 operations paid for this: operating cash was ₹${n0(sumR('cfo', 'FY20', 'FY24'))} cr over FY20-24 against net profit of ₹${n0(sumR('pat', 'FY20', 'FY24'))} cr. Then cash stopped. Operating cash was −₹${n0(-A.cfo[ix('FY25')])} cr in FY25 and −₹${n0(-A.cfo[b])} cr in FY26 as ₹${n0(-(K.cash.wcChange + K.cash.wcChangePrev))} cr went into working capital in two years. The ₹1,250 cr raised in the Nov-2024 IPO and ₹${n0(A.borrowings[b] - A.borrowings[ix('FY25')])} cr of new borrowing in FY26 filled the gap.` },
    { pair: [
      { type: 'column', title: 'Operating cash: negative in FY25 and FY26', unit: '₹ crore', x: A.labels, series: [{ name: 'Net profit', values: A.pat, fmt: 'num' }, { name: 'Cash from operations', values: A.cfo, fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: `ROE: ${n1(roe[ix('FY23')])}% in FY23, ${n1(roe[b])}% in FY26`, unit: 'Net profit ÷ average net worth (%)', x: A.labels.slice(1), series: [{ name: 'ROE', values: roe.slice(1), fmt: 'pct' }], labels: 'all', min: 0, source: 'Screener.in; GAM arithmetic' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex (cash paid)', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over (before interest paid, which Screener shows in financing)**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: finance costs charged', n0(sumR('interest', 'FY21', 'FY23')), n0(sumR('interest', 'FY24', 'FY26')), n0(sumR('interest', 'FY21', 'FY26'))],
      ['Memo: IPO fresh issue (Nov-2024)', '–', '1,250', '1,250'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 for the IPO' } },
    { callout: `**The capital question.** Net working capital was 38 days of revenue at Mar-2023, 63 at Mar-2024, 113 at Mar-2025 and 143 at Mar-2026 (company figures). Our engine holds it at FY26's share of revenue (about ${Math.round(F.owcPct)}%), so growth absorbs cash: free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and net debt including leases rises from ₹${n0(ND[0])} cr to ₹${n0(ND[3])} cr by Mar-2029. Management says the opposite will happen in FY27 (net debt ₹2,700-2,800 cr at Mar-2027; working capital back towards 120 days). It said in May that a large sum would be collected "before June"; it was not. So we do not assume it. If working capital did fall to 120 days (33% of revenue), debt at Mar-2028 would be about ₹${n0(Math.round((F.owcPct - 33) / 100 * F.sales[1] / 50) * 50)} cr lower, FY28E finance costs about ₹${n0(Math.round((F.owcPct - 33) / 100 * F.sales[1] * 0.085 / 5) * 5)} cr lower and EPS about ₹${n1((F.owcPct - 33) / 100 * F.sales[1] * 0.085 * 0.69 / F.shares)} higher.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(B.contractAssets)} cr of contract assets against ₹${n0(A.netWorth[b])} cr of net worth`,
  blocks: [
    { p: `At 31-Mar-2026 Afcons had total assets of ₹${n0(B.totalAssets)} cr. The largest item is **contract assets** (work done but not yet billed or certified, and retention money): ₹${n0(B.contractAssets)} cr, up ₹${n0(B.contractAssets - B.contractAssetsPrev)} cr in the year. Trade receivables were ₹${n0(B.tradeReceivables)} cr (up ₹${n0(B.tradeReceivables - B.tradeReceivablesPrev)} cr). Together they are ${n1((B.contractAssets + B.tradeReceivables) / A.netWorth[b])} times net worth and about ${Math.round((B.contractAssets + B.tradeReceivables) / A.sales[b] * 365)} days of revenue. Against them stand trade payables of ₹${n0(B.tradePayables)} cr and client advances and other contract liabilities of ₹${n0(B.contractLiabilities)} cr, which fell ₹${n0(B.contractLiabilitiesPrev - B.contractLiabilities)} cr because few new orders, and so few new advances, came in during FY26. Borrowings rose from ₹${n0(B.borrowingsPrev)} cr to ₹${n0(B.borrowings)} cr; cash and bank balances were ₹${n0(B.cashAndBank)} cr; net debt ₹${n0(B.netDebt)} cr (0.49x equity), and about 0.68x equity at Jun-2026.` },
    { pair: [
      { type: 'column', title: 'Net working capital: 38 days to 143 days in three years', unit: 'Days of revenue (company)', x: SA.filter(a => a.nwcDays).map(a => 'Mar-' + a.fy.slice(2)), series: [{ name: 'NWC days', values: SA.filter(a => a.nwcDays).map(a => a.nwcDays), fmt: 'num' }], labels: 'all', source: SRC.ppt },
      { type: 'column', title: 'Net debt: ₹1,465 cr to ₹2,653 cr in FY26', unit: '₹ crore (company; excludes leases)', x: SA.filter(a => a.netDebt).map(a => 'Mar-' + a.fy.slice(2)), series: [{ name: 'Net debt', values: SA.filter(a => a.netDebt).map(a => a.netDebt), fmt: 'num' }], labels: 'all', source: SRC.ppt },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...A.labels.slice(-5).map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...A.netWorth.slice(-5).map(n0), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases (Screener; preference capital to FY23)', ...A.borrowings.slice(-5).map(n0), '', ''],
      ['Cash and bank', ...A.cash.slice(-5).map(n0), '', ''],
      { hl: true, cells: ['**Net debt incl. leases (model)**', ...A.labels.slice(-5).map((_, i) => `**${n0(A.borrowings[b - 4 + i] - A.cash[b - 4 + i])}**`), `**${n0(ND[1])}**`, `**${n0(ND[2])}**`] },
      ['Gross fixed assets', ...A.grossBlock.slice(-5).map(n0), '{{F.grossBlock.0|num}}', '{{F.grossBlock.1|num}}'],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E (working capital held at FY26\'s share of revenue)' } },
    { callout: `**Risks on the asset side.** (1) Contract assets rest on management's estimate of what clients will certify and pay; the notes say unbilled work "also includes variations on account of cost overruns due to unforeseen geological conditions, delays in handing over land, change in scope" that are still under discussion or in arbitration. (2) ₹${n0(K.arbitration.netReceivable)} cr is carried for arbitration awards that Afcons has won and its customers have challenged in court, including ₹${n0(K.arbitration.interestIncluded)} cr of interest; the auditors draw attention to it. (3) Afcons charged ₹${n0(K.creditCosts.provisionDoubtfulDebtors + K.creditCosts.ecl + K.creditCosts.badDebtsWrittenOff + K.creditCosts.adjustedAgainstProvision)} cr for doubtful debts, expected credit losses and write-offs in FY26 (₹${n0(K.creditCosts.eclPrev + K.creditCosts.badDebtsWrittenOffPrev - 18.52)} cr in FY25), 27% of operating profit. (4) Close to ₹400 cr is stuck with Uttar Pradesh's Jal Jeevan Mission water projects, and Bangladesh is about 2% of the order book.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Shapoorji Pallonji group 50.17%, almost all of it shown as pledged in the June 2026 filing; domestic funds bought what foreigners sold',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 18% to 12%; DIIs 11% to 20% since listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 50.17% since the IPO', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 55, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'Operating profit (statutory)', hl: true },
      { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs (incl. bank charges)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'Operating profit' },
      { key: 'opm', name: 'Operating margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./AFCONS.research');
  const report = {
    symbol: 'AFCONS', listing: 'NSE: AFCONS · BSE: 544280', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
