// Nuvoco report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NUVOCO.ctx');
const { C, D, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity, VD = C.vadraj;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An East India cement maker (25 MTPA) with a North arm, a ready-mix business, and a new West India foothold bought out of insolvency',
  blocks: [
    { p: `Nuvoco Vistas is the Nirma group's cement company (72% owned). It grew by buying: Lafarge India in 2016 (11 MTPA in the East and Rajasthan), Emami Cement in FY21 (8.3 MTPA in the East) and, in June 2025, Vadraj Cement in Gujarat out of insolvency. At Mar-2026 it had 25 MTPA of cement capacity in 13 plants (integrated and grinding), about three-quarters of it in the East (Chhattisgarh, Jharkhand, West Bengal, Bihar, Odisha) and a quarter in the North (Chittorgarh and Nimbol in Rajasthan, a grinding unit in Haryana). FY26 consolidated revenue was ₹${n0(A26.sales)} cr: cement ₹10,272 cr on ${n1(A26.salesMt)} MT, ready-mix concrete and building materials ('RMX and others') ₹1,066 cr. About 60% of revenue comes from the East and 40% from the North (Q1FY27 call). Brands: Concreto (premium, ~3.9 MT a year), Duraguard, Concreto Uno and Duraguard Microfiber (~1 MT each); premium products are 43% of volume and trade (bags to home-builders) 74%.` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26 (note 48, footprint); Q3FY26 and Q1FY27 presentations; Q1FY27 call (14-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Cement volume: 17.8 MT (FY22) → 20.4 MT (FY26): capped by capacity', unit: 'Cement sales volume (MT)', x: [...yrs, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => yr(f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'Cement capacity: 2.3 MTPA (2014) → 25 (2023) → 27 (Jul-26) → ~35 MTPA (FY28)', unit: 'Cement capacity (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'AR FY26 (capacity timeline); Q1FY27 presentation' },
    ] },
    { p: `**Costs decide the margin.** The East plants burn mostly Indian linkage and open-market coal (petcoke ~30% before the West Asia shock); the North plants (Chittorgarh, Nimbol) ran on petcoke with ~23-24% alternative fuel. In Q1FY27 Nuvoco cut petcoke from 37% to 27% of its fuel mix, moved Chhattisgarh coal to Rajasthan and used better limestone to hold fuel at ₹1.52 per 1,000 kcal (₹1.44 in Q4FY26). Lead distance is ~327 km, 64% by road; blended cement is 82% of output (Q1FY27 call). Clinker from Chhattisgarh feeds grinding units in Bengal, Jharkhand and Bihar, and now Surat by sea and rail until Kutch starts.` },
    { callout: '**So what:** Nuvoco is a mid-sized, East-heavy cement maker whose earnings move with East prices, which have been the weakest in India for five years as clinker capacity there rose by half. It has strong trade brands but no cost edge over UltraTech or Shree, and almost no growth of its own until Vadraj and the East debottlenecking arrive in FY28.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by acquisition: Lafarge India (2016), Emami Cement (2020), Vadraj (2025)',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 (capacity timeline; notes 60-62; auditors); Q4FY26 presentation; Screener.in; Business Standard (23-Aug-2021, IPO listing)' } },
    { p: `**Vadraj, step by step.** ${VD.resolution} ${VD.funding} ${VD.power}` },
    { callout: `**Pattern and its cost:** each step bought capacity rather than built it, and each left a mark on the accounts: goodwill and brands from Lafarge and Emami (~₹900 cr of depreciation and amortisation a year), the ₹490 cr CCI penalty inherited with Lafarge (indemnified up to a cap), and now ₹900 cr of CCDs at a 10.25-14.75% IRR that the promoter group stands behind. The IPO (Aug-2021, ₹570) listed 15% below its price and the stock has not been back there since (₹${n0(X.price)} on ${X.ASOF_TXT}).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year; the East is oversupplied but new clinker there is slowing',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Nuvoco'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** the East, where Nuvoco makes three-quarters of its cement, has had India\'s weakest prices because clinker capacity there grew by about half in four years. If, as management argues, few new East clinker lines arrive before FY29 and demand grows 7-8%, utilisation should climb above 80% and prices with it: that is the bull case. Until it shows up in realisations, it is a forecast, not a fact.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach Nuvoco\'s shareholders? Volume only from FY28; margin not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Nuvoco', 'Verdict'], wide: [1], rows: [
      ['Housing (East state schemes ~₹29,000 cr; PMAY-G +73%)', 'Trade mix 74-75%; Bihar, Jharkhand, Odisha strong in Q1FY27 (call)', 'Reaches it'],
      ['Infrastructure (central capex +11.5-20%, states +15% in FY27)', 'Non-trade price +₹10-20/bag in Q1; RMX from 58 plants', 'Reaches it, at lower prices than trade'],
      ['Demand growth 7-8% a year', 'Volume +5% in Q1FY27, +3% a year FY22-26: plants near full', 'Not until FY28 capacity (Vadraj, East debottlenecking)'],
      ['East consolidation / slower supply', 'Management: East utilisation >80% in 18-24 months', 'Promised, not yet in prices'],
      ['GST cut on cement (28% → 18%, Sep-2025)', 'Lower price to the buyer; passed on', 'Helps volume, neutral for margin'],
      ['Gujarat growth (West)', 'Surat 2 MTPA from Jul-2026; Gujarat sales 1.3-1.4 → ~2 MT a year by Q4FY27', 'Volume yes; margin only from year two (management)'],
    ], source: 'Q4FY26 call (15-Apr-2026); Q1FY27 presentation and call (13 and 14-Jul-2026); AR FY26' } },
    { callout: `**Verdict:** the demand tailwind reaches Nuvoco only as fast as it can add capacity, which is FY28. The margin tailwind has not shown up yet as a trend: EBITDA per tonne was ₹${n0(EPT.FY24)} in FY24, ₹${n0(EPT.FY25)} in FY25 and ₹${n0(EPT.FY26)} in FY26 (Screener basis); the record ₹${n0(Q1.ebitdaPerT)} in Q1FY27 came with price hikes to cover West Asia costs and is not expected to hold in Q2 (HDFC Securities: ~₹760).` },
  ],
};

module.exports = { business, history, industry, tailwind };
