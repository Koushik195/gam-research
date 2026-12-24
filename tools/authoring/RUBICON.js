// Authoring source for the Rubicon Research initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Tax % and payout rows realigned by
// RUBICON.patch.js). Part B (RUBICON.research.js + part2-6, shared RUBICON.ctx.js) adds the research chapters, cover, rating
// and statement notes. Usage: node tools/authoring/RUBICON.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RUBICON', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RUBICON: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = fs.existsSync(path.join(__dirname, 'RUBICON.ctx.js')) ? require('./RUBICON.ctx') : null;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = X && (() => {
  const { A, epsRep, epsU, n1, b, salesCagr5, SA } = X;
  return {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue ×5.6 in five years; two loss years (FY22-23) while it built a US front end; EPS from −₹4.4 to ₹15.0',
    blocks: [
      { p: `Rubicon's revenue went from ₹315 cr in FY21 to ₹1,754 cr in FY26, ${n1(salesCagr5)}% a year. The path had a deliberate dip. In FY22-23 the company stopped selling its products through third-party US distributors, built its own US sales company (AdvaGen) and spent ~40% of FY22 revenue on R&D; revenue was flat at ~₹314-394 cr and it lost ₹67 cr and ₹17 cr (Screener). From FY24 the products it had filed started to arrive: revenue more than doubled to ₹854 cr in FY24 (the Validus brands came in too), then rose 50% and 37%. The operating EBITDA margin (after R&D, before other income) climbed from 18.1% to 22.8% as R&D fell from 12.6% to 11.0% of revenue. Profit rose faster again in FY26 (+84%) because interest stopped growing after the IPO repaid ₹276 cr of debt and tax fell to 23%.` },
      { pair: [
        { type: 'column', title: 'Revenue: ₹263 cr to ₹1,754 cr, flat in FY21-23', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map((_, i) => A.sales[i]), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated)' },
        { type: 'line', title: 'Operating EBITDA margin: from −12% (FY22) to 23%', unit: 'EBITDA margin (%), after R&D, before other income', x: FYS, series: [{ name: 'EBITDA margin', values: FYS.map((_, i) => Math.round(A.ebitdaMargin[i] * 10) / 10), fmt: 'pct' }], labels: 'all', min: -15, max: 35, source: 'Screener.in (= company "operating EBITDA")' },
      ] },
      { pair: [
        { type: 'column', title: 'EPS: losses in FY22-23, ₹15.0 in FY26', unit: 'EPS (₹), reported', x: FYS, series: [{ name: 'EPS', values: FYS.map((y, i) => A.eps[i]), fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 basic EPS on the weighted share count; diluted ₹15.31)' },
        { type: 'column', title: 'R&D spend: ₹107 cr to ₹194 cr, held at ~11% of revenue', unit: 'R&D (₹ crore), fully expensed', x: SA.map(s => s.fy), series: [{ name: 'R&D', values: SA.map(s => s.rd), fmt: 'num' }], labels: 'all', source: 'Company decks (decadal table)' },
      ] },
      { exhibit: { type: 'table', title: 'FY24 → FY26: where the profit came from (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
        ['Revenue', '{{A.sales.4|num}}', '{{A.sales.5|num}}', '{{A.sales.6|num}}', '99% USA in FY26; top five customers 72%'],
        ['Gross profit (company)', n0(SA[0].grossProfit), n0(SA[1].grossProfit), n0(SA[2].grossProfit), 'More outsourced manufacturing in FY26 pulled the gross margin from 69.0% to 66.5%'],
        ['R&D (company, fully expensed)', n0(SA[0].rd), n0(SA[1].rd), n0(SA[2].rd), '12.6% → 10.3% → 11.0% of revenue'],
        ['EBITDA (Screener = company operating EBITDA)', '{{A.ebitda.4|num}}', '{{A.ebitda.5|num}}', '{{A.ebitda.6|num}}', 'After R&D, before other income'],
        ['Other income', '{{A.otherIncome.4|num}}', '{{A.otherIncome.5|num}}', '{{A.otherIncome.6|num}}', 'FY26: ₹7.0 cr interest on IPO money in deposits'],
        ['Interest', '{{A.interest.4|num}}', '{{A.interest.5|num}}', '{{A.interest.6|num}}', 'Working-capital debt; IPO repaid ₹276 cr'],
        ['Depreciation', '{{A.dep.4|num}}', '{{A.dep.5|num}}', '{{A.dep.6|num}}', 'Asset-light: 2.6% of FY26 revenue'],
        ['Tax rate', '12%', '31%', '23%', 'FY24 low on past losses'],
        { hl: true, cells: ['**Net profit**', '**{{A.pat.4|num}}**', '**{{A.pat.5|num}}**', '**{{A.pat.6|num}}**', ''] },
        ['EPS (₹)', String(epsRep[2024]), String(epsRep[2025]), String(epsRep[2026]), 'Diluted FY26 ₹15.31 (company)'],
      ], source: 'Screener.in; Q4FY26 and Q1FY27 decks (gross profit, R&D); AR FY26' } },
      { callout: `**Our view:** this is a business that has just come out of its investment phase: the FY22-23 losses bought the US front end and the filings that are now paying out. Growth since has been very fast and profitable, but it is three years old, rests on one market and five US buyers, and has turned less of its profit into cash than the P&L suggests (operating cash flow ₹205 cr against ₹247 cr of profit in FY26). We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E, ~${Math.round(X.epsCagr)}% a year.` },
    ],
  };
})();

const seasons = {
  id: 'seasons', nav: 'Quarterly pattern', kicker: 'Quarters', title: 'Revenue up in seven of the last eight quarters (Q1FY26 the exception); EBITDA margin up from 20% to 24%',
  blocks: [
    { p: 'Rubicon has no obvious seasonality: US generics are bought all year and its revenue has risen quarter on quarter in seven of the eight quarters since Q2FY25 (Q1FY26 dipped 2%). Two things move the quarters: launches (and the stocking orders that come with them) and how much of the volume it has to buy from contract manufacturers. In Q1FY27 US dollar revenue dipped slightly (USD55 mn vs USD56 mn in Q4) because the company "tactically gave up some relatively lower margin business"; gross margin rose 1.4 points. Employee costs step up in Q1 every year with annual raises.' },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹296 cr to ₹534 cr', unit: 'Revenue (₹ crore)', x: 'Q.labels', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Quarterly EBITDA margin: 20% to 24%', unit: 'EBITDA margin (%)', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 10, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**What to watch:** our FY27 forecast needs Q2-Q4 revenue to average ~₹600 cr, ~12% above Q1FY27\'s ₹534 cr (Arinna included). Management said Q2 was "tracking well for sequential USD revenue growth". Q2FY27 results are due by mid-November 2026.' },
  ],
};

const balance = X && (() => {
  const { cashPath, Q1, FY26, A, b } = X;
  return {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: the IPO cleared most of the debt; working capital (inventory ~550 days of material cost) is where the cash goes',
    blocks: [
      { p: `The ₹500 cr IPO raise (₹471 cr net) repaid ₹276 cr of borrowings and funded the Arinna purchase; equity rose from ₹541 cr to ₹1,289 cr in FY26. At Mar-26 the company had ₹${n0(FY26.cash.cashAndBank)} cr of cash and bank balances (₹160 cr of it in deposits) against ₹${n0(FY26.cash.borrowingsCompany)} cr of borrowings, net cash of ₹${n0(FY26.cash.netCashCompany)} cr on its own basis (Screener's borrowings add ₹52 cr of leases). By Jun-26 Arinna (₹176 cr) and a ₹94 cr build-up of working capital had turned that into net debt of ₹${n0(Q1.balance.netDebt)} cr. The heavy item is working capital: inventory ₹${n0(A.inventories[b])} cr (550 days of material cost on Screener; "inventory is fuel for growth", CFO) and receivables ₹${n0(A.receivables[b])} cr, partly offset by payables; the company measures net working capital at 126 days (Mar-26) and guides 125-130 days.` },
      { pair: [
        { type: 'column', title: 'Borrowings fell after the IPO; cash rose', unit: '₹ crore, Mar year-ends', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Borrowings (incl. leases)', values: A.borrowings.slice(2), fmt: 'num' }, { name: 'Cash and bank', values: A.cash.slice(2), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
        { type: 'line', title: 'Receivable and inventory days: high, inventory especially', unit: 'Days', x: FYS, series: [{ name: 'Receivable days', values: A.debtorDays.slice(), fmt: 'num' }, { name: 'Inventory days (on material cost)', values: A.inventoryDays.slice(), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26 (company)'], rows: [
        ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', n0(Q1.balance.equity)],
        ['Borrowings (incl. leases)', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', n0(Q1.balance.borrowings)],
        ['Cash and bank', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}', n0(Q1.balance.cash)],
        ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', n0(Q1.balance.inventory)],
        ['Trade receivables', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', n0(Q1.balance.receivables)],
        ['Trade payables', '{{A.payables.3|num}}', '{{A.payables.4|num}}', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '–'],
        ['Net fixed assets', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', n0(Q1.balance.fixedAssets)],
      ], source: 'Screener.in (consolidated); Q1FY27 deck (Jun-26 company figures; borrowings there exclude leases)' } },
      { callout: `**Cash in the model.** The engine starts from net cash of ₹${n0(cashPath[0])} cr at Mar-26 (Screener cash and investments, including the ₹19 cr Gen1e stake, less borrowings and leases), goes to net debt of ₹${n0(-cashPath[1])} cr at Mar-27E because we put the ₹176 cr Arinna payment and ~₹25 cr for the New Jersey plant through capex, and returns to net cash of ₹${n0(cashPath[3])} cr by Mar-29E. It holds working capital at FY26's ~37% of revenue, so ~₹0.37 of every extra rupee of revenue is tied up: close to the company's 125-130 days, and the main reason cash lags profit in our forecasts too.` },
    ],
  };
})();

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: General Atlantic is the largest promoter and a seller (57.7% before the IPO, 27.5% after Aug-2026); the founding family holds ~24%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (Dec-25 to Jun-26)' },
      { type: 'column', title: 'Promoter group ~60% to Jun-2026, 51.4% after the August block deals', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: 'BSE shareholding pattern via Screener.in; PTI (27-Aug-2026) for the post-sale figure' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. History FY20-FY26. EBITDA is after R&D and before other income (the company\'s "operating EBITDA"). Forecast other income is the Q1FY27 actual plus interest on the remaining IPO deposits and small recurring items; no one-offs are forecast. FY27E capex includes the Arinna and New Jersey purchases.' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after R&D, before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (FY27E incl. acquisitions)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, seasons, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'RUBICON.research.js')) ? require('./RUBICON.research') : null;
  const report = {
    symbol: 'RUBICON', listing: 'NSE: RUBICON · BSE: 544578', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Pharmaceuticals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, seasons, balance, ownershipBase, statements }) : [financials, seasons, balance, ownershipBase, statements].filter(Boolean),
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
