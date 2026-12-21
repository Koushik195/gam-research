// NBCC report, part 3: order book and conversion, PMC fee margin, redevelopment / land monetisation / own real estate
// (with Amrapali and Supertech), client money and what is NBCC's own cash, subsidiaries and minorities, moat.
const X = require('./NBCC.ctx');
const { C, D, A, F, AS, n0, n1, n2, rup, b, Q1, FY26, SA, SQ, QL, shares, mcap, TRE0 } = X;
const OB = FY26.orderBook, G = Q1.guidance, B = FY26.balance, PR = C.projects, SUB = FY26.subs, ST = FY26.standalone, OI = FY26.otherIncomeBreakup;
const ENT = [['NBCC (parent)', OB.split.NBCC, Q1.orderBookSplit.NBCC], ['HSCC (India)', OB.split.HSCC, Q1.orderBookSplit.HSCC], ['Hindustan Steelworks Construction', OB.split.HSCL, Q1.orderBookSplit.HSCL], ['NBCC Services', OB.split.NSL, Q1.orderBookSplit.NSL]];
const conv = A.sales[b] / OB.mar25 * 100, runYears = Q1.running / A.sales[b];
// Our arithmetic: subsidiaries = consolidated less standalone (ignores intra-group eliminations)
const subRev = FY26.revenue - ST.revenue, subEb = FY26.ebitdaCompany - ST.ebitda, subRevP = FY26.revenuePrev - ST.revenuePrev, subEbP = FY26.ebitdaCompanyPrev - ST.ebitdaPrev;
const q1SubEb = Q1.ebitdaCompany - Q1.standalone.ebitda;
const tx = 1 - AS.taxRate[1] / 100, eps1pp = F.sales[1] * 0.01 * tx / shares;
const owed = B.clientAdvances + B.depositsFromContractors;

const orders = {
  id: 'orders', nav: 'Order book & conversion', kicker: 'Order book', title: `Order book: ₹${n0(Q1.orderBook)} cr on paper, ₹${n0(Q1.running)} cr being built`,
  blocks: [
    { p: `NBCC's order book was ₹${n0(OB.mar26)} cr at March 2026 and ₹${n0(Q1.orderBook)} cr at June 2026: ${n1(Q1.orderBook / A.sales[b])} years of FY26 revenue. That ratio says little about the next two years. The company itself splits the book in two: **running** projects, which have been awarded to contractors and are being built, were ₹${n0(Q1.running)} cr (${n1(runYears)} years of revenue); the other ₹${n0(Q1.yetToStart)} cr is "yet to award/start". Revenue comes only from the first part. In FY26 NBCC turned ${n1(conv)}% of its opening order book into revenue.` },
    { pair: [
      { type: 'column', title: 'Order book: running and yet to start', unit: '₹ crore', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Running', values: [OB.running, Q1.running], fmt: 'num' }, { name: 'Yet to award or start', values: [OB.yetToStart, Q1.yetToStart], fmt: 'num' }], labels: 'all', source: 'NBCC Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: `New business secured: ₹${n0(OB.businessSecuredFY25)} cr in FY25, ₹${n0(OB.businessSecured)} cr in FY26`, unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Business secured', values: [OB.businessSecuredFY25, OB.businessSecured, Q1.businessSecured], fmt: 'num' }], labels: 'all', source: 'NBCC presentations (FY26, Q1FY27); press reports of the FY25 results (FY25)' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by company (₹ crore)', head: ['Company', 'Mar-2026', 'Jun-2026', 'Share'], rows: [
      ...ENT.map(e => [e[0], n0(e[1]), n0(e[2]), `${Math.round(e[2] / Q1.orderBook * 100)}%`]),
      { hl: true, cells: ['**Total**', `**${n0(OB.mar26)}**`, `**${n0(Q1.orderBook)}**`, '**100%**'] },
      ['of which running', n0(OB.running), n0(Q1.running), `${Math.round(Q1.running / Q1.orderBook * 100)}%`],
      ['of which yet to award or start', n0(OB.yetToStart), n0(Q1.yetToStart), `${Math.round(Q1.yetToStart / Q1.orderBook * 100)}%`],
    ], source: 'NBCC Q4FY26 presentation (pages 16-17); Q1FY27 presentation (11-Aug-2026)' } },
    { callout: `**Why so much has not started.** ${rup(PR.stalledOrders)}. A redevelopment project needs statutory approvals, including environmental clearance, and seed money to begin before any space can be sold; the chairman called seed money "the main constraint apart from other approvals" in August 2026, and NBCC has signed an agreement with HUDCO to lend it where a government gives a guarantee. In FY26 NBCC awarded ₹${n0(OB.worksAwarded)} cr of work to contractors and ₹${n0(Q1.worksAwarded)} cr in Q1FY27; management aims to award ₹20,000-25,000 cr in FY27. **Our revenue forecast (₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr) needs about ₹15,000-19,000 cr of work to reach site each year**, more than FY26's awards but well under what management aims for. New business does not limit the forecast; awards do.` },
  ],
};

const fees = {
  id: 'fees', nav: 'PMC fee margin', kicker: 'The margin question', title: `PMC fee margin: about 5% of project cost; each point is ₹${n2(eps1pp)} of FY28E EPS`,
  blocks: [
    { p: `Because NBCC books the whole project cost as revenue, its EBITDA margin is close to its fee net of its own costs. Employee cost was ₹${n0(FY26.employee)} cr in FY26 (${n1(FY26.employee / FY26.revenue * 100)}% of revenue) and other expenses ₹${n0(FY26.otherExpenses)} cr. The consolidated EBITDA margin before other income was ${n1(A.ebitdaMargin[b - 2])}%, ${n1(A.ebitdaMargin[b - 1])}% and ${n1(A.ebitdaMargin[b])}% in FY24-26. The parent earns more than the subsidiaries: on the company's figures the parent's FY26 EBITDA was ₹${n0(ST.ebitda)} cr on revenue of ₹${n0(ST.revenue)} cr (${n1(ST.ebitda / ST.revenue * 100)}%), which leaves about ₹${n0(subEb)} cr on ₹${n0(subRev)} cr (${n1(subEb / subRev * 100)}%) for the subsidiaries (our arithmetic: consolidated less standalone). Management said in August 2026 that HSCC and HSCL had been quoting fees of about 2% against overheads of 3-4%, and that HSCC gave up one such contract.` },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA margin: 3.6-6.0% in FY25-26, 6.9% in Q1FY27', unit: 'Consolidated EBITDA margin before other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'column', title: 'Parent and subsidiaries: EBITDA margin', unit: 'EBITDA ÷ revenue (%), company definition', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Parent (standalone)', values: [ST.ebitdaPrev / ST.revenuePrev, ST.ebitda / ST.revenue, Q1.standalone.ebitda / Q1.standalone.revenue].map(v => Math.round(v * 1000) / 10), fmt: 'pct' }, { name: 'Subsidiaries (consolidated less standalone)', values: [subEbP / subRevP, subEb / subRev, q1SubEb / Q1.subsidiariesRevenue].map(v => Math.round(v * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'NBCC results and presentations; subsidiaries are our arithmetic and ignore intra-group eliminations' },
    ] },
    { p: `**What moved the margin in Q1FY27.** Consolidated EBITDA was ₹${n0(Q1.ebitdaCompany)} cr (${n2(Q1.marginCompany)}% of revenue) against ₹${n0(Q1.ebitdaCompanyPrev)} cr (${n2(Q1.marginCompanyPrev)}%). The chairman's explanation on the call: "In redevelopment projects, we are getting two types of fees. One is PMC fee ... The other one is marketing fee. During this quarter, we got marketing fees through selling Bharat Business Park. So wherein the expenses will be less and we are getting good profit margin." Marketing fees arrive when property is auctioned, not when concrete is poured, so they are lumpy: the commercial space at Sarojini Nagar is now sold, and the next sales are about ₹12,450 cr of flats from August 2026 onwards.` },
    { exhibit: { type: 'table', title: 'What is known about fee rates', head: ['Work', 'Fee', 'Source'], wide: [1], rows: [
      ['Amrapali (court-appointed)', '8% PMC fee and 1% marketing fee; about ₹8,000 cr of work done so far at about 9%', 'Management, Q1FY27 call'],
      ['Redevelopment colonies', 'A PMC fee on construction and a marketing fee on sales; rates not published', 'Q1FY27 call'],
      ['HSCC and HSCL (competitive quotes)', 'About 2% quoted against overheads of 3-4%', 'Management, Q1FY27 call'],
      ['Whole company', `EBITDA ${n1(A.ebitdaMargin[b])}% of revenue in FY26; management guides 6.5-7% "minimum"`, 'Screener.in; Q1FY27 call'],
    ], source: 'NBCC Q1FY27 call (12-Aug-2026); GAM Research. Fee rates on individual contracts are not published' } },
    { callout: `**Our view.** We forecast {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: above FY24-26 because more of the work is redevelopment and court-appointed housing, which pay better than budget-funded PMC, and because loss-making subsidiary contracts are being closed; below management's 6.5-7% because one quarter with a large marketing fee is not a run-rate (the four quarters to June 2026 averaged ${n1((SQ.slice(-4).reduce((s, q) => s + q.ebitda, 0)) / (SQ.slice(-4).reduce((s, q) => s + q.rev, 0)) * 100)}%). FY26's EBITDA also contains ₹${n0(FY26.creditBalancesWrittenBack)} cr of old credit balances written back and ₹${n0(FY26.writeOffs)} cr of write-offs; the net is small, but it means the reported margin is not a pure fee.` },
  ],
};

const redevelopment = {
  id: 'redevelopment', nav: 'Redevelopment & real estate', kicker: 'Land monetisation', title: 'Redevelopment and real estate: NBCC sells government land for a fee, and is starting to buy property with its own money',
  blocks: [
    { exhibit: { type: 'table', title: 'The projects that are paid for by selling property', head: ['Project', 'Where it stands', 'NBCC\'s role'], wide: [1], rows: [
      ['Delhi colonies (GPRA)', rup(PR.gpra), 'PMC fee and marketing fee; the land and the sale proceeds belong to the government'],
      ['Amrapali, Noida and Greater Noida', rup(PR.amrapali), 'Court-appointed project manager; lends seed money'],
      ['Supertech', rup(PR.supertech), 'Court-appointed project manager'],
      ['State projects', rup(PR.stalledOrders), 'PMC on the self-financing model'],
    ], source: 'NBCC Q4FY26 presentation (pages 29-38); Q1FY27 call (12-Aug-2026)' } },
    { p: `**NBCC's own property is a small part of profit today and a growing part of its balance sheet.** Real-estate revenue was ₹${n0(FY26.segments.revenue.realEstate)} cr in FY26. Inventories were ₹${n0(B.inventories)} cr at March 2026 (₹${n0(B.inventoriesPrev)} cr a year earlier): land ₹${n0(B.landBank)} cr, work in progress ₹${n0(B.reWip)} cr and completed stock ₹${n0(B.reCompleted)} cr.` },
    { exhibit: { type: 'table', title: 'Where NBCC\'s own money is going', head: ['Item', 'Detail', 'What we assume'], wide: [1], rows: [
      ['Tower at Bharat Business Park', rup(PR.tower), `₹${n0(AS.capex[0] - 40)} / ${n0(AS.capex[1] - 40)} / ${n0(AS.capex[2] - 40)} cr of capex in FY27-29E (our phasing); no rent or resale gain in our forecasts`],
      ['Ghitorni, Delhi', rup(PR.ghitorni), 'No revenue before FY29E'],
      ['Sector 37D, Gurugram', rup(PR.greenView), `Part of the ₹${n0(AS.businessLines.FY29E.realEstate)} cr of real-estate revenue we take for FY29E; management's ₹1,200 cr of profit at handover is not in our numbers`],
      ['Seed money to stalled projects', `₹${n0(B.seedMoney.total)} cr lent, of which ₹${n0(B.seedMoney.amrapali)} cr to Amrapali, due ${B.seedMoney.amrapaliDue.split(' (')[0]} (extended from 31-Mar-2026); interest of ₹${n1(OI.seedMoneyInterest)} cr in FY26`, 'Repaid on the due date; counted in our net treasury'],
      ['REIT', rup(PR.reit), 'Not in our numbers'],
    ], source: 'NBCC AR FY26 (notes 12, 17, 64, emphasis-of-matter paragraphs); Q3FY26 and Q1FY27 calls; GAM Research' } },
    { callout: `**The change to watch.** A project manager that earns a fee on other people's money is a different business from a developer that buys land and towers. The tower alone costs about ₹1,374 cr, more than the ₹939 cr of cash management called its own in December 2025, and the Green View project in Gurugram shows what can go wrong in own development: cumulative provisions and write-offs of ₹${n0(B.greenViewCumulative)} cr on a housing project that had to be vacated and is being demolished. Management presents the tower as a bargain (bought at the auction's base price). We value the fee business and count the property spending as capex with no return in the forecast period; that is conservative if the tower is let or resold well, and right if it is not.` },
  ],
};

const clientCash = {
  id: 'clientcash', nav: 'Client money & own cash', kicker: 'Whose cash', title: `Client money: ₹${n0(B.bankTotal)} cr in the bank is not ₹${n0(B.bankTotal / shares)} a share of free cash`,
  blocks: [
    { p: `Stock screens show NBCC with ₹${n0(A.cash[b])} cr of cash and no debt, ${Math.round(A.cash[b] / mcap * 100)}% of its market value of ₹${n0(mcap)} cr. Taking that off the price would make the stock look far cheaper than it is. Clients pay NBCC in advance; NBCC holds the money, mostly in accounts kept separately for each client, and pays contractors from it. The interest on those accounts goes back to the client: in FY26 NBCC earned ₹${n0(OI.bankInterestGross)} cr on bank deposits and passed ₹${n0(OI.bankInterestPassedToClients)} cr of it on.` },
    { exhibit: { type: 'table', title: 'The cash and who has a claim on it (₹ crore, 31-Mar-2026, consolidated)', head: ['', 'Mar-2026', 'Mar-2025', 'Note'], wide: [3], rows: [
      ['Bank balances and deposits', n0(B.bankTotal), n0(B.bankTotalPrev), 'Cash and cash equivalents, other bank balances and deposits shown under other assets'],
      ['of which held in separate accounts for clients', n0(B.heldForClients), n0(B.heldForClientsPrev), 'Stated in the notes; interest belongs to the client'],
      ['of which deposits under lien and a fund held for the government', n0(B.depositsUnderLien + B.vrsFundHeldForGovt), '–', 'Not available to NBCC'],
      ['Advances from clients', n0(B.clientAdvances), n0(B.clientAdvancesPrev), 'Money received for work not yet done'],
      ['Deposits and retention money from contractors', n0(B.depositsFromContractors), n0(B.depositsFromContractorsPrev), 'Returned when the work is accepted'],
      ['Trade payables less trade receivables', n0(B.tradePayables - B.tradeReceivables), n0(B.tradePayablesPrev - B.tradeReceivablesPrev), 'NBCC owes contractors more than clients owe it'],
      { hl: true, cells: ['**Cash management calls its own**', '**939 (Dec-2025)**', '–', 'Consolidated; ₹244 cr on the parent\'s books. ₹666 cr at 30-Jun-2026 (basis not stated)'] },
    ], source: 'NBCC AR FY26 (notes 15-17, 28-30); Q3FY26 call (16-Feb-2026); Q1FY27 call (12-Aug-2026)' } },
    { callout: `**How we treat it.** (1) We count ₹939 cr of own cash plus ₹${n0(B.seedMoney.total)} cr of seed money as net treasury (₹${n0(TRE0)} cr, ₹${n1(TRE0 / shares)} a share, ${Math.round(TRE0 / mcap * 100)}% of market value); advances and deposits owed to others (₹${n0(owed)} cr) are not NBCC's to distribute. (2) The interest NBCC does keep (₹${n0(OI.bankInterestKept)} cr in FY26 on bank deposits, plus ₹${n0(OI.contractorAdvanceInterest)} cr on advances to contractors) is real income and is in our forecasts as other income; it is ${Math.round((OI.bankInterestKept + OI.contractorAdvanceInterest) / FY26.pbtBeforeExceptional * 100)}% of profit before tax and exceptional items. (3) A P/E already values that income; adding the cash on top would count it twice. The company does not disclose own cash in its accounts, and the two figures management has given are on different or unstated bases: this is a data gap we flag.` },
  ],
};

const subs = {
  id: 'subs', nav: 'Subsidiaries & minorities', kicker: 'Group', title: `Subsidiaries: a quarter of revenue, about ${Math.round((SUB.HSCC.pat + SUB.HSCL.pat * 0.51 + SUB.NSL.pat) / FY26.patOwners * 100)}% of profit`,
  blocks: [
    { exhibit: { type: 'table', title: 'Subsidiaries in FY26 (₹ crore, before intra-group eliminations)', head: ['Company', 'NBCC owns', 'Revenue', 'Net profit', 'Net worth', 'What it does and what is changing'], wide: [5], rows: [
      ['HSCC (India)', '100%', n0(SUB.HSCC.revenue), n1(SUB.HSCC.pat), n0(SUB.HSCC.netWorth), 'Consultant for hospitals and medical colleges. Being merged into NBCC: application filed with the Ministry of Corporate Affairs on 17-Jul-2026. It gave up a Maharashtra health contract taken at a 2% fee, about ₹300 cr of revenue'],
      ['Hindustan Steelworks Construction (HSCL)', '51%', n0(SUB.HSCL.revenue), n1(SUB.HSCL.pat), n0(SUB.HSCL.netWorth), 'Construction company set up in 1964 under the Ministry of Steel, which built the integrated steel plants; NBCC bought 51% in 2017. Outside holders own the other 49%'],
      ['NBCC Services', '100%', n0(SUB.NSL.revenue), n1(SUB.NSL.pat), n0(SUB.NSL.netWorth), 'Maintenance of buildings after construction; sustainability and heritage-restoration projects'],
    ], source: 'NBCC AR FY26 (note 55, Form AOC-1); Q1FY27 call (12-Aug-2026)' } },
    { p: `**Minorities are small.** Only HSCL has outside holders. Their share of FY26 profit was ₹${n1(FY26.minority)} cr (₹${n1(FY26.minorityPrev)} cr in FY25), ${n1(FY26.minority / FY26.pat * 100)}% of consolidated profit after tax of ₹${n0(FY26.pat)} cr, and their share of net worth is ₹${n0(B.minorities)} cr. All per-share figures in this report are after minorities: ₹${n0(FY26.patOwners)} cr, EPS ₹${FY26.eps.toFixed(2)}. Our model has no separate minority line, so the forecast tax rate of ${AS.taxRate[0]}% includes about 2 points for them.` },
    { p: `**The subsidiaries are shrinking for now.** Revenue outside the parent was about ₹${n0(Q1.subsidiariesRevenue)} cr in Q1FY27 against ₹${n0(Q1.subsidiariesRevenuePrev)} cr a year earlier (consolidated less standalone), which is why consolidated revenue fell ${n1(-(Q1.revenue / Q1.revenuePrev - 1) * 100)}% while the parent's grew ${n1((Q1.standalone.revenue / Q1.standalone.revenuePrev - 1) * 100)}%. The auditor's report also draws attention to an HSCC contract where, in the annual report's words, "procedural and governance-related irregularities in the execution of work by the subcontractor" were noticed and revenue was not booked from 1-Dec-2025, and to unconfirmed balances at HSCC and HSCL. Giving up thin contracts lowers revenue and should lift the margin; we have taken both into our forecasts.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: the work is handed to NBCC; the advantage is the government\'s to keep or remove',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'NBCC AR FY26; Q4FY26 and Q1FY27 presentations; calls; GAM Research' },
    { callout: '**Competitive position flag: AMBER.** No private firm is given whole colonies to redevelop or court mandates to finish failed builders\' projects, and NBCC needs almost none of its own capital for that work. But the advantage is nomination by government, not a cost or product advantage: where the subsidiaries had to quote a price they earned 2%. And the limit on growth is NBCC\'s own ability, with about 1,100 people, to get approvals and move work to site.' },
  ],
};

module.exports = { orders, fees, redevelopment, clientCash, subs, moat };
