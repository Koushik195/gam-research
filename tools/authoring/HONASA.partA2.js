// Honasa report, Part A (2): capital allocation and cash, balance sheet, ownership base, annotated statements.
const X = require('./HONASA.ctx');
const { C, F, A, n0, n1, ix, FY26, T, G, b, YRS, netCash26, LEASES } = X;
const IPO = C.ipo, ACQ = C.acquisitions.items, btm = ACQ.find(a => /BTM/.test(a.name));
const yrs = ['FY24', 'FY25', 'FY26'], at = (k, fy) => A[k][ix(fy)];
const gross24 = T.mar24.cashAndBank + T.mar24.investments + T.mar24.depositsOver12m;
const trX = ['Mar-24', 'Mar-25', 'Mar-26', ...YRS.map(y => `Mar-${y.slice(2, 4)}E`)], trV = [Math.round(gross24), Math.round(T.mar25.gross), Math.round(T.mar26.gross), ...F.treasury.map(t => Math.round(t + LEASES))];
const ipoUsed = IPO.use.reduce((t, u) => t + u.used, 0);

const capital = {
  id: 'capital', nav: 'Capital allocation & cash', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(T.mar26.gross)} cr of cash and deposits, no debt, ₹${n0(FY26.freeCash)} cr of free cash in FY26; the cash funds acquisitions (₹198 cr for Reginald Men) and, from FY26, a 50% dividend`,
  blocks: [
    { p: `**Where the money came from.** Before listing Honasa raised venture money (Peak XV, Sequoia, Sofina, Stellaris and others), and at the November 2023 IPO it raised ₹${n0(IPO.freshNet + IPO.freshExpenses)} cr of new money (₹${n0(IPO.freshNet)} cr net), the rest of the issue being shares sold by existing holders. By March 2026 ₹${n0(ipoUsed)} cr of the net proceeds was spent: ₹${n0(IPO.use[0].used)} cr on advertising, ₹${n0(IPO.use[3].used)} cr on general purposes and acquisitions, and only ₹${n1(IPO.use[1].used + IPO.use[2].used)} cr of the ₹${n1(IPO.use[1].plan + IPO.use[2].plan)} cr earmarked for exclusive brand outlets and BBlunt salons; ₹${n1(IPO.unspent)} cr was unspent. **Where it went.** The business itself now produces cash: operating cash flow ₹${n0(at('cfo', 'FY24'))} cr, ₹${n0(at('cfo', 'FY25'))} cr and ₹${n0(at('cfo', 'FY26'))} cr in FY24-FY26, with capex of only ₹${n0(at('capex', 'FY24'))}-${n0(at('capex', 'FY25'))} cr a year (products are made by contract manufacturers) and working capital that is negative (the company puts it at −14 days). In FY26 it bought 95% of Reginald Men for ₹${n1(btm.cost)} cr (the last 5% at a pre-agreed price later), 25% of Fang Oral Care for ₹10 cr, and declared its first dividend (₹${FY26.dividendPerShare} a share, ~₹${FY26.dividendCr} cr). A ₹135 cr deal for 58% of Fluence Pharma (nutraceuticals) was approved in June 2026 and called off in August when closing conditions were not met. Treasury was ₹${n0(T.mar25.gross)} cr at Mar-25 and ₹${n0(T.mar26.gross)} cr at Mar-26.` },
    { pair: [
      { type: 'column', title: `Cash, deposits and debt funds: ₹${n0(T.mar26.gross)} cr at Mar-26; ~₹${n0(trV[5])} cr by Mar-29E on our numbers`, unit: '₹ crore at March: cash, bank and long-term deposits, mutual funds and bonds; Mar-27E onwards = GAM model (net treasury + ₹135 cr of leases)', x: trX, series: [{ name: 'Gross treasury', values: trV, fmt: 'num' }], labels: 'all', source: 'AR FY24 and FY26; GAM estimates' },
      { type: 'column', title: 'Operating cash flow has run above EBITDA since FY24 (negative working capital, interest received outside)', unit: '₹ crore (Screener)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EBITDA', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('ebitda', y)), fmt: 'num' }, { name: 'Cash from operations', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('cfo', y)), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', ...yrs, 'Note'], wide: [4], rows: [
      ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), 'FY25 hit by the inventory reset; FY26 after ₹60 cr of tax and a ₹60 cr working-capital build (receivables +₹66 cr)'],
      ['Capex', ...yrs.map(y => n0(at('capex', y))), 'Offices, lab, salons; leases are separate (below)'],
      ['Acquisitions and stakes', '–', '–', '202', `Reginald Men (₹${n0(btm.cost)} cr less ₹6 cr of its cash) and Fang Oral Care (₹10 cr)`],
      ['Lease payments (principal + interest)', '26', '36', '38', 'Offices, warehouses, salons'],
      ['New equity', '363', '5', '0', 'FY24: IPO fresh issue; later years ESOP exercises'],
      ['Dividends paid', '–', '–', '–', `First dividend (₹${FY26.dividendCr} cr) paid in FY27 after the 28-Aug-2026 record date`],
      { hl: true, cells: ['**Gross treasury at March**', `**${n0(gross24)}**`, `**${n0(T.mar25.gross)}**`, `**${n0(T.mar26.gross)}**`, `**Plus ₹${n1(T.mar26.accruedInterest)} cr of accrued interest at Mar-26; leases ₹${n0(T.mar26.leases)} cr**`] },
    ], source: 'Screener.in cash flow; Q4FY26 presentation (cash-flow summary); AR FY24, FY26 notes 5, 7, 8, 13, 14, 41, 45' } },
    { callout: `**The capital question: what is the cash for?** Honasa holds ~₹1,040 cr (7% of its market value) and adds ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr a year of free cash on our numbers. Management's stated uses are acquisitions that bring brands or capability (Reginald Men worked: revenue doubled in two quarters), new categories (fragrance, nutraceuticals through Honasa Health) and dividends (a 25-75% payout policy adopted in August 2026). The record is mixed: Momspresso (₹152 cr in 2021-22) was written off within a year and Fluence was abandoned at the closing stage. We model no acquisitions and a 50% payout, so net treasury rises to ~₹${n0(F.treasury[2])} cr by Mar-29E; at ~7% that cash earns ~₹${n0(F.otherIncome[2])} cr a year, ${Math.round(F.otherIncome[2] / F.pbt[2] * 100)}% of FY29E profit before tax. A large acquisition would lower that income; one that works would add more than it costs.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: no borrowings, ₹${n0(T.mar26.gross)} cr of treasury against ₹${n0(T.mar26.leases)} cr of leases, negative working capital; ₹353 cr of goodwill and brands, of which ₹200 cr came with Reginald Men`,
  blocks: [
    { p: `At Mar-26 equity was ₹${n0(A.netWorth[b])} cr. Assets: treasury ₹${n0(T.mar26.gross)} cr (mutual funds and bonds ₹${n0(T.mar26.currentInvestments + T.mar26.nonCurrentInvestments)} cr, bank deposits over twelve months ₹${n0(T.mar26.depositsOver12m)} cr, shorter deposits ₹${n0(T.mar26.otherBank)} cr, cash ₹${n0(T.mar26.cash)} cr) plus ₹${n1(T.mar26.accruedInterest)} cr of interest accrued; goodwill ₹172 cr and other intangibles ₹181 cr (the Dr. Sheth's and BBlunt brands from 2022, ₹103 cr at Mar-25, and Reginald Men's ₹79 cr brand from 2026); right-of-use assets ₹114 cr; inventory ₹165 cr; receivables ₹198 cr (net of ₹22.6 cr of credit-impaired receivables, fully provided); ₹58 cr of GST and other balances with government. Liabilities: trade payables ₹378 cr, lease liabilities ₹${n0(T.mar26.leases)} cr and a ₹10.8 cr obligation to buy the last 5% of Reginald Men. Receivable days rose from 23 to 30 in FY26 as general and modern trade grew; inventory days fell from 105 to 92 (on cost of goods); payable days ~193. Contingent items are small (bank guarantees ₹34 cr; the UAE distributor dispute, where a Dubai appeal court cut the award to AED1.75 mn and an Indian arbitral tribunal ruled for Honasa in May 2026).` },
    { pair: [
      { type: 'line', title: 'Working capital days: receivables up to 30 as offline grows; payables still far above inventory + receivables', unit: 'Days (Screener; inventory and payables on cost of goods)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Receivable days', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('debtorDays', y)), fmt: 'num' }, { name: 'Inventory days', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('inventoryDays', y)), fmt: 'num' }, { name: 'Payable days', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('payableDays', y)), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'line', title: 'ROE: 6% (FY25) to 15% (FY26); ~23% by FY29E on our forecasts, held down by idle cash', unit: 'Return on average equity (%); FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'ROE', values: [at('roe', 'FY25'), at('roe', 'FY26'), ...F.roe].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Modelling notes.** (1) The engine counts lease liabilities (₹${n0(T.mar26.leases)} cr) as borrowings, so its "treasury" is net of leases: ₹${n0(netCash26)} cr at Mar-26 = cash and short deposits ₹214 cr + investments ₹272 cr + deposits over twelve months ₹${n0(T.mar26.depositsOver12m)} cr (added through otherTreasury, because Screener leaves them in other assets) − leases. (2) Other income is built from that balance and three sourced parts (see Forecasts), not held flat. (3) Working capital is held at the FY26 level of ${n1(F.owcPct)}% of sales, close to zero, so growth neither consumes nor releases cash. (4) New leases are added to capex (₹${F.capex.join('/')} cr), because the engine has no lease line. (5) Goodwill and brands (~₹350 cr) sit in the gross block but are not amortised, which is why the depreciation rate on the block is ${X.AS.depRateOnGrossBlock}%.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: the founders hold ${n1(G.promoterPctJun26)}%; pre-IPO venture investors still held ~24% at June 2026 and keep selling; Indian institutions rose from 16% to 22% in two years`,
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions: foreign 13.6%, domestic 21.6% at Jun-2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters (Varun and Ghazal Alagh): ~35% since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts (Screener; HONASA.patch.js removes Screener\'s two standalone columns, FY19-FY20, so history starts at FY21, and restates the cover\'s share count). FY21\'s ₹1,332 cr loss and the FY21-FY23 "borrowings" reflect compulsorily convertible preference shares carried as liabilities at fair value before the IPO; they converted into equity before listing. Revenue is reported (after the Flipkart settlement netting from Q2FY26); EBITDA is before other income; Screener\'s "other income" line nets exceptional items (FY23 −₹155 cr impairment; FY26 −₹5 cr labour codes). FY27-29E are GAM estimates (no exceptional items).' },
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'interest', name: 'Finance cost (leases)', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, as first reported)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
