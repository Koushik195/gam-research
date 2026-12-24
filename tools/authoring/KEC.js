// Authoring source for the KEC International initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, after KEC.patch.js; company presentations).
// Part B (KEC.research.js + part2-6, shared KEC.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/KEC.js  (runs KEC.val.js first; if multiples or finance costs change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KEC', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'KEC.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/KEC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KEC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./KEC.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js KEC, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; EBITDA and finance costs on the company\'s lines), GAM Research', ppt: 'KEC investor presentations (Q4FY23 to Q1FY27)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], SA = L5.map(l => SG.annual.find(a => a.fy === l)), SQ = SG.quarterly;
const B = CO.fy26.balance, intShare = i => A.interest[i] / A.ebitda[i] * 100;
const ND = [(A.borrowings[b] || 0) - (A.cash[b] || 0) + 2121, ...F.treasury.map(t => -t)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in six years; profit did not: margin fell from 10% to 7% and interest doubled',
  blocks: [
    { p: `KEC's revenue grew from ₹${n0(A.sales[ix('FY20')])} cr in FY20 to ₹${n0(A.sales[b])} cr in FY26 (${n1((Math.pow(A.sales[b] / A.sales[ix('FY20')], 1 / 6) - 1) * 100)}% a year). EBITDA (before other income, with bank guarantee charges inside costs, as the company reports it) was ₹${n0(A.ebitda[ix('FY20')])} cr in FY20 and ₹${n0(A.ebitda[b])} cr in FY26: the margin fell from ${n1(A.ebitdaMargin[ix('FY20')])}% to ${n1(A.ebitdaMargin[ix('FY23')])}% in FY23, when steel, aluminium and freight costs rose under fixed-price contracts and old railway and overseas jobs overran, and has recovered only to ${n1(A.ebitdaMargin[b])}%. Finance costs rose from ₹${n0(A.interest[ix('FY20')])} cr to ₹${n0(A.interest[b])} cr as working capital and interest rates went up. So net profit in FY26 (₹${n0(A.pat[b])} cr, EPS ₹${A.eps[b].toFixed(2)}) was barely above FY20 (₹${n0(A.pat[ix('FY20')])} cr, EPS ₹${A.eps[ix('FY20')].toFixed(2)}) on twice the revenue.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹11,965 cr to ₹23,506 cr in six years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY26 only 7% above FY20', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 10.4% in FY19-20, 4.6% in FY23, 7.1% in FY26', unit: 'EBITDA margin (%, company basis)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: SRC.co },
      { type: 'column', title: 'Finance costs take 40% of EBITDA (25% in FY20)', unit: 'Finance costs ÷ EBITDA (%)', x: A.labels.slice(-8), series: [{ name: 'Share of EBITDA', values: A.labels.slice(-8).map((_, i) => Math.round(intShare(b - 7 + i))), fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** KEC has a demand problem nowhere and a margin problem everywhere outside T&D. FY26 showed the limit of the recovery: revenue +8%, EBITDA margin 7.1%, and a first quarter of FY27 at 5.8%. We forecast {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: better than today as old railway, metro and water jobs close, but well short of the 10% KEC earned before FY21. A note on the data: Screener\'s annual table counts bank guarantee charges (₹208 cr in FY26) as interest and so shows an 8.0% margin; we use the company\'s lines throughout (annual report notes; KEC.patch.js).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, a lot of working capital: growth has been paid for with debt and a QIP',
  blocks: [
    { p: `KEC needs little fixed capital: capex was ₹${n0(A.capex[b])} cr in FY26 on Screener's cash flow (₹329 cr on the company's count), about 1% of revenue, and ₹${n0(A.cumulative.capex)} cr in total over FY15-26. What it needs is working capital. Over FY15-26 it made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash, but in the last three years (FY24-26) operating cash was only ₹${n0(sumR('cfo', 'FY24', 'FY26'))} cr against ₹${n0(sumR('pat', 'FY24', 'FY26'))} cr of profit, and FY26 was negative (−₹${n0(-A.cfo[b])} cr). Between Mar-2023 and Mar-2026 revenue rose by ₹${n0(A.sales[b] - A.sales[ix('FY23')])} cr and net debt including acceptances by ₹${n0(SA[4].netDebtAcc - SA[1].netDebtAcc)} cr, even after the ₹870 cr QIP of Sep-2024: about 42% of each extra rupee of revenue was funded by lenders and new shareholders.` },
    { pair: [
      { type: 'column', title: 'Operating cash: below profit in FY24-25, negative in FY26', unit: '₹ crore', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: 'ROCE: 16-17% on Screener, but ROE only ~10%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (ROCE before tax; counts bank charges as interest)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over (before interest paid, which Screener shows in financing)**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Memo: finance costs charged', n0(sumR('interest', 'FY21', 'FY23')), n0(sumR('interest', 'FY24', 'FY26')), n0(sumR('interest', 'FY21', 'FY26'))],
      ['Memo: QIP proceeds (Sep-2024)', '–', '870', '870'],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 for the QIP' } },
    { callout: `**The capital question:** operating working capital, counting interest-bearing acceptances as debt, was ~${Math.round(F.owcPct)}% of FY26 revenue on Screener's balance sheet (the company's own measure is 137 days, about 37.5%). Our engine holds that ratio, so growth absorbs cash: free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E and net debt including acceptances and leases rises from ₹${n0(ND[0])} cr to ₹${n0(ND[3])} cr by Mar-2029. Management says the opposite will happen in FY27 (net debt to ~₹5,500 cr, working capital to 110 days). It gave similar targets before and debt rose by ₹2,164 cr in FY26, so we do not assume it; if it delivers, FY28E EPS would be ~₹4-5 higher. The dividend (₹5.50 a share, ~25% payout) is affordable but is, in effect, borrowed.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(B.contractAssets)} cr of contract assets against ₹${n0(A.netWorth[b])} cr of net worth`,
  blocks: [
    { p: `At 31-Mar-2026 KEC had total assets of ₹${n0(B.totalAssets)} cr, of which **contract assets** (work done but not yet billed, and retention money) were ₹${n0(B.contractAssets)} cr, trade receivables ₹${n0(B.tradeReceivables)} cr (up ₹${n0(B.tradeReceivables - B.tradeReceivablesPrev)} cr in the year) and inventories ₹${n0(B.inventories)} cr (up ₹${n0(B.inventories - B.inventoriesPrev)} cr, partly towers that could not be shipped from Dubai). These were funded by trade payables, ₹${n0(B.tradeAcceptances)} cr of interest-bearing **acceptances** (suppliers' bills paid by banks, which KEC repays with interest within 180 days) and ₹${n0(A.borrowings[b])} cr of borrowings including leases. Cash was ₹${n0(A.cash[b])} cr. On the company's count, net debt including acceptances was ₹6,722 cr at Mar-2026 and ₹6,568 cr at Jun-2026, about 1.1 times net worth and 4 times FY26 EBITDA.` },
    { pair: [
      { type: 'column', title: 'Net debt incl. acceptances: +₹2,164 cr in FY26', unit: '₹ crore (company definition; quarter end)', x: SQ.map(q => q.q), series: [{ name: 'Net debt incl. acceptances', values: SQ.map(q => q.netDebtAcc), fmt: 'num' }], labels: 'all', source: SRC.ppt },
      { type: 'column', title: 'Working capital: 112 days (Mar-24) to 137 days (Mar-26)', unit: 'Net working capital (days of revenue, company)', x: [...L5.map(l => 'Mar-' + l.slice(2)), 'Jun-26'], series: [{ name: 'NWC days', values: [...SA.map(a => a.nwcDays), SQ.at(-1).nwcDays], fmt: 'num' }], labels: 'all', source: SRC.ppt },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (Screener)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases (Screener)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank (Screener)', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Net debt incl. acceptances (company; excludes leases)', ...SA.map(a => n0(a.netDebtAcc)), '', ''],
      { hl: true, cells: ['**Net debt incl. acceptances and leases (model)**', '', '', '', '', `**${n0(ND[0])}**`, `**${n0(ND[1])}**`, `**${n0(ND[2])}**`] },
      ['Net working capital (days, company)', ...SA.map(a => a.nwcDays), '', ''],
    ], source: 'Screener.in (consolidated); KEC presentations; GAM estimates for Mar-27E/28E (working capital held at FY26\'s share of revenue)' } },
    { callout: `**Risks on the asset side:** (1) contract assets and receivables together are ₹${n0(B.contractAssets + B.tradeReceivables)} cr, three times net worth, and their value rests on management's estimates of cost to complete and of what clients will pay (a key audit matter); (2) KEC charged ₹${n0(CO.fy26.otherExpenses.allowanceEcl)} cr of expected-credit-loss allowance in FY26 and wrote off ₹${n0(CO.fy26.otherExpenses.badDebtsWrittenOff)} cr of bad debts, of which ₹${n0(CO.fy26.otherExpenses.badDebtsAgainstAllowance)} cr had been provided earlier: a net charge of ₹${n0(CO.fy26.otherExpenses.allowanceEcl + CO.fy26.otherExpenses.badDebtsWrittenOff - CO.fy26.otherExpenses.badDebtsAgainstAllowance)} cr, about 13% of EBITDA (₹264 cr in FY25). It is a recurring cost of this business, not a one-off; (3) ₹800-900 cr is due from Jal Jeevan Mission water projects (₹400-500 cr overdue), about ₹300 cr from Afghanistan (net exposure ₹177 cr in the annual report), and railway and metro claims are in arbitration; (4) deferred tax assets of ₹${n0(B.deferredTaxAssets)} cr need future taxable profit.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: RPG at 50.1%; foreign investors sold down from 16% to 10% in a year',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs sold; retail holders bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 51.88% to 50.10% after the Sep-2024 QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 45, max: 55, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (company basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./KEC.research');
  const report = {
    symbol: 'KEC', listing: 'NSE: KEC · BSE: 532714', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
