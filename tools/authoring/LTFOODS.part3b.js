// LT Foods report, part 3b: organic foods & ingredients, ready-to-heat & ready-to-cook, and the competitive-advantage scorecard.
const X = require('./LTFOODS.ctx2');
const { n0, n1, C, D, SQ, fy26, fy25, SEGF, AS, P, price } = X;
const qq = k => SQ.find(q => q.q === k), q1 = qq('Q1FY27'), q0 = qq('Q1FY26'), q4 = qq('Q4FY26');
const segM = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;

const organic = {
  id: 'organic', nav: 'Organic & ready meals', kicker: 'The other two businesses', title: `Organic and ready meals: ₹${n0(fy26.ofiRev + fy26.rthRev)} cr of revenue between them and ~₹${n0(fy26.ofiEbitda + fy26.rthEbitda)} cr of EBITDA; both are promises of better margins rather than profit today`,
  blocks: [
    { p: `**Organic foods and ingredients** (Nature Bio Foods, Ecopure; ₹${n0(fy26.ofiRev)} cr in FY26, ₹${n0(fy25.ofiRev)} cr in FY25) buys organic rice, pulses, oilseeds and flours from ~80,000 Indian farming families on 1.1 lakh hectares of certified land and sells them, mostly as ingredients, to food makers in Europe (the largest market) and the Americas; LT says it has 12-85% of India's organic exports in several categories. FY26 growth was 9% but the margin fell to 5.8% (about 10% in Q1FY26) because LT moved from selling to wholesalers to selling to retailers itself ("CPG") in Europe, opened a ₹35 cr plant at Rotterdam (Jul-2025), built a sales organisation, and paid legal costs in a US countervailing-duty case on Ecopure's organic soyabean meal (the duty was cut on review from 340% to 75%; LT has appealed and no longer ships soya to the US). Q1FY27 revenue fell ${Math.abs(Math.round((q1.ofiRev / q0.ofiRev - 1) * 100))}% to ₹${q1.ofiRev} cr at a 4% margin. Management expects ₹70-80 cr of EBITDA and a 7-8% margin by the end of FY27 and double digits in FY27-28; it also took 30% of Leev, a Dutch organic brand.` },
    { p: `**Ready-to-heat and ready-to-cook** (₹${n0(fy26.rthRev)} cr in FY26, up from ₹75 cr in FY21) is microwave rice and curries made in Houston for US retailers, Daawat biryani kits and cup rice in India, and Kari Kari rice snacks through the Kameda joint venture. Revenue rose 1% in FY26 (Daawat Sehat was dropped) and 13% in Q1FY27 (biryani kits +42%). The US plant's capacity has doubled, and management wants to double ready-to-eat revenue in three years. It loses money: −9.6% of revenue in FY26, −9% in Q1FY27, with breakeven guided at ~₹400 cr of revenue, two to three years away.` },
    { pair: [
      { type: 'column', title: `Organic: revenue down ${Math.abs(Math.round((q1.ofiRev / q0.ofiRev - 1) * 100))}% and margin from 10% to 4% in a year`, unit: 'Organic foods & ingredients: revenue (₹ crore) and EBITDA (₹ crore, from rounded margins)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Revenue', values: [q0.ofiRev, q4.ofiRev, q1.ofiRev], fmt: 'num' }, { name: 'EBITDA', values: [q0.ofiEbitda, q4.ofiEbitda, q1.ofiEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Our forecasts: organic margin back to {{as.segments.1.marginPct.2|n1}}% by FY29E; RTH still below breakeven', unit: 'Segment EBITDA (₹ crore); FY26 actual (company basis), FY27-29E GAM', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Organic', values: [Math.round(fy26.ofiEbitda), ...SEGF.ofi.adjEbitda.map(Math.round)], fmt: 'num' }, { name: 'RTH & RTC', values: [Math.round(fy26.rthEbitda), ...SEGF.rth.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; GAM estimates' },
    ] },
    { callout: `**Our view:** we give management part of the credit. Organic revenue −2% in FY27E (Q2-Q4 +3%), then +10-11%, at margins of ${AS.segments[1].marginPct.join('% / ')}% (EBITDA ₹${SEGF.ofi.adjEbitda.map(n0).join(' / ')} cr): we treat the ₹70-80 cr target as an exit rate, not a full-year number. RTH +${AS.segments[2].growth.join('% / +')}% at ${AS.segments[2].marginPct.join('% / ')}%. Together these two businesses add ~₹${n0(SEGF.ofi.adjEbitda[2] + SEGF.rth.adjEbitda[2] - fy26.ofiEbitda - fy26.rthEbitda)} cr of EBITDA by FY29E, ~${Math.round((SEGF.ofi.adjEbitda[2] + SEGF.rth.adjEbitda[2] - fy26.ofiEbitda - fy26.rthEbitda) / (X.F.ebitda[2] - X.A.ebitda[X.b]) * 100)}% of our EBITDA growth: they matter at the margin, not for the thesis.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real brands in two markets and scale in sourcing; no switching costs, and the economics still follow the paddy price. A narrow moat',
  blocks: [
    { verdicts: [
      ['Brand: Royal (North America)', 'GREEN', '60%+ of US basmati imports; leads the diaspora channel and mainstream retail (Walmart, Kroger); Golden Star #1 in jasmine'],
      ['Brand: Daawat (India)', 'AMBER', '#2 at 23.1% branded share; India Gate at least as strong; Fortune/Kohinoor pushing; share 23.7% → 23.1% as the category grows'],
      ['Sourcing, milling and ageing scale', 'AMBER', 'One of the largest basmati buyers each harvest; ~2,600 t a day of milling; but KRBL and others do the same, and the barrier is capital, not know-how'],
      ['Distribution', 'AMBER', '1,400+ distributors and ~1.95 lakh outlets in India; e-commerce leadership; good, not unique'],
      ['Pricing power', 'AMBER', 'Passes paddy inflation through over time (13-14% basmati margin "±1%"); could not pass Gulf freight in 2026'],
      ['Switching costs', 'RED', 'None: a shopper can pick another bag next week'],
      ['Organic and ready meals', 'RED', 'Sub-scale and below their own margin targets'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; CRISIL (25-Feb-2026); GAM Research' },
    { callout: '**Verdict: a narrow moat.** Royal in the US is a genuine franchise and explains why LT Foods earns ~20% on capital in a commodity. But basmati is a grain sold in bags: brands win share slowly, margins still move with the crop, and in the Gulf, the biggest export market, LT is a price-taker. The moat is worth a premium to a rice miller, not a consumer-staples multiple; that is the valuation question.' },
  ],
};

module.exports = { organic, moat };
