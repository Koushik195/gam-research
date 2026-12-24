// Choice International report, part 3: one chapter per segment (broking & distribution, advisory, NBFC).
const X = require('./CHOICEIN.ctx');
const { n0, n1, P, SA, SQ, NH, FY26, RB, MB, YRS, Q1 } = X;
const s = FY26.seg;

const broking = {
  id: 'broking', nav: 'Broking & distribution', kicker: 'Segment 1', title: `Broking & distribution: 55% of revenue, 56% of profit, and now ~32% owned by NH Investment & Securities`,
  blocks: [
    { p: `Choice Equity Broking earned ₹${n0(s.broking.rev)} cr in FY26 (+${n0((s.broking.rev / SA[0].broking - 1) * 100)}%) and ₹${n0(s.broking.pbt)} cr before tax (${n1(s.broking.pbt / s.broking.rev * 100)}% margin). In the subsidiary's own accounts brokerage was ₹${n1(P.brokerageCrFY26)} cr (+12%) and interest and MTF income ₹${n1(P.interestMtfCrFY26)} cr (+21%), 35% of its income (AR FY26 MD&A). Average daily turnover rose 60% to ₹${n1(P.adtoCrFY26)} cr and the retail turnover share to ${P.retailAdtoShareFY26}%. Wealth AUM fell 23% in FY26 to ₹${n0(P.wealthAumCrQ4)} cr as debt funds were redeemed (equity MF AUM +35%), then rose to ₹${n0(P.wealthAumCrQ1)} cr at Jun-2026. In Q1FY27 the segment earned ₹${n0(Q1.seg.brokingRev)} cr of revenue and ₹${n0(Q1.seg.brokingPbt)} cr before tax (Q4FY26: ₹${n0(Q1.segQ4.brokingRev)} cr and ₹${n0(Q1.segQ4.brokingPbt)} cr), as stated on the calls.` },
    { p: `**The NH deal.** On 9-Jul-2026 Choice Equity Broking agreed to issue ${n0(NH.ccps / 1e5)} lakh compulsorily convertible preference shares to NH Investment & Securities (South Korea) at ₹${n0(NH.pricePerShare)} each, ₹${n1(NH.amountCr)} cr, "convertible into equity after three years, without change of control". Management expected the money in Q2FY27 and says it will go mainly into MTF and settlement funding; it also expects institutional and cross-border business from NH. **Our arithmetic:** the subsidiary had ${n1(NH.cebplSharesMar26 / 1e5)} lakh shares, so on a one-for-one conversion NH would own ${n1(NH.stakeAsConverted)}% and Choice ${n1(NH.choiceHoldingAsConverted)}% (from 90%); the price values the whole subsidiary at ~₹${n0(NH.postMoneyCr)} cr after the money and ~₹${n0(NH.preMoneyCr)} cr before it, about ${n0(X.nhPreMoneyPe)}x its FY26 profit after tax (segment PBT × 0.75).` },
    { pair: [
      { type: 'column', title: 'Broking revenue in our model: the NH money adds ~₹130 cr a year', unit: 'Broking & distribution revenue (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Organic', values: [SA[0].broking, SA[1].broking, ...RB.brokingOrganic].map(Math.round), fmt: 'num' }, { name: 'MTF funded by NH', values: [0, 0, ...RB.nh], fmt: 'num' }], stacked: true, labels: 'all', source: 'AR FY26 note 44; GAM estimates' },
      { type: 'column', title: 'Demat accounts: +13% YoY', unit: 'Demat accounts at quarter end (lakh)', x: SQ.map(q => q.q), series: [{ name: 'Demat accounts', values: SQ.map(q => q.demat), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p.10; Q4FY26 call' },
    ] },
    { callout: `**Our view.** Choice is a small, service-led broker that is winning share in smaller towns, with a funding book that the NH money can roughly quadruple (₹${n0(P.mtfBookCrMar26)} cr at Mar-2026 against ₹900 cr of new equity). We model organic broking growth of 17% a year plus ~₹${n0(RB.nh[1])} cr of MTF interest from FY28E. But from H2FY27 Choice's shareholders get ~61% of it, not 90%: minorities in our model rise to ₹${n0(MB.amount[1])} cr in FY28E.` },
  ],
};

const advisory = {
  id: 'advisory', nav: 'Advisory', kicker: 'Segment 2', title: 'Advisory: the most profitable part, growing 30% a year, but tied to state governments',
  blocks: [
    { p: `Advisory earned ₹${n0(s.advisory.rev)} cr in FY26 (+${n0((s.advisory.rev / SA[0].advisory - 1) * 100)}%) and ₹${n0(s.advisory.pbt)} cr before tax (${n1(s.advisory.pbt / s.advisory.rev * 100)}% margin; management describes "around 20% net margin"). Most of it is government consulting: detailed project reports, project-management and supervision mandates for roads, urban and water schemes, and e-governance (digitising primary agricultural cooperatives, media monitoring). The order book was ₹${n0(P.orderBookCr.Q1FY27)} cr at Jun-2026 (₹${n0(P.orderBookCr.Q1FY26)} cr a year earlier), about two years of revenue; Maharashtra was ${P.orderBookMaharashtraPct}% of it. Investment banking sits in the segment too: ${P.ipoMandates} IPO mandates and a ~₹${n0(P.ipoPipelineCr)} cr pipeline, which management expects to complete over ~18 months "as the market provides the suitable timeline".` },
    { pair: [
      { type: 'column', title: 'Order book: ₹586 cr to ₹777 cr in a year', unit: 'Advisory order book at quarter end (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Order book', values: SQ.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.34' },
      { type: 'column', title: 'Advisory revenue in our model: +25% a year', unit: 'Advisory revenue (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Advisory', values: [SA[0].advisory, SA[1].advisory, ...RB.advisory].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 44; GAM estimates' },
    ] },
    { callout: '**The catch is cash.** Government clients pay slowly: group receivables rose 59% in FY26 to ₹437 cr (140 debtor days), faster than revenue, and the advisory segment booked ₹14 cr of credit-loss allowance in FY26 against ₹3 cr in FY25 (AR note 44). A state budget squeeze or a change of government in a big client state would show up first in collections, then in orders (our view).' },
  ],
};

const nbfc = {
  id: 'nbfc', nav: 'NBFC', kicker: 'Segment 3', title: 'NBFC: an ₹836 cr secured lender earning little on its capital; valued on book',
  blocks: [
    { p: `Choice Finserv lends to small businesses (16-24% interest, secured on property or equipment), micro-LAP and rooftop-solar loans. The book was ₹${n0(P.nbfcBookCrQ4)} cr at Mar-2026 and ₹${n0(P.nbfcBookCrQ1)} cr at Jun-2026; NIM ${P.nbfcNimQ1}%, GNPA ${P.nbfcGnpaQ1}% and NNPA ${P.nbfcNnpaQ1}% (NNPA ${P.nbfcNnpaQ4}% at Mar-2026), capital adequacy ${P.nbfcCrarQ1}%. The segment earned ₹${n0(s.nbfc.rev)} cr of revenue and only ₹${n0(s.nbfc.pbt)} cr before tax in FY26 (₹${n0(SA[0].nbfcPbt)} cr in FY25), after ₹7.5 cr of losses on loan settlements (AR note 44). Its net assets were ~₹${n0(s.nbfc.assets - s.nbfc.liab)} cr: a return on equity of ~3% after tax (our estimate). Management says NBFC returns should improve "within a year".` },
    { callout: `**How we value it.** As lenders are valued: on book. In the sum of the parts we put the NBFC at 1.0x its FY26 net assets (₹${n0(X.nbfcBook)} cr), generous for a ~3% ROE. In the group P/E it is ~5% of profit; it matters for risk (credit cost, funding) more than for value.` },
  ],
};

module.exports = { broking, advisory, nbfc };
