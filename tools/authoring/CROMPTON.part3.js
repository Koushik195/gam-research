// Crompton Greaves Consumer Electricals report, part 3: segment chapters (ECD, Lighting, Butterfly) and the moat.
const X = require('./CROMPTON.ctx');
const { C, D, SA, SQ, QL, F, n0, n1, n2, segM } = X;
const AL = SA.map(r => r.fy), m = (r, k) => r[k + 'Res'] / r[k + 'Rev'] * 100;
const sgA = k => SA.map(r => (r[k + 'Rev'] ? Math.round(m(r, k) * 10) / 10 : null));
const sgQ = k => SQ.map(r => Math.round(m(r, k) * 10) / 10);
const fr = k => `₹${n0(F.seg[k].revenue[0])} / ${n0(F.seg[k].revenue[1])} / ${n0(F.seg[k].revenue[2])} cr; EBIT margin ${segM(k).map(n1).join(' / ')}%`;
const SRC = 'AR segment notes (consolidated, annual); company investor presentations (consolidated, quarterly)';
const B = C.butterfly;

const ecd = {
  id: 'seg-ecd', nav: 'ECD (fans, pumps, appliances)', kicker: 'Segment', title: 'ECD: the profit engine; growth back to double digits, margin six points below FY21',
  blocks: [
    { p: `ECD grew from ₹${n0(SA[0].ecdRev)} cr in FY21 to ₹${n0(SA.at(-1).ecdRev)} cr in FY26 (+10% a year), but only 1.4% in FY26: a cool, early-monsoon summer cut fan and cooler sales (Q2FY26 −1.5%). It recovered through the year (+7.6% in Q3, +9.5% in Q4) and grew 10.6% in Q1FY27 despite ~₹200 cr of sales lost to supply shortages. The segment EBIT margin has fallen from 19.7% (FY21) to 13.3% (FY26): the shift to BLDC fans brought specialist and electrical-major competition, brand and R&D spend rose (A&P ~₹300 cr a year, R&D and innovation ~₹100 cr), and commodity costs were passed on with a lag. Crompton gained share in FY23-26 in fans (+60bp), residential pumps (+180bp), agricultural pumps (+140bp), water heaters (+200bp) and coolers (+130bp) (Investor Day). Solar rooftops add ~₹450 cr of revenue over the next 6-8 months, recognised on installation. We forecast ${fr('ecd')}.` },
    { pair: [
      { type: 'line', title: 'ECD EBIT margin: 19.7% in FY21, 13.3% in FY26', unit: 'Segment EBIT margin (%), annual', x: AL, series: [{ name: 'ECD', values: sgA('ecd'), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC },
      { type: 'line', title: 'Quarterly ECD margin: 10.6% (Q2FY26) to 15.5% (Q4FY26), 13.5% in Q1FY27', unit: 'Segment EBIT margin (%), quarterly', x: QL, series: [{ name: 'ECD', values: sgQ('ecd'), fmt: 'pct' }], labels: 'all', source: SRC },
    ] },
    { callout: `**Why it matters:** ECD made ₹${n0(SA.at(-1).ecdRes)} cr of the ₹${n0(SA.at(-1).segRes)} cr segment profit in FY26. Each point of ECD margin in FY28E is ~₹${n0(F.seg.ecd.revenue[1] / 100)} cr pre-tax, or ~₹${n2(F.seg.ecd.revenue[1] / 100 * (1 - 0.269) / F.shares)} of EPS. Our 14.5% for FY28-29E is the FY24-FY25 average, not the FY21-FY22 peak.` },
  ],
};

const lighting = {
  id: 'seg-lighting', nav: 'Lighting', kicker: 'Segment', title: 'Lighting: from shrinking to growing, margins back to 12-13%',
  blocks: [
    { p: `Lighting revenue fell from ₹${n0(SA[1].litRev)} cr (FY22) to ₹${n0(SA[3].litRev)} cr (FY24) as LED prices kept falling, and the EBIT margin hit 9.5% in FY23. A new team, more B2B (street, flood, industrial, data-centre projects) and better B2C products turned it: revenue +2% in FY25, +6% in FY26 (+14% in Q4) and +15.4% in Q1FY27 with double-digit volume growth in both B2C and B2B. The margin recovered to 13.1% in FY26; Q1FY27 was 12.0% because B2B orders priced before the commodity spike had to be delivered. We forecast ${fr('lit')}.` },
    { pair: [
      { type: 'column', title: 'Lighting revenue: ₹1,083 cr (FY22), ₹998 cr (FY24), ₹1,085 cr (FY26)', unit: 'Revenue (₹ crore)', x: AL, series: [{ name: 'Lighting', values: SA.map(r => Math.round(r.litRev)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Lighting EBIT margin: 9.5% (FY23) to 13.1% (FY26)', unit: 'Segment EBIT margin (%), annual', x: AL, series: [{ name: 'Lighting', values: sgA('lit'), fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: SRC },
    ] },
  ],
};

const butterfly = {
  id: 'seg-butterfly', nav: 'Butterfly', kicker: 'Segment', title: 'Butterfly: ~₹1,914 cr paid, ₹716 cr written off, ₹57 cr of EBIT',
  blocks: [
    { p: `Crompton took control of Butterfly Gandhimathi Appliances on 30-Mar-2022 to "win in the kitchen", paying ~₹1,914 cr in phases for 75% (Q4FY26 presentation). Butterfly's external revenue then fell from ₹${n0(SA[2].bflyRev)} cr (FY23) to ₹${n0(SA[4].bflyRev)} cr (FY25) as Crompton cut institutional sales, reset channel terms and replaced the leadership; the EBIT margin was 8.0% in FY23, 0.9% in FY24, 5.6% in FY25 and 6.2% in FY26. A plan to merge Butterfly into Crompton failed in October 2023 when Butterfly's public shareholders voted against it. In Q4FY26 Crompton impaired the investment: goodwill ₹${n0(B.impairment.goodwill)} cr and trademarks and other intangibles ₹${n0(B.impairment.intangibles)} cr, ₹${n0(B.impairment.total)} cr in all, on a value-in-use test by an independent valuer (13.75% discount rate, 15.7% average revenue growth). After the charge the recoverable amount equals the carrying amount, so the annual-report note warns that the valuation "remains sensitive" to its assumptions. Butterfly now grows again (+17% in Q4FY26, +14% in Q1FY27, +18% excluding sales to Crompton) and holds ~₹${n0(B.cashMar26)} cr of cash. We forecast external revenue and margin of ${fr('bfly')}.` },
    { pair: [
      { type: 'column', title: 'Butterfly segment EBIT: ₹84 cr (FY23), ₹8 cr (FY24), ₹57 cr (FY26)', unit: 'Segment EBIT (₹ crore)', x: AL.slice(2), series: [{ name: 'Butterfly', values: SA.slice(2).map(r => Math.round(r.bflyRes)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Quarterly Butterfly margin: 2-8%, seasonally weakest in Q1', unit: 'Segment EBIT margin (%), quarterly (gross revenue)', x: QL, series: [{ name: 'Butterfly', values: sgQ('bfly'), fmt: 'pct' }], labels: 'all', source: 'Company investor presentations' },
    ] },
    { callout: '**What the impairment means for the numbers:** nothing for cash or for future EBITDA; it removes ₹716 cr of assets (goodwill ₹1,285 cr → ₹779 cr) and lifts reported ROCE and ROE from FY27. It is also an admission that the price paid will not be earned back on current plans. Minorities (the 25% public in Butterfly) take ~₹11-19 cr of profit a year in our model.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real brand-and-distribution moat in fans and pumps; none in kitchen appliances',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, r.evidence, `**${r.verdict}**`]), source: 'Investor Day; AR FY26; company calls; Screener.in; GAM Research' } },
    { callout: '**Honest verdict:** Crompton has a moat in fans and pumps: brand recall, the widest distribution and a cost structure (outsourcing, negative working capital) that lets it earn a ~13-15% segment margin even after the category reset. The moat is narrower than in FY21: premium BLDC fans are contested and the margin has not recovered. In kitchen appliances (Butterfly and Crompton\'s own small appliances) there is no moat: many brands, white labels and low margins.' },
  ],
};

module.exports = { ecd, lighting, butterfly, moat };
