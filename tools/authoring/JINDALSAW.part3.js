// Jindal Saw report, part 3: the businesses (order book and exports, India water and DI, seamless, the Gulf projects, our
// business-line build) and the competitive-advantage scorecard.
const X = require('./JINDALSAW.ctx');
const { C, D, SA, SQ, RB, F, n0, n1 } = X;
const lineRow = l => [l.name, n0(l.fy26), ...l.values.map(n0), `${n1((Math.pow(l.values[2] / l.fy26, 1 / 3) - 1) * 100)}%`];
const OB = SQ.filter(q => q.obUsdMn);

const segments = {
  id: 'segments', nav: 'The businesses', kicker: 'Business lines', title: 'A full order book that cannot ship: 1.78 Mt booked, ~0.75 Mt of it for export and mostly stuck',
  blocks: [
    { h: 'The order book and exports' },
    { p: 'The standalone order book (pipes and pellets) was US$1,328 mn at Mar-2025, US$1,452 mn at Sep-2025 (a record ~1.9 Mt after a 0.62 Mt Saudi job-work order for water pipe, where the buyer supplies the steel), US$1,317 mn at Mar-2026 and US$1,171 mn at Jun-2026 (1.78 Mt, ~30% exports by value; 0.75 Mt of exports, ~60% to the Middle East). Abu Dhabi adds US$188 mn (1.77 lakh t). Normally this would be 9-12 months of work. Since 1-Mar-2026 nothing has shipped to the Gulf from India: ~30-40 kt of finished pipe waited at Q4, and Jindal Saw holds ~2 lakh t of the Saudi buyer\'s steel it cannot yet turn into pipe (28-Apr-2026). Management is exploring execution routes for the Saudi order and non-MENA markets (Latin America, South-East Asia, CIS, Europe for DI).' },
    { pair: [
      { type: 'column', title: 'Standalone order book: US$1.3-1.45 bn for a year, US$1.17 bn at Jun-26', unit: 'US$ million', x: OB.map(q => q.q), series: [{ name: 'Order book', values: OB.map(q => q.obUsdMn), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 results release as reported by Trade Brains (15-Jul-2026)' },
      { type: 'column', title: 'Pellet sales: 222-491 kt a quarter, a swing business', unit: 'Standalone pellet sales (kt)', x: SQ.map(q => q.q), series: [{ name: 'Pellets', values: SQ.map(q => q.pelletKt), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 results release' },
    ] },
    { h: 'India water and DI pipes' },
    { p: 'DI pipe is, with SAW pipe, one of Jindal Saw\'s two big products (820 kt of Indian capacity; the company does not split volumes or revenue by product). Indian DI demand fell with Jal Jeevan Mission funding in FY26; the 240 kt Andhra plant bought in 2023 came just before. Management sees over-capacity "for quite some time", is redirecting DI to exports (Europe via its Italian arm) and says state-funded orders are "a bit competitive". Q1FY27 DI volumes recovered somewhat on state projects (15-Jul-2026).' },
    { h: 'Seamless, stainless and the Hunting JV' },
    { p: 'The API audit at Nashik found non-conformances; the monogram was suspended from February to mid-June 2026, shutting Jindal Saw out of API tenders. Management expects better utilisation "October onwards" and 70-80 kt a quarter of seamless volume. The Jindal Hunting threading JV (51%) earned ₹43 cr on ₹149 cr of revenue in FY26 but lost ₹5.3 cr in Q1FY27 because it depends on Jindal Saw\'s API pipe. Stainless (seamless and welded) faces margin pressure from new capacity; the plan is to move to higher-spec grades from H2FY27 (28-Apr-2026).' },
    { h: 'The Gulf projects' },
    { p: 'Abu Dhabi: a 300 ktpa seamless plant (OCTG and line pipe for ADNOC and the region) on leased, developed land in KEZAD; cost ~US$300 mn, 100% owned through Jindal Saw Holdings FZE; long-lead equipment ordered, financial closure "in the next few months", commercial operation in FY29. Saudi Arabia: a 51:49 JV with Buhur for LSAW and HSAW mills of 300 ktpa each, 18-24 months, plus a DI pipe JV agreement. Management assumes ~50% utilisation in the first year and peak in 2-3 years (15-Jul-2026). The Saudi JVs are equity-accounted, so their revenue will not appear in our consolidated line.' },
    { h: 'Our business-line build' },
    { exhibit: { type: 'table', title: 'Revenue by business line (₹ crore) and growth FY26-29E', head: ['Business line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'CAGR FY26-29E'], rows: [
      ...RB.map(lineRow),
      { hl: true, cells: ['**Consolidated revenue (model)**', '**17,895**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${n1((Math.pow(F.sales[2] / 17895, 1 / 3) - 1) * 100)}%**`] },
    ], source: 'FY26: AR FY26 note 42(b). FY27-29E: GAM Research (assumptions.json explains each line); JINDALSAW.ctx.js checks the lines add to model revenue.' } },
    { callout: '**So what:** the order book says demand exists; the P&L says Jindal Saw cannot currently convert it. Until Gulf shipping reopens and Indian water payments resume, it runs at ~60-65% utilisation with fixed costs spread over fewer tonnes. Our FY28E revenue (₹{{F.sales.1|num}} cr) is still below FY24-25.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: breadth and integration, but no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => [r[0], r[1], r[2]]), source: 'Annual Report FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Verdict:** Jindal Saw has a modest moat in breadth (it can supply a whole water or gas project), approvals and DI cost (own ore and iron). It has no pricing power: margins swung from 9% (FY23) to 17% (FY25) and back to 9% (Q1FY27) with demand. In DI, the integration advantage is being competed away by surplus capacity. If there is a moat, it is narrow and cyclical.' },
  ],
};

module.exports = { segments, moat };
