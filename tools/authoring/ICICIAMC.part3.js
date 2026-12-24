// ICICI Prudential AMC report, part 3: the two business chapters: the franchise (AUM, flows, alternates, passives) and fees
// (yields, the 2026 rules, costs and the operating margin in bps).
const X = require('./ICICIAMC.ctx');
const { C, n0, n1, Q1, FY26, SA, SQ, YRS, aaum, yld, opBps, AS } = X;
const P = C.profile, S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares (Nippon analyst-day deck p.5)
const fy26Op = (FY26.revenue - FY26.fees - FY26.employee - FY26.otherExp - FY26.dep - FY26.finCost) / (FY26.aaumBn * 100) * 1e4;
const q1Op = (Q1.ebitda - Q1.dep - Q1.finCost) * 4 / (P.qaaumBn * 100) * 1e4;
const fy26Ebm = (FY26.revenue - FY26.fees - FY26.employee - FY26.otherExp) / FY26.revenue * 100;

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: +18% in a year, ahead of the industry, led by equity hybrids, active equity and passives',
  blocks: [
    { p: `Mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +${P.qaaumGrowth}% in a year and +1.1% on Q4FY26 (deck p.12), against the industry's +${P.industryGrowth}%. Equity QAAUM was ₹${n0(P.eqBn)} bn (+${P.eqGrowth}%), equity hybrid ₹${n0(P.eqHybridBn)} bn (+${P.eqHybridGrowth}%), passives ₹${n0(P.passiveBn)} bn (+${P.passiveGrowth}%), debt ₹${n0(P.debtBn)} bn (+${P.debtGrowth}%, institutional redemptions) and liquid ₹${n0(P.liquidBn)} bn (+${P.liquidGrowth}%). Specialised investment funds (SIF, a new SEBI category from 2025) already hold ₹${P.sifBn} bn, ~20% of the industry's ₹${P.industrySifBn} bn. Monthly systematic transactions (mostly SIPs) were ₹${P.sipJunBn} bn in June (₹${P.sipMarBn} bn in March, ₹${P.sipJun25Bn} bn a year earlier). Customers ${P.customersMn} mn (${P.customersPrevMn} mn a year earlier; deck p.34). **Alternates**: QAAUM ₹${n0(P.altBn)} bn (+${P.altGrowth}%): PMS ₹${n0(P.pmsBn)} bn, AIFs ₹${n0(P.aifBn)} bn (incl. the ICICI Venture funds from Apr-2026) and offshore advisory ₹${n0(P.advisoryBn)} bn. They bring ~${P.revMixAlt}% of revenue but, after the distributors' share, about half that in net fees (gross ${P.altGross}%, net ${P.altNet}%).` },
    { pair: [
      { type: 'column', title: 'MF QAAUM: +18% in a year', unit: 'Quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => Math.round(q.qaaumBn)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.12; Q2-Q3FY26 Emkay 14-Jul-2026' },
      { type: 'line', title: 'Market share: 12.33% to 13.40% in three years', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['SBI', 'ICICI Prudential', 'HDFC', 'Nippon India'].map(n => ({ name: n, values: S10.rows.find(r => r[0] === n).slice(1), fmt: 'pct' })), labels: 'last', min: 5, max: 20, source: 'Nippon analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Annual mix: equity up from 41% to 59%, debt down', unit: '% of AAAUM (MOSL classification; others = ETFs, index, FoFs, arbitrage)', x: SA.map(a => a.fy), series: [{ name: 'Equity incl. hybrid', values: SA.map(a => a.eqPct), fmt: 'pct' }, { name: 'Debt', values: SA.map(a => a.debtPct), fmt: 'pct' }, { name: 'Liquid', values: SA.map(a => a.liquidPct), fmt: 'pct' }, { name: 'Others', values: SA.map(a => a.othersPct), fmt: 'pct', color: '#8a8f98' }], minLabel: 5, source: 'MOSL 13-Jul-2026 p.7' },
      { type: 'column', title: 'Average AUM: +23% a year FY21-26', unit: 'Annual average MF AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (13-Jul-2026) p.7; GAM estimates' },
    ] },
    { callout: `**Our read.** ICICI has the widest active franchise in the industry and has gained share for three years; a large part of FY25-26 growth was market gains, which do not repeat at the same rate. We model average AUM of ₹${aaum.map(v => n0(v)).join(' / ')} bn in FY27-29E (+${AS.revenueBuild.aaumGrowthPct.join('% / +')}%): FY27E matches MOSL's ₹11,693 bn; after that we grow with the industry, below MOSL's +17% for FY28E. An equity-market fall of ~15% would cut our FY28E AUM by ~10% (a sensitivity row in the valuation).` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the 2026 rules', kicker: 'Segment: fees and margins', title: 'Yields held at ~56 bps through the 2026 rules; costs reset higher with the new ESOP plan',
  blocks: [
    { p: `Revenue yield was ${SA[0].yieldBps} bps in FY21 and ${SA.at(-1).yieldBps} bps in FY26 (our arithmetic: revenue from operations incl. PMS/AIF and advisory fees ÷ MOSL's MF average AUM). It has not fallen, unlike HDFC AMC's and Nippon's, because equity rose from 41% to 59% of the mix and alternates grew. From 1-Apr-2026 the expense ratio became a base expense ratio (BER) with statutory levies on top, the extra 5 bps for schemes with exit loads went and brokerage caps fell. ICICI passed the cut to distributors: "There is no negative impact on account of changes in the TER" (call). Q1FY27 yield on QAAUM was ${SQ.at(-1).yieldBps} bps against ${SQ.at(-2).yieldBps} bps in Q4FY26 and ${SQ[0].yieldBps} bps a year earlier (our arithmetic). The deck's own measures: gross yield ${P.grossYield} bps, net of fees and commission ${P.netYield} bps, operating margin ${P.opMarginBps} bps (${P.opMarginBpsPrev} bps a year earlier).` },
    { pair: [
      { type: 'line', title: 'Quarterly yield: flat through the 2026 rule change', unit: 'Revenue ÷ QAAUM (bps)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.yieldBps), fmt: 'n1' }], labels: 'all', min: 50, max: 60, source: 'Q1FY27 deck; Emkay; GAM arithmetic' },
      { type: 'line', title: 'Opex per rupee of AUM: 14-16 bps', unit: 'Operating expenses incl. fees and commission ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Opex', values: SA.map(a => a.opexBps), fmt: 'n1' }], labels: 'all', min: 10, max: 20, source: 'MOSL opex and AAAUM; GAM arithmetic' },
    ] },
    { p: `**Costs.** Opex was ₹${n0(FY26.employee + FY26.otherExp + FY26.fees)} cr in FY26: employees ₹${n0(FY26.employee)} cr incl. share-based pay of ₹${n1(FY26.esop)} cr; other expenses ₹${n0(FY26.otherExp)} cr incl. technology ₹${n1(FY26.it)} cr, CSR ₹${n1(FY26.csr)} cr, business promotion ₹${n1(FY26.promotion)} cr, marketing ₹${n1(FY26.marketing)} cr and the ICICI trademark licence ₹${n1(FY26.trademark)} cr; fees and commission ₹${n0(FY26.fees)} cr (AR notes 23-26). In Q1FY27 employee cost was ₹${n1(Q1.employee)} cr (+${Math.round((Q1.employee / Q1.employeePrev - 1) * 100)}% on a year, +${Math.round((Q1.employee / Q1.employeePrevQ - 1) * 100)}% on Q4) as the 2025 ESOS plan began to be charged; the CFO agreed ~₹200 cr a quarter is the base to model, with ESOP cost of ₹64-68 cr in FY27. EBITDA margin fell to ${Q1.ebitdaMargin}% from ${Q1.ebitdaMarginPrevQ}% in Q4FY26.` },
    { exhibit: { type: 'table', title: 'Our fee and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM (₹ bn)', n0(SA.at(-1).aaumBn), ...aaum.map(n0)],
      ['Fee yield (bps)', n1(SA.at(-1).yieldBps), ...yld.map(n1)],
      ['Revenue (₹ cr)', n0(SA.at(-1).rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', `${n1(fy26Ebm)}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating margin after depreciation and lease interest (bps of AUM)', n1(fy26Op), ...opBps.map(n1)],
    ], source: `GAM estimates; FY26 from AR and MOSL. Q1FY27 annualised: ${n1(q1Op)} bps` } },
    { callout: `**The honest point.** ICICI earns the most per rupee of AUM among the large AMCs and keeps ~${n0(fy26Op)} bps of it as operating profit, but its FY27E margin steps down from FY26's ${n1(fy26Ebm)}% because the ESOP plan resets employee cost. Each 1 bp of yield on Sep-28E AUM is worth ~₹${n0(X.yieldCut / 2 * X.pem.base)} a share at our multiple.` },
  ],
};

module.exports = { franchise, fees };
