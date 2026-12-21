// IndiGo report, part 2: what the company does, the record since Covid, the industry.
const X = require('./INDIGO.ctx');
const { C, D, A, n0, n1, Q1, SA, sa, f26, f25 } = X;
const AR = 'AR FY26 (filed 28-Jul-2026)', P4 = 'Q4FY26 presentation (29-May-2026)', P1 = 'Q1FY27 presentation (23-Jul-2026)', MEET = 'Analysts Meet presentation (8-Jun-2026)';
const BZ = C.business, OP = BZ.fy26Ops, FL = BZ.fleetJun26, Y = C.fy26, I = D.industry;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const otherOp = Y.revenue - Y.ticketRevenue - Y.ancillaryRevenue;
const pct = v => `${n1(v / Y.revenue * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `India's largest airline: ${n0(OP.paxThousand / 1000)} mn passengers, ${n0(OP.flights / 365)} flights a day and about two-thirds of the domestic market`,
  blocks: [
    { p: `${rup(BZ.what)} In FY26 IndiGo flew ${n0(OP.flights)} flights to ${OP.destinations} destinations and carried ${n1(OP.paxThousand / 1000)} mn passengers (${n1(OP.paxDomestic / 1000)} mn domestic, ${n1(OP.paxInternational / 1000)} mn international). Capacity was ${n0(OP.askMn / 1000)} bn available seat-km (ASK), ${BZ.intlSharePct.fy26}% of it international (${BZ.intlSharePct.fy25}% in FY25), and ${OP.lfPct}% of seats were filled (domestic ${OP.lfDomestic}%, international ${OP.lfInternational}%).` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from (FY26)', head: ['Line', 'Revenue (₹ cr)', 'Share', 'What it is'], wide: [3], rows: [
      ['Passenger tickets', n0(Y.ticketRevenue), pct(Y.ticketRevenue), `${n1(OP.rpkMn / 1000)} bn revenue passenger-km at an average yield of ₹${Y.yield} per km`],
      ['Ancillary revenue', n0(Y.ancillaryRevenue), pct(Y.ancillaryRevenue), 'Cargo, baggage, seat selection, change fees, in-flight sales and other fees'],
      ['Other operating revenue', n0(otherOp), pct(otherOp), 'Includes compensation accrued from Pratt & Whitney\'s affiliate IAE for grounded aircraft (amount not disclosed)'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(Y.revenue)}**`, '100%', `Revenue per ASK (RASK) ₹${Y.rask}; cost per ASK (CASK) ₹${Y.cask}`] },
    ], source: `${P4}; ${AR} (note 41 on the compensation)` } },
    { pair: [
      { type: 'donut', title: `The fleet at Jun-2026: ${FL.total} aircraft, ${FL.owned} owned`, unit: 'Aircraft, 30-Jun-2026', x: ['Operating lease', 'Finance lease', 'Owned', 'Damp lease'], series: [{ name: 'Aircraft', values: [FL.operatingLease, FL.financeLease, FL.owned, FL.dampLease], fmt: 'num' }], source: P1 },
      { type: 'donut', title: `Tickets ${pct(Y.ticketRevenue)} of revenue, ancillary ${pct(Y.ancillaryRevenue)}`, unit: '% of FY26 revenue', x: ['Passenger tickets', 'Ancillary', 'Other operating'], series: [{ name: 'Share', values: [Y.ticketRevenue, Y.ancillaryRevenue, otherOp].map(v => Math.round(v / Y.revenue * 1000) / 10), fmt: 'pct' }], source: P4 },
    ] },
    { callout: `**How it makes money:** an airline earns the gap between revenue and cost per seat-km on a very large number of seat-km. In FY26 IndiGo's RASK was ₹${Y.rask} and its CASK ₹${Y.cask}, a gap of about zero; before forex the CASK was about ₹${n1(Y.cask - Y.forexInExpenses * 1e7 / (OP.askMn * 1e6))}, a gap of 0.5 a km, or about ₹${n0((Y.rask - (Y.cask - Y.forexInExpenses * 1e7 / (OP.askMn * 1e6))) * OP.askMn * 1e6 / 1e7)} cr. Each 10 paise of RASK or CASK on FY26 capacity is about ₹${n0(0.1 * OP.askMn * 1e6 / 1e7)} cr of EBITDA, about ${n0(0.1 * OP.askMn * 1e6 / 1e7 / f26.exFxEbitda * 100)}% of FY26 EBITDA before forex.` },
  ],
};

const RECORD = [
  ['FY21', 'Covid year', 'Revenue ₹{{A.sales.6|num}} cr; net loss ₹5,806 cr'],
  ['FY22', 'Covid year', 'Revenue ₹{{A.sales.7|num}} cr; net loss ₹6,162 cr; net worth negative'],
  ['FY23', 'First full year of flying since Covid', `Revenue ₹${n0(sa('FY23').revenue)} cr; EBITDA before forex ₹${n0(sa('FY23').exFxEbitda)} cr; net loss ₹306 cr after a ₹${n0(sa('FY23').forex)} cr forex loss`],
  ['FY24', 'First profit since Covid; Pratt & Whitney engine inspections ground part of the fleet from 2023', `Net profit ₹8,172 cr; net worth turns positive (₹{{A.netWorth.9|num}} cr)`],
  ['FY25', 'International share rises to 28%; dividend of ₹10 a share', `Net profit ₹7,258 cr; EBITDA before forex ₹${n0(f25.exFxEbitda)} cr`],
  ['FY26', 'December disruption (2,507 flights cancelled), West Asia conflict, CEO change, rupee weakness', `Net loss ₹${n0(-Y.pat)} cr after ₹${n0(Y.forexInExpenses)} cr of forex loss and ₹${n0(Y.exceptional)} cr of exceptional items`],
  ['Q1FY27', 'Fuel shock: fuel per ASK +80%; yields +21%', `Net loss ₹${n0(-Q1.pat)} cr; loss before forex ₹${n0(-Q1.patExFx)} cr`],
];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Six years in one table: Covid losses, recovery, two profitable years, then the rupee, the December disruption and a fuel shock',
  blocks: [
    { p: 'InterGlobe Aviation\'s shares have traded since 13-Nov-2015 (the first price in our data). The co-founders\' dispute of 2019-22 is over; the Gangwal family has reduced its holding since (see Ownership). The table below covers the years that matter for the valuation: from the Covid losses that rule out the years before FY23 as a yardstick, to the present.' },
    { exhibit: { type: 'table', title: 'The record since Covid', head: ['Year', 'What happened', 'What it did to the numbers'], wide: [1, 2], rows: RECORD, source: `Screener.in; ${P4}; ${P1}; ${AR}; PIB release on the December 2025 disruption (17-Jan-2026)` } },
    { exhibit: { type: 'table', title: 'Share-price events', head: ['Date', 'Event'], wide: [1], rows: D.stockEvents.map(e => [e[0].split('-').reverse().join('-'), rup(e[1])]), source: 'Screener.in prices; company and regulator releases as listed' } },
    { callout: '**Why it matters:** FY21-22 were not a weak airline but a grounded one: EBITDA was ₹14 cr and ₹575 cr. Measuring today\'s multiple against those years would mislead, so our valuation window starts on 1-Apr-2023, after FY23, the first full year of flying (see Valuation). Since then the operations have improved every year and the reported profit has not; the difference is fuel, the rupee and one-off items.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian aviation: one dominant low-cost carrier, one large full-service group, two small rivals and an aircraft shortage',
  blocks: [
    { bullets: [rup(I.domesticShare), rup(I.growth), rup(I.fuel), rup(I.aog)] },
    { pair: [
      { type: 'column', title: `IndiGo capacity: ${n1(sa('FY22').askBn)} bn ASK (FY22) to ${n1(f26.askBn)} bn (FY26); target ~${BZ.fy30Targets.askBn} bn by FY30`, unit: 'Available seat-km (bn)', x: [...SA.map(r => r.fy), 'FY30 target'], series: [{ name: 'ASK', values: [...SA.map(r => r.askBn), BZ.fy30Targets.askBn], fmt: 'n1' }], labels: 'all', source: `Results presentations; ${MEET}` },
      { type: 'line', title: `Load factor: ${SA.map(r => r.lfPct).join('%, ')}% (FY22-26)`, unit: 'Revenue passenger-km ÷ ASK (%)', x: SA.map(r => r.fy), series: [{ name: 'Load factor', values: SA.map(r => r.lfPct), fmt: 'pct' }], labels: 'all', min: 60, max: 100, source: 'Results presentations' },
    ] },
    { callout: '**So what:** IndiGo\'s position is not the question; the industry\'s cost base is. Every Indian airline buys fuel at prices set by global markets and taxes, and pays for aircraft and engines in dollars. With two groups holding most of the market, fares have so far moved with costs (Q1FY27 yields +21%), but FY26 showed that when capacity grows faster than demand (ASK +9.5%) yields fall (−1.7%). A dominant airline also draws regulators\' attention, as the December disruption did.' },
  ],
};

module.exports = { business, history, industry };
