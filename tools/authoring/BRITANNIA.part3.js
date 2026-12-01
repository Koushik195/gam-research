// Britannia report, part 3: biscuits (volume, price and grammage), adjacencies and dairy (Bel JV), channels and distribution,
// international, and the competitive-advantage scorecard.
const X = require('./BRITANNIA.ctx');
const { C, D, SQ, QL, n0, n1, rup, F, YRS, build, intlShare } = X;
const Q = C.q1fy27, RP = C.relatedParty, CR = C.crisil;

const biscuits = {
  id: 'biscuits', nav: 'Biscuits: volume vs price', kicker: 'Core business', title: 'Biscuits: low single-digit volumes, then 9% in Q1FY27; price moves through grammage, not the printed price',
  blocks: [
    { p: 'Biscuits are ~75% of revenue. Most are sold at fixed price points: 60-65% in ₹5 and ₹10 packs, mostly through wholesale and rural channels. So Britannia "prices" by changing grams per pack (shrinkflation when costs rise, more biscuits when the GST fell). That makes reported revenue growth a mix of tonnage and realisation. Tonnage grew only ~2% in Q1FY26; it rose to ~5.5% in Q4FY26 despite dual pricing and to ~9% in Q1FY27, while realisation added only ~1% (grammage cuts take time because packaging and machines must change). Management expects another 1.5-2% of price from Q2FY27. Rural vs urban revenue is not disclosed; the closest split is ~75% B2C retail (urban general trade, modern trade, e-commerce, out-of-home) and ~25% B2B wholesale, which also feeds rural shops.' },
    { pair: [
      { type: 'column', title: 'Net sales growth by quarter: dual pricing hit Q2FY26, Q1FY27 back to 9.5%', unit: 'Consolidated net sales growth YoY (%)', x: QL.slice(4), series: [{ name: 'Growth', values: SQ.slice(4).map((q, i) => { const prev = SQ.find(z => z.q === q.q.replace(/FY(\d\d)/, (m, y) => 'FY' + (y - 1))); return prev ? Math.round((q.netSales / prev.netSales - 1) * 1000) / 10 : null; }), fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations; GAM' },
      { type: 'hbar', title: 'Q1FY27 growth: ~9% volume, ~1% price', unit: 'Contribution to net sales growth (percentage points)', x: ['Volume (tonnage)', 'Price / mix', 'Net sales growth'], series: [{ name: 'pp', values: [Q.volumeGrowthPct, Math.round((Q.netSalesGrowthPct - Q.volumeGrowthPct) * 10) / 10, Q.netSalesGrowthPct], fmt: 'n1' }], labels: 'all', highlight: 'Net sales growth', source: 'Q1FY27 call (volume "close to 9%", price ~1%)' },
    ] },
    { exhibit: { type: 'table', title: 'How costs and taxes reach a ₹10 pack', head: ['Event', 'What Britannia did', 'Effect on volume and margin'], wide: [1, 2], rows: [
      ['GST cut 18% → 5% (Sep-2025)', 'Kept ₹5/₹10, added grams; cut prices only on bigger packs', 'Consumer sees "a couple of cookies more"; tonnage up, packs slow to respond'],
      ['Dual MRPs in the transition (Q3FY26 to mid-May 2026)', 'Stayed at ₹5/₹10 while rivals sold old stock at ₹4.50/₹9', 'Wholesale and rural transactions fell; value share held (company)'],
      ['Commodity and fuel inflation (Apr-Aug 2026)', 'Grammage cuts in small packs; price rises on packs above ₹10', 'Half of Q1 inflation recovered; 1.5-2% more price from Q2'],
      ['Ad spends', 'Raised media and influencer spend; regional campaigns (Milk Bikis in Tamil Nadu, Doodh Marie Gold in Bihar)', 'Brand-health metrics up; spends grow faster than sales'],
    ], source: 'Q4FY26 and Q1FY27 transcripts' } },
    { callout: '**Our view:** volume is the variable that matters, and Q1FY27\'s 9% was helped by a one-off: buyers returning after dual pricing ended. We assume ~8% tonnage in FY27E and ~7% after, plus 2-3% realisation, which is still well above the ~2% of Q1FY26 and ~5.5% of Q4FY26. If tonnage slips back to ~5% while costs rise, both revenue and margin miss: that is our bear case.' },
  ],
};

const adjacencies = {
  id: 'adjacencies', nav: 'Adjacencies & dairy', kicker: 'Adjacencies', title: 'Adjacencies and dairy: a quarter of sales, growing double digits; croissant is the bright spot, the Bel cheese JV still loses money',
  blocks: [
    { p: `Non-biscuit businesses are ~25% of revenue and grew double digits in Q1FY27 (cake, rusk and wafers double digits; dairy double digits on ghee and cheese slices). Croissant, launched under the Treat brand, has an annual revenue run-rate of ~₹200 cr (double the ~₹100 cr analysts had been quoting), grows 30%+ and earns about the company margin. These products over-index in modern trade and quick commerce, where larger packs and impulse buys sell. Dairy is split: ghee and milk drinks sit in Britannia, cheese sits in Britannia Bel Foods, the JV in which Bel SA bought 49% in FY23. ${rup(RP.jv)}` },
    { exhibit: { type: 'table', title: 'Britannia Bel Foods (51% JV, equity-accounted)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['JV loss (100%)', '−21', '−60', 'Losses widened as the JV invested'],
      ['Britannia\'s share of loss (inside Screener EBITDA)', '−10.7', '−30.1', 'Screener EBITDA ₹3,514 cr vs company ₹3,544 cr in FY26'],
      ['Carrying value incl. goodwill', '480', '450', '₹202 cr of goodwill from the FY23 fair valuation'],
      ['Britannia\'s purchases from the JV', '268', '269', 'Cheese sold under Britannia / Laughing Cow brands'],
    ], source: 'AR FY26 consolidated note 7 and standalone note 43 (₹ crore)' } },
    { callout: '**So what:** adjacencies help mix and growth but are too small to move group margins much yet: at ~25% of revenue and roughly company-average margins, they add ~0.5pp to growth for every 2pp they outgrow biscuits. The cheese JV is a drag of ~0.15pp on Screener\'s EBITDA margin; we assume a similar loss in FY27E (inside our margin).' },
  ],
};

const channels = {
  id: 'channels', nav: 'Channels & distribution', kicker: 'Distribution', title: 'Distribution: ~28.7 lakh outlets reached directly; general trade is back, quick commerce is the growth channel',
  blocks: [
    { p: `${rup(CR.directReach)} (CRISIL), up from 7.3 lakh in FY14, served by 5,299 distributors (FY26, up from 4,659) plus sub-stockists and rural preferred dealers; the top ten distributors are 14.7% of sales. General trade is still the largest channel and, in Q1FY27, grew at 1.5x its FY26 rate; modern trade, e-commerce and quick commerce together grew 2.5x general trade. E-commerce was 6% of domestic sales in FY26 (2% in FY22) and quick commerce is 80-85% of it; ₹5/₹10 packs barely sell there, so the channel lifts mix. Management has split India into "key states" (more than half of domestic revenue; Tamil Nadu is the largest) and others: key states grew 1.8x their FY26 rate in Q1FY27, other states faster still. Eastern India (Bengal, Bihar) grew double digits.` },
    { exhibit: { type: 'table', title: 'Channels: what we know (Q1FY27 unless stated)', head: ['Channel', 'Share / size', 'Growth', 'Economics'], wide: [3], rows: [
      ['General trade (urban and rural, incl. wholesale)', 'Largest; wholesale/B2B ~25% of sales', '1.5x the FY26 rate', '₹5/₹10 packs; dual pricing hurt until June 2026'],
      ['Modern trade', 'not disclosed', 'Part of "2.5x GT"', 'Expensive; management will not grow it at the cost of margin'],
      ['E-commerce (QC 80-85%)', '6% of domestic (FY26)', 'Strong double digits', 'Large packs, premium and impulse adjacencies; exclusive launches'],
      ['Institutional / CSD / out-of-home', 'not disclosed', 'not disclosed', 'Britannia is the most-chosen FMCG brand out of home (Worldpanel)'],
    ], source: 'Q1FY27 call and presentation; AR FY26 pp. 12, 27, 124; CRISIL (8-Oct-2025)' } },
  ],
};

const international = {
  id: 'international', nav: 'International', kicker: 'International', title: 'International: ~6% of revenue, flat for two years and hit by the West Asia war',
  blocks: [
    { p: `${rup(C.westAsia.text)} Revenue outside India was ₹1,107 cr in both FY25 and FY26 (₹1,037 cr in FY24). In Q1FY27 the business was flat: the Middle East and Saudi Arabia were weak and North America faced headwinds, while Africa (Kenya) did well; a new head of International joined in mid-2026 and management expects growth from Q2FY27. Group borrowing rates range from 6.45% to 15.24%; the high end is probably in overseas subsidiaries (our inference; not split in the accounts).` },
    { pair: [
      { type: 'column', title: 'Outside-India revenue: flat at ~₹1,107 cr', unit: 'Revenue outside India (₹ crore); FY27-29E = GAM build', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'International', values: [C.history3.fy24.outsideIndia, C.history3.fy25.outsideIndia, C.history3.fy26.outsideIndia, ...build.international.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 43; GAM' },
      { type: 'line', title: `International share of revenue: 5.8% (FY26) → ${n1(intlShare(2))}% (FY29E)`, unit: '% of revenue', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Share', values: [6.2, 6.2, 5.8, ...YRS.map((_, i) => Math.round(intlShare(i) * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'AR FY25-26; GAM' },
    ] },
  ],
};

const SCORE = [
  ['Brand strength', 'Strong', 'Most-chosen FMCG brand out of home, #2 in home (Worldpanel); over a third of biscuits by value (CRISIL)'],
  ['Distribution reach', 'Strong', '~28.7 lakh outlets direct; 20 plants near markets; rural dealers'],
  ['Cost and buying scale', 'Strong', 'EBITDA margin 18-19% on a ₹19,000 cr food business; CRISIL: ROCE above 50%; forward commodity covers'],
  ['Pricing power', 'Weak-moderate', 'Fixed ₹5/₹10 price points; only half of Q1FY27 inflation recovered; rivals undercut during dual pricing'],
  ['Product differentiation', 'Moderate', 'Recipes are easy to copy; brands and innovation (croissant, 50-50 Dipped) help'],
  ['Switching costs', 'None', 'Consumers switch packs freely; retailers stock what sells'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a scale-and-reach moat, not a pricing moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Rating', 'Evidence'], wide: [2], rows: SCORE, source: 'AR FY26; CRISIL; company calls; GAM' } },
    { callout: `**Honest verdict:** Britannia has a real moat in scale, reach and cost: few rivals combine its reach with its margins, and it holds over a third of the market by value (CRISIL). But it is not a pricing moat. Price points are fixed, inputs are commodities and Parle, ITC and regional players compete hard, so margins swing with the cost cycle (16% in FY22, 19% in FY24). A ROCE of ~56% says the moat earns well above its cost of capital; growth of ~8% a year says it does not compound fast. ${rup(D.moat.limits)}.` },
  ],
};

module.exports = { biscuits, adjacencies, channels, international, moat, _f: F, _n0: n0 };
