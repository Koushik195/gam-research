// ECLERX report, part 3: latest quarter and guidance, earnings quality (accounting flag). As of 30-Sep-2026.
const X = require('./ECLERX.ctx');
const { C, SG, A, F, n0, n1, n2, Q1, Y26, b, BM26 } = X;
const SQ = SG.quarterly, GD = C.guidance;

const guidance = {
  id: 'guidance', nav: 'Latest quarter & guidance', kicker: 'Q1FY27', title: `Q1FY27: revenue +${Q1.usdQoQPct}% QoQ in US$, margin down to ${Q1.opgEbitdaPct}% on wage hikes; brokers moved to Hold and Reduce`,
  blocks: [
    { p: `Reported on 5-Aug-2026. Revenue US$${Q1.usdRevenueM} m (+${Q1.usdQoQPct}% QoQ, +${Q1.usdYoYPct}% YoY; constant currency +${Q1.ccQoQPct}% and +${Q1.ccYoYPct}%), ₹${n0(Q1.operatingRevenueCr)} cr (+23.3% YoY). Operating EBITDA ₹${n1(Q1.opgEbitdaCr)} cr, ${Q1.opgEbitdaPct}% of revenue, down from 25.7% in Q4FY26: delivery staff cost rose to ${Q1.employeeCostPct}% of revenue from 52.8% after wage increments from 1-Apr-2026, and G&A rose with computing and infrastructure costs. Other income fell to ₹${n1(Q1.otherIncomeCr)} cr from ₹28 cr (smaller forex revaluation gains), so profit fell 13% QoQ to ₹${n1(Q1.patCr)} cr (+${Q1.patYoYPct}% YoY). New-deal ACV was US$${Q1.acvNewDealsUsdM} m (US$${Q1.acvTtmUsdM} m over 12 months, +${Q1.acvTtmYoYPct}%). Emkay (7-Aug-2026) had expected revenue of US$126.5 m and an EBIT margin of 20.1%; the result was a small revenue miss and a 1.4-point margin miss, and all three brokers we found moved to Hold or Reduce the next day, after a 25% rally in July.` },
    { pair: [
      { type: 'column', title: `Quarterly revenue in US$: ${SQ[0].usdM} m to ${SQ.at(-1).usdM} m`, unit: 'US$ m', x: SQ.map(r => r.q), series: [{ name: 'US$ revenue', values: SQ.map(r => r.usdM), fmt: 'n1' }], labels: 'all', source: 'Investor Day presentation' },
      { type: 'line', title: `Operating EBITDA margin: Q1 is the low quarter (wage hikes); ${SQ.at(-1).opgEbitdaPct}% in Q1FY27`, unit: 'Operating EBITDA margin (%), Screener basis', x: SQ.map(r => r.q), series: [{ name: 'Margin', values: SQ.map(r => r.opgEbitdaPct), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in quarterly results (= company operating EBITDA)' },
    ] },
    { exhibit: { type: 'table', title: 'What management guided, and what we assume', head: ['Topic', 'Guidance (by 30-Sep-2026)', 'GAM assumption'], wide: [1, 2], rows: [
      ['Growth', GD.growth, `US$ +${n1(X.BUILD[0].usdGrowth)}% in FY27E (Q2 +${X.UB.qoqPct[0]}%, Q3 +${X.UB.qoqPct[1]}%, Q4 +${X.UB.qoqPct[2]}%), +${X.UB.usdGrowthPct[1]}% FY28E, +${X.UB.usdGrowthPct[2]}% FY29E`],
      ['Margin', GD.margin, `Operating EBITDA ${F.ebitdaMargin.map(n1).join('% / ')}% (FY27-29E), i.e. ~26% on the company's headline basis if forex gains stay near FY26's`],
      ['Investment', GD.investment, 'Inside our margin; capex ₹130-160 cr a year'],
      ['Technology mix', GD.techMix, 'Not modelled separately'],
      ['ACV', GD.acv, 'Consistent with our low-teens US$ growth'],
      ['Ambition', GD.aspiration, 'Not in our numbers (no date)'],
    ], source: 'Q4FY26 call (14-May-2026); Emkay Q1 call takeaways (7-Aug-2026); Investor Day (2-Sep-2026) per Prabhudas Lilladher (3-Sep-2026)' } },
  ],
};

const fy = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, y) => A[k][X.ai(y)];
const conv = fy.map(y => at('cfo', y) / at('pat', y) * 100);
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash converts well; watch forex gains, hedge losses and the cost of the employee trust',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Cash from operations ÷ net profit: ${fy.map((y, i) => `${y} ${n0(conv[i])}%`).join(', ')}. FY26 EBITDA-to-cash ~76% (company).`, 'GREEN'],
      ['Other income', `FY26 other income ₹${n1(Y26.otherIncomeCr)} cr = ${n0(Y26.otherIncomeCr / A.pbt[b] * 100)}% of PBT, of which forex revaluation ~₹${n1(Y26.otherIncomeParts.forexRevaluationCr)} cr and other items ~₹${n1(Y26.otherIncomeParts.othersCr)} cr. Forex gains swing with the rupee (Q1FY26: a loss).`, 'AMBER'],
      ['Hedges in revenue', `Realised hedge results are booked in revenue: Q1FY27 revenue was at ₹${Q1.realisedInrPerUsd}/US$ against spot ~₹94.6. Open hedges US$${Q1.hedges.totalUsdM} m at ₹${Q1.hedges.avgRate}; mark-to-market loss ₹${n0(BM26.derivativeLiability)} cr at Mar-26 (in reserves).`, 'AMBER'],
      ['Unbilled revenue', `₹${n0(BM26.unbilledReceivables)} cr of the ₹${n0(BM26.tradeReceivablesTotal)} cr receivables are unbilled; it is the auditor's key audit matter. DSO ${C.profile.billingQ1Fy27.dsoDays} days in Q1FY27 (86 in Q1FY26).`, 'AMBER'],
      ['Share-based pay', `The employee trust bought ₹${n0(Y26.esopTrustPurchaseCr)} cr of shares in FY26; the cost of options is expensed, but the cash used to buy shares is not in EPS or free cash flow.`, 'AMBER'],
      ['Exceptional items, minorities, auditor', 'None in FY22-26; minorities ₹0.3 cr; Price Waterhouse, unmodified opinion.', 'GREEN'],
    ], source: 'Screener.in; AR FY26 (notes 6, 9, 10, 31; MD&A); Q1FY27 presentation' } },
    { callout: `**Verdict: GREEN-leaning AMBER; AMBER on the cover.** The reported profit is real cash. Two things make it noisier than it looks: about a third of FY26 other income was forex gains that we do not forecast, and the hedge book moves revenue (and therefore margin) with the rupee. Our EPS of ₹${n2(F.eps[0])} for FY27E has no forex gains in it.` },
  ],
};

module.exports = { guidance, quality };
