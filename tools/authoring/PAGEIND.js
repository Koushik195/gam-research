// Authoring source for the Page Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = whole company). Part B (PAGEIND.research.js +
// part2-6, shared PAGEIND.ctx.js) adds the research chapters. PAGEIND.val.js first syncs the derived multiples into
// assumptions.json. Usage: node tools/authoring/PAGEIND.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PAGEIND', 'research');
const ROOT = path.join(__dirname, '..', '..');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAGEIND.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone = whole company), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, CF = C.cashflow, FY = C.fy26;
const cfo = sum('cfo', 'FY22', 'FY26'), cap = sum('capex', 'FY22', 'FY26'), div = sum('dividendsPaid', 'FY22', 'FY26'), pat5 = sum('pat', 'FY22', 'FY26');
const cashAll = BS.cash + BS.bankDeposits;
const fcfL = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;
const YS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Years of ~${Math.round(cagr('sales', 'FY15', 'FY23', 8))}% growth, then a stall: revenue ₹${n0(A.sales[ix('FY23')])} cr in FY23 and ₹${n0(A.sales[ix('FY26')])} cr in FY26, while margins recovered to ${n1(A.ebitdaMargin[ix('FY26')])}%`,
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY15')])} cr in FY15 to ₹${n0(A.sales[ix('FY23')])} cr in FY23 (${n1(cagr('sales', 'FY15', 'FY23', 8))}% a year), including a 37% and a 21% jump in FY22 and FY23 as the trade restocked after Covid. Then growth stopped: revenue fell ${n1(Math.abs((A.sales[ix('FY24')] / A.sales[ix('FY23')] - 1) * 100))}% in FY24 as distributors ran stock down and Page moved them to auto-replenishment, and grew ${n1((A.sales[ix('FY25')] / A.sales[ix('FY24')] - 1) * 100)}% and ${n1((A.sales[ix('FY26')] / A.sales[ix('FY25')] - 1) * 100)}% in FY25 and FY26. Over FY23-26 revenue grew ${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year. Profit did better: the EBITDA margin rose from ${n1(A.ebitdaMargin[ix('FY23')])}% (FY23, when high-cost stock was being sold) to ${n1(A.ebitdaMargin[ix('FY26')])}% (FY26) as gross margin went from ${n1(A.grossMargin[ix('FY24')])}% to ${n1(A.grossMargin[ix('FY26')])}%, and EPS rose from ₹${n1(A.eps[ix('FY23')])} to ₹${n1(A.eps[ix('FY26')])}. FY26 profit is after a one-time charge of ₹${n1(FY.exceptional)} cr for the new labour codes (EPS before it ₹708.3).` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(cagr('sales', 'FY23', 'FY26', 3))}% a year since FY23, after ${Math.round(cagr('sales', 'FY15', 'FY23', 8))}% a year over FY15-23`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 18-20% in FY20-24, 22% in FY26; guided to 19-21%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 25, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: flat in FY23-24, +28% in FY25, +5% in FY26', unit: 'EPS (₹)', x: YS, series: [{ name: 'EPS', values: YS.map(y => Math.round(A.eps[ix(y)] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (standalone). FY26 after a ₹35.0 cr exceptional charge.' },
      { type: 'line', title: 'Gross margin up 440 bp since FY24; staff cost up too', unit: '% of revenue', x: YS, series: [{ name: 'Gross margin', values: YS.map(y => Math.round(A.grossMargin[ix(y)] * 10) / 10), fmt: 'pct' }, { name: 'Employee cost', values: YS.map(y => Math.round(A.employeePct[ix(y)] * 10) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 65, source: 'Screener.in (gross margin = revenue less materials, purchases and stock changes)' },
    ] },
    { callout: `**Our view:** the last three years were a margin recovery, not a growth story. Volume grew ~5.5% in FY25 (our sum of the quarterly disclosures) and ${FY.volumeGrowthPct}% in FY26; the profit growth came from cheaper inputs, a richer mix and (in FY26) advertising of only ${n1(FY.advertising / FY.revenue * 100)}% of revenue. Management now guides to a lower margin (19-21%) and higher volume growth (double digits). The valuation depends on whether that trade is delivered.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Little capital needed: ROCE above 60%, and more than 80% of profit paid out',
  blocks: [
    { p: `Over FY22-26 Page generated ₹${n0(cfo)} cr of operating cash, spent ₹${n0(cap)} cr on capex and paid ₹${n0(div)} cr of dividends, ${Math.round(div / pat5 * 100)}% of the ₹${n0(pat5)} cr it earned (Screener). Cash flow is lumpy because inventory is the main use of capital: operating cash was about zero in FY23, when inventory rose to ₹${n0(A.inventories[ix('FY23')])} cr, and ₹${n0(A.cfo[ix('FY24')])}-${n0(A.cfo[ix('FY25')])} cr in FY24-25 as it was run down to ₹${n0(A.inventories[ix('FY25')])} cr. In FY26 operating cash was ₹${n0(CF.FY26.cfo)} cr (inventory back up ₹${n0(-CF.FY26.inventoryChange)} cr, partly bought ahead of rising cotton prices); after capex of ₹${n0(CF.FY26.capex)} cr and lease payments of ₹${n0(CF.FY26.leasePrincipal + CF.FY26.leaseInterest)} cr, free cash was ₹${n0(fcfL('FY26'))} cr (FY25 ₹${n0(fcfL('FY25'))} cr). Dividends paid were ₹${n0(CF.FY26.dividends)} cr (FY25 ₹${n0(CF.FY25.dividends)} cr).` },
    { pair: [
      { type: 'column', title: 'Operating cash swings with inventory; capex stays small', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex (cash)', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Ind AS 116 from FY20: lease payments are financing cash flows.' },
      { type: 'line', title: 'ROE ~52% and ROCE 64% in FY26', unit: 'Return on equity and on capital employed (%)', x: RL, series: [{ name: 'ROE', values: RL.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }, { name: 'ROCE (Screener)', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { exhibit: { type: 'table', title: 'Cash after leases (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex (cash)', n1(-CF.FY25.capex), n1(-CF.FY26.capex)],
      ['Lease principal + interest', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      { hl: true, cells: ['**Free cash after leases**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Dividends paid', n1(-CF.FY25.dividends), n1(-CF.FY26.dividends)],
      ['Memo: (increase) / decrease in inventories', n1(CF.FY25.inventoryChange), n1(CF.FY26.inventoryChange)],
      ['Memo: dividends declared per share (₹)', String(FY.dpsFY25), String(FY.dps)],
    ], source: 'AR FY26 statement of cash flows (₹ mn ÷ 10) and board report' } },
    { callout: `**The capital question:** Page needs little money to grow (capex ~2% of revenue), so it pays almost everything out: ₹${FY.dpsFY25} a share for FY25 (138% of profit, drawing down cash) and ₹${FY.dps} for FY26 (80%). We model an 80% payout and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. The high payout is a strength, and also a sign that the business cannot reinvest much at these returns: growth has to come from volume, not from capital.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `No real debt: ₹${n0(cashAll)} cr of cash against ₹${n0(BS.leaseLiabilities)} cr of leases; inventory of ₹${n0(BS.inventories)} cr is the item to watch`,
  blocks: [
    { p: `At Mar-26 Page held ₹${n0(cashAll)} cr of cash and bank deposits (₹${n0(BS.cashAndBankMar25)} cr a year earlier) and owed ₹${n0(BS.leaseLiabilities)} cr on leases and ₹${n1(BS.termLoan)} cr on a term loan drawn in FY26. It also holds interest-bearing deposits from dealers (interest paid ₹${n1(FY.dealerDepositInterest)} cr in FY26), which sit in other financial liabilities (₹${n0(BS.otherFinancialLiabilities)} cr in all). Inventory is the big asset: ₹${n0(BS.inventories)} cr (₹${n0(BS.inventoriesMar25)} cr at Mar-25), ${BS.inventoryDaysMar26} days on the company's measure against ${BS.inventoryDaysMar25} a year earlier, and back to ${BS.inventoryDaysJun26} days by Jun-26. Receivables are small (₹${n0(BS.receivables)} cr, ~${Math.round(BS.receivables / FY.revenue * 365)} days): distributors pay quickly. Equity is only ₹${n0(BS.equity)} cr because most profit is paid out.` },
    { pair: [
      { type: 'line', title: 'Inventory days peaked in FY23 and are back near normal', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory and payable days on cost of materials; debtor days on revenue; the company quotes inventory days on revenue: 73 at Mar-26)' },
      { type: 'column', title: 'Net cash in most years (leases counted as debt)', unit: 'Net debt incl. lease liabilities (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY18', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (almost all lease liabilities)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank deposits', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. right-of-use)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. In forecasts the model\'s "treasury" line is cash less lease liabilities and debt; it does not add new leases (~₹40 cr a year), so it slightly overstates net cash (engine limit).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Genomal family 42.9%; domestic funds 32.9% and rising, foreign investors 18.9% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down since mid-2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding: 45.1% to 42.9% during FY25, unchanged since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 35, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./PAGEIND.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PAGEIND.research.js')) ? require('./PAGEIND.research') : null;
  const report = {
    symbol: 'PAGEIND', listing: 'NSE: PAGEIND · BSE: 532827', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer (apparel and retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
