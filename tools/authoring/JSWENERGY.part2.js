// JSW Energy report, part 2: what it does, history and corporate actions, the industry.
const X = require('./JSWENERGY.ctx');
const { C, D, SA, n0, n1, pxOn } = X;
const B = C.business, CJ = B.capacityMw['Jul-26'], CM = B.capacityMw['Mar-26'], yr = f => SA.find(a => a.fy === f);
const G26 = yr('FY26'), pctOf = (a, b) => Math.round(a / b * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A 14.5 GW generator: 39% coal and lignite, 61% hydro, wind and solar, almost all under long-term contracts',
  blocks: [
    { p: `JSW Energy, part of the Sajjan Jindal-led JSW group, builds, buys and runs power plants and sells the electricity. On 8-Jul-2026 it had ${n0(CJ.total)} MW: ${n0(CJ.thermal)} MW of coal and lignite plants (${pctOf(CJ.thermal, CJ.total)}%), ${n0(CJ.hydro)} MW of hydro in Himachal Pradesh, and ${n0(CJ.wind + CJ.solar + CJ.hybrid)} MW of wind, solar and hybrid plants (q1ppt). In FY26 the fleet generated ${n0(G26.thermalMu + G26.reMu)} MU, ${pctOf(G26.thermalMu, G26.thermalMu + G26.reMu)}% of it from thermal; thermal earned ₹${n0(G26.thermalRev)} cr of revenue and ₹${n0(G26.thermalEbitda)} cr of EBITDA, renewables (incl. hydro) ₹${n0(G26.reRev)} cr and ₹${n0(G26.reEbitda)} cr. About 96% of installed capacity is sold under long-term PPAs (average remaining life ~17 years); less than 4% is sold on the exchanges.` },
    { exhibit: { type: 'table', title: 'The thermal fleet (5,658 MW)', head: ['Plant', 'MW', 'Fuel and buyer', 'FY26 PLF (deemed)'], wide: [2], rows: B.thermalPlants.map(r => [r[0], n0(r[1]), r[2], r[3]]), source: 'Corporate presentation (May-2026); Q1FY27 presentation. PLF = plant load factor; deemed PLF counts availability paid for under the PPA.' } },
    { exhibit: { type: 'table', title: 'The renewable fleet and what is being built (MW)', head: ['', 'Mar-26', 'Jul-26', 'Under construction', 'FY26 CUF'], rows: [
      ['Hydro (Karcham Wangtoo, Baspa, Kutehr, Tidong)', n0(CM.hydro), n0(CJ.hydro), '–', `${G26.hydroCuf}%`],
      ['Wind', n0(CM.wind), n0(CJ.wind), n0(B.underConstructionMw.wind), `${G26.windCuf}%`],
      ['Solar', n0(CM.solar), n0(CJ.solar), n0(B.underConstructionMw.solar), `${G26.solarCuf}%`],
      ['Hybrid (wind + solar)', n0(CM.hybrid), n0(CJ.hybrid), n0(B.underConstructionMw.hybrid), '–'],
      ['Thermal (Salboni 2 × 1,600; Mahanadi unit 4, 600)', n0(CM.thermal), n0(CJ.thermal), n0(B.underConstructionMw.thermal), `${G26.thermalPlf}%`],
      { hl: true, cells: ['**Total**', `**${n0(CM.hydro + CM.wind + CM.solar + CM.hybrid + CM.thermal)}**`, `**${n0(CJ.total)}**`, `**${n0(B.underConstructionMw.total)}**`, ''] },
    ], source: 'Corporate presentation (May-2026); Q1FY27 presentation (wind and hybrid regrouped between the two dates). CUF = capacity utilisation factor.' } },
    { h: 'How it earns money' },
    { p: 'A **contracted thermal plant** earns a capacity charge for being available (whether or not it runs) plus an energy charge that passes through the cost of coal, so its profit depends on availability, not on fuel prices; Ratnagiri, Barmer, Utkal and most of Mahanadi work this way. Vijayanagar sells to JSW Steel and the market, and a small open position is sold on the exchanges, which is where merchant prices matter. **Hydro** earns a tariff on generation (Karcham Wangtoo, Baspa) or a regulated return (Kutehr), so a dry year cuts revenue (Q1FY27 hydro output −26%). **Wind, solar and hybrid** plants have no fuel cost and earn a fixed tariff for 25 years: the economics are set by capex per MW, CUF, tariff and the cost of debt. **Storage** (batteries, pumped hydro) earns a fixed annual charge per MW: pumped storage contracts with MSEDCL and UPPCL are at ₹84.6 and ₹77.2 lakh per MW a year.' },
    { exhibit: { type: 'table', title: 'Beyond generation: manufacturing and new businesses', head: ['Business', 'What it is'], wide: [1], rows: [
      ['Wind blades', 'Halol plant (from 8-Jun-2026: 450 blades, ~600 MW a year) and Chitradurga (by FY27), under a SANY licence'],
      ['Batteries', '5 GWh battery-pack assembly at Pune (commissioned Q4FY26); first external order ~₹440 cr; margin $2.75-3 per kWh'],
      ['Thermal equipment', 'Toshiba JSW Power Systems stake raised from 2.4% to 10.7%; GE\'s Durgapur boiler business being acquired'],
      ['Green hydrogen', '3,800 tonnes a year at Vijayanagar, sold to JSW Steel at cost-plus for 7 years'],
    ], source: 'Q1FY27 presentation and call; corporate presentation (May-2026)' } },
    { callout: `**So what:** this is a contracted utility with a growth plan attached. The mix matters for value: thermal earns ~₹1.6-1.7 of EBITDA per kWh on ~40% margins and needs little new capital, renewables (incl. hydro) earn ~₹2.4-2.5 per kWh on ~80% margins but each new MW costs ₹5-5.5 cr up front. Growth from here is almost all renewables and storage, so EBITDA margins rise while capital needs rise faster.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 4.6 GW mostly-coal generator in 2021 to 14.5 GW: built on acquisitions and three equity raises',
  blocks: [
    { exhibit: { type: 'table', title: 'Acquisitions that built the fleet', head: ['When', 'What', 'Capacity', 'Price'], wide: [1, 3], rows: C.acquisitions, source: 'Corporate presentation (May-2026); AR FY26 (business combinations); company filings' } },
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['2021', 'Strategy 1.0: 10 GW by 2025, 20 GW by 2030; renewables arm (JSW Neo Energy) set up', `Stock re-rated from ₹${n1(pxOn('2021-04-01'))} (Apr-2021) to ₹${n1(pxOn('2021-10-15'))} (Oct-2021, weekly)`],
      ['May-2021', 'US$707 mn green bond (hydro)', 'Long-dated dollar debt, hedged'],
      ['FY23', 'Mytrah (1,753 MW) and Ind-Barath Utkal (700 MW) bought', 'Borrowings ₹8,943 cr (Mar-22) → ₹25,051 cr (Mar-23)'],
      ['Apr-2024', 'First QIP since listing: ₹5,000 cr at ₹485', 'Shares 164.1 → 174.8 cr; promoters 73.4% → 69.3%'],
      ['Mar/Apr-2025', 'KSK Mahanadi (₹16,084 cr, via NCLT; lenders keep 26%) and O2 Power (EV ~₹12,468 cr)', 'Borrowings ₹31,573 cr (Mar-24) → ₹50,185 cr (Mar-25) → ₹76,946 cr (Mar-26); FY26 EBITDA +93%'],
      ['Jan-2026', '₹3,000 cr to the promoter group: shares (₹500 cr) and warrants (₹2,500 cr) at ₹525', '₹1,125 cr received; ₹1,875 cr due by Jul-2027'],
      ['9-Apr-2026', 'Call option exercised on the lenders\' 26% of JSW Mahanadi', 'Price not disclosed; minorities (₹523 cr of FY26 profit) to shrink once completed'],
      ['May-2026', 'QIP ₹4,000 cr at ₹525 (25-May); 2.5 cr JSW Steel shares sold for ₹3,150 cr (18-May)', 'Shares 175.7 → 183.35 cr; company net debt ₹65,834 cr (Mar-26) → ₹61,322 cr (Jun-26)'],
      ['Jun-2026', 'Tidong hydro (150 MW) commissioned early; Maruti Clean Coal (300 MW) agreement', 'Capacity 14.5 GW by 8-Jul-2026'],
    ], source: 'Company filings and presentations; Screener.in (balance sheets, weekly prices); AR FY26' } },
    { callout: '**What history says:** management is a disciplined buyer: Mahanadi and Utkal were bought out of insolvency at a fraction of new-build cost, and EBITDA from Mahanadi alone (₹3,343 cr in FY26) is a third of the group\'s. It is a less reliable builder of greenfield renewables: additions have run below plan, and leverage targets have been reset twice (below 4.5x by FY25 in 2021; ~5x by 2030 now).' },
  ],
};

const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'India needs all kinds of power: renewables for energy, coal and storage for the evening peak',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.supply}` },
    { p: `${D.industry.economics} ${D.industry.prices}` },
    { p: `**Competition.** ${D.competition}` },
    { callout: '**So what:** demand is not JSW Energy\'s problem; capital and execution are. Contracts for new renewables are won at tariffs that leave modest returns, so value comes from building cheaply and on time and from funding at a low cost. Storage and firm (round-the-clock) power are where tariffs are better, which is why JSW Energy is moving into pumped hydro and batteries, and why it still builds coal units at Salboni and Mahanadi.' },
  ],
};

module.exports = { business, history, industry };
