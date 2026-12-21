// Oberoi Realty report, part B-4: competitive position (moat scorecard) and earnings quality.
const X = require('./OBEROIRLTY.ctx');
const { C, D, SG, A, F, Q, n0, n1, n2, b, sh, unsoldVal, rentEbitdaNow } = X;
const f26 = C.fy26, q1 = C.q1fy27, S = C.snapshot, NC = C.ncr, OI = f26.otherIncomeSplit, SA = SG.annual;
const roe = i => A.pat[i] / ((A.netWorth[i] + A.netWorth[i - 1]) / 2) * 100;
const staffGross = 283.41, staffToProjects = 148.74; // annual report FY26 note 32 (Rs cr)

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a luxury name with pricing power and rent behind it, in one city until this year',
  blocks: [
    { p: 'Building homes has no natural barriers: anyone with land and a loan can try. What separates builders in India is whether buyers trust them to finish and will pay more for their name, whether landowners bring them projects, and whether they can afford to wait for the right price. Oberoi scores well on all three. Its weakness is size and spread: until July 2026 every rupee of bookings came from one city.' },
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and pricing power', `Bids for 3.7 times the flats at its first launch in a new city (ICICI Direct). Latest rates of ₹${n0(q1.unsold.find(x => x[0] === 'Elysian')[2])} a sq ft at Goregaon and ₹${n0(q1.unsold.find(x => x[0] === 'Sky City')[2])} at Borivali; management says resale prices in both keep rising`, 'GREEN'],
      ['Margins', `Homes earn ${n1(f26.margins.res[0])}% before overheads and the company ${n1(f26.ebitda / f26.revenue * 100)}% after them. Lodha, a well-run peer, reported about 30% in FY26 (its annual report). Old land and luxury prices explain the gap`, 'GREEN'],
      ['Rental income', `About ₹${n0(rentEbitdaNow)} cr a year from buildings ${q1.rental.occupancyPct}% let. It pays the overheads and interest several times over, so the company is never a forced seller of flats`, 'GREEN'],
      ['Cost of money', `Rated ${C.management.creditRating.split(',')[0]}; net debt ${n2(q1.netDebtToEquity)} times equity; debentures at 7.95-8.05%`, 'GREEN'],
      ['Size and spread', `Bookings of ₹${n0(f26.bookings)} cr in FY26 against ₹20,530 cr at Lodha in FY26 and the ₹20,000 cr a year DLF targets (our reports on both). One city until 2026; one project in NCR now`, 'AMBER'],
      ['Speed of sale', `₹${n0(unsoldVal)} cr of unsold flats in launched projects, almost three years of FY26 bookings. Selling slowly protects price but ties up capital; Three Sixty West still has ${n2(q1.unsold.find(x => x[0] === 'Three Sixty West')[1] / 1e5)} lakh sq ft unsold years after completion`, 'AMBER'],
      ['Returns on equity', `${n1(roe(b))}% in FY26 (${n1(roe(b - 1))}% in FY25). With margins this high the return should be higher; equity is tied up in land, slow-selling stock and buildings under construction`, 'AMBER'],
      ['Dependence on one person', `Vikas Oberoi is Chairman, Managing Director and owner of ${n2(C.promoters.list[0][1])}%. The head of commercial real estate resigned in June 2025`, 'AMBER'],
    ], source: 'Company presentations, annual report FY26 and Q1FY27 call; brokers named; GAM Research' } },
    { pair: [
      { type: 'column', title: 'Operating margin has stayed above 50% for four years', unit: 'Operating margin, all lines, before overheads (%)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Margin', values: [...[3, 2, 1, 0].map(i => f26.margins.total[i]), q1.adjOperatingMarginPct], fmt: 'pct' }], labels: 'all', source: 'Company results presentations ("adjusted operating margin")' },
      { type: 'column', title: 'Bookings were flat for four years before the step up', unit: 'Gross booking value (₹ crore)', x: SA.map(x => x.fy), series: [{ name: 'Bookings', values: SA.map(x => Math.round(x.bookings)), fmt: 'num' }], labels: 'all', source: 'Company presentations; Motilal Oswal chart (20-Jul-2026) for FY21-FY23 and FY25, rounded' },
    ] },
    { p: '**What could erode it.** The margin rests on land bought years ago; new land in south Mumbai and Gurugram is bought at today\'s prices or shared with landowners and society members, so new projects should earn less than Goregaon did. Management quotes 43-65% across projects. A luxury name is also only as good as its last handover: 18 very tall towers at once is more than the company has ever built, and an analyst on the Q1FY27 call reminded management that it had long spoken of execution limits.' },
    { callout: '**Verdict: GREEN, with caveats.** Oberoi has a real advantage in the top end of the Mumbai market, and the Gurugram launch suggests it can carry the name elsewhere. But the advantage shows up in margins, not in returns on equity or in growth, and the new projects will test whether the margins belong to the brand or to the old land.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, with profit that depends on management\'s own cost estimates',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'What we found', 'Score'], wide: [1], rows: [
      ['Audit opinion', `${C.management.auditor.split(',')[0]}. We found no qualification or emphasis-of-matter heading in the FY26 consolidated report. Key audit matters: revenue recognition and the value of inventory`, 'GREEN'],
      ['How revenue is booked', 'Percentage of completion for towers under construction, on management\'s estimate of total cost; finished flats when paid for and handed over. Management told the Q1FY27 call that budgets carry contingencies. Estimates of this kind can move profit between years', 'AMBER'],
      ['Interest added to project cost', `₹${n0(f26.financeCostCapitalised)} cr of ₹${n0(f26.financeCostGross)} cr gross interest in FY26 (${n0(f26.financeCostCapitalised / f26.financeCostGross * 100)}%). Most interest goes through profit`, 'GREEN'],
      ['Staff cost added to project cost', `₹${n0(staffToProjects)} cr of ₹${n0(staffGross)} cr (${n0(staffToProjects / staffGross * 100)}%). Usual for a builder, but it moves cost from this year to later ones`, 'AMBER'],
      ['Profit against cash flow', `Net profit ₹${n0(f26.pat)} cr; audited cash flow from operations ₹${n0(f26.cfo)} cr (FY25: ₹${n0(f26.patFy25)} cr and ₹${n0(f26.cfoFy25)} cr). The FY26 gap is land and advances for new projects: land and development-rights cost rose from ₹606 cr to ₹963 cr`, 'AMBER'],
      ['Company-defined measures', `"Adjusted operating margin" leaves out ₹${n0(f26.overheads)} cr of overheads. It is useful by line; the audited figure is EBITDA of ₹${n0(f26.ebitda)} cr`, 'GREEN'],
      ['Rent', 'Rental revenue includes the effect of spreading rent evenly over each lease, so it is not all cash in the period', 'GREEN'],
      ['Other income', `₹${n0(f26.otherIncome)} cr, ${n0(f26.otherIncome / f26.pbt * 100)}% of profit before tax: interest ₹${n0(OI.bankDeposits + OI.otherFinancialAssets + OI.otherInterest)} cr, gains on mutual funds ₹${n0(OI.mutualFundGains)} cr, miscellaneous ₹${n0(OI.misc)} cr`, 'GREEN'],
      ['One-off items', `₹${n0(f26.exceptional)} cr charge in FY26 for the new labour codes. Nothing else of note`, 'GREEN'],
      ['Tax', `${n1(f26.tax / f26.pbt * 100)}% of profit before tax in FY26. A settlement order of April 2023 covering the company and group companies is under challenge by the tax department in the Bombay High Court; the petition "is yet to be admitted" (annual report)`, 'AMBER'],
      ['Contingent liabilities and commitments', `Tax disputes of ₹${n0(f26.contingentTax.indirect + f26.contingentTax.direct)} cr. Capital commitments of ₹${n0(f26.capitalCommitments)} cr (₹${n0(f26.capitalCommitmentsFy25)} cr a year earlier), not explained in the note`, 'AMBER'],
    ], source: 'Annual report FY26 (auditor\'s report; notes 28-36, 43, 45); Q1FY27 presentation and call' } },
    { pair: [
      { type: 'column', title: 'Profit and audited operating cash flow', unit: '₹ crore', x: A.labels.slice(-4), series: [{ name: 'Net profit', values: A.pat.slice(-4), fmt: 'num' }, { name: 'Cash flow from operations (audited)', values: M_cfo(), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated cash-flow statement). Cash flow is after land payments for new projects' },
      { type: 'column', title: 'Finished flats in stock are falling, work in progress is rising', unit: '₹ crore at year end', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Finished flats', values: [3095, Math.round(f26.finishedGoods)], fmt: 'num' }, { name: 'Land and work in progress', values: [6350, Math.round(f26.wip)], fmt: 'num' }], labels: 'all', source: 'Annual report FY26, note 31 (change in inventories)' },
    ] },
    { p: `**A point for the reader of book value.** Our target rests on book value, so what goes into it matters. Inventories of ₹${n0(f26.inventories)} cr are at cost, including the staff cost and interest added above. Finished flats were ₹${n0(f26.finishedGoods)} cr at March 2026, down from ₹3,095 cr; at Oberoi's margins they should sell for about twice that. Nothing in the accounts suggests book value is overstated; the opposite is more likely.` },
    { callout: '**Verdict: GREEN.** The audit is clean, little interest is hidden in inventory, other income is ordinary and one-offs are small. The amber items are the ones common to all builders (estimates and capitalised staff cost) plus two to watch: a tax settlement still under challenge and a large, unexplained jump in capital commitments.' },
  ],
};
function M_cfo() { const cf = X.M.raw?.tables?.['cash-flow'] || require('../../data/raw/OBEROIRLTY/screener.json').tables['cash-flow']; return cf.rows['Cash from Operating Activity'].slice(-4); }
module.exports = { moat, quality };
