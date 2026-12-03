// Zydus Wellness report, Part A2: capital allocation (the three acquisitions), balance sheet and debt, ownership base,
// annotated statements, and the writer.
const fs = require('fs');
const path = require('path');
const X = require('./ZYDUSWELL.ctx3');
const { financials, margins, SRC } = require('./ZYDUSWELL');
const { RD, C, F, A, n0, n1, FY26, BS, ACQ, YRS, netDebt, netDebt26, ndToEbitda, ttmEbitda, intCover, termDebt, PATCH, BL, AMORT, SHARES, b } = X;
const NC = ACQ.comfortClick, NT = ACQ.naturell, HZ = ACQ.heinz, DIV = C.dividends.perShare;
const gwb = BS.goodwill + BS.otherIntangibles, dealsTotal = HZ.price + NT.cost + NC.cost;
const NDS = [['Mar-22', 190], ['Mar-23', 189], ['Mar-24', 11], ['Mar-25', 78], ['Mar-26', Math.round(netDebt26)], ...YRS.map((y, i) => [`Mar-${y.slice(2, 4)}E`, Math.round(netDebt[i + 1])])]; // Screener: borrowings incl. leases - cash - investments; Mar-26 and after incl. deferred consideration
const fcf3 = F.fcf.reduce((s, x) => s + x, 0), div3 = F.dividends.reduce((s, x) => s + x, 0);

const capital = {
  id: 'capital', nav: 'Acquisitions & capital', kicker: 'Capital allocation', title: `Capital allocation: ₹${n0(dealsTotal)} cr spent on three acquisitions since 2019, more than the company's whole net worth; they brought revenue, leadership in niches and a return on equity of 3-7%`,
  blocks: [
    { p: `Zydus Wellness is the product of three purchases. **Heinz India** (Complan, Glucon-D, Nycil; ₹${n0(HZ.price)} cr, completed 30-Jan-2019) more than tripled revenue and was paid for with new shares and ₹1,500 cr of debentures, which a ₹1,000 cr share issue repaid in FY21. **RiteBite Max Protein** (Naturell India; ₹${n0(NT.cost)} cr incl. a ₹${n0(NT.milestone)} cr milestone payment, completed 2-Dec-2024) cost about 3.3 times its ~₹${NT.revenueAtAcquisition} cr of sales and used up the cash pile. **Comfort Click** (UK online supplements; GBP ${NC.priceGbpMn} mn plus a GBP ${NC.profitTickerGbpMn} mn profit ticker, ₹${n0(NC.cost)} cr in all, completed 29-Aug-2025) was bought entirely with debt: a ~GBP 240 mn bridge loan at ~5%, refinanced into a three-year euro loan in the March 2026 quarter. The price was ~${NC.evToSales}x sales and ~${NC.evToEbitda}x EBITDA of the year to June 2025 (GBP ${NC.revenueGbpMn.FY25} mn and ~GBP ${NC.ebitdaGbpMn} mn). Capex is small (₹66-102 cr a year) and the dividend has stayed at ₹1.0-1.2 a share.` },
    { exhibit: { type: 'table', title: 'The three deals', head: ['', 'Heinz India', 'RiteBite Max Protein', 'Comfort Click'], rows: [
      ['Completed', '30-Jan-2019', '2-Dec-2024', '29-Aug-2025'],
      ['Price (₹ cr)', n0(HZ.price), `${n0(NT.cost)} (₹${n0(NT.upfront)} cr + ₹${n0(NT.milestone)} cr milestone)`, `${n0(NC.cost)} (₹${n0(NC.paid)} cr paid + ₹${n1(NC.deferred)} cr deferred)`],
      ['What was bought', 'Complan, Glucon-D, Nycil, Sampriti ghee; two plants', 'Protein bars, cookies, chips; made by third parties', 'WeightWorld, maxmedix, Animigo supplements; sold on Amazon and own sites in Europe'],
      ['Paid with', 'New shares and ₹1,500 cr of debentures (repaid from a ₹1,000 cr share issue in FY21)', 'Cash, liquid funds and short-term loans', 'Debt only: bridge loan, now a euro loan of ₹3,028 cr'],
      ['On the balance sheet (₹ cr)', `Goodwill ~₹3,920 cr, brands ₹539 cr; not amortised`, `Goodwill ₹${n1(NT.goodwill)} cr, brands ₹${n1(NT.brands)} cr (amortised)`, `Goodwill ₹${n1(NC.goodwill)} cr, brands ₹${n0(NC.brands)} cr (amortised over ${NC.amortisationYears} years), deferred tax liability ₹${n1(NC.dtlOnBrands)} cr`],
      ['What it earns', 'Glucon-D and Nycil lead their categories; Complan fell to #4-5 with ~4% of its market', 'Sales roughly doubled; EBITDA margin from zero to ~10%', `FY26 pro forma: revenue ₹${n0(NC.proFormaRevenue)} cr, profit before tax ₹${n1(NC.proFormaPbt)} cr: ~${n1(NC.proFormaPbt * 0.75 / NC.cost * 100)}% after tax on the price, before growth`],
    ], source: 'AR FY26 notes 3 and 45; PTI (Heinz deal, Oct-2018 and Jan-2019); Q1FY27 presentation (milestones); investor presentation Mar-2026; GAM' } },
    { pair: [
      { type: 'column', title: 'Return on equity: 21-27% before Heinz, 3-8% since', unit: 'Net profit ÷ average net worth (%); FY27-29E = GAM', x: 'fin.labels', from: 'FY16', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Dividend per share: ₹1.0-1.2, 50-60% of face value whatever the profit', unit: '₹ per share (post-split), by year earned', x: Object.keys(DIV), series: [{ name: 'Dividend', values: Object.values(DIV), fmt: 'n1' }], labels: 'all', source: 'Q4FY26 presentation slide 49; AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n0(246 + 380 + 226)],
      ['Capex', '(28)', '(66)', '(102)', '(196)'],
      ['Acquisitions, net of cash acquired (RiteBite, Comfort Click)', '–', '(352)', '(2,822)', '(3,174)'],
      ['Dividends', '(32)', '(32)', '(38)', '(102)'],
      ['Net borrowings raised / (repaid)', '32', '(139)', '2,829', '2,722'],
      { hl: true, cells: ['**Net debt at year-end (company definition)**', '7.6', n1(BS.netDebtMar25), `**${n0(BS.netDebt)}**`, 'Borrowings less cash, deposits and liquid funds'] },
    ], source: 'AR FY26 consolidated cash flow and notes 4-5 to it; Screener.in cash-flow schedules' } },
    { callout: `**The capital question.** ₹${n0(gwb)} cr of goodwill and brands is ${Math.round(gwb / BS.totalAssets * 100)}% of total assets and ${Math.round(gwb / BS.equity * 100)}% of net worth: without them the book value is negative. That is why return on equity has been 3-7% since 2019 against 21-27% before, and why even our FY29E forecast reaches only {{F.roe.2|pct}}. Comfort Click adds to earnings per share only because it was bought with a euro loan costing ~3%; on the price paid it earns ~5-6% after tax today. The deal makes sense if Comfort Click keeps growing 15-20% a year; it destroys value if growth stops. Management says no divestments and no equity raise are planned.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(BS.netDebt)} cr of net debt from nothing a year earlier, ${n1(ndToEbitda[0])}x FY26 EBITDA; we see ${n1(ndToEbitda[3])}x by FY29E, with most of the euro loan needing refinancing`,
  blocks: [
    { p: `Net debt was ₹${n1(BS.netDebtMar25)} cr at Mar-25 and ₹${n0(BS.netDebt)} cr at Mar-26 (0.53x equity). It is almost all one loan: ₹${n0(BS.euroLoan)} cr in euros, unsecured, at EURIBOR plus a margin, repayable within three years (by FY29), sitting in the UK holding company that bought Comfort Click. On top are ₹${n0(BS.workingCapitalLoans)} cr of working-capital loans, ₹${n1(BS.leases)} cr of leases and ₹${n1(BS.deferredConsideration)} cr still owed to Comfort Click's sellers; cash and liquid funds are ₹${n0(BS.grossCash)} cr. Including leases and the deferred payment, net debt is ₹${n0(netDebt26)} cr: ${n1(ndToEbitda[0])}x FY26 EBITDA, or ${n1(netDebt26 / ttmEbitda)}x the ₹${n0(ttmEbitda)} cr earned in the twelve months to June 2026. The loan is cheap (finance cost fell from ₹38.7 cr in Q4FY26 to ₹26.3 cr in Q1FY27 after the switch to euros) but it carries two risks: the rate floats, and the rupee value of the debt moves with the euro (borrowings rose ₹${n0(C.debt.fxOnBorrowingsFy26)} cr in FY26 on currency alone). Comfort Click's pound and euro income is a partial hedge. The company has no credit rating and says it met all loan covenants.` },
    { pair: [
      { type: 'column', title: `Net debt: ₹${n0(NDS[4][1])} cr at Mar-26, ₹${n0(NDS[7][1])} cr by Mar-29E`, unit: '₹ crore; borrowings incl. leases less cash and liquid investments (Mar-26 on incl. deferred consideration); FY27-29E = GAM', x: NDS.map(x => x[0]), series: [{ name: 'Net debt', values: NDS.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets; AR FY26; GAM estimates' },
      { type: 'line', title: 'Working capital: five to six months of inventory', unit: 'Days (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'The debt path in our model (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['EBITDA', n0(A.ebitda[b]), ...F.ebitda.map(n0)], ['Free cash flow (after capex and working capital)', n0(226 - 102), ...F.fcf.map(n0)], ['Dividends', '(38)', ...F.dividends.map(d => `(${n0(d)})`)],
      { hl: true, cells: ['**Net debt at year-end (incl. leases and deferred consideration)**', `**${n0(netDebt[0])}**`, ...netDebt.slice(1).map(v => `**${n0(v)}**`)] },
      ['Net debt ÷ EBITDA (x)', n1(ndToEbitda[0]), ...ndToEbitda.slice(1).map(n1)], ['Finance cost', n1(FY26.financeCost), ...F.interest.map(n0)], ['EBIT ÷ finance cost (x)', n1((FY26.ebitda - FY26.dep) / FY26.financeCost), ...intCover.map(n1)],
      ['Term debt assumed (euro loan and secured loan)', n0(termDebt[0]), ...termDebt.slice(1).map(n0)],
    ], source: 'AR FY26; GAM estimates (interest = 3.0% on average term debt + ₹14 cr; see the forecasts chapter)' } },
    { callout: `**The repayment arithmetic.** Over FY27-29E we forecast ₹${n0(fcf3)} cr of free cash flow and ₹${n0(div3)} cr of dividends, so about ₹${n0(fcf3 - div3)} cr of debt is repaid from the business against a ₹${n0(BS.euroLoan)} cr loan due by FY29. Roughly ₹${n0(Math.round((termDebt[3]) / 100) * 100)} cr will have to be refinanced, or replaced with equity (the CFO kept "a mix of equity or borrowing" open in Nov-2025, and says there is no plan now). A parent that owns 57.6% makes refinancing easy; it does not make the debt disappear.` },
    { callout: `**Modelling notes.** (1) Screener's "other liabilities" carry ₹${n1(PATCH.X)} cr that is not working capital (deferred tax on the acquired brands, the deferred payment for Comfort Click, tax balances). ZYDUSWELL.patch.js takes it out, so the model's working capital is 20.9% of FY26 sales instead of 7.4%; in the Excel model the offset shows as ₹${n1(PATCH.MOVE)} cr of "investments" and a negative capital work-in-progress line, neither of which is real. (2) The engine applies that 20.9% to all of FY27E's revenue growth, but most of that growth is Comfort Click being counted for twelve months instead of seven, and its stock is already on the balance sheet. FY27E working-capital outflow (₹{{F.owcChange.0|num}} cr) is therefore ~₹150 cr too high and net debt ~₹5 a share too high in the DCF and EV/EBITDA cross-checks; the P/E target is not affected beyond ~₹4 cr of interest. (3) The engine does not revalue the euro loan for currency moves.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Zydus group 69.6%, three mutual funds 17.5%, foreign funds 3.3%; a free float of 30%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds hold ~19%, foreign funds ~3%; little change in three years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 69.6% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts. FY19 includes two months of Heinz India (from 30-Jan-2019); FY25 four months of RiteBite Max Protein (from 2-Dec-2024); FY26 seven months of Comfort Click (from 29-Aug-2025). Screener\'s "other income" line includes exceptional items. Per-share figures are on post-split shares (1:5, record date 18-Sep-2025). FY26 net profit and EPS are the audited figures (₹197.2 cr; ₹6.20). Forecast years (FY27-29E) are GAM estimates; forecast EPS is after ~₹196 cr a year of brand amortisation.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 60 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 100 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation & amortisation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'ZYDUSWELL.research.js')) ? require('./ZYDUSWELL.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'ZYDUSWELL', listing: 'NSE: ZYDUSWELL · BSE: 531335', date: '30 September 2026', rating: B?.rating || X.rating, analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
