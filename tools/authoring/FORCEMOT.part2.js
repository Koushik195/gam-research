// Force Motors report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./FORCEMOT.ctx');
const { C, D, A26, A25, n0, n1 } = X;
const BR = C.business;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A van-and-bus maker with an engine plant for Mercedes and BMW attached',
  blocks: [
    { p: 'Force Motors (formerly Bajaj Tempo, renamed in 2005) is the flagship of the Abhay Firodia group. It designs and builds its own vehicles and the main aggregates in them (engines, gearboxes, axles) at a 300+ acre plant in Pithampur, Madhya Pradesh, and sells through ~200 dealerships and 70 service centres, plus distributors in ~30 countries. It has four businesses:' },
    { exhibit: { type: 'table', title: 'Four businesses, FY26', head: ['Business', 'Products', 'Share of FY26 turnover', 'What drives it'], wide: [1, 3], rows: [
      ['Light commercial passenger vehicles', 'Traveller (vans and buses; 70%+ of the van segment; school bus, ambulance, delivery van), Urbania (premium monocoque van, volumes +100% in FY26), Monobus', '63.6% (with Trax and Gurkha: "commercial vehicles")', 'Tour and travel, schools, staff transport, ambulances; GST and fleet economics'],
      ['Utility vehicles', 'Trax (rural passenger, ambulance, school van; +70% in FY26), Gurkha 4x4 (civil; first lot to the Indian Army in FY26)', 'inside the 63.6%', 'Tier-2/3 demand, defence orders'],
      ['Contract manufacturing', 'Engines and axles for every Mercedes-Benz car made in India (Chakan, since 2016); engines and cooling modules for every BMW made in India (Chennai, since 2015)', '24.8% (engines)', 'Luxury-car volumes in India and the two customers\' sourcing choices'],
      ['Parts, spares and other', 'Parts and accessories (5.4%), spares, services, other operating revenue', '11.5%', 'Installed base of vehicles'],
    ], source: 'AR FY26 (Board\'s Report; BRSR Q16 shares of standalone turnover); Q1FY27 investor presentation' } },
    { p: `Force also owns 51% of Force MTU Power Systems, a joint venture with Rolls-Royce Power Systems (49%) that makes Series 1600 MTU engines and gensets at Chakan (FY26 revenue ₹${n1(BR.fmtu.revenueFY26)} cr, profit ₹${BR.fmtu.patFY26} cr; equity-accounted), and since Apr-2026 Veera Tanneries (₹162 cr, purpose not disclosed). Exports are only ${BR.exportsPctTurnover.FY26}% of turnover. The company holds no earnings calls and publishes no product-level volumes or capacity, so much of what follows is built from the annual report, the monthly sales releases and its BRSR disclosures.` },
    { pair: [
      { type: 'donut', title: 'FY26 turnover: vehicles 64%, engines 25%', unit: '% of standalone turnover', x: ['Vehicles', 'Engines', 'Parts & accessories', 'Spares, services, other'], series: [{ name: 'Share', values: [63.64, 24.82, 5.40, 6.14], fmt: 'pct' }], source: 'AR FY26 BRSR' },
      { type: 'column', title: 'Vehicle realisation up ~10% in FY26', unit: 'Vehicle revenue per unit (₹ lakh)', x: ['FY25', 'FY26'], series: [{ name: 'Realisation', values: [Math.round(X.real25 / 1e4) / 10, Math.round(X.real26 / 1e4) / 10], fmt: 'n1' }], labels: 'all', source: 'GAM from BRSR vehicle share × revenue ÷ vehicles sold' },
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Seventy years of Tempo, Mercedes and Firodia: the events that shaped the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [2], rows: [
      ['1958', 'Bajaj Tempo founded by N.K. Firodia; Tempo three-wheelers, then the Matador and the Traveller', 'The van franchise that still drives most of the business'],
      ['2005', 'Bajaj Tempo renamed Force Motors', 'Firodia group (Jaya Hind Industries, 57.4%) in control'],
      ['2015-2016', 'Dedicated engine plants for BMW India (Chennai) and Mercedes-Benz India (Chakan)', 'Contract manufacturing: ~25-32% of turnover in FY25-26'],
      ['2018', 'Force MTU Power Systems JV with Rolls-Royce Power Systems', 'Small; equity-accounted (₹260 cr revenue in FY26)'],
      ['FY21-FY22', 'Covid shuts tour, school and staff transport', 'Losses of ₹124 cr and ₹91 cr; borrowings up to ₹1,069 cr'],
      ['FY23-FY24', 'Recovery; exceptional items of ₹208 cr in FY23', 'EBITDA margin 6% → 13%'],
      ['FY25', 'MP incentive for FY23-FY24 sanctioned (₹395 cr exceptional, Feb-2025)', 'Reported PAT ₹801 cr; ~₹544 cr before it'],
      ['FY26', 'GST rationalisation; new tax regime; MP incentive for FY25 (₹289 cr) less Labour Code charge (₹77 cr); debt-free', 'Reported PAT ₹1,212 cr; ~₹968 cr recurring; ₹85 cr tax credit'],
      ['Nov-2025', 'MD announces ~₹2,000 cr capex over three years; export goal 20-30% of volume', 'Capex ₹540 cr in FY26 vs ₹367 cr in FY25'],
      ['Apr-2026', 'Buys Veera Tanneries for ₹162 cr; FY26 dividend ₹50 (FY25 ₹40)', 'Cash down ₹162 cr; payout ~6%'],
    ], source: 'Q1FY27 investor presentation (history pages); AR FY25 and FY26; press (Nov-2025)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Commercial vehicles crossed one million in FY26; passenger vans are a niche Force dominates',
  blocks: [
    { p: `India sold ${n0(D.industry.cvFY26.units)} commercial vehicles in FY26 (+${D.industry.cvFY26.growthPct}%), the first year above one million; the GST rationalisation during the year improved affordability. Force plays in one corner of that market: passenger vans and small buses for tour operators, schools, companies (staff and GCC transport), hospitals and the armed forces. It says the Traveller holds over 70% of the van segment and that it is the country's most preferred ambulance maker; neither the company nor SIAM data we could source split the van segment, so we cannot check the share independently.` },
    { p: 'Two forces shape the next five years. First, demand: Force expects its end-markets (education, hospitality, tourism, healthcare) to grow 1.5-2x over five years, and better highways and office transport favour larger, more comfortable vans such as the Urbania. Second, technology: EVs are 2-3% of medium-to-heavy passenger carriers. Force has an electric Traveller and the first homologated electric ambulance, and is developing an electric Urbania, but fixed-route electric buses are where new entrants are likely to compete hardest.' },
    { callout: '**So what:** a niche with a dominant incumbent is a good place to be, but it is a small niche: ~37,600 Force vehicles in FY26 against a million-plus commercial vehicles. Growth above the market needs new segments (premium vans, defence, exports), not just more Travellers.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the GST and travel tailwind reach Force? Yes in volumes, less in margins',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Force', 'Verdict'], wide: [1], rows: [
      ['GST rationalisation (FY26)', `Monthly volumes +32% (Oct-25), +53% (Nov), +50% (Dec) YoY; Q4FY26 11,853 vehicles (+9% on a strong Q4FY25); Jul-Aug 2026 +47%`, 'Reaches it: volumes stepped up'],
      ['Tourism, schools, staff transport', 'Urbania volumes doubled; Traveller N-range and Urbania DX launched; customer advances ₹595 cr', 'Reaches it'],
      ['Defence localisation', 'First lot of Gurkha vehicles to the Army in FY26; Force-made engines power the Army\'s Bofors guns and its light strike vehicles use the Gurkha platform (company presentation)', 'Small but real; lumpy'],
      ['Luxury-car growth (engines)', `Engine revenue ~₹${n0(A25.engineRev)} cr (FY25) → ~₹${n0(A26.engineRev)} cr (FY26) on BRSR shares`, 'Did not reach it in FY26'],
      ['Exports', `${C.business.exportsPctTurnover.FY26}% of turnover; export units fell from 1,537 (FY25) to 1,082 (FY26) and 135 in Q1FY27`, 'Not yet'],
      ['Margins', 'EBITDA margin 13.6% → 16.4% in FY26, but 13.4% in Q1FY27 (costs, Labour Codes)', 'Partly; FY26 may be near a peak'],
    ], source: 'Monthly business updates; AR FY25-26; Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };
