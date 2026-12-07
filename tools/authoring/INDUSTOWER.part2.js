// Indus Towers report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./INDUSTOWER.ctx');
const { C, D, SA, Q1, F, n0, n1, yr } = X;
const PR = C.profile, FY = C.fy26, QC = C.q1fy27;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'The landlord of India\'s mobile networks: 2.68 lakh towers, 4.32 lakh tenancies, three customers that matter',
  blocks: [
    { p: `Indus Towers builds and runs the steel towers, shelters, power connections, batteries and diesel back-up that mobile operators hang their antennas on, and rents space on them. It had ${n0(Q1.towers)} macro towers and ${n0(Q1.colos)} co-locations (tenancies) at Jun-2026, an average of ${QC.closingSF} tenants a tower, plus ~14,000 tenancies on "lean" towers (light poles for dense urban areas) and a growing in-building business (metro stations, tunnels, malls). Its customers are Bharti Airtel and Bharti Hexacom (60% of FY26 revenue: ₹19,583 cr of ₹32,493 cr), Vodafone Idea, Reliance Jio and BSNL. Contracts are long master service agreements with ~2.5% annual escalation (CFO, Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'How Indus earns', head: ['Line', 'What it is', 'Size (FY26)'], wide: [1, 2], rows: [
      ['Core (rental) revenue', 'Rent per tenant per tower, with escalations; extra tenants on an existing tower cost almost nothing to serve', `~₹${n0(yr('FY26').coreRevenue)} cr (+9%); ₹${n0(QC.coreRevenue)} cr in Q1FY27 (+${QC.coreYoY}%)`],
      ['Energy revenue', 'Diesel and grid power billed through to tenants at agreed rates; Indus loses a little on it (energy margin −3.6% in Q4FY26, −4.6% in Q1FY27)', `~₹${n0(FY.revenue - yr('FY26').coreRevenue)} cr`],
      ['Revenue per tenant', 'Sharing revenue per sharing operator per month: flat for five years', `₹${n0(SA[4].revPerOp)} (FY26); ₹${n0(QC.revPerOp)} (Q1FY27)`],
      ['Costs', 'Power and fuel ₹11,996 cr; repairs and maintenance ₹1,467 cr; staff ₹878 cr; land rents sit in depreciation and interest (Ind AS 116)', 'AR FY26 P&L'],
    ], source: 'AR FY26 (P&L, five-year snapshot, related parties); Q4FY26 call (1-May-2026); Q1FY27 media release and call (27-28 Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Revenue per tenant per month: ₹44,300 → ₹41,100', unit: '₹ per sharing operator per month', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: '₹/month', values: [...SA.map(a => a.revPerOp), QC.revPerOp], fmt: 'num' }], labels: 'all', min: 30000, source: 'AR FY26 five-year snapshot; Q1FY27 media release' },
      { type: 'column', title: 'Airtel and its entities: 60% of revenue', unit: 'FY26 revenue (₹ crore)', x: ['Airtel group', 'Vi, Jio, BSNL and others'], series: [{ name: '₹ crore', values: [19583, FY.revenue - 19583], fmt: 'num' }], labels: 'all', source: 'AR FY26 related-party note (revenue from Bharti Airtel and its entities)' },
    ] },
    { callout: '**So what:** Indus earns a fixed rent per tenant per tower. A tower with two tenants earns almost twice what a tower with one does for the same cost, so the money is in filling towers, not building them. Since FY22 Indus has mostly built towers (for Airtel\'s rollout and Airtel\'s move of sites from other tower companies), so revenue has grown with capex, not on top of it.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a three-operator joint venture to an Airtel subsidiary: merger, Vi crisis, buyback, Vodafone exit',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.date, h.event]), source: 'AR FY22, FY24, FY26; Q4FY26 call; Business Today (30-Apr-2026, 11-Sep-2026); BSE shareholding patterns via Screener.in' } },
    { callout: '**Impact on the numbers:** (1) FY21 has only ~4.5 months of the merged company, so our history starts at FY22; (2) FY23 and FY25 EBITDA and profit are distorted by ±₹5,000 cr of Vi provisions and write-backs, which we strip out; (3) the share count fell from 269.5 cr to 263.8 cr with the Aug-2024 buyback, which we use in the EV history; (4) the ~10,000 towers bought from Airtel (₹1,829 cr, Q4FY25) add to towers but not to the sharing factor.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Three private operators and BSNL; demand comes from 5G densification, rural coverage and Vi\'s catch-up',
  blocks: [
    { p: D.industry.summary },
    { exhibit: { type: 'table', title: 'Who rents Indus\'s towers, and what each means for growth', head: ['Customer', 'Position', 'What it means for Indus'], wide: [1, 2], rows: [
      ['Bharti Airtel + Hexacom', 'Owner (51.26%) and largest tenant (60% of revenue)', 'Most reliable demand: its rollout and its move of expired sites from other tower companies to Indus drive tower additions'],
      ['Vodafone Idea', 'Third operator; lost ₹3,754 cr in Q1FY27; AGR relief (dues cut to ₹64,046 cr, to FY41); ~$3.5bn bank debt agreed Sep-2026', 'The swing tenant: its funding sets the pace of co-location additions (CFO); its arrears caused the FY23 provision'],
      ['Reliance Jio', 'Largest operator; owns most of its towers through a separate trust', 'A partial tenant; contract not yet renewed at Q1FY27 (Ambit question on the call); MOSL models ~5k exits in 2HFY27'],
      ['BSNL', 'State operator rolling out 4G', 'Small; reported talks with Vi on sharing towers are a risk the CEO would not comment on'],
    ], source: 'Q1FY27 call (28-Jul-2026); AR FY26; Business Today (30-Apr-2026, 11-Sep-2026); Motilal Oswal (28-Jul-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s 5G and data boom reach Indus? Partly: it brings towers and tenants, not higher rents',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Indus?', 'Evidence'], wide: [2], rows: [
      ['Data traffic +31% a year; 5G 43% of traffic', 'Partly', 'Operators add capacity on existing sites (loading), but loading adds little rent: revenue per tenant flat at ~₹41,000 a month'],
      ['5G base stations 563,000 (+32,000 in Q1FY27)', 'Partly', 'Mostly on existing towers; densification needs new sites over time'],
      ['Airtel\'s rollout and in-sourcing', 'Yes', 'Towers +6.3% YoY at Jun-26; Indus captures "the bulk" of customers\' rollouts (CFO)'],
      ['Vi\'s funded rollout', 'Yes, if funded', 'Co-location additions outpace tower additions only if Vi gets its capital (CFO, Q1FY27)'],
      ['Africa (Nigeria, Uganda, Zambia)', 'Not yet', 'Rollouts from Q2FY27 with Airtel Africa as anchor; capex moderate and debt-funded; no numbers disclosed'],
    ], source: 'Q1FY27 call (28-Jul-2026, citing TRAI for Q4FY26); Q1FY27 media release' } },
    { callout: `**Verdict:** the tailwind reaches Indus as volume (more towers, more tenants) but not as price, and much of the volume needs new capex. We model revenue +${F.salesGrowth.map(g => n1(g)).join(' / ')}% for FY27-29E: in line with co-location growth, not faster.` },
  ],
};

module.exports = { business, history, industry, tailwind };
