// TD Power Systems report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TDPOWERSYS.ctx');
const { C, D, A, n0, n1, b, Q1, FY26, OWN, OWNP, OWN12, OWNPRE, byFY } = X;
const HSRC = C.src;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A generator maker for other people\'s engines and turbines: 84% of revenue abroad, top ten customers 84%',
  blocks: [
    { p: `TD Power designs and builds AC generators to order: for steam and gas turbines up to 250 MVA, hydro turbines up to 45 MVA, and diesel and gas engines up to 25 MVA, plus induction, synchronous and traction motors (Q1FY27 presentation). The buyer is usually the prime-mover maker, which packages TD Power's generator with its engine or turbine and sells the set to a power plant, a factory or a data-centre developer. FY26 revenue was ₹${n0(A.sales[b])} cr: AC generators 85%, spares and components 11%, projects 2%, services and scrap 2% (MNCL). Average generator size was 11.4 MW. Exports and deemed exports were ${FY26.exportShareOfRevenue}% of revenue (${FY26.exportShareOfRevenueFY25}% in FY25), and the ten largest customers ${FY26.top10Customers}%.` },
    { p: `**Where the growth comes from (management, Q1FY27 call and presentation):** gas engines and gas turbines for US data-centre and grid power ("rolls on without pause"); steam turbines for captive power, biomass and waste heat (~10-12% market growth; steel is strong in India); hydro (a record year, refurbishment in India); motors (a focus area; production lines being separated from generators). Railways (traction motors for Indian Railways and export locomotives) takes no new orders and is under review. A Turkish subsidiary (generators for Europe) has EUR3-3.5 mn of orders for FY27 and no pipeline after that. Plants: two in Dabaspet, Bengaluru, and a third at Tumkur commissioned in FY26 (MNCL).` },
    { exhibit: { type: 'table', title: 'Order book by type at Jun-2026 (₹ crore)', head: ['', 'Order book', 'Share'], rows: [
      ['Exports incl. deemed exports (generators and motors)', n0(Q1.bookExports), `${n1(Q1.bookExports / Q1.orderBook * 100)}%`],
      ['Domestic (generators and motors)', n0(Q1.bookDomestic), `${n1(Q1.bookDomestic / Q1.orderBook * 100)}%`],
      ['Railways, India (e-locomotive)', n0(Q1.bookRailDomestic), `${n1(Q1.bookRailDomestic / Q1.orderBook * 100)}%`],
      ['Railways, export', n0(Q1.bookRailExports), `${n1(Q1.bookRailExports / Q1.orderBook * 100)}%`],
      ['Turkey', n0(Q1.bookTurkey), `${n1(Q1.bookTurkey / Q1.orderBook * 100)}%`],
      ['Spares and aftermarket', n0(Q1.bookSpares), `${n1(Q1.bookSpares / Q1.orderBook * 100)}%`],
      { hl: true, cells: ['**Total**', `**${n0(Q1.orderBook)}**`, '100%'] },
    ], source: 'Q1FY27 presentation p.29' } },
    { callout: `**So what:** TD Power rides its customers' capacity. When engine and turbine makers are short of capacity, as now, it gets volume orders and steady pricing; it does not set the end price. Service is only ~5-6% of sales ("electric generators don't require service for the first 10 years", Q1FY27 call), so there is no aftermarket annuity to cushion a downturn.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From losses in FY15-18 to a data-centre boom; a split, a promoter allotment and a QIP in 2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${HSRC[s]?.what || s} (${HSRC[s]?.published || ''})`]), source: 'Company filings and broker notes as cited' } },
    { p: `**Impact on the numbers.** (1) The 2:1 split (record date 24-Aug-2026) doubles the share count; every per-share figure in this report, including Screener's EPS history and the brokers' targets, is on the post-split basis (we halve pre-split broker figures). (2) The preferential allotment of 21-Sep-2026 adds 12.5 lakh shares (0.4%) and ₹75 cr of cash; both are in our model. (3) The QIP of up to ₹600 cr was approved by shareholders on 10-Sep-2026 but not launched by 30-Sep, so it is not in our share count; at the 30-Sep price it would add ~${n1(X.qipDil)}% more shares and ~₹600 cr of cash (valuation section). (4) Small exceptional gains in FY21-23 (₹1-8 cr) sit in Screener's other income; EPS before them gives the same median (${n1(X.OWNC.med)}x).` },
    { callout: `**Why it matters for valuation:** the market has re-rated TD Power twice. The one-year-forward P/E had a median of ${n1(OWNPRE.med)}x from Apr-2021 to Mar-2023, ${n1(OWNP.med)}x since Apr-2023 and ${n1(OWN12.med)}x in the twelve months to 30-Sep-2026 (all weekly closes). By forward year: FY23 ${n1(byFY(2023).med)}x, FY25 ${n1(byFY(2025).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. Our base uses the whole window since Apr-2021 (house rule); the later windows are sensitivities, flagged on the cover and the valuation page.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Generators follow prime movers: the engine and turbine makers are doubling capacity',
  blocks: [
    { p: rup(D.industry.market) },
    { p: rup(D.industry.position) + ' ' + rup(D.industry.demand) },
    { p: rup(D.industry.dataCentres) },
    { p: rup(D.industry.cost) },
    { callout: '**Our read:** this is a derived-demand business. TD Power\'s volumes are set by how many engines and turbines its customers ship, which today depends heavily on US data-centre and grid power. The tailwind is strong, but its length is outside TD Power\'s control, and the market is pricing it as structural.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach TD Power?', title: 'Yes, strongly, for US gas-fired power; modestly for steam and hydro; not for Indian demand',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches TD Power', 'Verdict'], wide: [1], rows: [
      ['US data-centre and grid gas power (engines, aero/industrial gas turbines)', 'Large-volume repeat gas-engine orders for US data centres; volume orders from a major US gas-turbine OEM (14-18 MW), a second OEM\'s pipeline expected; export orders ₹684 cr in Q1FY27 (2.7x)', '**Strong**'],
      ['OEM capacity doubling to 2030', 'Capacity-commitment agreement with INNIO to 2030 (Q4FY26 call); customers "monitoring on twice a week basis our deliveries"', '**Strong, but tied to a few customers**'],
      ['Steam: captive power, biomass, waste heat, steel', 'Multiple CPP orders incl. a 60 MW 2-pole generator; US and European OEM orders for 60 Hz projects; market growth ~10-12%', '**Moderate**'],
      ['Hydro and refurbishment', '4 x 16 MW hydro order for Africa; refurbishment orders in India; "one of the highest" hydro years', '**Moderate**'],
      ['Indian power and data centres', 'Domestic orders ₹51 cr in Q1FY27 (from ₹135 cr); "no meaningful AI" demand in India', '**Weak**'],
      ['Large generators (>100 MW) and combined cycle', 'Plan announced, not yet funded; capacity earliest CY27, ramp-up CY28', '**Option, not in numbers**'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls' } },
  ],
};

module.exports = { business, history, industry, tailwind };
