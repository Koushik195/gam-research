// CCL Products report, part 3b: the branded business (Continental Coffee in India, Percol in the UK) and the competitive-
// advantage scorecard.
const X = require('./CCL.ctx2');
const { n0, n1, C, SQ, fy26, fy25, SEGF, AS, F, A, b } = X;
const q = k => SQ.find(r => r.q === k), BL = C.businessLines;
const segM = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;

const b2c = {
  id: 'b2c', nav: 'Continental Coffee (B2C)', kicker: 'The branded business', title: `Continental Coffee: ₹${n0(fy26.b2cRev)} cr in FY26 (+47%) and ₹125 cr in Q1FY27 (+26%); a real #3 brand in Indian instant coffee, run for growth at a 5-6% margin`,
  blocks: [
    { p: `CCL launched Continental in India to use its own coffee and to diversify away from contract work. It is now the country's #3 instant-coffee brand behind Nestlé's Nescafé and HUL's Bru, and #2 in some regions and online platforms. Branded sales were ₹${n0(fy25.b2cRev)} cr in FY25 and ₹${n0(fy26.b2cRev)} cr in FY26 (+47%: ~25-30% volume plus price, helped by the GST cut and dearer coffee), out of ₹650 cr of domestic turnover that also includes supplies to Indian brands and cafés. In Q1FY27 the brand sold ~₹125 cr (+26%) of ₹180 cr domestic. The evidence of brand strength is better than we expected for a #3 player: >6% urban share in South India, double-digit share in Reliance and DMart, high single digits on quick commerce, 20-25% of sales online, distributor and retailer margins now in line with the large FMCG companies, 70% of branded sales on cash-and-carry terms, and pricing above the leaders on some platforms (CEO, Q1FY27 call). The weakness is profit: management keeps the EBITDA margin at 5-6% and ploughs the rest into distribution in the North and West, and it says the brand is "already positive" at EBITDA but does not report it after overheads. Percol, bought in the UK in 2023, had ~₹26-27 cr of revenue in FY26 and has turned around; CCL is talking to US and Middle East distributors for Percol and an Indian-diaspora brand. Snacks (Malgudi) are a "couple of crores".` },
    { pair: [
      { type: 'column', title: 'Branded sales: ₹300 cr (FY25) → ₹440 cr (FY26); we model +{{as.segments.1.growth.0|n1}}% in FY27E', unit: 'B2C revenue (₹ crore); FY25-26 company/Keynote, FY27-29E GAM', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'B2C revenue', values: [fy25.b2cRev, fy26.b2cRev, ...SEGF.b2c.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Keynote (14-May-2026); Q4FY26 call; GAM' },
      { type: 'column', title: 'Quarterly branded sales: ₹80 cr (Q4FY25) to ₹125 cr (Q1FY27)', unit: 'B2C revenue per quarter (₹ crore, rounded as disclosed)', x: SQ.map(r => r.q), series: [{ name: 'B2C', values: SQ.map(r => r.b2cRev), fmt: 'num' }], labels: 'all', source: 'Keynote; Q1FY27 call (Q1FY26 derived from +26%)' },
    ] },
    { callout: `**Our view:** B2C +${AS.segments[1].growth.join('% / +')}% at ${AS.segments[1].marginPct.join('% / ')}% EBITDA margins (₹${SEGF.b2c.adjEbitda.map(n0).join(' / ')} cr). Even at ₹${n0(SEGF.b2c.revenue[2])} cr of revenue in FY29E the brand is ~${Math.round(SEGF.b2c.revenue[2] / F.sales[2] * 100)}% of sales and ~${Math.round(SEGF.b2c.adjEbitda[2] / F.ebitda[2] * 100)}% of EBITDA. It is a long-dated option on an Indian coffee brand, not a reason to pay an FMCG multiple for the group today.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, breadth and a tax-free Vietnam base make CCL a low-cost, reliable supplier; but B2B buyers can switch, and the brand is #3. A narrow moat',
  blocks: [
    { verdicts: [
      ['Scale and product breadth', 'GREEN', '77,000 t across spray, agglomerated and freeze-dried; 1,000+ blends; one of the few independents able to supply large private-label programmes in any format'],
      ['Two-country manufacturing', 'GREEN', 'India and Vietnam give sourcing flexibility and a tariff hedge (used during the 2025 US tariffs); Vietnam pays no corporate income tax on its main production income'],
      ['Customer relationships', 'AMBER', 'Long-standing, diversified (top-5 ~15%); but contracts are mostly short, and buyers can and do re-tender'],
      ['Cost-plus pricing', 'AMBER', 'Protects margin per kilo against coffee prices; it also means no upside from them, and lower-margin buyers return when coffee is cheap'],
      ['Switching costs', 'AMBER', 'Blend-matching and qualification take time; there is no lock-in beyond that'],
      ['Brand (Continental)', 'AMBER', '#3 in India, gaining share; 5-6% margin; small (10% of revenue)'],
      ['Capital intensity', 'RED', 'Growth needs capacity (~₹4 lakh per tonne) and working capital (~32% of revenue); the next expansion is due around FY29'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence'], title: 'Competitive advantage scorecard', source: 'AR FY26; ICRA (30-Jul-2026); Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: `**Verdict: a narrow moat.** CCL wins on cost, reliability and range in a business where buyers care about all three, and it earns ~16-22% on capital (Screener / company measure) through a capex cycle. That is a good manufacturing franchise. It is not a consumer brand: the customer owns the brand and the shelf, the margin per kilo is negotiated, and the brand CCL does own is a small #3. The valuation question is how much of a consumer-staples multiple such a business deserves.` },
  ],
};

module.exports = { b2c, moat };
