// Elecon Engineering report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ELECON.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, SA } = X;
const HSRC = C.src, G = FY26.geography, G5 = G._fy25, yr = fy => SA.find(a => a.fy === fy);
const f25 = yr('FY25'), f26 = yr('FY26');
const pct = (a, z) => `${z >= a ? '+' : ''}${n1((z / a - 1) * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Gearboxes for power, steel and cement plants, and the machines that move their coal and ore',
  blocks: [
    { p: `A **gearbox** sits between a motor and the machine it drives (a mill, kiln, conveyor, crusher, sugar roller or ship's propeller) and changes speed and torque. Elecon makes the full range, from standard **catalogue** gearboxes sold through dealers on a monthly price list (54% of Q1FY27 gear revenue) to **engineered** units designed for one plant: high-speed gearboxes for turbines, central-drive mill gearboxes, and the COGAG propulsion gearbox it built for the Indian Navy (Q1FY27 presentation and call). Its **material handling equipment (MHE)** division makes the large machines that move bulk material at power stations, steel plants, mines and ports: stackers and reclaimers, wagon tipplers, feeders, crushers and conveyors. Both are made at one large site at Vallabh Vidyanagar, Gujarat (335,000 sq m, with its own foundry), plus assembly and repair centres of the Benzlers and Radicon brands in Sweden, the Netherlands, the UK and the US.` },
    { exhibit: { type: 'table', title: 'Revenue and EBIT by division and by market (₹ crore)', head: ['', 'FY25', 'FY26', 'Growth', 'FY26 EBIT', 'EBIT margin', 'FY25 margin'], rows: [
      ['Gear division (transmission equipment)', n0(f25.gear), n0(f26.gear), pct(f25.gear, f26.gear), n0(f26.gearEbit), `${n1(f26.gearEbit / f26.gear * 100)}%`, `${n1(f25.gearEbit / f25.gear * 100)}%`],
      ['MHE division (ex-arbitration in FY26)', n0(f25.mhe), n0(f26.mheAdj), pct(f25.mhe, f26.mheAdj), n0(f26.mheEbitAdj), `${n1(f26.mheEbitAdj / f26.mheAdj * 100)}%`, `${n1(f25.mheEbit / f25.mhe * 100)}%`],
      ['One-time arbitration award (MHE)', '–', '25', '', '25', '', ''],
      { hl: true, cells: ['**Consolidated revenue**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.sales[b])}**`, `+${n1(A.salesGrowth[b])}%`, '', '', ''] },
      ['of which India', n0(f25.domestic), n0(f26.domestic), pct(f25.domestic, f26.domestic), '', '', ''],
      ['of which overseas', n0(f25.overseas), n0(f26.overseas), pct(f25.overseas, f26.overseas), '', '', ''],
    ], source: 'Q4FY26 presentation (division revenue net of inter-division sales; EBIT = segment profit before tax and interest); AR FY26 note 43' } },
    { p: `**Where the overseas revenue comes from.** FY26 sales outside India were ₹${n0((G.usa + G.europe + G.asiaPac + G.uae + G.others))} cr: Europe ₹${n0(G.europe)} cr (₹${n0(G5.europe)} cr in FY25), the US ₹${n0(G.usa)} cr, the UAE ₹${n0(G.uae)} cr (₹${n0(G5.uae)} cr in FY25, as the West Asia conflict hit), others ₹${n0(G.others + G.asiaPac)} cr (AR FY26 note 43). By unit, the CFO gave Benzlers Europe ₹171 cr, Radicon UK and Radicon USA ~₹102 cr each, the Middle East ~₹66 cr and Singapore ~₹22 cr (Q1FY27 call). Management's goal is half of revenue from abroad by FY30; it was 22% in FY26.` },
    { callout: `**So what:** this is a gear company with a project-equipment arm. Gears earn most of the profit (₹${n0(f26.gearEbit)} cr of ₹${n0(f26.gearEbit + f26.mheEbit)} cr segment EBIT in FY26) and carry the catalogue business that reprices monthly; MHE is smaller, lumpier and tied to EPC contractors' schedules, but now profitable. The 16.62% stake in Eimco Elecon (mining equipment, listed; worth ₹${n0(FY26.eimco.valueCr)} cr at the 30-Sep-2026 price) is a financial investment, not part of the operations.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Seventy-five years old; the turnaround came at seventy',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || 'Screener.in']), source: 'Company filings as cited' } },
    { p: `**Impact on the numbers.** (1) The share count is 22.44 cr after the two-for-one split approved in 2024; Screener's history is split-adjusted, and there are no minorities, so no patch is needed. (2) FY26 carries three one-offs: a ₹25 cr arbitration award in revenue plus ₹10 cr in other income (Q1FY26), an ₹80.5 cr after-tax gain on reclassifying the Eimco Elecon stake (Q1FY26) and a ₹101.8 cr goodwill impairment on Benzlers-Radicon (Q4FY26). Net, they add ~₹4 cr to FY26 profit, so EPS before them is ₹${n1(X.epsCore[2026])} against ₹${n1(A.eps[b])} reported. (3) Since Apr-2025 the Eimco stake is held at fair value through OCI: its price moves no longer touch the P&L (₹33.9 cr after-tax loss in FY26 OCI). (4) Screener puts the exceptional items in other income (FY26 ₹${n0(A.otherIncome[b])} cr against the company's ₹81 cr before exceptional items).` },
    { callout: `**Why it matters for valuation:** EPS was ₹0.3-4.0 for FY15-21 and ₹10.6-18.5 from FY23. Our forward-P/E window starts in Apr-2021, when the next year's EPS was already FY23's ₹10.6, so the window never contains a loss or near-zero year: the GAM Research turnaround rule (which restarts the window at such a break) does not apply. What the window does contain is a re-rating: 3-15x forward earnings in FY22-23, when the market did not believe the turnaround, and medians of 34-39x in FY25-26. Under the 1-Dec regime-break rule we publish on the rule as written and show the later windows as flagged sensitivities.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industrial gears: a slow-growing market where share, engineering and exports decide growth',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: `${D.industry.competition} **The main risks:** ${D.industry.risks[0].toLowerCase()}${D.industry.risks.slice(1)}` },
    { callout: '**Our read:** the end-markets (power, steel, cement, mining, ports) are in an investment cycle, but the Indian gearbox market itself grows slowly (IMARC: 3.9% a year), so Elecon\'s gear growth of 18% a year in FY21-25 came from more than the market: share, engineered products and a post-Covid capex rebound (we have no sourced market-share data to split them). Repeating that needs exports and new niches (naval), both of which are lumpier than the domestic catalogue business.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Elecon?', title: 'The capex cycle reaches the order book; FY26 showed it does not always reach revenue',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Elecon', 'Verdict'], wide: [1], rows: [
      ['Thermal power build-out (39.6 GW under construction)', `Power ~27% of Q1FY27 gear order intake in one large order; MHE intake (+38%) led by power; two large power MHE orders in the book`, '**Yes**'],
      ['Steel and cement capacity', 'Named by management as the key gear demand drivers with power; steel and cement customers deferred dispatches in Q4FY26', '**Yes, with timing risk**'],
      ['Exports and global OEMs', `Overseas revenue +21.9% and overseas intake +63% in Q1FY27 (order book ₹${n0(Q1.overseasOb)} cr, +73%); but FY26 overseas revenue fell 1%, and direct exports from India (as opposed to the overseas units) fell ~35% to under ₹30 cr in Q1FY27 (an analyst's figure on the call that the CFO did not dispute)`, '**Partly**'],
      ['Defence shipbuilding (naval gearboxes)', 'One naval order executed (at a 1-2 point lower margin); the aircraft-carrier order (or only its enquiry, on the CFO\'s July wording) slipped to Q4FY27 and P-17 Alpha to ~FY28', '**Not yet**'],
      ['Sugar and ethanol', 'Management: sugar "muted" on a weak monsoon (Q1FY27 call)', '**No**'],
      ['Conversion into profit', `Open orders +37% (Jun-2026), but Q1FY27 EBITDA +4% and PAT +2% on the adjusted base`, '**Not yet**'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
