// Signatureglobal report, part B-2: the story in charts, what the company does, history.
const X = require('./SIGNATURE.ctx');
const { C, D, SG, n0, n1, n2, price, SH, mcap, V, SC, SER, OWN, MULT, PBF, eeSep28, tpOf, rnd5, N, medTp, PS, chg } = X;
const SQ = SG.quarterly, G = C.guidance, q1 = C.q1fy27, f26 = C.fy26, H = D.evHistory, S0 = C.snapshot, DB = C.debt;
const YRS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales tripled in three years, then fell back in FY26', unit: 'Pre-sales (₹ crore)', x: [...YRS, 'FY27 guidance', 'FY27 GAM est.'], series: [{ name: 'Pre-sales', values: [...YRS.map(y => H.preSales[y]), G.fy27PreSales, PS.FY27E], fmt: 'num' }], labels: 'all', source: 'Company investor presentations; GAM Research estimate' },
      { type: 'column', title: 'It now sells far more expensive homes', unit: 'Average price of homes sold (₹ per sq ft)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Realisation', values: [H.realisation.FY23, H.realisation.FY24, H.realisation.FY25, H.realisation.FY26, q1.realisation], fmt: 'num' }], labels: 'all', source: 'Company investor presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Fewer homes at higher prices: sales stuck near ₹2,000 cr a quarter', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => x.preSales), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company investor presentations' },
      { type: 'column', title: 'Plans and delivery: only FY25 pre-sales met the plan', unit: '₹ crore', x: ['Pre-sales FY25', 'Pre-sales FY26', 'Collections FY25', 'Collections FY26', 'Revenue FY25', 'Revenue FY26'], series: [{ name: 'Guidance at the start of the year', values: [G.fy25PreSalesGuidance, G.fy26PreSalesGuidanceOriginal, G.fy25CollectionsGuidance, G.fy26CollectionsGuidanceOriginal, G.fy25RevenueGuidance, G.fy26RevenueGuidance], fmt: 'num' }, { name: 'Actual', values: [H.preSales.FY25, H.preSales.FY26, H.collections.FY25, H.collections.FY26, 2498, 2596], fmt: 'num' }], labels: 'all', source: 'Company investor presentations of May-2024 (p.7) and May-2025 (pp.7-8) for guidance; later presentations and annual report for actuals' },
    ] },
    { pair: [
      { type: 'line', title: `The market paid a median ${n2(OWN.med)}x the profit embedded in a year's sales; ${n2(OWN.now)}x now`, unit: 'Enterprise value ÷ forward embedded EBITDA (x)', x: SER.map(w => w[0]), series: [{ name: 'EV / embedded EBITDA', values: SER.map(w => Math.round(w[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${n2(OWN.med)}x` }, { v: MULT.base, text: `Base ${n1(MULT.base)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes, 1-Jan-2024 to 30-Sep-2026; company net debt and embedded EBITDA; GAM Research' },
      { type: 'hbar', title: 'What the homes pipeline holds', unit: 'Saleable area (mn sq ft), 30-Jun-2026', x: ['Ongoing, to finish in 4-5 quarters', 'Launched since Feb-2024', 'Still to launch (homes)', 'Still to launch (RMZ joint venture and retail)'], series: [{ name: 'mn sq ft', values: [S0.ongoingMsf, S0.recentLaunchMsf, S0.forthcomingMsf - S0.forthcomingCommercialMsf, S0.forthcomingCommercialMsf], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor presentation pp.16-18' },
    ] },
    { pair: [
      { type: 'column', title: 'Reported profit lags: the FY26 figure is a one-off gain', unit: 'Net profit (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net profit', values: [16, 101, Math.round(f26.pat), ...X.F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company results; GAM estimates. FY26 includes a ₹1,267 cr pre-tax gain on the RMZ joint venture' },
      { type: 'hbar', title: 'Our target against the price and the brokers', unit: '₹ per share', x: ['GAM bear', 'Share price', 'Our NAV (no premium)', 'Broker median', 'GAM base', 'GAM bull'], series: [{ name: '₹/share', values: [SC.bear.tp, price, Math.round(N.now.navPs), medTp, V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (five, one with an inferred date)' },
    ] },
  ],
};

const PR = [
  ['Ongoing projects (13)', '9.2', '₹6,820 cr sold (93% of area); ₹5,760 cr collected', '₹7,340 cr of revenue still to book; ₹1,580 cr still to collect or sell', 'Mid-income floors in Gurugram (5.9 mn sq ft) and the last affordable projects (2.7). To finish in four to five quarters'],
  ['Launched since February 2024', '23.2', `About ₹${n0(S0.recentLaunchSold)} cr sold of ₹${n0(S0.recentLaunchGdv)} cr`, 'All of it still to book', 'High-rise homes (13.1 mn sq ft), two townships of plots and floors (9.9). De Luxe DXP, Titanium SPR, Twin Tower DXP, Cloverdale SPR, Sarvam, Tonino Lamborghini Residences, Daxin, City of Colours'],
  ['Still to launch: homes', '11.7', 'Nothing sold', `About ₹${n0(N.GDV.forthcoming)} cr at management's indicated prices`, 'Mostly Sector 71 on the Southern Peripheral Road (5.8 mn sq ft at about ₹22,000 a sq ft). To be launched over two to three years'],
  ['Still to launch: commercial', '6.1', 'Nothing sold', 'Developable value ₹14,000-15,000 cr for the joint venture (management, indicative)', 'About 5.6 mn sq ft of offices, hotel and shops in the 50:50 joint venture with RMZ; meant to be kept and rented'],
];
const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A Gurugram home builder that began with price-capped flats and now sells ₹5 crore apartments',
  blocks: [
    { p: `Signatureglobal builds and sells homes in and around Gurugram, south-west of Delhi. It started in 2014 building small flats under Haryana's Affordable Housing Policy, where the state fixes the selling price and allots flats by lottery. From 2017 it added independent floors for middle-income buyers under another state scheme (Deen Dayal Jan Awas Yojana, DDJAY). Since February 2024 it has launched high-rise apartment projects and two townships at market prices. The average price of the homes it sells has gone from ₹${n0(H.realisation.FY23)} a sq ft in FY23 to ₹${n0(q1.realisation)} in Q1FY27.` },
    { p: `It has handed over ${S0.deliveredMsf} million sq ft and has ${S0.portfolioMsf} million sq ft in hand: under construction, recently launched or still to launch. Almost all of it is in three corridors: Sector 71 on the Southern Peripheral Road (SPR), Sector 37D on the Dwarka Expressway, and the Sohna road south of the city, plus a township at Manesar. The company has no project outside the Delhi region; management said in August 2026 that it is looking at low-rise townships in other cities, without naming one.` },
    { exhibit: { type: 'table', title: 'The project book at 30 June 2026', head: ['Group', 'Area (mn sq ft)', 'Sold so far', 'Still to come', 'What it is'], wide: [4], rows: [...PR.map(r => [`**${r[0]}**`, r[1], r[2], r[3], r[4]]), { hl: true, cells: ['**Total**', `**${S0.portfolioMsf}**`, '', '', 'On about 580 acres. CARE counts ₹19,600 cr still due from buyers on homes already sold'] }], source: 'Q1FY27 investor presentation pp.16-18; Q1FY27 call (sales value of launches since Feb-2024: ₹334 bn, of which ₹230-240 bn sold); CARE Ratings, 22-Sep-2026' } },
    { h: 'How the money is made' },
    { bullets: [
      '**Buy land, launch fast.** The company buys or partners on land in its three corridors and aims to launch within about 18 months. It says most of the land for the coming launches is owned and paid for.',
      `**Sell early, build with the buyers' money.** It tries to sell about half a project within three to six months of launch, then about 10% a year until completion. Management says construction and selling costs are no more than 30-35% of the sale price on these projects, so a project funds itself once about 40% is sold (Q1FY27 call). Buyers pay in stages as floors are built.`,
      '**Contractors build.** High-rise work is given to large contractors: Ahluwalia Contracts (De Luxe DXP), Capacit\'e Infraprojects (Titanium and Cloverdale SPR) and Arabian Construction Company (Twin Tower DXP).',
      `**The margin the company quotes.** It estimates that the homes it sells carry an EBITDA margin of ${PS.embeddedMarginPct}% (it calls this "embedded EBITDA"): ₹${n0(H.embeddedEbitda.FY26)} cr on FY26 pre-sales of ₹${n0(H.preSales.FY26)} cr. This is an estimate of future profit, not a reported figure. It is the number brokers and we use to value the company.`,
      `**Offices, through a partner.** In March 2026 it sold half of the company that owns about 17 acres in Sector 71 to RMZ, an office developer, for ₹${n0(C.rmzJv.totalConsideration)} cr. The joint venture will build offices, a hotel and shops to rent out. Signature's half is carried at ₹${n0(f26.jvInvestment)} cr.`,
    ] },
    { callout: `**So what:** this is a one-city, one-product company in transition. The affordable flats that built the brand are almost finished (the last complete within a couple of quarters). What it sells now, apartments at ₹${n0(q1.realisation)} a sq ft and about ₹5 crore each on the SPR, competes with DLF, Godrej Properties and M3M, not with other affordable builders.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History and corporate actions', title: 'History: eleven years from lottery flats to Lamborghini-branded towers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [`**${h[0]}**`, X.fx(h[1])]), source: 'Annual report FY26; company investor presentations and calls' } },
    { h: 'Three things in this history shape the numbers today' },
    { bullets: [
      `**The IPO price is a useful marker.** The shares were sold at ₹${S0.ipoPrice} in September 2023, peaked near ₹1,590 in September 2024 and closed at ₹${n1(price)} on 30 September 2026: ${n1(price / S0.ipoPrice)} times the issue price, and less than half the peak.`,
      `**Book value is not a guide.** Losses to FY23 left almost no equity. The IPO added about ₹600 cr. Then one transaction in March 2026, the RMZ joint venture, added ₹${n0(f26.exceptional)} cr before tax: ₹${n0(f26.exceptionalRealised)} cr in cash profit and ₹${n0(f26.exceptionalFairValue)} cr from re-valuing the half the company kept at the price RMZ paid. Book value per share went from ₹52 to ₹132 in a quarter.`,
      '**The mix change is recent.** Everything sold before February 2024 was affordable flats or mid-income floors. The premium projects that now make up most of the sales have not yet been handed over, so there is no reported profit from them yet and no delivery record at that price level.',
    ] },
  ],
};
module.exports = { narrative, business, history };
