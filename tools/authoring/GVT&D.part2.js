// GE Vernova T&D report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GVT&D.ctx');
const { C, D, A, n0, n1, b, A26, FY26, rup } = X;
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'High-voltage grid equipment, HVDC systems and grid software, with a third of revenue exported to its own parent group',
  blocks: [
    { p: `GE Vernova T&D India is the listed Indian arm of GE Vernova's Grid Solutions business (part of its Electrification segment). It makes the equipment that moves power from plants to load centres at 66-1,200 kV: **power transformers and shunt reactors** (Vadodara; 800+ units delivered), **gas- and air-insulated switchgear and circuit breakers** to 800 kV (Padappai, Pallavaram), **instrument transformers and bushings** (Hosur), and **grid automation and software** (substation automation, SCADA, 100+ grid control centres). It also engineers complete **HVDC converter stations** (both LCC and VSC technology) and FACTS/STATCOM systems, and builds turnkey substations. It reports a single segment.` },
    { exhibit: { type: 'table', title: 'How FY26 revenue splits (₹ crore)', head: ['Split', 'FY25', 'FY26', 'Share of FY26', 'Growth'], rows: [
      ['India', n0(X.A25.domesticRev), n0(A26.domesticRev), Math.round(A26.domesticRev / A26.rev * 100) + '%', Math.round((A26.domesticRev / X.A25.domesticRev - 1) * 100) + '%'],
      ['Other countries (mostly GE Vernova group entities)', n0(X.A25.exportRev), n0(A26.exportRev), Math.round(A26.exportRev / A26.rev * 100) + '%', Math.round((A26.exportRev / X.A25.exportRev - 1) * 100) + '%'],
      ['Products sold at a point in time', '1,490', n0(FY26.productsRev), Math.round(FY26.productsRev / A26.rev * 100) + '%', '24%'],
      ['Projects and services recognised over time', '2,752', n0(FY26.projectsServicesRev), Math.round(FY26.projectsServicesRev / A26.rev * 100) + '%', '56%'],
      { hl: true, cells: ['**Total revenue**', `**${n0(X.A25.rev)}**`, `**${n0(A26.rev)}**`, '100%', `**${Math.round(A.salesGrowth[b])}%**`] },
    ], source: 'AR FY26 note 22 (disaggregated revenue); services and other operating income (₹61 cr) not shown separately' } },
    { p: `**Customers.** At Mar-2026, 76% of the ₹${n0(FY26.orderBook)} cr backlog was with private developers (Adani Energy Solutions, ReNew, Tata Projects, Sterlite and other TBCB winners), 22% with central utilities and PSUs (POWERGRID, NTPC, DVC) and 2% with state utilities, down from a large share in the 2010s, when low-priced state turnkey work caused most of the losses. Exports go to 60+ countries, mainly through GE Vernova group companies in Europe, North America, the Middle East and Asia: in Q1FY27, 80-90% of export orders came from group entities (CFO).` },
    { callout: `**So what:** this is a technology-licensed manufacturer and integrator inside a global group, not an independent franchise. It earns very high returns today because Indian and global grid equipment is scarce, its customer mix is cleaner than it has ever been, and the parent routes export work to Indian factories. All three can change; the third is not in minority shareholders' control.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From Alstom to GE to GE Vernova: losses, a clean-up, a boom and a 24% sell-down by the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${(HSRC[s.split(',')[0].trim()] || {}).what || s} (${(HSRC[s.split(',')[0].trim()] || {}).published || ''})`]), source: 'Company filings and press reports as cited' } },
    { exhibit: { type: 'table', title: 'The promoter sell-down (offers for sale)', head: ['Dates', 'Sold', 'Floor price', 'Promoter after'], rows: [
      ['19-20 Sep-2024', '15.6% (11.7% base + 3.9% option; 4.0 cr shares)', '₹1,400', '59.38%'],
      ['26-27 Nov-2024', '8.38% (5.47% base + 2.91% option; 2.14 cr shares)', '₹1,550 (~19% below the previous close)', '51.00%'],
    ], source: 'NSE OFS notices (18-Sep-2024, 26-Nov-2024); Goodreturns (25-Nov-2024); BSE shareholding pattern' } },
    { p: `**Impact on the numbers.** No new shares were issued: the OFS rounds moved 24% of the company from the parent to institutions (FIIs from 2% to 23%, mutual funds to 18% by Mar-2026), so EPS is unaffected but the free float tripled. The rename (16-Oct-2024) changed nothing operationally. Management attributes much of the swing to the shift away from state-utility turnkey work and the roll-off of low-priced legacy contracts, which took the company from losses in FY22-23 to a 10% EBITDA margin in FY24 and 27% in FY26. Exceptional items are small: a ₹110 cr gain in FY22 and a ₹64 cr labour-code charge in FY26 (FY26 EPS ₹48.17 reported, ₹50.03 before it).` },
    { callout: `**Why it matters for valuation:** EPS went from losses (FY20, FY22, FY23) to ₹7 (FY24), ₹24 (FY25) and ₹48 (FY26). The market did not price that jump in advance, so forward P/E on realised EPS was only ${n1(X.byFY(2025).med)}-${n1(X.byFY(2024).med)}x (median) in FY23-24. Following the house turnaround rule we start the own-multiple window at the break, Apr-2024, and show the since-2021 median as a sensitivity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India\'s transmission build-out is large and long; HVDC is lumpy; capacity and Chinese entry are the new risks',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(`${D.industry.hvdc} ${D.industry.domestic}`) },
    { p: rup(`${D.industry.competition} ${D.industry.exports}`) },
    { callout: '**Our read:** the demand side is not in doubt over our forecast period; HVDC alone gives the company work into FY30-31. The questions are price and timing. Domestic ordering paused in the first half of 2026, transformer and switchgear capacity is being added across the industry, and management already expects "some pricing normalisation". That is why we model the margin easing, not the order book shrinking.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach GE Vernova T&D?', title: 'Yes for HVDC and high-voltage AC; exports depend on the parent; data centres not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches the company', 'Verdict'], wide: [1], rows: [
      ['India transmission capex (TBCB, POWERGRID)', `Backlog ₹${n0(FY26.orderBook)} cr at Mar-2026 (+70%); 33 TBCB packages bid out in May-2026 (21 at 765 kV); but Q1FY27 domestic orders ₹617 cr (−56%)`, '**Strong, lumpy**'],
      ['HVDC for renewable evacuation', 'Khavda-South Olpad VSC (Adani, booked Q4FY26); Chandrapur refurbishment (POWERGRID, Dec-2025); L1 in Barmer-South Kalamb 6 GW LCC (Sep-2026); revenue mainly from FY29', '**Strong, back-ended**'],
      ['Global grid shortage / exports', 'Exports 33% of FY26 revenue; but export orders ₹3,200 cr (FY25) to ₹1,183 cr (FY26); the ₹3,000 cr group project on hold; ₹1,300 cr US order delayed', '**Real, but allocated by the parent**'],
      ['Grid stability (STATCOM, synchronous condensers)', 'STATCOM tenders expected to rise after Khavda grid incidents; synchronous condensers are made by another GE Vernova entity, not this one', '**Partial**'],
      ['Data centres', 'A few product orders only; larger, higher-voltage projects "on the drawing board" (Q1FY27 call)', '**Not yet in numbers**'],
    ], source: 'Q4FY26 and Q1FY27 calls (19-May, 7-Aug-2026); Q1FY27 presentation; PL (8-Sep, 22-Sep-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
