// IRB report, part B-3: industry, tailwind test, the wholly owned roads, the two trusts.
const X = require('./IRB.ctx');
const { C, D, SG, F, N, n0, n1, n2, price, mcap, SH } = X;
const f26 = C.fy26, q1 = C.q1fy27, P = C.portfolio, T = C.tolls, B = C.balance26, G = C.guidance, AU = T.aug2026, SA = SG.annual, SQ = SG.quarterly, NB = N.now.by;
const pc = (a, b) => n0((a / b - 1) * 100), IP = D.industry.points, ip = k => IP.find(r => r[0] === k)[1];
const rivals = [['IRB group', P.laneKm.total], ['Cube Highways', 8754], ['Vertis', 8428], ['Interise', 6400], ['Adani', 3452], ['Oriental', 3421], ['Sekura', 3411]];
const yieldNow = q1.distPrivateIrb * 4 / NB.trust.gross * 100, mpShare = T.mumbaiPune[3] / (T.mumbaiPune[3] + T.ahmedabadVadodara[3]) * 100;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Toll roads in 2026: the government is selling roads faster than it is awarding new ones to build',
  blocks: [
    { p: `India's national highway network has grown from 91,287 km in 2014 to 146,572 km in 2025, and roads of four lanes or more from 18,371 km to 48,568 km. Most of that was built with public money. The government now wants private capital to buy the finished roads so that it can build more. That changes what a company like IRB does: less bidding to build, more bidding to own and operate.` },
    { exhibit: { type: 'table', title: 'Three ways a private company gets a highway', head: ['Model', 'How it works', 'Who takes traffic risk', 'Where IRB stands'], wide: [1, 3], rows: [
      ['**TOT** (toll-operate-transfer)', 'The company pays NHAI a lump sum up front for the right to collect toll on a finished road for a fixed period (20 years or more)', 'The company', `The main route for growth. IRB says its group has won ${P.totSharePct}% of TOT awards by value. Mumbai-Pune, TOT-17 and TOT-18 are TOT`],
      ['**BOT** (build-operate-transfer)', 'The company builds the road with its own money and debt, then collects toll for the concession period', 'The company', 'Ahmedabad-Vadodara and most roads in the trusts. Few new BOT tenders find bidders: management says several drew none because tolls did not cover the cost'],
      ['**HAM** (hybrid annuity)', 'NHAI pays part of the cost during construction and the rest as fixed yearly payments after it. The company collects no toll', 'The government', 'Two roads under construction; to be sold to the Public InvIT when built. Returns are lower'],
    ], source: 'Q1FY27 investor presentation pp.32-33; Q1FY27 earnings call' } },
    { bullets: [
      `**The pipeline is large.** ${ip('Monetisation plan')}. ${ip('TOT pipeline')}.`,
      `**Tolls rise by formula.** ${ip('Toll formula')}. With wholesale inflation low, the rise on 1 April 2026 was only about ${q1.tariffHikeFy27}%; management expects more on 1 April 2027 because wholesale inflation has since risen. Traffic growth does the rest.`,
      '**Buyers are plentiful, and that is the problem.** Large investment funds own most of the rival platforms below (Maple, for one, belongs to the Canadian pension manager CDPQ). They bid for the same TOT bundles. The winner of a TOT auction is the bidder who assumes the most traffic growth or accepts the lowest return.',
      '**New bids have slipped.** NHAI postponed the TOT-20, 21 and 22 bundles (Bihar) to late August 2026 after raising the initial capital spending required. We found no dated report of the outcome by the end of September 2026. IRB won no new order in Q1FY27.',
    ] },
    { pair: [
      { type: 'hbar', title: 'IRB runs twice as much road as the next private platform', unit: 'Lane-km owned or managed', x: rivals.map(r => r[0]), series: [{ name: 'Lane-km', values: rivals.map(r => r[1]), fmt: 'num' }], labels: 'all', highlight: 'IRB group', source: 'Q1FY27 investor presentation, p.16 (company compilation). IRB figure includes both trusts' },
      { type: 'column', title: 'Toll on IRB\'s own two roads, per day', unit: '₹ crore a day', x: Object.keys(T.wosDailyCr), series: [{ name: 'Daily gross toll', values: Object.values(T.wosDailyCr), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor presentation; FY26 annual report' },
    ] },
    { callout: '**So what:** the opportunity is real and IRB has the scale and the partners (GIC and Cintra) to take a large share of it. But in an auction market the size of the pipeline says little about returns. What matters for the shareholder is the gap between the return the Private InvIT bids at and the return a buyer will later accept, and how much of that gap reaches IRB.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Does the tailwind reach IRB?', kicker: 'Tailwind test', title: 'Does the road-monetisation tailwind reach IRB\'s shareholders? Partly: as toll growth and fees, less as cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is traffic and toll growing?', `Group gross toll rose from ₹${n0(T.groupFy25)} cr in FY25 to ₹${n0(T.groupFy26)} cr in FY26 and ${q1.tollGrowthGroup}% in Q1FY27. In August 2026 it was ₹${n0(AU.group)} cr against ₹${n0(AU.groupAug2025)} cr a year earlier (+${AU.growthPct}%), including new roads. Management guides to about 10% like-for-like`, '**Yes**'],
      ['Is IRB winning new roads?', 'TOT-17 and TOT-18 (₹12,357 cr of upfront fees) won in FY26. No new order in Q1FY27; TOT-20 to 22 postponed. Management wants an asset base of ₹1,40,000 cr against ₹94,000 cr now', '**Yes, in bursts**'],
      ['Does growth reach IRB\'s own accounts?', `New roads go to the Private InvIT. IRB gets 51% of the trust's value and O&M fees. Its own toll roads grew ${pc(f26.tollIncome, C.fy25.tollIncome)}% in FY26, and the larger one ends in April 2030`, '**Partly**'],
      ['Does it arrive as cash?', `IRB received ₹${n0(q1.distTotalIrb)} cr from the two trusts in Q1FY27, about ₹${n0(q1.distTotalIrb * 4)} cr a year at that rate, against a trust stake carried at ₹${n0(B.investJv)} cr. The trust services its own debt before it pays unit holders`, '**Not yet**'],
      ['Is the construction arm growing with it?', `No. Contract revenue fell ${n0((1 - f26.contractRevenue / C.fy25.contractRevenue) * 100)}% in FY26. TOT roads are already built; they bring O&M work at lower volume. Order book ₹${n0(q1.orderBook)} cr, 96% O&M spread over decades`, '**No**'],
    ], source: 'Company presentations and earnings calls; press report of the August 2026 toll update (10-Sep-2026); GAM Research' } },
    { callout: '**Verdict: the tailwind is real but reaches the listed company slowly.** Growth shows up first in the valuer\'s estimate of the trust, later in distributions. An investor in IRB is paid mainly in rising book value for now, and has to trust that the book value is right.' },
  ],
};

const roads = {
  id: 'roads', nav: 'The two owned roads', kicker: 'Segment', title: `The two roads IRB owns: ₹${n0(SA[3].botEbitda)} cr of EBITDA, ${n0(mpShare)}% of the toll from a concession that ends in April 2030`,
  blocks: [
    { p: `This segment is the cash engine. In FY26 it earned revenue of ₹${n0(SA[3].botRev)} cr and EBITDA of ₹${n0(SA[3].botEbitda)} cr, a margin of ${n0(SA[3].botEbitda / SA[3].botRev * 100)}%; a toll road has few costs once built. In Q1FY27 revenue was ₹${n0(q1.seg.bot[0])} cr (+${pc(q1.seg.bot[0], SQ[0].botRev)}%) and EBITDA ₹${n0(q1.seg.bot[1])} cr. But the two roads are very different assets.` },
    { exhibit: { type: 'table', title: 'Two roads, two different stories', head: ['', 'Mumbai-Pune', 'Ahmedabad-Vadodara'], rows: [
      ['What it is', 'The expressway and the old highway between India\'s financial capital and Pune; 1,014 lane-km', 'The expressway and NH48 between Gujarat\'s two largest cities; 987 lane-km'],
      ['Concession', 'TOT, ten years, **ends April 2030**. IRB paid the state road authority up front', 'BOT, **to March 2043** on the company\'s presentation'],
      ['Gross toll FY26 (₹ cr)', `${n0(T.mumbaiPune[3])} (+${pc(T.mumbaiPune[3], T.mumbaiPune[2])}%)`, `${n0(T.ahmedabadVadodara[3])} (+${pc(T.ahmedabadVadodara[3], T.ahmedabadVadodara[2])}%)`],
      ['Gross toll Q1FY27 (₹ cr)', `${n0(q1.mumbaiPune)} (+${n1(q1.mumbaiPuneGrowth)}%)`, `${n0(q1.ahmedabadVadodara)} (+${n1(q1.ahmedabadVadodaraGrowth)}%)`],
      ['August 2026 (₹ cr)', `${n0(AU.mumbaiPune)} against ${n0(AU.mumbaiPuneAug2025)} a year earlier`, `${n0(AU.ahmedabadVadodara)} against ${n0(AU.ahmedabadVadodaraAug2025)} a year earlier`],
      ['What it owes', `Debt of ₹${n0(q1.refinanceMp)} cr, refinanced in Q1FY27; rated IND AA`, `Premium to NHAI: ₹${n0(B.avConcessionFeeTotal)} cr over the concession, of which ₹${n0(B.deferredPremium)} cr deferred plus ₹${n0(B.interestOnDeferredPremium)} cr interest accrued. Debt rated IND BBB`],
      ['The issue', 'Three and a half years left. The toll right is amortised to nil by then, which is why depreciation is high', 'A competing road: the annual report says the arbitral tribunal held in April 2024 that one came into existence in 2019 but, "due to technical reasons, no compensation was awarded"'],
    ], source: 'Q1FY27 investor presentation pp.22, 42, 46; FY26 annual report notes 17 and 50; press report of the August 2026 toll update (10-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Mumbai-Pune: quarterly gross toll', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Mumbai-Pune', values: SQ.map(q => Math.round(q.tollMp)), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations and monthly toll updates' },
      { type: 'column', title: 'Ahmedabad-Vadodara: quarterly gross toll', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Ahmedabad-Vadodara', values: SQ.map(q => Math.round(q.tollAv)), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations and monthly toll updates' },
    ] },
    { h: 'What happens in April 2030' },
    { p: `Nobody outside the Maharashtra government knows. The state could auction a new concession (IRB has won this road twice), toll it itself, or stop tolling the old highway. **We make no assumption about a renewal.** Our forecasts end in FY29, so the expiry falls just outside them; the valuation deals with it through book value, where the Mumbai-Pune toll right is written down to nil by 2030 while the cash it earns repays its debt. An investor should read our FY29E profit of ₹${n0(F.pat[2])} cr with this in mind: the segment's toll revenue would fall by about two-thirds the year after if nothing replaces it.` },
    { p: `**Our forecast for the segment:** revenue growth of 13%, 10% and 9% in FY27E to FY29E, against ${pc(SA[3].botRev, SA[2].botRev)}% in FY26 and ${pc(q1.seg.bot[0], SQ[0].botRev)}% in Q1FY27, and an EBITDA margin of 90-90.5% (management guides to 90-91%). August 2026 tolls on both roads ran ahead of this: Mumbai-Pune +${pc(AU.mumbaiPune, AU.mumbaiPuneAug2025)}% and Ahmedabad-Vadodara +${pc(AU.ahmedabadVadodara, AU.ahmedabadVadodaraAug2025)}% on a year earlier. One month is not a trend.` },
    { callout: `**Our view:** these are good roads, and they are the only large source of cash inside the listed company today. But Mumbai-Pune is a wasting asset on current terms, and Ahmedabad-Vadodara's toll is shared with NHAI through the premium. Brokers value both by discounting cash flows; we could not, because the yearly premium schedule and the road-level debt of Ahmedabad-Vadodara are not in the documents we read. Both therefore stay at book value in our cross-check.` },
  ],
};

const trusts = {
  id: 'trusts', nav: 'The two trusts', kicker: 'Segment', title: `The two trusts: IRB's 51% of the Private InvIT is worth ₹${n0(NB.trust.gross)} cr on the valuer's count, ${n0(NB.trust.gross / mcap * 100)}% of IRB's market value`,
  blocks: [
    { p: `**An InvIT (infrastructure investment trust) is a vehicle that owns operating roads and must pay out most of its cash to unit holders.** IRB sponsors two. The **Private InvIT** (IRB Infrastructure Trust) is unlisted: IRB owns 51%, and GIC of Singapore and Cintra hold the rest. It has ${P.privateInvitProjects} roads and is where all new bids go. The **Public InvIT** (IRB InvIT Fund) is listed; IRB owns about 17%. It has ${P.publicInvitProjects} roads and buys mature ones from the Private InvIT.` },
    { exhibit: { type: 'table', title: 'IRB\'s stakes in the two trusts', head: ['', 'Private InvIT', 'Public InvIT'], rows: [
      ['IRB\'s holding', `51%: ${n1(B.trustUnits / 1e7)} crore units`, `About 17%: ${n1(B.publicInvitUnits / 1e7)} crore units`],
      ['How it is valued', `Independent valuer's net asset value: ₹${q1.privateNavPerUnit} a unit at June 2026 (₹${q1.privateNavPerUnitFy26} at March 2026, ₹${q1.privateNavPerUnitFy25} at March 2025)`, `Market price: ₹${n2(N.invPx[1])} a unit on 25-Sep-2026, the last weekly close before our as-of date`],
      ['Value of IRB\'s stake (₹ cr)', `**${n0(NB.trust.gross)}** at NAV; carried in the accounts at ${n0(NB.trust.carry)} (March 2026)`, `**${n0(B.publicInvitUnits * N.invPx[1] / 1e7)}** at market; ${n0(NB.pub.gross)} after our 20% discount`],
      ['Gross toll Q1FY27 (₹ cr)', `${n0(q1.tollPrivate)} against ${n0(q1.tollPrivateQ1fy26)}`, `${n0(q1.tollPublic)} against ${n0(q1.tollPublicQ1fy26)} (four roads added in late 2025)`],
      ['Distribution to all holders, Q1FY27 (₹ cr)', n0(q1.distPrivateTotal), n0(q1.distPublicTotal)],
      ['IRB\'s share, Q1FY27 (₹ cr)', `${n0(q1.distPrivateIrb)} (${n0(q1.distPrivateIrbQ1fy26)} a year earlier)`, `${n1(q1.distPublicIrb)} (${n1(q1.distPublicIrbQ1fy26)} a year earlier)`],
    ], source: 'Q1FY27 investor presentation pp.8-10, 19-21; FY26 annual report notes 5 and 44; Screener.in for the unit price' } },
    { pair: [
      { type: 'column', title: 'The valuer has raised the Private InvIT\'s value each period', unit: 'Net asset value per unit (₹)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'NAV per unit', values: [SA[2].navPerUnit, SQ[0].navPerUnit, SA[3].navPerUnit, SQ[4].navPerUnit], fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Cash IRB receives from the Public InvIT each year', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Distributions to IRB', values: SA.map(a => a.distPublicIrb), fmt: 'n1' }], labels: 'all', source: 'Company presentations; FY26 annual report' },
    ] },
    { h: 'Why the Private InvIT is the crux of the stock' },
    { bullets: [
      `**It is most of the value.** ₹${n0(NB.trust.gross)} cr is ₹${n1(NB.trust.gross / SH)} a share, against a share price of ₹${n2(price)}. Add the ₹${n0(B.receivableFromTrust)} cr the trust owes IRB and the two together exceed IRB's whole market value of ₹${n0(mcap)} cr.`,
      `**It pays little cash so far.** At the Q1FY27 rate IRB receives about ₹${n0(q1.distPrivateIrb * 4)} cr a year from it, a yield of ${n1(yieldNow)}% on the stated value. The rest of the return is the rise in NAV, which IRB books as revenue (₹${n0(f26.fvGainTrust)} cr in FY26).`,
      '**The value rests on assumptions we could not read.** Management says the valuation assumes revenue growth of 9-9.5% a year and that a mature road gains 6-8% in value each year as cash flows come nearer. We could not download the valuer\'s June 2026 report, so we have not seen the discount rates. On our arithmetic, a discount rate one point higher lowers the present value of a level 20-year cash flow by about 6%, and the value left for unit holders after debt by more.',
      `**Sales to the Public InvIT test the valuation.** Roads worth about ₹8,400 cr moved in late 2025 and two more (₹4,605 cr enterprise value, ₹2,744 cr equity) are agreed. Each sale to a listed trust with outside unit holders is some evidence that the carrying values can be realised. Management plans to move five more roads worth ₹30,000-35,000 cr over two to three years.`,
      '**It is not IRB\'s to sell freely.** The units are unlisted and pledged to IRB\'s own lenders. A holder of IRB shares owns them through a company with ₹10,700 cr of net debt on top.',
    ] },
    { callout: `**Our view:** we take the valuer's NAV at face value in our cross-check and show what a 20% haircut does (it takes the cross-check from ₹${n1(N.now.navPs)} to about ₹17 a share). The market pays no premium for the growth: the share trades at ${n2(X.nowTrail)} times March 2026 book and ${n2(X.pbImplied)} times the book we forecast for September 2028. Whether that changes depends on distributions rising enough to show that the NAV is backed by cash.` },
  ],
};
module.exports = { industry, tailwind, roads, trusts };
