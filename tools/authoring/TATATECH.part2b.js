// TATATECH report, part 2b: segments in depth, clients and deals (anchor concentration, VinFast, ES-Tec, new logos), AI and
// SDV (incl. the BMW TechWorks JV), people. Re-exported by TATATECH.part2.js.
const X = require('./TATATECH.ctx');
const { n0, n1, pc1, rup, Q1, FY26, A26, A25, SQ, qq, ES, RP, C } = X;
const q4 = qq('Q4FY26'), q1 = qq('Q1FY27'), q1l = qq('Q1FY26');

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Segments: Services drives the recovery; Technology Solutions is steady but lower-margin and lumpy',
  blocks: [
    { exhibit: { type: 'table', title: 'Segment revenue by quarter (US$ m) and Services gross margin', head: ['Quarter', 'Services (US$ m)', 'TS (US$ m)', 'Total (US$ m)', 'Revenue (₹ cr)', 'Services gross margin', 'EBITDA margin'], rows: SQ.map(q => [q.q, n1(q.servicesUsdM), n1(q.tsUsdM), n1(q.usdRevM), n0(q.revenueCr), `${q.servicesGmPct}%`, `${q.ebitdaPct}%`]), source: 'Company presentations and fact sheets (Q1FY25-Q4FY26); Q1FY27 transcript and PL note. TS = total less Services.' } },
    { p: `**Services** was flat in dollars for two years: US$${SQ[0].servicesUsdM} m in Q1FY25, US$${q1l.servicesUsdM} m in Q1FY26 after VinFast and the anchor cuts, US$${q4.servicesUsdM} m in Q4FY26 (with ~US$9-10 m a quarter of ES-Tec) and US$${Q1.servicesUsdM} m in Q1FY27 (+${Q1.servicesCcYoyPct}% YoY CC). FY26 Services margin fell to ${FY26.servicesSegMarginPct}% from ${A25 && X.FY25.servicesSegMarginPct}% as utilisation dropped and the JLR stoppage hit Q3; gross margin recovered 120bp in Q1FY27 on volume. **Technology Solutions** grew +${n1((A26.tsCr / A25.tsCr - 1) * 100)}% in FY26 in rupees with a ${FY26.tsSegMarginPct}% margin; in Q1FY27 education grew ${Q1.educationQoqPct}% QoQ while software resale fell ${Math.abs(Q1.productsQoqPct)}%, and TS margin dropped 250bp. Resale revenue swings with software-licence renewals and is seasonally strongest in Q4.` },
    { pair: [
      { type: 'column', title: 'Services revenue (US$ m): flat for two years, up from Q4FY26', unit: 'US$ m per quarter', x: SQ.map(q => q.q), series: [{ name: 'Services', values: SQ.map(q => q.servicesUsdM), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 transcript' },
      { type: 'column', title: 'Technology Solutions (US$ m): US$30-39 m a quarter', unit: 'US$ m per quarter', x: SQ.map(q => q.q), series: [{ name: 'Technology Solutions', values: SQ.map(q => q.tsUsdM), fmt: 'num' }], labels: 'all', source: 'Company presentations; TS = total less Services' },
    ] },
    { callout: '**Our read:** the recovery is a Services story. Technology Solutions is useful (education is a niche few rivals have) but it is a reseller\'s margin business; a higher Services share is what lifts group margins.' },
  ],
};

const deals = {
  id: 'deals', nav: 'Clients & deals', kicker: 'Clients and deals', title: 'Clients and deals: the anchor still pays for half of Services; VinFast showed the cost of concentration; ES-Tec and new OEMs are the diversification',
  blocks: [
    { exhibit: { type: 'table', title: 'Tata group revenue (related-party services, ₹ crore)', head: ['Client', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Jaguar Land Rover', n0(RP.fy25.jlrCr), n0(RP.fy26.jlrCr), 'Largest client (~24% of revenue); a "Visionary Supplier" award from JLR in June 2026'],
      ['Tata Motors (passenger vehicles; the parent)', 'n.d.', n0(RP.fy26.parentCr), 'Parent after the 1-Oct-2025 demerger (TMPVL ₹379 cr in FY25 as a fellow subsidiary)'],
      ['Tata Motors (commercial vehicles)', 'n.d.', n0(RP.fy26.tmlCvCr), 'Fellow subsidiary after the demerger'],
      ['Other Tata companies', 'n.d.', n0(RP.fy26.otherGroupCr + RP.fy26.otherFellowCr), 'Incl. education and software resale to group firms'],
      { hl: true, cells: ['**Total Tata group**', '', `**${n0(RP.fy26.totalCr)}**`, `**~${RP.fy26.sharePct}% of FY26 revenue**`] },
    ], source: 'AR FY26 related-party note (FY25 comparatives as disclosed); GAM Research' } },
    { p: `**Concentration has cut both ways.** In FY23-24 VinFast (Vietnam) was a large full-vehicle program; when it was completed in FY25, Services stalled and the company never disclosed its size. In Sep-2025 JLR's cyber attack stopped billing on most of the JLR work for nearly a month. The anchor share of Services fell to ${Q1.anchorShareOfServicesPct}% in Q1FY27 (−${Q1.anchorShareChangeBp}bp QoQ) because others grew faster: non-anchor auto revenue was US$${Q1.autoNonAnchorUsdM} m (+${Q1.autoNonAnchorYoyPct}% YoY) and Europe US$${Q1.europeUsdM} m (+${Q1.europeQoqPct}% QoQ). The client list has 3 accounts above US$50 m and 5 at US$10-50 m (LTM, Q4FY26).` },
    { exhibit: { type: 'table', title: 'ES-Tec and the FY27 deal ramps', head: ['Item', 'What', 'Size / effect'], wide: [1, 2], rows: [
      ['ES-Tec (Germany)', `Engineering for German OEMs, esp. the VW group; completed ${X.shortDate(ES.completed)}, consolidated from Dec-2025; 300+ engineers`, `Up to €${ES.valuationEurM} m (PV €${ES.pvEurM} m = ₹${n0(ES.pvCr)} cr: ₹${n0(ES.upfrontCr)} cr upfront, ₹${n0(ES.deferredCr + ES.earnoutCr)} cr deferred and earn-out); goodwill ₹${n0(ES.goodwillCr)} cr; pro forma revenue ₹${n0(ES.proFormaRevenueCr)} cr, PAT ₹${n1(ES.proFormaPatCr)} cr (~11% margin)`],
      ['Tenneco', 'Multi-year engineering partnership', 'US$100 m over five years; ramp from Q2FY27'],
      ['Japanese OEM', 'Full-vehicle engineering program', 'Not disclosed'],
      ['Range-extender program; off-highway OEM; North American industrial-equipment maker', 'New programs and a preferred-partner status', 'Not disclosed'],
      ['BMW TechWorks India (50:50 JV)', 'Software and business IT for BMW; 2,000+ engineers', `JV share of profit ₹${Q1.jvShareCr} cr in Q1FY27 (₹${FY26.jvShareCr} cr in FY26); ₹33 cr a year of option deferral income`],
    ], source: 'AR FY26 business-combination note; Q3FY26-Q1FY27 calls (BSE transcripts); PL Q1FY27 note' } },
    { callout: '**Our read:** management\'s pivot from new-energy start-ups to traditional OEMs and Tier-1s is the right lesson from VinFast. ES-Tec bought access to VW-group programs at ~2x revenue, a fair price, but German clients are restructuring now. The anchor will remain about half of Services for years.' },
  ],
};

const ai = {
  id: 'ai', nav: 'SDV, AI & the BMW JV', kicker: 'Technology', title: 'Software-defined vehicles, AI and the BMW JV: real capabilities, but the core is still mechanical and body engineering',
  blocks: [
    { p: 'Car R&D budgets are moving from mechanical parts to electronics and software. Tata Technologies\' answer has three parts: (1) **embedded and software engineering** for vehicle controllers, connectivity and SDV platforms (+8.5% QoQ in Q1FY27), helped by ES-Tec\'s German software teams; (2) **BMW TechWorks India**, a 50:50 JV with BMW that builds automotive software and business IT for BMW from India and passed 2,000 engineers in 2026; Tata Technologies books its half of the profit below operating profit (₹9.5 cr in Q1FY27) plus ~₹33 cr a year of deferral income from an option BMW paid for; and (3) **digital engineering** with its software partners (Siemens, Dassault, PTC), where it resells and implements PLM and manufacturing software. AI enters through engineering automation (design, testing, documentation) and through the software tools it resells.' },
    { exhibit: { type: 'table', title: 'Technology shifts: what helps and what hurts', head: ['Helps Tata Technologies', 'Hurts Tata Technologies'], wide: [0, 1], rows: [
      ['SDV and EV programs raise the electronics and software content of car R&D; the BMW JV is a showcase', 'Its revenue is still weighted to body, interiors and mechanical engineering, the slower-growing part of auto ER&D (Goldman Sachs, Sep-2026)'],
      ['German OEMs under cost pressure move engineering to India; ES-Tec gives a foothold', 'The same restructuring cuts ES-Tec\'s near-term work'],
      ['AI tools in design and testing can lift margins on fixed-price work', 'Clients expect AI savings to lower the price of routine engineering hours'],
      ['Partnerships with Siemens, Dassault and PTC tie it into the design-software ecosystem', 'Resale is a low-margin business that adds revenue more than profit'],
    ].map(r => r.map(rup)), source: 'Q1FY27 call; AR FY26; Goldman Sachs view as reported by Business Today (4-Sep-2026); GAM Research' } },
    { callout: '**Honest verdict:** the BMW JV is the clearest proof that Tata Technologies can do software work for a premium OEM, and its profit is growing fast from a small base. It does not change the mix yet: most revenue is still classic vehicle engineering for the Tata group.' },
  ],
};

const people = {
  id: 'people', nav: 'People', kicker: 'People', title: `People: ~12,600 engineers, flat for two years; attrition up from 13% to 16%`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Headcount: 12,400-12,700 for nine quarters', unit: 'Employees (period end; Q3FY26 onward incl. ES-Tec)', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 transcript' },
      { type: 'line', title: 'Attrition (last twelve months): 12.9% to 16.2%', unit: 'Attrition (%)', x: SQ.map(q => q.q), series: [{ name: 'Attrition', values: SQ.map(q => q.attritionPct), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Company presentations; Q1FY27 transcript' },
    ] },
    { p: `Tata Technologies had ${n0(Q1.headcount)} employees at Jun-2026 (${Q1.headcountChange} QoQ), about the same as two years earlier even after adding ~320 ES-Tec engineers: revenue per head has risen with offshoring (offshore share ~57% in Q1FY25, ~67% in Q4FY26) and higher utilisation. Attrition rose to ${Q1.attritionPct}% (LTM), above the 13% of FY25 but below the industry's 2022 peak. The Q2FY27 wage hike will cost margin in that quarter; management still guides a QoQ margin rise.` },
  ],
};

module.exports = { segments, deals, ai, people };
