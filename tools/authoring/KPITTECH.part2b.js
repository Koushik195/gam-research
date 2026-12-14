// KPITTECH report, part 2b: verticals, practices and regions; acquisitions and deals; people, products and AI; the margin bridge.
const X = require('./KPITTECH.ctx');
const { n0, n1, pc1, rup, SQ, Q1, FY26, FY25, A, b } = X;
const L = SQ.labels, U = SQ.usdM, part = k => SQ[k].map((p, i) => Math.round(p * U[i] / 10) / 10);

const segments = {
  id: 'segments', nav: 'Verticals, practices, regions', kicker: 'Segments', title: `Where the revenue comes from: passenger cars ${n1(Q1.pvUsdM / Q1.usdM * 100)}% and falling, trucks and off-highway ${n1(Q1.cvUsdM / Q1.usdM * 100)}% and rising; Japan-Korea-China −30% YoY`,
  blocks: [
    { p: `Passenger cars are where the damage is. Their revenue was US$${n1(Q1.pvUsdM)} m in Q1FY27, ${pc1((Q1.pvUsdM / 145.42 - 1) * 100)} YoY and ${pc1((Q1.pvUsdM / 141.47 - 1) * 100)} QoQ, as a European SDV programme wound down at its planned end and a Japanese vehicle programme was cancelled "at the last minute" (Q1FY27 call). Commercial vehicles (trucks, buses, tractors, construction and mining machines) are the bright spot: US$${n1(Q1.cvUsdM)} m, +29% YoY, helped by Caresoft and seven new off-highway and four new truck/bus OEMs; the −12% QoQ came from a one-time licence deal in Q4FY26. By practice, Cloud-Based Connected Services (cockpit, connected car, diagnostics) grew from ~18% to ~24% of revenue in two years, while Architecture & Middleware (the core SDV work) fell from ~21-23% to ~18% as OEMs delayed new architectures. By region, Japan-Korea-China fell to US$${n1(Q1.jkcUsdM)} m (−30% YoY), the US rose to US$${n1(Q1.usUsdM)} m (+10.5% QoQ) and Europe held at US$${n1(Q1.europeUsdM)} m.` },
    { pair: [
      { type: 'stacked', title: 'Revenue by vehicle type (US$ m, from the reported mix)', unit: 'US$ m per quarter', x: L, series: [{ name: 'Passenger cars', values: part('pvPct'), fmt: 'n1' }, { name: 'Commercial vehicles', values: part('cvPct'), fmt: 'n1' }], labels: 'none', source: 'Company investor updates via MOSL (mix); USD revenue: company, Choice (FY25 quarters derived)' },
      { type: 'line', title: 'Practice mix: connected services up, middleware down (% of revenue)', unit: '% of revenue', x: L, series: [{ name: 'Feature Development & Integration', values: SQ.fdiPct, fmt: 'pct' }, { name: 'Architecture & Middleware', values: SQ.amcPct, fmt: 'pct' }, { name: 'Cloud-Based Connected Services', values: SQ.ccsPct, fmt: 'pct' }], labels: 'last', min: 10, max: 65, source: 'Company investor updates via MOSL' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: growth stalled in FY26, fell in Q1FY27', unit: 'Constant-currency growth QoQ (%)', x: L, series: [{ name: 'CC QoQ', values: SQ.ccQoQ, fmt: 'pct' }], labels: 'all', source: 'Company; Choice; MOSL' },
      { type: 'line', title: 'Europe vs US share of revenue (%)', unit: '% of revenue', x: L, series: [{ name: 'Europe', values: SQ.europePct, fmt: 'pct' }, { name: 'US', values: SQ.usPct, fmt: 'pct' }], labels: 'last', min: 20, max: 60, source: 'Company investor updates via MOSL' },
    ] },
  ],
};

const deals = {
  id: 'deals', nav: 'Acquisitions & deal wins', kicker: 'Deals', title: `Acquisitions and deal wins: Caresoft (₹${n0(FY26.caresoftConsCr)} cr) made FY26 growth; deal wins look healthy (US$${n0(FY26.tcvUsdM)} m in FY26) but convert slowly`,
  blocks: [
    { exhibit: { type: 'table', title: 'What KPIT has bought', head: ['Deal', 'When', 'What it adds', 'Money'], wide: [2], rows: [
      ['PathPartner Technology (India)', 'FY21-22', 'Embedded software, camera and radar processing', 'Deferred payable ₹6.0 cr left (Mar-26)'],
      ['Technica Engineering (Germany, Spain, US)', 'FY23', 'Vehicle network validation tools and electronics; Anup Sable is its MD', 'Deferred consideration ₹92.5 cr paid Sep-2024; ₹2.9 cr left'],
      ['Qorix (joint venture with ZF, Germany/India)', 'Jun-2024', 'AUTOSAR middleware product; KPIT 44.4%', `Share of loss ₹${n1(FY26.qorixLossCr)} cr (FY26)`],
      ['N-Dream / AirConsole (Switzerland)', 'Oct-2025', 'Cloud in-car gaming; first OEM: Tata Motors Sierra.ev, per-vehicle licence', `+62.9% for €${FY26.ndreamConsEurM} m (to 88.9%, then 90%); last 10% ₹120.8 cr obligation`],
      ['Caresoft Global (US, UK, Mexico; OXI Italy)', '15-Aug-2025', 'Vehicle benchmarking, tear-downs, cost and manufacturing engineering; trucks and off-highway; China entry', `₹${n0(FY26.caresoftConsCr)} cr incl. ₹810 cr deferred and ₹126 cr earn-out ("up to US$157 m"); goodwill ₹${n0(FY26.caresoftGoodwillCr)} cr; FY26 revenue ₹${n1(FY26.caresoftRevCr)} cr, profit ₹${n1(FY26.caresoftPatCr)} cr`],
    ].map(r => r.map(rup)), source: 'AR FY26 notes 45-46 and 56 (business combinations, related parties); Q3FY26 call (₹630 cr paid for Caresoft and N-Dream in the quarter); Q1FY27 investor update' } },
    { pair: [
      { type: 'column', title: `Deal wins (TCV, US$ m): US$${n0(FY26.tcvUsdM)} m in FY26, US$${Q1.tcvUsdM} m in Q1FY27`, unit: 'US$ m per quarter', x: L, series: [{ name: 'TCV', values: SQ.tcvUsdM, fmt: 'num' }], labels: 'all', source: 'Company; MOSL' },
      { type: 'line', title: 'Revenue YoY in US$ (%): from +23% to −0.6%', unit: 'YoY (%)', x: L, series: [{ name: 'USD YoY', values: SQ.usdYoY, fmt: 'pct' }], labels: 'all', source: 'Company; Choice' },
    ] },
    { callout: `**Our read:** TCV of ~US$1 bn a year against ~US$725 m of revenue should mean growth, yet revenue fell. Deals are multi-year, include licence and product components booked over time, and OEMs can cut programmes mid-way (as two did in FY27). We give TCV little weight until conversion shows. Acquisitions bought ~₹${n0(FY26.caresoftRevCr)} cr of FY26 revenue at a high price: Caresoft earned ₹${n1(FY26.caresoftPatCr)} cr in 7.5 months on ₹${n0(FY26.caresoftConsCr)} cr.` },
  ],
};

const people = {
  id: 'people', nav: 'People, products & AI', kicker: 'People & AI', title: `People, products and AI: headcount down to ${n0(Q1.headcount)}, wage hikes deferred for the first time; the bet is that AI and products lift revenue per engineer`,
  blocks: [
    { p: `KPIT had ${n0(Q1.headcount)} employees at Jun-2026, ${n0(13253 - Q1.headcount)} fewer than two years earlier, while revenue per delivery employee rose to US$61,716 (annualised). For FY27 it deferred wage hikes for the first time, rolling them out in stages (juniors first, seniors linked to performance and recovery). Management's response to the downturn is to change what it sells: fixed-price work rose from 54% to ${Q1.fixedPricePct}% of revenue in two years; the Beacon AI platform underpins its tools (Technica validation, iDart after-sales, Cymotive cybersecurity, autonomous-driving models); KPIT announced a global go-to-market partnership with Microsoft, which recognised it as a "frontier partner" (Q3FY26 call); product R&D spend was US$4.37 m in Q1FY27 (₹12.2 cr capitalised). Licence, maintenance and product sales were ₹575 cr (8.9%) of FY26 revenue; management wants solutions and products to reach half of revenue in the medium term. Adjacent bets (micro-mobility with Hero, data-centre services with Cummins, sodium-ion batteries, drones and robotics) are early and not in our numbers.` },
    { pair: [
      { type: 'column', title: `Headcount: 13,253 (Q1FY25) → ${n0(Q1.headcount)} (Q1FY27)`, unit: 'Employees', x: L, series: [{ name: 'Headcount', values: SQ.headcount, fmt: 'num' }], labels: 'ends', min: 11000, source: 'Company investor updates via MOSL' },
      { type: 'line', title: 'Fixed-price share of revenue (%)', unit: '% of revenue', x: L, series: [{ name: 'Fixed price', values: SQ.fixedPricePct, fmt: 'pct0' }], labels: 'all', min: 40, max: 75, source: 'Company investor updates via MOSL' },
    ] },
    { callout: '**AI cuts both ways.** It lets KPIT deliver fixed-price work with fewer people (good for margin), but it also lets OEMs and Chinese suppliers do more themselves and gives clients a reason to demand lower prices. The Feb-2026 sell-off priced the second effect; nothing in KPIT\'s numbers yet shows the first. Attrition is not disclosed in what we read (a gap).' },
  ],
};

const br = (lbl, f26, q1y, q1) => [lbl, f26, q1y, q1], f1 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const margins = {
  id: 'margins', nav: 'Margin bridge', kicker: 'Margins', title: `Margins: company EBITDA ${FY26.ebitdaCoPct}% in FY26 and ${Q1.ebitdaCoPct}% in Q1FY27; after FX and Qorix losses ${n1(A.ebitdaMargin[b])}% and 15.4%`,
  blocks: [
    { exhibit: { type: 'table', title: 'From company EBITDA to profit (₹ crore)', head: ['', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      br('Revenue', n0(FY26.revenueCr), '1,538.8', f1(Q1.revenueCr)),
      { hl: true, cells: ['**EBITDA, company definition (margin)**', `**${f1(FY26.ebitdaCoCr)} (${FY26.ebitdaCoPct}%)**`, '**323.9 (21.0%)**', `**${f1(Q1.ebitdaCoCr)} (${Q1.ebitdaCoPct}%)**`] },
      br('Less FX loss (in other expenses)', `−${n1(FY26.fxLossCr)}`, '−24.0', `−${n1(Q1.fxLossCr)}`),
      br('Less share of Qorix JV loss', `−${n1(FY26.qorixLossCr)}`, '−5.1', `−${n1(Q1.qorixLossCr)}`),
      { hl: true, cells: ['**EBITDA, Screener basis (our model)**', `**${n0(A.ebitda[b])} (${n1(A.ebitdaMargin[b])}%)**`, '**294.8 (19.2%)**', '**257.4 (15.4%)**'] },
      br('Depreciation and amortisation', '−300.6', '−62.9', `−${n1(Q1.depCr)}`),
      br('Other income (incl. fair-value changes)', `+${n1(FY26.otherIncomeCr)}`, '+16.0', `+${n1(Q1.otherIncomeCr + 0.56)}`),
      br('Finance costs', '−73.7', '−12.0', `−${n1(Q1.financeCostCr)}`),
      br('Exceptional item (Labour Codes)', `−${n1(FY26.labourCodesCr)}`, '–', '–'),
      br('Profit before tax', '872.1', '235.8', '160.3'),
      { hl: true, cells: ['**Net profit (attributable)**', `**${n1(FY26.patAttribCr)}**`, '**171.9**', `**${n1(Q1.patAttribCr)}**`] },
    ], source: 'AR FY26 (statement of profit and loss; notes 10, 36, 40, 42, 48); Q1FY27 investor update (FX loss and Qorix share by quarter); Screener.in' } },
    { p: `Three things took 3.8 pts off company EBITDA between Q1FY26 and Q1FY27: (1) revenue fell 3.6% QoQ in Q1 on a cost base built for growth (headcount was cut only 1.7%); (2) other expenses rose with acquisition-related provisions and European subcontracting; (3) the acquired businesses earn less than the core (Caresoft made ₹${n1(FY26.caresoftPatCr)} cr of profit on ₹${n0(FY26.caresoftRevCr)} cr of revenue in FY26). Below EBITDA, amortisation of acquired intangibles and interest on acquisition debt took EBIT margin from 17.0% to 12.3%. Management expects margins to "improve incrementally" with revenue, and keeps 22-24% EBITDA as the FY29 aim. Our model has company-basis EBITDA of ~18% in FY27E and ~20% by FY29E.` },
  ],
};

module.exports = { segments, deals, people, margins };
