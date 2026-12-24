// HDFC AMC report, part 3: the two business chapters: the franchise (AUM, flows, investors, channels) and fees (yields, the
// 2026 rules, costs and the operating margin in bps).
const X = require('./HDFCAMC.ctx');
const { C, n0, n1, Q1, FY26, SA, SQ, YRS, aaum, yld, opBps, AS } = X;
const P = C.profile, EG = C.esopGuide;

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: strong in retail equity and SIPs, losing ground in debt and passive',
  blocks: [
    { p: `Quarterly average AUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +13% in a year but only +0.8% on Q4FY26 (deck). Actively managed equity, the profit engine, was ₹${n0(P.activeEqQaaumBn)} bn with a ${P.activeEqShare}% share, unchanged in a year; management put the 20 bps fall on the quarter down to market moves, not outflows (call). Debt QAAUM fell 3% to ₹${n0(P.debtQaaumBn)} bn (share ${P.debtShare}%) as institutions redeemed; liquid funds were flat at ₹${n0(P.liquidQaaumBn)} bn (share ${P.liquidShare}%). Systematic transactions (SIP and STP) were ₹${P.sysTxnBn} bn in June 2026 (${P.sysTxnMn} mn transactions) and SIP AUM ₹${n0(P.sipAumBn)} bn. Unique investors rose to ${P.uniqueInvestorsMn} mn, ${P.penetration}% of the industry's.` },
    { pair: [
      { type: 'column', title: 'QAAUM: growth slowed to +13%', unit: 'Quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => q.qaaumBn), fmt: 'num' }], labels: 'all', source: 'MOSL 15-Jul-2026; Q1FY27 deck' },
      { type: 'column', title: 'Unique investors: +25% in a year', unit: 'Unique investors (mn)', x: SQ.map(q => q.q), series: [{ name: 'Investors', values: SQ.map(q => q.uniqueInvestorsMn), fmt: 'n1' }], labels: 'all', source: 'MOSL exhibit 6; Q1FY27 deck p.17 (CAMS)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Annual mix: equity up, liquid and debt down', unit: '% of AAAUM (MOSL classification; hybrids with equity)', x: SA.map(a => a.fy), series: [{ name: 'Equity incl. hybrid', values: SA.map(a => a.eqPct), fmt: 'pct' }, { name: 'Debt', values: SA.map(a => a.debtPct), fmt: 'pct' }, { name: 'Liquid', values: SA.map(a => a.liquidPct), fmt: 'pct' }, { name: 'Others', values: SA.map(a => a.othersPct), fmt: 'pct', color: '#8a8f98' }], minLabel: 5, source: 'MOSL 15-Jul-2026 p.8' },
      { type: 'column', title: 'SIP AUM keeps compounding', unit: 'SIP AUM incl. STP (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'SIP AUM', values: SQ.map(q => q.sipAumBn), fmt: 'num' }], labels: 'all', source: 'MOSL exhibit 4' },
    ] },
    { callout: `**Our read.** HDFC AMC wins where the money is most valuable (retail equity, SIPs, new investors beyond the big cities: ${P.b30Share}% of its AUM from B-30 cities, ${P.b30MktShare}% share there) and loses where fees are thin (debt, ETFs, index funds). That protects revenue better than headline market share suggests. We model average AUM of ₹${aaum.map(v => n0(v)).join(' / ')} bn in FY27-29E (+${AS.revenueBuild.aaumGrowthPct.join('% / +')}%).` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the 2026 rules', kicker: 'Segment: fees and margins', title: 'Fee yields fall about 1 bp a year; the 2026 rules were absorbed by cutting distributor pay, so far',
  blocks: [
    { p: `Revenue yield fell from ${SA.find(a => a.fy === 'FY23').yieldBps} bps in FY23 to ${SA.find(a => a.fy === 'FY26').yieldBps} bps in FY26 (our arithmetic on MOSL's average AUM), as schemes grew into lower expense-ratio slabs and the mix shifted. Three changes took effect on 1-Apr-2026: the expense ratio became a base expense ratio (BER) with statutory levies charged on top; the extra 5 bps that AMCs could charge on schemes with exit loads was scrapped; and brokerage caps on cash-market trades were cut (to 6 bps). HDFC AMC re-cut distributor commissions on all schemes from 1-Apr-2026. Q1FY27's yield actually rose to ${Q1.yieldBps} bps (equity ${Q1.eqYield} bps from ${Q1.eqYieldPrevQ}), which management attributed largely to the accounting change and told analysts not to read much into; the margin, it said, was maintained.` },
    { pair: [
      { type: 'line', title: 'Quarterly yield: the Q1FY27 jump came with the new rules', unit: 'Revenue ÷ QAAUM (bps)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.yieldBps), fmt: 'n1' }], labels: 'all', min: 43, max: 49, source: 'MOSL 15-Jul-2026 p.3' },
      { type: 'line', title: 'Opex per rupee of AUM came down as AUM grew', unit: 'Operating expenses ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Opex', values: SA.map(a => a.opexBps), fmt: 'n1' }], labels: 'all', min: 6, max: 14, source: 'Screener expenses; MOSL AAAUM; GAM arithmetic' },
    ] },
    { p: `**Costs.** Opex was ₹${n0(FY26.employee + FY26.otherExp + FY26.fees)} cr in FY26 (employees ₹${n0(FY26.employee)} cr incl. a ₹${n1(FY26.esop)} cr non-cash ESOP charge, up from ₹22.5 cr; other expenses ₹${n0(FY26.otherExp)} cr incl. CSR ₹${n1(FY26.csr)} cr). In Q1FY27 employee cost rose 31% (ESOP ₹${Q1.esop} cr vs ₹${Q1.esopPrev} cr) and other expenses 21% (CSR timing, technology). The ESOP charge is guided at ~₹${EG.FY27} cr in FY27, ₹${EG.FY28} cr in FY28, ₹${EG.FY29} cr in FY29 and ₹${EG.FY30} cr in FY30 (MOSL), so it peaks this year. Management's anchor is an **operating margin of 33-35 bps of AUM** (Q1FY27: ${Q1.opMarginBps} bps).` },
    { exhibit: { type: 'table', title: 'Our fee and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM (₹ bn)', n0(SA.at(-1).aaumBn), ...aaum.map(n0)],
      ['Fee yield (bps)', n1(SA.at(-1).yieldBps), ...yld.map(n1)],
      ['Revenue (₹ cr)', n0(SA.at(-1).rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', '79.9%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating margin after depreciation and lease interest (bps of AUM)', '36.0', ...opBps.map(n1)],
    ], source: 'GAM estimates; FY26 from AR and MOSL. Management band: 33-35 bps (MOSL 15-Jul-2026)' } },
    { callout: '**The honest point.** Our operating margin sits at the top of management\'s 33-35 bps band. If yields fall faster (another SEBI round, faster passive growth) and costs keep rising 15-20%, it slips into the band and profit grows slower than AUM. Each 1 bp of yield on Sep-28E AUM is worth ~₹' + n0(X.yieldCut / 2 * X.pem.base) + ' a share at our multiple.' },
  ],
};

module.exports = { franchise, fees };
