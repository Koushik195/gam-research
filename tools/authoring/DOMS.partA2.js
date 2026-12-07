// DOMS report, Part A (2): capital allocation and cash, balance sheet, ownership base, annotated statements.
const X = require('./DOMS.ctx');
const { C, F, A, n0, n1, ix, FY26, FY25, G, CAP, b, YRS, netDebt26 } = X;
const at = (k, fy) => A[k][ix(fy)];
const HY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const CFO = { FY22: 50.9, FY23: 173.3, FY24: 182.5, FY25: 183.3, FY26: 254.3 }, CPX = { FY22: 34.9, FY23: 136.3, FY24: 153.5, FY25: 213.3, FY26: 292.8 }; // Q1FY27 presentation p30
const fcfH = HY.map(y => Math.round(CFO[y] - CPX[y]));
const ndX = ['Mar-24', 'Mar-25', 'Mar-26', ...YRS.map(y => `Mar-${y.slice(2, 4)}E`)], ndV = [-135, -15, Math.round(netDebt26), ...F.treasury.map(t => Math.round(-t))];

const capital = {
  id: 'capital', nav: 'Capital allocation & cash', kicker: 'Capital allocation', title: `Capital allocation: every rupee goes back into capacity. Capex rose from ₹35 cr (FY22) to ₹${n0(FY26.capex)} cr (FY26) and stays at ₹250-275 cr a year; free cash was negative in FY25-26 and the IPO cash is spent`,
  blocks: [
    { p: `**Where the money came from.** The December 2023 IPO raised ~₹1,200 cr, mostly shares sold by existing holders; the company's own share was ₹${n1(C.listing.freshNetCr)} cr after costs, earmarked for the greenfield plant at Umbergaon. Operating cash flow was ₹${n0(CFO.FY24)} cr, ₹${n0(CFO.FY25)} cr and ₹${n0(CFO.FY26)} cr in FY24-26, below EBITDA because working capital grew with sales (inventory ₹225 cr → ₹377 cr in two years). **Where it went.** Capex of ₹${n0(CPX.FY24)} cr, ₹${n0(CPX.FY25)} cr and ₹${n0(CPX.FY26)} cr: land (the ~50-acre greenfield site, bought in January 2023; an 11-acre parcel next to the flagship plant; a building in Jammu), moulding machines, pen and pencil lines, an adhesives plant. Acquisitions took ₹70 cr (FY24, Micro Wood and others), ₹25 cr (FY25, Uniclan and Skido) and ₹16 cr (FY26, Super Treads) plus the Pioneer step-up; Reynolds (US$${C.reynolds.considerationUsdMn} mn plus stock) closed in July 2026. Dividends are small by policy (~10% of standalone profit; ₹${n1(FY26.dividendsPaid)} cr paid in FY26). In FY26 the company also repaid ₹${n1(FY26.debtRepaid)} cr of borrowings, including ₹${n1(G.directorLoansRepaidFy26)} cr of loans from its promoter-directors. Cash and bank balances fell from ₹306 cr (Mar-24) to ₹225 cr (Mar-25) and ₹62 cr (Mar-26).` },
    { pair: [
      { type: 'column', title: 'Capex has run ahead of operating cash flow since FY25', unit: '₹ crore; FY27-29E capex = GAM (guidance ₹250-275 cr in FY27)', x: [...HY, ...YRS], series: [{ name: 'Cash from operations', values: [...HY.map(y => CFO[y]), ...F.cfo.map(Math.round)], fmt: 'num' }, { name: 'Capex', values: [...HY.map(y => CPX[y]), ...F.capex], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p30; GAM estimates (engine CFO excludes interest income)' },
      { type: 'column', title: `Net debt incl. leases: net cash ₹135 cr at Mar-24 after the IPO, net debt ₹${n0(netDebt26)} cr at Mar-26; peaks ~₹${n0(-F.treasury[0])} cr at Mar-27E on our numbers`, unit: '₹ crore at March (positive = net debt); borrowings + leases − cash and bank − investments', x: ndX, series: [{ name: 'Net debt', values: ndV, fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Free cash flow and returns (₹ crore, consolidated)', head: ['', ...HY, 'Note'], wide: [6], rows: [
      ['Cash from operations', ...HY.map(y => n0(CFO[y])), 'After tax; FY26 working-capital build ₹82 cr'],
      ['Capex (incl. capital advances and leasehold land)', ...HY.map(y => n0(CPX[y])), 'Greenfield land and buildings, machines'],
      ['Free cash flow', ...fcfH.map(n0), 'Negative in FY25-26 on the capacity build'],
      ['Acquisitions (net of cash)', '0', '0', '71', '25', '16', 'Micro Wood, Skido, Uniclan, Super Treads'],
      ['ROCE (Screener)', ...HY.map(y => (at('roce', y) != null ? `${n1(at('roce', y))}%` : '–')), 'Falling as capital is added ahead of sales'],
      { hl: true, cells: ['**Cash and bank at March**', '16', '42', '306', '225', '62', '**IPO cash spent; net debt ₹' + n0(netDebt26) + ' cr at Mar-26 incl. ₹52 cr of leases**'] },
    ], source: 'Q1FY27 presentation p29-30; Screener.in ratios and balance sheet' } },
    { callout: `**The capital question: does the capex earn its keep?** Management's rule of thumb is ₹3 of sales for every ₹1 of capex once a plant is full (18-24 months); FY26 was 2.7x on gross fixed assets. The whole greenfield project will cost ₹850-1,000 cr including land and roughly double the 2 mn sq ft DOMS operates today. If it reaches 3x, it supports another ~₹2,500-3,000 cr of sales over five years: that is the growth case. The cost is visible already: ROCE fell from 34% (FY23) to 24% (FY26), free cash has been negative for two years, and on our numbers DOMS only turns free-cash positive in FY28E (₹${n0(F.fcf[1])} cr) and back to net cash by Mar-29E. A slower ramp would keep returns lower for longer.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: small net debt (₹${n0(netDebt26)} cr incl. leases at Mar-26) against ₹${n0(A.netWorth[b])} cr of equity; inventory of 105 days is the heavy item, and ₹26 cr of the debt is owed to promoter-directors`,
  blocks: [
    { p: `At Mar-26 equity attributable to shareholders was ₹${n0(A.netWorth[b])} cr (plus ₹82 cr of minority interests). Assets: property, plant and equipment ₹594 cr, capital work in progress ₹162 cr (the greenfield buildings), right-of-use assets ₹86 cr, goodwill ₹76 cr and intangibles ₹37 cr (from Uniclan and other purchases), inventory ₹377 cr (raw and packing material ~₹140 cr, work in progress ~₹55 cr, the rest finished and traded goods), receivables ₹164 cr, cash and bank ₹62 cr. Liabilities: borrowings ₹90 cr (long-term ₹38 cr, short-term ₹52 cr, including ₹${n1(G.directorLoansMar26)} cr of unsecured loans from directors), lease liabilities ₹52 cr, trade payables ₹125 cr. DOMS sells mostly through distributors on short credit (receivables ~26 days) but carries ~105 days of inventory: thousands of SKUs, a back-to-school season that needs stock built in Q4 and Q1, and wood that has to be seasoned. Payables are only ~35 days, so the cash cycle is ~96 days. CRISIL rates the company (rating updated on 6-Aug-2026).` },
    { pair: [
      { type: 'line', title: 'Working capital days: inventory 105, receivables 26, payables 35 (FY26)', unit: 'Days (Screener; inventory and payables on cost of goods)', x: HY, series: [{ name: 'Inventory days', values: HY.map(y => at('inventoryDays', y)), fmt: 'num' }, { name: 'Receivable days', values: HY.map(y => at('debtorDays', y)), fmt: 'num' }, { name: 'Payable days', values: HY.map(y => at('payableDays', y)), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'line', title: 'ROE: ~20% (FY26) to {{F.roe.0|pct}} in FY27E, ~20% again by FY29E on our numbers', unit: 'Return on average attributable equity (%); FY27-29E = GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'ROE', values: [at('roe', 'FY24'), at('roe', 'FY25'), at('roe', 'FY26'), ...F.roe].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Modelling notes.** (1) The engine counts lease liabilities as borrowings, so its "treasury" is cash less borrowings and leases: −₹${n0(netDebt26)} cr at Mar-26; it earns no yield while negative, so other income is built from sourced parts (see Forecasts). (2) Working capital is held at the FY26 level of ${n1(F.owcPct)}% of sales, so each ₹100 of extra revenue ties up ~₹15 of cash. (3) Capex is depreciated from the year it is spent (the engine holds CWIP flat), so we use ${X.AS.depRateOnGrossBlock}% on the gross block to land near the street's depreciation. (4) Net profit is attributable to DOMS shareholders (DOMS.patch.js) and forecast minorities sit in the tax line (28.5% = tax ~25.7% + minorities ~4% of profit). (5) Interest falls as debt is repaid from FY28E; some interest on the greenfield build is capitalised.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: promoters ${n1(G.promoterPctJun26)}% at June 2026 (the founding families ~44%, F.I.L.A. ${n1(G.filaPctJun26)}% after selling 7% in June); mutual funds rose to ~22%; free float is small`,
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions 25.9% at Jun-2026 (19.1% a quarter earlier); foreign 7.5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 74.95% at listing, 63.38% after F.I.L.A.\'s two sales', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 55, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts (Screener). Net profit is the profit attributable to DOMS shareholders (DOMS.patch.js replaces Screener\'s net profit, which includes minorities, with its "profit for EPS" and the annual-report figures for FY25-26). EPS before FY24 is on the pre-IPO share base as restated by Screener and is not comparable. Uniclan (Hygiene) is consolidated from 16-Sep-2024 and Super Treads from 1-Jun-2025. FY27-29E are GAM estimates (no exceptional items).' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost', flag: { type: 'pct', th: 30 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, as first reported)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (attributable)', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
