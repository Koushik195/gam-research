// 3M India report, part 3: the four segments (with the Solventum contract) and the moat scorecard.
const X = require('./3MINDIA.ctx');
const { C, D, AS, F, SA, SQ, QL, n0, n1, yr } = X;
const SV = C.solventum, Y = yr('FY26'), FQ = SQ[0].q, LQ = SQ.at(-1);
const seg = key => AS.segments.find(s => s.key === key), YE = ['FY27E', 'FY28E', 'FY29E'];
const path3 = key => { let v = seg(key).base; return seg(key).growth.map(g => (v *= 1 + g / 100)); };
const g3 = key => seg(key).growth.map(g => `+${g}%`).join(' / '), m3 = key => seg(key).marginPct.map(m => `${m}%`).join(' / ');
const pairOf = (key, t1, t2, min, max) => ({ pair: [
  { type: 'column', title: t1, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YE], series: [{ name: 'Revenue', values: [...SA.map(a => a[key + 'Rev']), ...path3(key)], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates' },
  { type: 'line', title: t2, unit: 'Segment result (% of revenue)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q[key + 'Margin']), fmt: 'pct' }], labels: 'all', min, max, source: 'Results filings (segment note)' },
] });

const industrial = {
  id: 'industrial', nav: 'Safety & Industrial', kicker: 'Segment 1 (32% of revenue)', title: 'Safety & Industrial: fast growth, and margins that are holding up',
  blocks: [
    { p: `Abrasives, tapes and adhesives, protective equipment and electrical joints for factories, power networks and construction. Revenue grew 16% to ₹${n0(Y.siRev)} cr in FY26 and 23% in Q1FY27. The margin recovered from ${n1(yr('FY25').siMargin)}% to ${n1(Y.siMargin)}%. Cable accessories for solar and wind farms and abrasives for semiconductor equipment are the examples management gives in the annual report; it does not size them.` },
    pairOf('si', `Revenue ${g3('si')} on our numbers`, 'Margin: 14-17% for five quarters', 4, 20),
    { p: `**Our forecast:** margins of ${m3('si')} in FY27-29E, back to the FY26 level by FY28E. The direct listed rivals are Grindwell Norton and Carborundum Universal in abrasives and Pidilite in adhesives.` },
  ],
};

const transport = {
  id: 'transport', nav: 'Transportation & Electronics', kicker: 'Segment 2 (36% of revenue)', title: 'Transportation & Electronics: the biggest profit pool is where the rupee hurts most',
  blocks: [
    { p: `Tapes, films and acoustic materials for carmakers; road signs and number-plate sheeting; shop and building graphics; materials for phones, displays and chips. It is the largest segment and earned ${Math.round(Y.tePbit / Y.segPbit * 100)}% of FY26 segment profit. Revenue keeps growing (+14.4% in Q1FY27), but the margin fell from ${n1(SQ.find(q => q.q === 'Q1FY26').teMargin)}% in Q1FY26 to ${n1(LQ.teMargin)}% in Q1FY27. Segment profit fell 25% in the quarter: that is more than the whole of the company's profit decline.` },
    pairOf('te', `Revenue ${g3('te')} on our numbers`, 'Margin: down a third in a year', 8, 24),
    { p: `The company blames the rupee. We think this segment depends most on imports and sells to large customers who resist price rises, though neither is disclosed. **Our forecast** assumes price increases win back part of it: ${m3('te')}. If the margin stays at Q1FY27's level, FY28E EPS would be about ${Math.round((seg('te').marginPct[1] - LQ.teMargin) / 100 * path3('te')[1] * 0.745 / F.shares / F.eps[1] * 100)}% lower.` },
  ],
};

const health = {
  id: 'health', nav: 'Health Care & Solventum', kicker: 'Segment 3 (20% of revenue)', title: 'Health Care: margins doubled after the Solventum spin-off, under a contract whose first term ends in 2029',
  blocks: [
    { p: `3M Company spun off its health-care business as Solventum on 1-Apr-2024. 3M India kept the Indian business, but as a licensee: it now makes, buys and sells Solventum's products under contract. Revenue grew from ₹${n0(yr('FY24').hcRev)} cr to ₹${n0(Y.hcRev)} cr in two years, and the segment margin rose from ${n1(yr('FY24').hcMargin)}% to ${n1(yr('FY25').hcMargin)}% in the first year of the new terms. The company has not explained the jump; from the timing we infer that supply prices are better than under 3M Company.` },
    pairOf('hc', `Revenue ${g3('hc')} on our numbers`, 'Margin: around 20% since the change', 10, 26),
    { exhibit: { type: 'table', title: 'The Solventum contract', head: ['Term', 'What it says', 'What it means'], wide: [1, 2], rows: [
      ['Scope', SV.exclusive, 'Good: no second distributor'],
      ['Length', SV.term, 'The first term ends three years after our FY26 base, at the end of FY29E'],
      ['Cost', `${SV.royalty}; ${SV.commission}; product prices reset each year`, 'Higher than the 3.25% paid to 3M Company; yearly price reset cuts both ways'],
      ['Exit', SV.exit, 'Safe until March 2029; exposed after'],
      ['Option', `"${SV.option}"`, 'Solventum can ask to buy the business; 3M India would have to agree the price'],
    ], source: 'BSE filing of 10-Nov-2023 (term sheet); agreements signed 31-Mar-2024 (BSE filing, 1-Apr-2024)' } },
    { callout: `**What is at stake:** Health Care earned ₹${n0(Y.hcPbit)} cr in FY26, ${Math.round(Y.hcPbit / Y.segPbit * 100)}% of segment profit, or roughly ₹${n0(Y.hcPbit * 0.745 / F.shares)} a share after tax. We assume the contract is renewed. If the market starts to price the end date, or Solventum sets up its own Indian company, that is the most important risk to the long-run value.` },
  ],
};

const consumer = {
  id: 'consumer', nav: 'Consumer', kicker: 'Segment 4 (11% of revenue)', title: 'Consumer: strong brands, small scale',
  blocks: [
    { p: `Scotch-Brite scrub pads and brooms, Scotch tape, Post-it notes, Command hooks and Meguiar's car care, sold through general trade, supermarkets and online. Revenue grew 15.6% to ₹${n0(Y.coRev)} cr in FY26 with all three channels up. The margin (${n1(Y.coMargin)}%) has stayed within 17-20% for five years but slipped to ${n1(LQ.coMargin)}% in Q1FY27.` },
    pairOf('co', `Revenue ${g3('co')} on our numbers`, 'Margin: 16-19% since Q1FY26', 8, 24),
    { callout: `**So what:** household brands deserve a consumer-company multiple, but at ${Math.round(Y.coPbit / Y.segPbit * 100)}% of segment profit they are too small to set the value of the whole. We forecast margins of ${m3('co')}.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat, but a rented one',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'AR FY26; exchange filings; ICICI Securities (23-Mar-2026); GAM Research' } },
    { callout: '**Verdict: a good moat that belongs to someone else.** Customers stay with approved products and trusted brands, which is how a business with 1% capex earns a 50% return on capital. But the technology belongs to 3M Company and Solventum. 3M India rents both, on good terms today.' },
  ],
};
module.exports = { industrial, transport, health, consumer, moat };
