// Brigade Enterprises report, part B-3: industry, tailwind test, the homes business, the rental and hotel businesses.
const X = require('./BRIGADE.ctx');
const { C, D, SG, AS, F, n0, n1, n2, pc1, fx, price, N, bhvlMcap, PB5 } = X;
const q1 = C.q1fy27, G = C.guidance, SA = SG.annual, L = q1.launched, LB = q1.landBank, LS = q1.leasing, HT = q1.hotels, I = D.industry, MH = C.morganHeights, f26 = C.fy26;
const g = (a, c) => (a / c - 1) * 100, need = G.fy27PreSales - q1.preSales;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The industry: housing demand has cooled across India, less so in Brigade\'s cities',
  blocks: [
    { p: `Indian housing had four strong years after Covid. In 2026 the mood changed. ${fx(I.anarockQ1)} Developers and brokers blame the conflict in West Asia, which has made buyers and companies cautious, and worry about what artificial intelligence does to technology jobs. Both matter more for Bengaluru than for most cities, because its housing and office demand comes from technology and global capability centres (GCCs: offices that multinationals run in India for their own work).` },
    { exhibit: { type: 'table', title: 'What management and the data say about Brigade\'s markets', head: ['Market', 'Evidence dated on or before 30-Sep-2026', 'Reading'], wide: [1], rows: [
      ['Homes, India', fx(I.anarockQ1), 'Slowing'], ['Homes, Brigade', `Pre-sales −5% in FY26 and −5% in Q1FY27; area sold has fallen three years running (${SA.map(x => x.areaSoldMsf).join(', ')} mn sq ft in FY23-FY26); price per sq ft +9% in FY26 and +21% in Q1FY27. NRIs are about 10% of buyers`, 'Fewer, dearer homes'],
      ['Offices', fx(I.office) + ` Portfolio occupancy ${LS.officeOccupancyPct}%; large leases at WTC Bengaluru were deferred`, 'Steady, large deals slower'], ['Malls', 'Orion malls: footfall +11%, retailer sales +35% in Q1FY27 (new anchors)', 'Strong'], ['Hotels', fx(I.westAsia), 'Rates up, events down'],
    ], source: 'Q4FY26 and Q1FY27 earnings calls and presentations' } },
    { p: `**How listed developers are priced.** The seven large developers we use as peers trade at a median ${pc1(PB5.f)} against their own five-year price-to-book medians: as a group, about where they have been. The spread is wide, from Godrej Properties far below its median to Phoenix Mills well above. The market is not paying up for the sector, and it is not punishing it either.` },
    { callout: '**So what:** the easy years, when every launch sold out and prices rose 10-20% a year, appear to be over for now. A developer\'s results for the next two years will depend on whether it can get projects approved and launched, and on product and location, more than on the tide.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Brigade? Prices yes, volumes no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does Brigade get it?', 'Evidence'], wide: [2], rows: [
      ['Rising home prices in South Indian cities', '**Yes**', `Realisation ₹${n0(SA[2].realisationPerSft)} a sq ft in FY25, ₹${n0(SA[3].realisationPerSft)} in FY26, ₹${n0(q1.realisation)} in Q1FY27. Part is mix: 45% of Q1 sales by value were homes above ₹3 cr`],
      ['Rising volumes for branded developers', '**Not lately**', `Area sold fell from ${SA[1].areaSoldMsf} to ${SA[3].areaSoldMsf} mn sq ft in two years. Launches were 8.3 mn sq ft in FY26 against a plan of 12; FY27 launch guidance was cut from ${G.fy27LaunchCutFrom} to ${G.fy27RestMsf} mn sq ft after one quarter`],
      ['GCC demand for offices', '**Yes, with a lag**', `${LS.ucMsf} mn sq ft under construction, but almost 6 mn of it completes only in FY30. ${LS.toLeaseMsf} mn sq ft of finished space is still vacant`],
      ['Travel and events', '**Partly**', `Room rates +7% in Q1FY27 at ${HT.occupancyPct}% occupancy; events were hit. The hotel business is a quarter owned by outside shareholders since July 2025`],
      ['Cheaper money', '**Yes**', `Cost of debt down from 8.67% at March 2025 to ${q1.costOfDebtPct}% at June 2026`],
    ], source: 'Company presentations and calls; GAM Research' } },
    { callout: '**Verdict: partial.** Brigade is getting the price tailwind and the cheaper money. It is not getting volume, and the reason is mostly its own: approvals and launches have slipped two years running.' },
  ],
};

const homes = {
  id: 'homes', nav: 'Homes: the pipeline', kicker: 'Real estate', title: `Homes: ₹${n0(G.fy27PreSales)} cr of sales is the promise; ₹${n0(q1.preSales)} cr was the first quarter`,
  blocks: [
    { p: `Management guided to pre-sales of at least 20% above FY26, "aiming for ₹9,000 crores" in FY27, and repeated it in August. The first quarter delivered ₹${n0(q1.preSales)} cr with no housing launch at all. The remaining three quarters need ₹${n0(need)} cr, ${n0(g(need, SA[3].preSales - 1118))}% more than the same three quarters of FY26. Everything depends on launches.` },
    { exhibit: { type: 'table', title: 'The launch plan, as stated on 14 August 2026', head: ['Item', 'Figure', 'Comment'], wide: [2], rows: [
      ['Housing launches, next four quarters', `${G.launches12mMsf} mn sq ft (Brigade share ${G.launches12mShareMsf}); sales value about ₹${n0(G.launches12mGdv)} cr`, 'Bengaluru 4.3, Hyderabad 4.0, Chennai 3.0, Mysuru 1.1 mn sq ft'],
      ['Of which in the rest of FY27', `${G.fy27RestMsf} mn sq ft; about ₹${n0(G.fy27RestGdv)} cr`, `Q2: ${G.q2LaunchMsf} mn sq ft, mainly a 2 mn sq ft project at Neopolis, Hyderabad; about 7 mn sq ft in the second half`],
      ['Launch guidance three months earlier', `${G.fy27LaunchCutFrom} mn sq ft`, 'Cut by about 2 mn sq ft: Morgan Heights removed, and phasing of other projects changed'],
      ['FY26 for comparison', '8.3 mn sq ft launched against a plan of 12', 'Launches bunched in Q4; new launches were 43% of FY26 pre-sales'],
      ['New projects signed', '₹15,000 cr of sales value (13 mn sq ft) in FY26; ₹2,400 cr in Q1FY27', 'Mostly Bengaluru and Hyderabad'],
    ], source: 'Q4FY26 call (7-May-2026) and Q1FY27 call (14-Aug-2026)' } },
    { p: `**Our reading.** Brigade has missed its launch plan two years in a row and cut it again after one quarter of FY27. We do not forecast pre-sales in the model (revenue is booked years later), but we would be surprised by ₹9,000 cr; something near ₹8,000 cr looks more likely to us. Prabhudas Lilladher forecasts ₹${n0(X.PL.est.preSales.FY27E)} cr. The good news is in the price: homes are selling at ₹${n0(q1.realisation)} a square foot against ₹${n0(SA[2].realisationPerSft)} on average in FY25, and those prices will reach reported margins from FY28.` },
    { h: 'What is already sold or launched' },
    { p: `Launched projects have a sale value of ₹${n0(L.saleValue)} cr for Brigade's share, of which ₹${n0(L.sold)} cr is sold. ₹${n0(L.toCollect)} cr is still to be collected on sold homes and ₹${n0(L.unsold)} cr of stock is unsold. Finishing the projects will cost ₹${n0(L.costToGo)} cr. After project debt, the company puts the cash these projects will release at ₹${n0(L.netCashFlow)} cr, before overheads and tax. That is ${n0(L.netCashFlow / (price * X.sh) * 100)}% of the market value of the company and the firmest part of any NAV.` },
    { h: 'Morgan Heights, Chennai' },
    { p: `${fx(MH.wording)} About ${MH.unsoldMsf} mn sq ft and ₹${n0(MH.unsoldValue)} cr of unsold stock from the project is still inside the company's figures above; management said it will be removed if the matter is not resolved. We take it out of our NAV. This is the company's account of a matter before a court; we have not seen the order.` },
    { h: 'Land bank' },
    { exhibit: { type: 'table', title: 'Land bank at 30 June 2026', head: ['City', 'Acres', 'Project area (mn sq ft)', 'Brigade share (mn sq ft)'], rows: [...Object.entries(LB.byCity).map(([c, v]) => [c === 'Others' ? 'Mysuru, Kochi, Thiruvananthapuram' : c, n0(v[0]), n0(v[1]), n0(v[2])]), { hl: true, cells: ['**Total**', `**${LB.acres}**`, `**${LB.totalMsf}**`, `**${LB.shareMsf}**`] }], source: `Q1FY27 presentation (pp.26-27). Land cost ₹${n0(LB.cost)} cr, of which ₹${n0(LB.payable)} cr is still to be paid. Residential is ${LB.resiMsf} mn sq ft (Brigade share ${LB.resiShareMsf})` } },
    { p: `Management confirmed this is the whole development potential, launch pipeline included. Brigade's share of residential land, ${LB.resiShareMsf} mn sq ft, is about five years of selling at the FY26 pace. Some of it is not ready: ${fx(C.claims[2].wording.replace('Management (Q1FY27 call): ', 'management said '))}` },
    { callout: '**So what:** the homes business has good prices, enough land and a clean stock of sold homes to build out. Its weakness is getting projects to market on time. We forecast revenue from homes already sold, which is safer than forecasting launches.' },
  ],
};

const rental = {
  id: 'rental', nav: 'Rent and hotels', kicker: 'Leasing and hospitality', title: 'Rent and hotels: the steady half, about to be doubled at a cost of ₹6,000 cr',
  blocks: [
    { p: `Brigade owns ${LS.operatingMsf} mn sq ft of finished offices and malls, of which ${LS.leasedMsf} mn is leased. Leasing revenue was ₹${n0(SA[3].leaseRev)} cr in FY26 (+${n0(g(SA[3].leaseRev, SA[2].leaseRev))}%) and segment EBITDA ₹${n0(SA[3].leaseEbitda)} cr. Offices brought ₹765 cr of that revenue. Rents are collected (99%) and tenants are spread: GCCs 58%, technology services 26%.` },
    { exhibit: { type: 'table', title: 'Rental buildings', head: ['', 'Area (mn sq ft)', 'Comment'], wide: [2], rows: [
      ['Operating and leased', n2(LS.leasedMsf), 'Brigade Tech Gardens 3.0 and WTC Chennai 2.0 (both 51% owned, with GIC); WTC Kochi 0.8; Orion malls 1.2'],
      ['Operating, still vacant', n2(LS.toLeaseMsf), 'WTC Bengaluru 0.34 (a large tenant left; management hopes to lease it in three to four quarters) and Brigade Twin Towers 0.51'],
      ['Under construction', n2(LS.ucMsf), `Brigade share ${LS.ucShareMsf}. Cost ₹${n0(LS.ucCost)} cr excluding land; ₹${n0(LS.ucIncurred)} cr spent, ₹${n0(LS.ucBalance)} cr to go. Largest: WTC and Orion Mall, Hyderabad (₹1,809 cr)`],
      ['Further pipeline', '4.0', 'To be launched in four quarters: Bengaluru 2.6, Chennai 1.3, Kochi 0.2'],
    ], source: 'Q1FY27 presentation (pp.14-15, 30) and call' } },
    { p: `**The plan and its timing.** Management expects leasing revenue to grow about 20% a year for five to six years. Most of that is at the end: about 2.9 mn sq ft completes in FY28, 0.65 mn in FY29 and almost 6 mn in FY30, and a building takes six to eight quarters to fill. Until then growth comes from rent escalations and from filling ${LS.toLeaseMsf} mn sq ft of vacant space. We forecast ${AS.segments[1].growth.join('%, ')}% for FY27E-FY29E. The spending comes first: ₹1,200-1,700 cr a year.` },
    { h: 'Hotels: a listed subsidiary' },
    { p: `The hotels sit in Brigade Hotel Ventures (BHVL), which listed on 31 July 2025 at ₹90 a share. Brigade owns 74.09%. Hospitality revenue was ₹${n0(SA[3].hospRev)} cr in FY26 with segment EBITDA of ₹${n0(SA[3].hospEbitda)} cr; average room rate was ₹${n0(HT.arr)} in Q1FY27 (+7%) at ${HT.occupancyPct}% occupancy. BHVL plans to go from ${n0(HT.keys)} rooms to about ${n0(HT.targetKeysFy31)} by FY31.` },
    { p: `**What the market says it is worth.** BHVL closed at ₹${n2(N.bhvlPx)} on 30 September 2026, a market value of ₹${n0(bhvlMcap)} cr; Brigade's stake is worth ₹${n0(N.bhvlShares * N.bhvlPx)} cr, ${n0(N.bhvlShares * N.bhvlPx / (price * X.sh) * 100)}% of Brigade's own market value. Brokers put the hotels at between ₹55 and ₹107 per Brigade share; the stake at market is ₹${n0(N.bhvlShares * N.bhvlPx / X.sh)}. In our NAV we take the market value less 20%, our rule for a listed stake held inside an operating company.` },
    { callout: '**So what:** rent is the most valuable and most predictable thing Brigade owns. But the next ₹6,000 cr goes in before it earns anything, and the hotel business now shares a quarter of its profit with others. Both hold back profit for owners over our forecast years.' },
  ],
};
module.exports = { industry, tailwind, homes, rental };
