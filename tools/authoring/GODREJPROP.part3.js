// Godrej Properties report, part B-3: industry, tailwind test, from bookings to profit.
const X = require('./GODREJPROP.ctx');
const { C, D, A, F, AS, n0, n1, n2, fx, sh, b, BOB, PB5 } = X;
const I = D.industry, H = C.history6y, f26 = C.fy26, q1 = C.q1fy27, G = C.guidance, IM = C.imputed, cr = v => v * 100, PK = D.peers.bookings;
const cagr = (a, c, n) => (Math.pow(c / a, 1 / n) - 1) * 100, top6 = cr(I.topSixCitiesSalesBn);
const seg = k => AS.segments.find(s => s.key === k), run = s => s.growth.reduce((a, g) => [...a, a[a.length - 1] * (1 + g / 100)], [s.base]).map(Math.round), dev = run(seg('dev'));
const below = PB5.rows.filter(r => r.move < 0).length, WORD = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const roeTarget = 20, eq28 = (F.netWorth[0] + F.netWorth[1]) / 2, mgmtPat28 = eq28 * roeTarget / 100, consPat28 = BOB.consensusEps.FY28E * sh;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing: demand has held, prices have stopped rising fast, and the largest builders keep taking share',
  blocks: [
    { p: `Homes worth about ₹${n0(top6)} cr were sold in India's six largest cities in calendar 2025 (Anarock, as cited by Lodha Developers; we did not read the agency's report). Godrej Properties' FY26 booking value of ₹${n0(H.bookingValue[5])} cr is roughly ${n0(H.bookingValue[5] / top6 * 100)}% of that, on slightly different periods. The largest seller in the country has a single-digit share: the industry is still made up of thousands of local builders.` },
    { exhibit: { type: 'table', title: 'The three largest listed sellers of homes (booking value, ₹ crore)', head: ['Company', 'FY26 booking value', 'Five years earlier', 'Source'], wide: [3], rows: [
      [`**${PK[0][0]}**`, `**${n0(PK[0][1])}**`, `${n0(H.bookingValue[0])} (FY21)`, 'Q4FY26 presentation (p.14)'], [PK[1][0], n0(PK[1][1]), '5,970 (FY21)', 'Lodha annual report FY26'], [PK[2][0], n0(PK[2][1]), '7,273 (FY22)', 'DLF Q4FY26 presentation'],
    ], source: 'Company documents as recorded in our research files for each company. Definitions differ a little: Godrej Properties counts all projects including partners\' shares' } },
    { h: 'How the industry works' },
    { bullets: [
      '**Buyers fund construction.** Homes are sold before they are built and paid for in stages. Since the 2016 RERA law, most of the money collected must stay in the project\'s own bank account until it is spent on that project.',
      '**Land is the scarce input.** A builder either buys it (capital up front, all of the profit) or partners with the owner (little capital, a share of the profit). Godrej Properties has moved from the second model towards the first.',
      '**Trust concentrates the market.** After a decade of stalled projects, buyers pay more for large builders with a known name. Godrej is one of the oldest business names in India.',
      `**The cycle is long and sharp.** Home sales depend on incomes, mortgage rates and confidence. ${WORD[below]} of the seven listed peers we track traded below their own five-year median price-to-book at 30 September 2026 (see Valuation).`,
    ] },
    { h: 'Where the cycle stands' },
    { exhibit: { type: 'table', title: 'What the company and brokers said in August 2026', head: ['Topic', 'What was said', 'Source'], wide: [1], rows: [
      ['Demand', fx(I.demand).replace(/^Management \(Aug-2026, via Choice's call notes\): d/, 'D'), 'Management on the Q1FY27 call, as reported by Choice (5-Aug-2026)'],
      ['Costs', 'Commodity inflation during the Middle East disruption has begun to ease: steel is down, tiles are back to normal, aluminium is still high. Higher labour and commodity costs slowed construction in the quarter', 'Choice and BOB Capital (5-Aug-2026)'],
      ['Buyers', 'The typical buyer works in IT or financial services, often at a global company\'s India centre; worries about jobs lost to AI could dent sentiment', 'BOB Capital (5-Aug-2026)'],
      ['Interest rates', 'Energy prices may lift interest rates', 'BOB Capital (5-Aug-2026)'],
    ], source: 'Broker notes named. We could not download the transcript of the Q1FY27 call' } },
    { p: `**Our reading.** Volume is still growing for the largest builders, but price is no longer doing the work: management says prices in launched projects are now rising in low single digits, after the average price of a Godrej home doubled between FY21 and FY26. Growth from here has to come from more launches. That is what the company plans: launches worth ₹${n0(G.fy27.launchValue)} cr in FY27.` },
    { callout: '**So what:** the industry still favours large branded builders, and Godrej Properties is the largest. But the easy part of the upcycle, when prices rose fast, is over. Margins on land bought at 2024 and 2025 prices will depend on selling at today\'s prices, not higher ones.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Industry', title: 'Tailwind test: how much of the growth is the market and how much is Godrej Properties',
  blocks: [
    { exhibit: { type: 'table', title: 'What pushed booking value up five-fold, and whether it lasts', head: ['Driver', 'Evidence', 'Ours or the market\'s?', 'Lasts?'], wide: [1], rows: [
      ['More area sold', `${H.volumeMsf[0]} million sq ft in FY21, ${H.volumeMsf[5]} million in FY26: ${n0(cagr(H.volumeMsf[0], H.volumeMsf[5], 5))}% a year`, 'Company: more projects in more cities', 'Likely, at a slower rate. Management calls about 20% a year "the appropriate growth rate"; FY27 guidance is +14%'],
      ['Higher price per square foot', `₹${n0(H.aspGroupHousing[0])} to ₹${n0(H.aspGroupHousing[5])}: ${n0(cagr(H.aspGroupHousing[0], H.aspGroupHousing[5], 5))}% a year`, 'Both: market prices rose, and the company moved to costlier projects', 'No: management now sees low single-digit rises'],
      ['Buyers moving to large builders', `The three largest listed sellers went from about ₹20,000 cr together (FY21; DLF FY22) to ₹${n0(PK[0][1] + PK[1][1] + PK[2][1])} cr`, 'Market', 'Likely'],
      ['New projects signed', `₹${n0(f26.businessDev.expectedBookingValue)} cr added in FY26; ₹${n0(q1.businessDev.value)} cr in Q1FY27 against ₹${n0(G.fy27.businessDev)} cr guided for the year`, 'Company, paid for with shareholders\' money and debt', 'Only while capital is available'],
      ['Owning more of each project', `Economic interest ${H.economicInterestPct[0]}% to ${H.economicInterestPct[5]}%`, 'Company', 'Done: little room left to rise'],
    ], source: 'Q4FY26 and Q1FY27 presentations; Q4FY26 call; GAM Research' } },
    { p: `**Our reading.** Booking value grew ${n0(cagr(H.bookingValue[0], H.bookingValue[5], 5))}% a year from FY21 to FY26: about ${n0(cagr(H.volumeMsf[0], H.volumeMsf[5], 5))} points from area and ${n0(cagr(H.aspGroupHousing[0], H.aspGroupHousing[5], 5))} from price. The price part came with the cycle and has ended. The area part is the company's own doing, and it was bought: inventories rose twelve-fold. Management guides to ₹${n0(G.fy27.bookingValue)} cr for FY27 (+14%) and reached ${n0(q1.bookingValue / G.fy27.bookingValue * 100)}% of it in the first quarter.` },
    { callout: '**Verdict:** more company than market on volume, more market than company on price. The growth that remains is the kind that needs capital.' },
  ],
};

const conversion = {
  id: 'conversion', nav: 'From bookings to profit', kicker: 'The key question', title: 'From bookings to profit: ₹80,000 cr of homes sold are waiting to be booked, and FY28 is when we find out what they earn',
  blocks: [
    { p: `At 31 March 2026 the company had sold homes worth ₹${n0(f26.unrecognisedRevenue)} cr whose revenue it had not yet booked (₹${n0(f26.unrecognisedRevenueFy25)} cr a year earlier). The accounts say ₹${f26.unrecognisedNext1to2y} cr of this will be booked within one to two years; the same note a year earlier said ₹${n0(f26.unrecognisedFy25Next1to2y)} cr. Management puts it this way: homes with booking value of about ₹40,000 cr will be handed over in FY27 and FY28 together, against about ₹15,000 cr in FY25 and FY26, and the company's share of them will be 85-90% against about 74%. The "major bump", it says, is FY28.` },
    { exhibit: { type: 'table', title: 'What management says the homes it sold will earn (₹ crore)', head: ['', ...IM.years], rows: [
      ['Booking value', ...H.bookingValue.slice(3).map(n0)], ['Imputed operating profit', ...IM.ebit.map(n0)], ['Imputed profit before tax', ...IM.pbt.map(n0)], { hl: true, cells: ['**Imputed profit after tax**', ...IM.pat.map(v => `**${n0(v)}**`)] }, ['as % of booking value', ...IM.patMarginPct.map(v => `${n1(v)}%`)],
      ['Net profit actually reported', ...A.pat.slice(-3).map(n0)],
    ], source: 'Q4FY26 presentation (p.18): management\'s pro-forma profit on the year\'s bookings, on its own estimate of cost to complete. Not audited. Screener.in for reported profit' } },
    { p: `**Why the two profit lines differ so much.** The imputed line asks what this year's sales will earn; the reported line shows what handovers of homes sold three or four years ago earned, less this year's selling costs, plus other income. If the imputed margins are right, reported profit must rise several-fold as the FY24-FY26 sales are handed over. Management's target is a 20% return on equity from FY28.` },
    { pair: [
      { type: 'column', title: 'Our revenue forecast for homes handed over', unit: '₹ crore', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Revenue from homes', values: [Math.round(C.fy26.revSplit.saleOfRealEstate[1] + C.fy26.revSplit.otherFromCustomers[1] + C.fy26.revSplit.otherOperating[1]), ...dev], fmt: 'num' }], labels: 'all', source: 'Annual report FY26 (revenue note); GAM estimates. We assume ₹28,000 cr over FY27-FY28, about 25% below the midpoint of what the accounts say will be booked' },
      { type: 'column', title: 'FY28 net profit: four views', unit: '₹ crore', x: ['BOB Capital', 'GAM', 'Consensus (Bloomberg, in BOB\'s note)', '20% return on equity'], series: [{ name: 'FY28E net profit', values: [BOB.pat.FY28E, Math.round(F.pat[1]), Math.round(consPat28), Math.round(mgmtPat28)], fmt: 'num' }], labels: 'all', source: `BOB Capital (5-Aug-2026); GAM estimates. Consensus is EPS of ₹${BOB.consensusEps.FY28E} times ${n1(sh)} crore shares. The last bar is our arithmetic: 20% of our average FY28E net worth, not a company forecast` },
    ] },
    { h: 'Why we forecast less than management implies' },
    { bullets: [
      `**Handovers slip.** Revenue needs an occupancy certificate. The company delivered ${f26.deliveriesMsf} million square feet in FY26 and guides to ${G.fy27.deliveriesMsf} million in FY27, but delivered ${q1.deliveriesMsf} million in the first quarter. In FY26, ${n0(3458 / f26.revenue * 100)}% of the year's revenue came in the fourth quarter.`,
      `**Reported margins will be below imputed ones.** Imputed profit ignores timing. In the accounts, interest added to inventory (₹${n0(f26.financeCostToInventory)} cr in FY26) comes back as cost at handover, and projects bought out from partners are carried at fair value, so part of their profit has already been booked as other income.`,
      `**Selling costs keep rising with launches.** Overheads were ₹${n0(f26.employee + f26.otherExpenses)} cr in FY26 and we forecast ₹${n0(AS.unallocated[1])} cr in FY28E.`,
      '**Other income falls.** We assume no gains from buying out partners after FY27; the company already owns 88-93% of what it sells, so there is less left to buy.',
    ] },
    { p: `**What that gives.** We forecast net profit of ₹${n0(F.pat[1])} cr in FY28E and a return on equity of ${n1(F.roe[1])}%, between BOB Capital (₹${n0(BOB.pat.FY28E)} cr) and the consensus figure printed in its note (about ₹${n0(consPat28)} cr), and well short of 20%. If management is right our book value and target are too low; the bull case in Valuation shows by how much.` },
    { callout: '**So what:** this is the one number that decides the investment. The sales are done and the cash is being collected. What is unproven is the margin after land, interest and selling costs, because the large projects sold since FY24, mostly owned by the company itself, have not yet been handed over. FY28 will show it.' },
  ],
};
module.exports = { industry, tailwind, conversion };
