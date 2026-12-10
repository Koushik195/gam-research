// Schneider Electric Infrastructure report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SCHNEIDER.ctx');
const { C, D, A, n0, n1, b, A26, A25, FY26, rup, byFY, OWN, OWN21 } = X;
const HSRC = C.src;
const sh = (v, t) => Math.round(v / t * 100) + '%';
const gr = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Medium-voltage distribution equipment and grid software, sold mostly in India, under the Schneider brand',
  blocks: [
    { p: `Schneider Electric Infrastructure (SEIL) is the listed Indian company that holds Schneider Electric's medium-voltage distribution business, demerged from Areva T&D India at incorporation in 2011. It makes the equipment that takes power from a substation to a factory, a data centre or a housing estate: **distribution and power transformers** (Vadodara; 5,500 MVA a year, going to 7,000), **medium-voltage switchgear panels, air- and gas-insulated** (Vadodara; 8,000 panels, going to 14,000), **ring main units** (RMUs), **vacuum circuit breakers** (Kolkata; used, among others, in Vande Bharat trains) and now **vacuum interrupters**, plus **protection relays, control and relay panels, substation automation, SCADA and EcoStruxure grid software**, and services. It does not make 400 kV+ transformers or transmission lines. It reports one segment.` },
    { exhibit: { type: 'table', title: 'How revenue splits (₹ crore)', head: ['Split', 'FY25', 'FY26', 'Share of FY26', 'Growth'], rows: [
      ['India', n0(A25.domesticRev), n0(A26.domesticRev), sh(A26.domesticRev, A26.rev), gr(A25.domesticRev, A26.domesticRev)],
      ['Outside India', n0(A25.exportRev), n0(A26.exportRev), sh(A26.exportRev, A26.rev), gr(A25.exportRev, A26.exportRev)],
      ['Products (finished and traded goods)', n0(A25.productsRev), n0(A26.productsRev), sh(A26.productsRev, A26.rev), gr(A25.productsRev, A26.productsRev)],
      ['Services', n0(A25.servicesRev), n0(A26.servicesRev), sh(A26.servicesRev, A26.rev), gr(A25.servicesRev, A26.servicesRev)],
      ['Projects (recognised over time)', n0(A25.projectRev), n0(A26.projectRev), sh(A26.projectRev, A26.rev), gr(A25.projectRev, A26.projectRev)],
      { hl: true, cells: ['**Total revenue** (incl. scrap and export incentives)', `**${n0(A25.rev)}**`, `**${n0(A26.rev)}**`, '100%', `**+${Math.round(A.salesGrowth[b])}%**`] },
    ], source: 'AR FY26 notes 19, 36 and 41 (FY25 comparatives)' } },
    { p: '**Customers.** Power & Grid (utilities, including large private utilities in Mumbai and elsewhere) is the largest end market; others are industry and buildings, metals and mining, energy and chemicals, transport (metro SCADA, rail breakers), renewables and, increasingly, data centres and semiconductor fabs. Data centres were ~10% of orders in FY26 (Q3FY26 call) and 10-12% of the backlog (Q4FY26 call); "more than a fifth" of the backlog is in emerging segments (Q1FY27 call). Exports are 10-12% of revenue. Only a fifth of revenue is long-cycle project work recognised over time; most is products shipped within about six months of order.' },
    { callout: '**So what:** this is a mid-sized, mostly domestic assembler of medium-voltage equipment inside a global group, selling a technology-rich product range into markets that are bought largely on price. Demand is broad and growing; the economics depend on passing on metal costs, which it has done poorly in the last year, and on what the parent charges.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a loss-making Areva carve-out to record profit in FY25, funded by the parent along the way',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${(HSRC[s.split(',')[0].trim()] || {}).what || s} (${(HSRC[s.split(',')[0].trim()] || {}).published || ''})`]), source: 'Company filings as cited' } },
    { p: `**Impact on the numbers.** No equity has been issued since listing (23.91 cr shares of ₹2): the losses of FY15-FY21 were funded with group money instead, through 8% preference shares and inter-corporate deposits that still sit on the balance sheet and cost ~₹30 cr a year. Screener's net worth was negative at Mar-2018 to Mar-2022 (−₹${n0(-A.netWorth[A.labels.indexOf('FY20')])} cr at Mar-2020). Exceptional items are small: a ₹17.7 cr gain in FY25 (interest provisions reversed after a tax settlement under Vivad se Vishwas) and a ₹14.2 cr labour-code charge in FY26 (EPS ₹8.89 reported, ₹9.33 before it).` },
    { callout: `**Why it matters for valuation:** EPS went from losses (to FY21) and ₹1.16 (FY22) to ₹5.17 (FY23), ₹7.19 (FY24) and ₹11.20 (FY25). The market did not price that jump in advance: forward P/E on realised EPS was ${n1(byFY(2023).med)}x in FY22 and ${n1(byFY(2024).med)}x in FY23 (medians), against ${n1(byFY(2026).med)}x since Apr-2024. Following the house turnaround rule we start the own-multiple window at the break, Apr-2023 (median ${n1(OWN.med)}x), and show the since-2021 median (${n1(OWN21.med)}x) as a sensitivity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Distribution spending is broad and rising; the equipment is crowded and bought on price',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(`${D.industry.distribution} ${D.industry.endMarkets}`) },
    { p: rup(`${D.industry.competition} ${D.industry.costs}`) },
    { callout: '**Our read:** demand for medium-voltage equipment in India will keep growing over our forecast period on utility upgrades, industrial capex and data centres. Unlike high-voltage transmission equipment, this is not a market with a capacity shortage: many suppliers, many tenders bought at L1, and metal costs that customers pay for only when contracts allow it. That is why orders and margins can move in opposite directions, as they did in FY26.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Schneider Infra?', title: 'Yes in orders; not yet in profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches the company', 'Verdict'], wide: [1], rows: [
      ['Distribution upgrades (RDSS, private utilities)', `Orders ₹${n0(FY26.orders)} cr in FY26 (+27%); Power & Grid the largest market; but legacy fixed-price utility orders are what hurt Q4FY26-Q1FY27 margins`, '**Orders yes; margin no**'],
      ['Data centres and semiconductors', 'Data centres 10-12% of the backlog; largest front-end fab order in Q1FY27; "more than a fifth" of the backlog in emerging segments; scope now includes installation (longer execution)', '**Real, growing**'],
      ['Renewables and battery storage', '33 kV AIS/GIS substations, transformers for solar parks; "one of the largest switchgear panel orders" of FY26 for a solar project', '**Real, competitive**'],
      ['Exports / India as a group hub', 'Exports fell 16% to ₹337 cr in FY26 (12% of revenue); the Kolkata plant is built largely for exports but "still at ramp-up stage"', '**Not yet**'],
      ['Transmission (400 kV+, HVDC)', 'Not in its product range (MD, Q1FY27 call)', '**Does not reach it**'],
    ], source: 'AR FY26; Q3FY26, Q4FY26 and Q1FY27 calls (13-Feb, 29-May, 17-Aug-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
