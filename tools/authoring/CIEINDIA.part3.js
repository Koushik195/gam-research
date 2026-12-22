// CIE Automotive India report, part 3: India (growth, the gap to the market, capacity), Europe (the downturn and the
// restructuring) and the moat.
const X = require('./CIEINDIA.ctx');
const { SG, SQ, QL, BL, n0, n1 } = X;
const r1 = v => Math.round(v * 10) / 10;
const yoy = (key, i) => (i >= 4 && SQ[i - 4][key] ? r1((SQ[i][key] / SQ[i - 4][key] - 1) * 100) : null);

const india = {
  id: 'india', nav: 'India', kicker: 'India (65% of sales)', title: 'India: growing ~13%, but behind a market up ~16% and behind the best peers',
  blocks: [
    { p: 'India sales (company basis) were ₹5,937 cr in CY25, up 7.8%, and ₹3,274 cr in H1 CY26, up ~14% (segment revenue, which includes other operating income, +12.9%). In Q2CY26 (Apr-Jun 2026) they rose 13% while CIE\'s own weighting of its markets rose ~16.5%: light vehicles +16.2%, two-wheelers +22.9%, tractors +14.6%, trucks +6.3% (IHS, SIAM, TMA). Management gave three reasons: it has walked away from low-margin two-wheeler aluminium parts; exports are flat (two-wheeler aluminium and exports together are 23-25% of India sales); and Hyundai (5-6% of India) had a weak quarter. Gears (+18%), composites (+17%) and stampings (+16%) grew faster.' },
    { pair: [
      { type: 'column', title: 'India sales by quarter', unit: 'India sales (₹ crore), company basis', x: QL, series: [{ name: 'India sales', values: SQ.map(q => Math.round(q.indiaSales)), fmt: 'num' }], labels: 'all', source: 'Investor presentations (Q1CY25 = CY25 less Q2-Q4)' },
      { type: 'column', title: 'India sales growth: 13% in H1 CY26', unit: 'Growth over the same quarter a year earlier (%)', x: QL.slice(4), series: [{ name: 'India sales', values: SQ.map((_, i) => yoy('indiaSales', i)).slice(4), fmt: 'pct' }], labels: 'all', source: 'Investor presentations' },
    ] },
    { exhibit: { type: 'table', title: 'What should drive India growth in CY26-28', head: ['Driver', 'What we know (to 30-Sep-2026)', 'How we treat it'], wide: [1, 2], rows: [
      ['Market growth', 'GST cuts (Sep-2025) lifted small cars and two-wheelers; management expects a good CY26 for all segments, trucks lagging. The base gets harder from Q4CY26.', 'Market growth slows from ~15% to high single digits in CY27-28'],
      ['Mahindra', 'Largest customer: ₹1,893 cr of sales in CY25 (+15.6%). UVs, LCVs and tractors.', 'Grows with Mahindra\'s volumes; no share gain assumed'],
      ['New orders', '~₹870 cr of new business added in CY25; ~₹500 cr a year of new orders in H1 CY26.', 'Adds ~4-5pp a year to growth'],
      ['New capacity', 'Machined iron castings for a US customer (~₹200 cr a year, billing from Q3CY26); a forging press at Chakan and two at Bengaluru; gears at Rajkot and Chakan; composites; a robotic stamping line at Kanhe by mid-2027; 4W aluminium (₹50-75 cr today).', 'Supports 12% in CY26E-27E'],
      ['Exits and exports', 'Two-wheeler aluminium exits continue; exports flat. BS7 (around CY28) should add content.', 'A 1-2pp drag on growth'],
    ], source: 'Q4CY25, Q1CY26 and Q2CY26 call transcripts and presentations; AR CY25 related-party note' } },
    { callout: `**Our India view:** +${BL.indiaGrowth[0]}% in CY26E (H1 actual +12.9% on segment revenue; H2 +12%), +${BL.indiaGrowth[1]}% in CY27E and +${BL.indiaGrowth[2]}% in CY28E, within management's 12-15% aim but at its lower end, because the company has missed the market for several quarters. The margin before other income: ${BL.indiaMargin.join('% / ')}% (H1 CY26 15.5%), assuming the ~80bp West Asia cost hit of Q2 is recovered through price over two quarters, as management says.` },
  ],
};

const europe = {
  id: 'europe', nav: 'Europe', kicker: 'Europe (35% of sales)', title: 'Europe: sales falling in euros, margins rebuilt by restructuring',
  blocks: [
    { p: `Europe sales (company basis, incl. Mexico) were ₹3,185 cr in CY25, down 6% in euros, and ₹1,810 cr in H1 CY26 (down 3% in euros, up 12% in rupees as the euro rose from ~₹${SG.fx.CY25avg} to ~₹${SG.fx.H1CY26avg}). The European market is weak: light-vehicle output fell 2.4% in Q2CY26 and trucks 2.5% (IHS, without Russia), and management expects the market to fall 2-3% this year and next. Mexico, which supplies steering parts to GKN and Nexteer, fell ~20% in Q2 after GKN's change of ownership led it to re-source part of a contract.` },
    { p: 'The margin story is better. The company EBITDA margin fell from 17.8% in CY23 to 13.3% in CY25, of which ~1.5pp was restructuring: Metalcastello in Italy (H1 CY25, ~1.2pp of that half\'s margin) and Legazpi in Spain (~₹20 cr in Q4CY25, 2.5pp of that quarter). With those costs gone, Q1CY26 and Q2CY26 margins were 15.7% and 15.9%. Metalcastello now earns ~20% on ~€13m a quarter of sales, up 15%. Management targets a margin above 15% for the region.' },
    { pair: [
      { type: 'column', title: 'Europe sales by quarter (in rupees)', unit: 'Europe sales (₹ crore), company basis', x: QL, series: [{ name: 'Europe sales', values: SQ.map(q => Math.round(q.europeSales)), fmt: 'num' }], labels: 'all', source: 'Investor presentations (Q1CY25 = CY25 less Q2-Q4)' },
      { type: 'line', title: 'Europe margin: 12.5% in Q2CY25, 15.9% in Q2CY26', unit: 'Europe company EBITDA margin (%)', x: QL, series: [{ name: 'Europe', values: SQ.map(q => r1(q.europeEbitda / q.europeSales * 100)), fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Investor presentations' },
    ] },
    { callout: `**Our Europe view:** euro sales -4% in H2 CY26 (Mexico lower, market down), -2% in CY27 and +1% in CY28, with the rupee flat at ~₹108 per euro: rupee revenue +${BL.europeGrowth[0]}% / ${BL.europeGrowth[1]}% / +${BL.europeGrowth[2]}%. Margin before other income ${BL.europeMargin.join('% / ')}% (H1 CY26 14.5%). The risk is more restructuring: European forging capacity is too large for a market that is losing diesel and petrol engines. The upside is new Chinese carmakers building plants in Spain and Hungary, which management sees as possible customers.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'A cost and breadth advantage, not a technology one',
  blocks: [
    { exhibit: { type: 'table', title: 'Strengths and weaknesses', head: ['', 'What it means'], wide: [1], rows: [
      ['**Strength: many processes, one supplier**', 'Seven processes let CIE quote for a whole family of parts on a new model; few Indian rivals cover forgings, stampings, castings and composites together.'],
      ['**Strength: Mahindra**', 'A decades-long link and ~32% of India sales; Mahindra\'s UV and tractor growth has carried CIE India.'],
      ['**Strength: the CIE operating system**', 'Tight cost control, ROCE-based capex, plant benchmarking across the CIE group: margins rose from 10% to 15% over a decade without pricing power.'],
      ['**Weakness: no product of its own**', 'Build-to-print parts: price is set by steel and aluminium pass-through and annual price-downs; little scope for premium pricing.'],
      ['**Weakness: Europe and electric cars**', 'Engine and gearbox forgings shrink as Europe moves to electric; the region is a third of sales.'],
      ['**Weakness: growth behind peers**', 'Investors on the Q2CY26 call pointed to faster growth at Endurance and Craftsman; CIE has chosen margins over volume.'],
    ], source: 'GAM Research; company presentations and calls' } },
  ],
};

module.exports = { india, europe, moat };
