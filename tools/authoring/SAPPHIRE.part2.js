// Sapphire Foods report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SAPPHIRE.ctx');
const { C, D, n0, n1, Q1, f26, f25, SQ } = X;
const AR = 'AR FY26', P1 = 'Q1FY27 presentation (24-Jul-2026) and call', CP = 'corporate presentation (11-Aug-2026)';
const BZ = C.business, J = BZ.storesJun26, M26 = BZ.storesMar26, M25 = BZ.storesMar25;
const pctOf = v => `${n1(v / f26.revenue * 100)}%`, gr = (a, c) => `${a >= c ? '+' : '−'}${n1(Math.abs(a / c - 1) * 100)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const kfcYear = Q1.kfc.adsK * 365 / 1e4; // Rs crore a year per store at the Q1FY27 daily sales

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Yum!'s second franchisee in India: ${n0(J.total)} restaurants, two-thirds of the money from KFC`,
  blocks: [
    { p: `${rup(BZ.summary)} Sapphire does not own KFC, Pizza Hut or Taco Bell: it pays Yum! royalties (₹${n0(BZ.royaltyFY26.value)} cr, ${BZ.royaltyFY26.pctOfRevenue}% of FY26 revenue) for exclusive development rights in its territories. ${rup(BZ.footprint)}` },
    { exhibit: { type: 'table', title: 'The business lines (FY26)', head: ['Line', 'Revenue (₹ cr)', 'Share', 'Growth', 'Stores (Jun-2026)', 'Daily sales per store', 'Restaurant margin', 'What it is'], wide: [7], rows: [
      ['KFC India', n0(f26.kfcRev), pctOf(f26.kfcRev), gr(f26.kfcRev, f25.kfcRev), n0(J.kfc), `₹${f26.kfcAdsK}k`, `${f26.kfcRomPct}%`, `Chicken; dine-in and takeaway ${Q1.kfc.dineInTakeawayPct}% of sales in Q1FY27; same-store sales +${Q1.kfc.sssg}% in Q1FY27 after two years of declines`],
      ['Pizza Hut India', n0(f26.phRev), pctOf(f26.phRev), gr(f26.phRev, f25.phRev), n0(J.pizzaHut), `₹${f26.phAdsK}k`, `${String(f26.phRomPct).replace('-', '−')}%`, 'No.2 pizza brand behind Domino\'s; sells about a third of what a KFC sells from a similar cost base, and loses money at restaurant level'],
      ['Sri Lanka', n0(f26.slRev), pctOf(f26.slRev), gr(f26.slRev, f25.slRev), n0(J.sriLanka), `₹${f26.slAdsK}k`, `${f26.slRomPct}%`, `${J.slPizzaHut} Pizza Hut and ${J.slTacoBell} Taco Bell; the largest international QSR chain in the country; same-store sales up 9-16% for nine quarters`],
    ], source: `${AR}; ${P1}; ${CP}. Restaurant margin is before head-office costs and after rent (pre-Ind AS 116). Brand lines are restaurant sales; other operating income is ₹${n1(f26.revenue - f26.kfcRev - f26.phRev - f26.slRev)} cr.` } },
    { pair: [
      { type: 'donut', title: 'KFC India 68% of FY26 revenue', unit: '% of FY26 revenue', x: ['KFC India', 'Pizza Hut India', 'Sri Lanka'], series: [{ name: 'Share', values: [f26.kfcRev, f26.phRev, f26.slRev].map(v => Math.round(v / f26.revenue * 1000) / 10), fmt: 'pct' }], source: `${AR}; Q4FY26 presentation` },
      { type: 'stacked', title: `Stores: ${n0(M25.total)} (Mar-25) to ${n0(J.total)} (Jun-26); nearly all the growth is KFC`, unit: 'Stores (period end)', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'KFC India', values: [M25.kfc, M26.kfc, J.kfc], fmt: 'num' }, { name: 'Pizza Hut India', values: [M25.pizzaHut, M26.pizzaHut, J.pizzaHut], fmt: 'num' }, { name: 'Sri Lanka', values: [M25.sriLanka, M26.sriLanka, J.sriLanka], fmt: 'num' }], labels: 'all', source: `${AR}; ${P1}` },
    ] },
    { callout: `**How it makes money:** a Sapphire KFC sold ₹${Q1.kfc.adsK},000 a day in Q1FY27 (about ₹${n1(kfcYear)} cr a year). Food and packaging take ~31% (gross margin 69.0%); staff, rent, utilities, aggregator commissions (delivery is ${BZ.channelMixQ1.delivery}% of sales), marketing and Yum!'s royalty take most of the rest, leaving a restaurant margin of ${Q1.kfc.romPct}% at KFC. Head-office costs take about five points, leaving ${Q1.adjEbitdaMarginPct}% "adjusted EBITDA" after rent for the group. A Pizza Hut sells ₹${Q1.ph.adsK},000 a day and loses ${Math.abs(Q1.ph.romPct)}% at restaurant level. Everything hinges on daily sales per store: KFC earned 19.7% at ₹125k a day in FY24 and 16.3% at ₹110k in FY26.` },
  ],
};

const IMPACT = ['A portfolio of about 270 stores that was bought, not built store by store; goodwill ₹158 cr remains', 'No cash to the company; the sellers were the private-equity owners. The stock closed at ₹212.08 on 30-Sep-2026, below the split-adjusted issue price of ₹236',
  'Revenue ₹1,722 cr (FY22) to ₹2,594 cr (FY24); 100 Pizza Huts added just as the brand\'s sales per store began to fall', 'FY23 EPS of ₹7.35 is not a base: profit before tax was ₹108 cr', 'Per-share history is on ₹2 shares throughout (Screener restates); 32.14 cr shares at Mar-2026',
  'The stock has traded as a claim on 1.77 Devyani shares since (see the merger chapter)', 'No adverse observations; six months to file with the NCLT', 'Promoters take Devyani shares like everyone else; the merged company would have 180.18 cr shares'];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Formed by private equity in 2015, listed in 2021 without raising money, and now being merged into Devyani',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map((h, i) => [h.date, rup(h.event), IMPACT[i]]), source: `${AR}; merger presentation (1-Jan-2026); IPO: Business Standard (2-Nov and 18-Nov-2021); exchange letters (12-Jun-2026) and press (26-Aug-2026); Screener.in` } },
    { callout: '**Why it matters:** Sapphire has no founder and no controlling family. Its owners are financial investors who bought a store portfolio, professionalised it, listed it and are now exchanging it for Devyani shares. That makes for clean governance and candid disclosure, but it also means the largest shareholders\' horizon ends with the merger.' },
  ],
};

const I = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Indian QSR: ₹${n0(I.qsrRsBn2023)} bn in 2023, forecast to triple by 2030; the last three years were much slower`,
  blocks: [
    { p: `The annual report quotes the Swiggy-Bain study "How India Eats": India's food-services market at ₹${n0(I.foodServicesRsBn2023)} bn in 2023, rising to ₹${n0(I.foodServicesRsBn2030)} bn by 2030, with organised quick-service restaurants and cloud kitchens growing from ₹${n0(I.qsrRsBn2023)} bn to ₹${n0(I.qsrRsBn2030)} bn (~${I.qsrCagr}% a year) and the number of customers from ${I.customersMn2023} mn to ${I.customersMn2030} mn. Those are forecasts. What Sapphire actually lived through in FY24-FY26 was a consumer slowdown in which KFC and Pizza Hut same-store sales fell while store counts kept rising.` },
    { bullets: I.notes.map(rup) },
    { exhibit: { type: 'table', title: 'The listed QSR operators', head: ['Company', 'Brands', 'Territory', 'Note'], wide: [3], rows: [
      ['Jubilant FoodWorks', 'Domino\'s, Popeyes, Hong\'s Kitchen; DP Eurasia (Turkey)', 'All India', 'Market leader in pizza; the QSR peer with real profits'],
      ['Devyani International', 'KFC, Pizza Hut, Costa, Biryani By Kilo, Vaango; KFC Thailand', 'North, east, central India; Thailand, Nigeria, Nepal', 'Largest Yum! franchisee; Sapphire is to merge into it'],
      ['**Sapphire Foods**', 'KFC, Pizza Hut; Pizza Hut and Taco Bell in Sri Lanka', 'South and west India, Sri Lanka', 'Second Yum! franchisee'],
      ['Westlife Foodworld', 'McDonald\'s', 'West and south India', 'McDonald\'s franchisee for the same regions as Sapphire'],
      ['Restaurant Brands Asia', 'Burger King; Indonesia', 'All India', 'Loss-making'],
    ], source: 'Company filings; GAM Research' } },
    { callout: '**So what:** a franchisee adding 10-12% more stores a year needs positive same-store sales just to hold its margins, because rent, wages and energy rise every year. The structural change since Covid is delivery: it doubled as a share of Sapphire\'s sales (21% in FY19, 43% now), costs 8% of India revenue in commissions, and brought competition from aggregators\' own cheap meals. That is why management now talks about transactions and dine-in first, margins later.' },
  ],
};

const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.at(-1);
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach the company?', title: 'Through KFC and Sri Lanka, yes; through Pizza Hut and delivery, no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Sapphire?', 'Evidence'], wide: [2], rows: [
      ['Eating out grows with incomes', 'Yes, but slower than the forecasts', `India revenue ${gr(f26.indiaRev, f25.indiaRev)} in FY26 and ${gr(q1.indiaRev, q0.indiaRev)} in Q1FY27, on ~10% more stores`],
      ['Chicken is the fastest-growing QSR category', 'Yes', `KFC revenue ${gr(f26.kfcRev, f25.kfcRev)} in FY26 (73 net new stores) and +${Q1.kfc.growthPct}% in Q1FY27 with SSSG +${Q1.kfc.sssg}%`],
      ['Delivery apps', 'Against', `Delivery is ${BZ.channelMixQ1.delivery}% of sales (21% in FY19); aggregator commissions and meal coupons cost ₹${n0(C.fy26.costs.aggregatorCommissionStandalone)} cr in FY26`],
      ['Pizza', 'No', `Pizza Hut India revenue ${gr(f26.phRev, f25.phRev)} in FY26 with SSSG ${f26.phSssg}%; +${Q1.ph.growthPct}% in Q1FY27; restaurant margin negative for six quarters`],
      ['Sri Lanka\'s recovery', 'Yes', `Revenue ${gr(f26.slRev, f25.slRev)} in FY26 and +${Q1.sl.growthLkrPct}% in Sri Lankan rupees in Q1FY27; daily sales per store ₹${f25.slAdsK}k → ₹${f26.slAdsK}k`],
      ['Scale and one franchisee per brand (the merger)', 'Not yet', 'Synergies of ₹210-225 cr a year are management\'s estimate for the merged company; the merger was not approved by 30-Sep-2026'],
    ], source: `${AR}; ${P1}; Motilal Oswal brand table (24-Jul-2026); GAM Research` } },
    { callout: '**Verdict:** the tailwind reaches Sapphire through KFC and Sri Lanka. FY24-FY26 showed that growth in eating out does not by itself lift a franchisee\'s profits: store openings outran demand, and delivery shifted value to aggregators. The recovery since Q3FY26 is real but two quarters old.' },
  ],
};

module.exports = { business, history, industry, tailwind };
