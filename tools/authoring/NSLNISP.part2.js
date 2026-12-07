// NMDC Steel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NSLNISP.ctx');
const { C, D, SA, n0, n1, bld, DUES } = X;
const EV = D.events, VOL = C.volumes, FY = C.fy26;
const yrs = ['FY24', 'FY25', 'FY26'];
const prod = f => VOL.production[f], sold = f => VOL.sales[f];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One new 3 MTPA plant in Bastar that makes hot-rolled coil from NMDC\'s ore',
  blocks: [
    { p: `NMDC Steel Ltd (NSL) owns one asset: the Nagarnar integrated steel plant near Jagdalpur in Bastar, Chhattisgarh. NMDC, the state-owned iron-ore miner, built it at a cost of ₹24,000-25,000 cr and demerged it in Oct-2022. The Government of India owns 60.79% directly. The plant has a 4,506 m³ blast furnace (3.3 MTPA of hot metal), a steel melting shop, a thin-slab caster and a 2.9 MTPA hot strip mill. It started commercial production on 31-Aug-2023. In FY26, its second full year, it made ${n1(prod('FY26').hotMetal)} MT of hot metal and ${prod('FY26').hrc.toFixed(2)} MT of hot-rolled (HR) coil, sold ${sold('FY26').hrc.toFixed(2)} MT of coil and ${sold('FY26').pig.toFixed(2)} MT of pig iron, and earned revenue of ₹${n0(FY.revenue)} cr.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26)', head: ['Item', 'FY26', 'Comment'], wide: [2], rows: [
      ['HR coil, sheets and plates', `₹${n0(FY.hrcRevenue)} cr (85% of revenue); ${sold('FY26').hrc.toFixed(2)} MT at ₹${n0(X.A26.hrcPerT)}/t`, 'One commodity product; no cold-rolling or coating lines; no exports'],
      ['Pig iron', `₹${n0(FY.pigIronRevenue)} cr (12%); ${sold('FY26').pig.toFixed(2)} MT`, 'Hot metal the steel shop could not yet take; lower margin than coil'],
      ['By-products (coke, coal tar, other)', `₹${n0(FY.byProducts)} cr (3%)`, ''],
      ['Iron ore', `₹${n0(FY.ironOre)} cr consumed`, 'All from NMDC\'s Bailadila mines nearby, at NMDC\'s prices (nine-year contract)'],
      ['Coal', `₹${n0(FY.coal)} cr consumed`, 'Imported coking coal through Visakhapatnam, then by rail'],
      ['Employees', `2,780; cost ₹${n0(FY.employee)} cr (1% of revenue)`, 'Very low for an integrated plant (SAIL: ~10% of revenue)'],
      ['Customers', 'SAIL, RINL, NMDC and others', 'Sold largely through other state companies; see below'],
    ], source: 'AR FY26 (board\'s report p.23-24, notes 2.18, 2.20, 2.22); Crisil (18-Oct-2025, 20-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'HR coil sales: 0.35 → 2.45 MT in two years; 2.85 MT by FY29E', unit: 'HR coil sales (MT)', x: [...yrs, ...bld.map(r => r.y)], series: [{ name: 'HR coil sales', values: [...yrs.map(f => sold(f).hrc), ...bld.map(r => r.vol)], fmt: 'n2' }], labels: 'all', source: 'Annual reports FY25, FY26; GAM estimates' },
      { type: 'column', title: 'Hot metal reached 3.07 MT in FY26: the blast furnace is full', unit: 'Production (MT)', x: yrs, series: [{ name: 'Hot metal', values: yrs.map(f => prod(f).hotMetal), fmt: 'n2' }, { name: 'HR coil', values: yrs.map(f => prod(f).hrc), fmt: 'n2' }], labels: 'all', source: 'Annual report FY26 p.24; Ministry of Steel (Jan-2026)' },
    ] },
    { p: `**How it sells.** NSL has no sales network of its own. Coil goes to SAIL's stockyards and customers at a provisional price, with the final price set later by a joint committee; SAIL sold ~1.1 MT of NSL's coil in FY26 and none in Q1FY27. In FY26 NMDC, the ore supplier, also bought coil (the board allowed up to ₹8,000 cr; NSL received ₹4,857 cr of advances from NMDC in the year). NMDC's management told brokers this trading was a one-off to support NSL's working capital and will not continue (Motilal Oswal, 1-Jun-2026). Who sells the coil from FY27, and at what discount to the market, is not disclosed.` },
    { callout: '**So what:** this is a single-plant, single-product commodity business that depends on other state companies for its ore, its sales and its funding. What it has is a new, large plant with few people, next to the ore. Profit will follow the HR coil price less imported coal, and how full and how steadily the plant runs.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built inside NMDC, demerged to be sold, still unsold: three years of ramp-up and ₹3,900 cr of losses',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Jan-2015', 'NMDC Steel incorporated as an NMDC subsidiary to build a 3 MTPA plant at Nagarnar', 'Project cost ₹24,000-25,000 cr, mostly equity from NMDC; ~₹5,000 cr of debt'],
      ['Oct-2016; Oct-2020', 'Cabinet (CCEA) approved in principle the strategic sale of the plant, then its demerger from NMDC and sale of the whole Government stake', 'The reason the company exists as a separate listed entity'],
      ['13-Oct-2022', 'Demerger effective (appointed date 1-Apr-2021); shares listed in Feb-2023', `293.06 cr shares; a "demerger liability" owed to NMDC (₹${n0(DUES.mar24.demerger)} cr at Mar-24, ₹${n0(DUES.mar26.demerger)} cr at Mar-26)`],
      ['1-Dec-2022 → Jan-2023', 'Government invited expressions of interest for 50.79% with management control; several received', 'Financial bids still not invited on 20-Aug-2026 (Crisil)'],
      ['Aug-2023', 'Blast furnace blown in (12-Aug); HR coil from 24-Aug; commercial operation 31-Aug', 'Depreciation and interest start: FY24 loss ₹1,560 cr'],
      ['FY25', 'First full year: utilisation only ~50%; weak steel prices', `EBITDA loss ₹1,788 cr, net loss ₹2,374 cr; ore dues to NMDC rose from ₹${n0(DUES.mar24.ore)} cr to ₹${n0(DUES.mar25.ore)} cr`],
      ['Apr-2025', 'Safeguard duty on flat steel (12%)', 'HR coil prices recover; Q1FY26 is the first quarter with positive EBITDA (₹408 cr)'],
      ['28-Aug-2025', 'Repaid ₹524 cr of bonds on time', 'Borrowings fell to ₹4,602 cr by Mar-26 (₹5,898 cr at Mar-25)'],
      ['FY26', 'Utilisation 80% (~89% in Q4); coil sales 2.45 MT', 'EBITDA ₹1,518 cr; first annual profit (₹59 cr); Q4 alone EBITDA ₹806 cr'],
      ['20-Aug-2026', 'Crisil upgraded the bank-loan rating two notches to A/Stable', 'Expects interest cover of 3-4x and no major capex'],
    ], source: 'AR FY26 (p.7, notes 2.15, 2.30.5, 2.32.3); AR FY25; Crisil (18-Oct-2025, 20-Aug-2026); Screener.in' } },
    { callout: `**Pattern:** the plant took eight years to build and two more to stabilise, and NMDC funded the gap. NSL paid for little of its ore in FY25: dues to NMDC for ore rose from ₹${n0(DUES.mar24.ore)} cr (Mar-24) to ₹${n0(DUES.mar26.ore)} cr (Mar-26), with no interest charged. That support is why NSL survived the ramp-up, and it is a debt the equity still has to repay.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian flat steel: demand +7-9% a year, protected by a safeguard duty to Apr-2028, with new capacity on the way',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.trade}` },
    { exhibit: { type: 'table', title: 'What drives NSL\'s spread (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for NSL'], wide: [1], rows: [
      ['Demand', 'FY26 ~164 MT; ~+8% in Q1FY27; 7-9% expected for FY27', 'Supportive; NSL is close to capacity by FY28-29'],
      ['Safeguard duty on flat imports', EV.safeguard, 'Covers all of NSL\'s steel; steps down, ends Apr-2028'],
      ['HR coil prices', D.industry.prices, 'Strong into Sep-2026'],
      ['Coking coal and ore', D.industry.costs, 'Coal was a cost shock in Q1FY27; ore is bought at market'],
      ['Capacity', D.industry.capacity, 'Risk of oversupply in flats from FY28'],
    ], source: 'AR FY26; Crisil (18-Oct-2025); SAIL Q1FY27 presentation and call (28-Jul-2026); prices as cited in our JSW Steel report (Nomura 18-Aug, IDBI Capital 7-Sep-2026)' } },
    { p: D.competition },
    { callout: '**So what:** on 30-Sep-2026 the backdrop for HR coil was about as good as it gets: a safeguard duty, an anti-dumping probe and prices at a multi-year high. NSL makes nothing else, so it gets the full benefit, and the full hit when the duty steps down and new flat capacity arrives. We assume coil prices ease from FY28.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel tailwinds reach NSL\'s shareholders? Prices yes; volume for two more years; then the plant is full',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches NSL', 'Verdict'], wide: [1], rows: [
      ['Demand growth 7-9% a year', `Coil sales ${sold('FY25').hrc.toFixed(2)} → ${sold('FY26').hrc.toFixed(2)} MT; we assume ${bld[0].vol.toFixed(2)} / ${bld[1].vol.toFixed(2)} / ${bld[2].vol.toFixed(2)} MT in FY27-29E against a 2.9 MTPA mill`, 'Reaches it until FY29; no expansion is approved'],
      ['Import protection', `Safeguard since Apr-2025: EBITDA from −₹1,788 cr (FY25) to ₹1,518 cr (FY26), helped as much by the ramp-up`, 'Reaches it fully, while it lasts (to Apr-2028)'],
      ['HR coil at a multi-year high (Sep-2026)', `Coil realisation ₹${n0(X.A26.hrcPerT)}/t in FY26; we assume ~₹${n0(bld[0].hrc)} in FY27E`, 'Reaches it, with a discount for selling through others'],
      ['Ore next door', 'The plant is close to the Bailadila mines, so freight on ore is low; but the ore is bought at NMDC\'s list price', 'A freight saving, not a captive-ore margin'],
      ['Operating leverage', `Employee cost 1% of revenue; fixed costs spread as coil replaces pig iron`, 'Reaches it: the main reason our EBITDA per tonne rises'],
      ['Privatisation', 'Expressions of interest since Jan-2023; no financial bids by Aug-2026', 'Not yet; an option, not a forecast'],
    ], source: 'AR FY26; Crisil (20-Aug-2026); GAM' } },
    { callout: `**Verdict:** the price tailwind reaches NSL in full but is borrowed from trade policy. The volume tailwind lasts two more years. After that NSL is a full, single plant, and growth needs new capital that nobody has approved.` },
  ],
};

module.exports = { business, history, industry, tailwind };
