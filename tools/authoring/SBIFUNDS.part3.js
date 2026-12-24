// SBI Funds Management report, part 3: the two business chapters: the franchise (AUM, flows, alternates, passives) and fees
// (yields, the 2026 rules, costs and the operating margin in bps).
const X = require('./SBIFUNDS.ctx');
const { C, n0, n1, P, Q1, FY26, SA, SQ, YRS, aaum, yld, opBps, AS } = X;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares (Nippon analyst-day deck p.5)
const fy26Op = (FY26.revenue - FY26.schemeExp - FY26.employee - FY26.otherExp - FY26.dep - FY26.finCost) / (FY26.aaumBn * 100) * 1e4;
const q1Op = (Q1.opProfit) * 4 / (P.qaaumBn * 100) * 1e4;
const fy26Ebm = X.A.ebitdaMargin[X.b];

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: +11% in a year, behind the industry; equity and SIPs grow, passives and debt lag',
  blocks: [
    { p: `Mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +${P.qaaumGrowth}% in a year and +0.8% on Q4FY26 (deck p.26), against the industry's ~+${P.industryGrowth}%. Equity-oriented QAAUM was ₹${n0(P.eqBn)} bn (+${P.eqGrowth}%), passives ₹${n0(P.passiveBn)} bn (+${P.passiveGrowth}%), liquid ₹${n0(P.liquidBn)} bn (+${P.liquidGrowth}%) and fixed income ₹${n0(P.fiBn)} bn (+${P.fiGrowth}%). SIFs (a SEBI category from 2025) already hold ₹${P.sifBn} bn, ${P.sifShare}% of the industry's. Monthly SIP flows were ~₹${P.sipMonthlyBn * 100} cr (+14%), with ${P.liveSipMn} mn live SIPs and ${P.freshSipMn} mn added in the quarter; SIP AUM ₹${n0(P.sipAumBn)} bn. Investors ${P.investorsMn} mn (${P.investorsPrevMn} mn a year earlier). **Beyond mutual funds**: PMS and advisory QAAUM ₹${n0(P.pmsBn)} bn, AIFs ₹${P.aifBn} bn (₹${P.aifPrevBn} bn a year earlier) and ~₹${n0(P.offshoreCr)} cr of offshore funds; together ~${P.revMixOther}% of revenue (call).` },
    { pair: [
      { type: 'column', title: 'MF QAAUM: +11% in a year', unit: 'Quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => Math.round(q.qaaumBn)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.8, 26 (Q2-Q3FY26 not published)' },
      { type: 'line', title: 'Market share: 17.69% to 15.12% in three years', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['SBI', 'ICICI Prudential', 'HDFC', 'Nippon India'].map(n => ({ name: n, values: S10.rows.find(r => r[0] === n).slice(1), fmt: 'pct' })), labels: 'last', min: 5, max: 20, source: 'Nippon analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Annual mix: equity up from 27% to 47%', unit: '% of AAAUM (MOSL classification; others = ETFs, index, FoFs, arbitrage)', x: SA.map(a => a.fy), series: [{ name: 'Equity incl. hybrid', values: SA.map(a => a.eqPct), fmt: 'pct' }, { name: 'Debt', values: SA.map(a => a.debtPct), fmt: 'pct' }, { name: 'Liquid', values: SA.map(a => a.liquidPct), fmt: 'pct' }, { name: 'Others', values: SA.map(a => a.othersPct), fmt: 'pct', color: '#8a8f98' }], minLabel: 5, source: 'MOSL 31-Aug-2026 p.38' },
      { type: 'column', title: 'Average AUM: +19% a year FY21-26', unit: 'Annual average MF AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (31-Aug-2026) p.38; GAM estimates' },
    ] },
    { callout: `**Our read.** SBI has the widest reach in the industry, but over three years it has given up share in passives and debt and has not gained in active equity. We model average AUM of ₹${aaum.map(v => n0(v)).join(' / ')} bn in FY27-29E (+${AS.revenueBuild.aaumGrowthPct.join('% / +')}%): FY27E starts from Q1's ₹${n0(P.qaaumBn)} bn and grows ~3% a quarter, a little below MOSL's ₹13,336 bn; after that ~1-2 points below the industry. An equity-market fall of ~15% would cut our FY28E AUM by ~10% (a sensitivity row in the valuation).` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the 2026 rules', kicker: 'Segment: fees and margins', title: 'Yield up from 28.5 to 36.4 bps on mix; opex down to ~7.6 bps of AUM',
  blocks: [
    { p: `Revenue yield was ${SA[0].yieldBps} bps in FY21 and ${SA.at(-1).yieldBps} bps in FY26 (our arithmetic: revenue from operations incl. PMS, advisory and AIF fees ÷ MOSL's MF average AUM). It has **risen**, unlike HDFC AMC's and Nippon's, because equity rose from 27% to 47% of the mix and low-fee passives fell as a share. From 1-Apr-2026 the expense ratio became a base expense ratio (BER) with statutory levies on top, the extra 5 bps for schemes with exit loads went and brokerage caps fell. SBI passed the cut to distributors: "we are net neutral or positive" (call). Q1FY27 yield on QAAUM was ${SQ.at(-1).yieldBps} bps against ${SQ.at(-2).yieldBps} bps in Q4FY26 and ${SQ[0].yieldBps} bps a year earlier (our arithmetic, standalone revenue). Management attributes ~2 bps to mix: arbitrage funds at ~30 bps replacing liquid at ~11 bps, gold and silver ETFs at 44-45 bps (call).` },
    { pair: [
      { type: 'line', title: 'Annual yield: 28.5 to 36.3 bps', unit: 'Revenue ÷ average MF AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...yld], fmt: 'n1' }], labels: 'all', min: 20, max: 40, source: 'MOSL AAAUM; RHP / MOSL revenue; GAM arithmetic and estimates' },
      { type: 'line', title: 'Opex per rupee of AUM: 8.8 to 7.6 bps', unit: 'Operating expenses ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Opex', values: SA.map(a => a.opexBps), fmt: 'n1' }], labels: 'all', min: 5, max: 12, source: 'MOSL opex and AAAUM; GAM arithmetic' },
    ] },
    { p: `**Costs.** Opex before depreciation was ₹${n0(FY26.employee + FY26.otherExp + FY26.schemeExp)} cr in FY26: employees ₹${n0(FY26.employee)} cr, other expenses ₹${n0(FY26.otherExp)} cr (incl. the SBI royalty of ₹${n1(FY26.royaltyCr)} cr) and scheme expenses ₹${n0(FY26.schemeExp)} cr (RHP PDF p.333). In Q1FY27 (standalone) employee cost was ₹${n1(Q1.employee)} cr (−1% on a year, labour-code adjustments; training costs come in Q2-Q3), other expenses ₹${n1(Q1.otherExp)} cr (+16%) and fees and commission ₹${n1(Q1.fees)} cr; operating profit ₹${n1(Q1.opProfit)} cr (+17%). Cost-to-income was ${P.costToIncome}% against ${P.costToIncomePrev}% a year earlier (deck p.23). Management gave no cost guidance ("silent period").` },
    { exhibit: { type: 'table', title: 'Our fee and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM (₹ bn)', n0(SA.at(-1).aaumBn), ...aaum.map(n0)],
      ['Fee yield (bps)', n1(SA.at(-1).yieldBps), ...yld.map(n1)],
      ['Revenue (₹ cr)', n0(SA.at(-1).rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', `${n1(fy26Ebm)}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating margin after depreciation and lease interest (bps of AUM)', n1(fy26Op), ...opBps.map(n1)],
    ], source: `GAM estimates; FY26 from the RHP and MOSL. Q1FY27 operating profit (standalone) annualised: ${n1(q1Op)} bps of QAAUM` } },
    { callout: `**The honest point.** SBI keeps ~${n0(fy26Op)} bps of AUM as operating profit: scale and the SBI branches keep costs low per rupee of AUM, but the fee yield is also low. Each 1 bp of yield on Sep-28E AUM is worth ~₹${n0(X.yieldCut * X.pem.base)} a share at our multiple, i.e. ~${Math.round(X.yieldCut / X.epsSep28 * 100)}% of EPS.` },
  ],
};

module.exports = { franchise, fees };
