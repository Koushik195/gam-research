// Aditya Birla Sun Life AMC report, part 3: the two business chapters: the franchise (AUM, flows, alternates, passives) and fees
// (yields, the 2026 rules, costs and the operating margin in bps).
const X = require('./ABSLAMC.ctx');
const { C, n0, n1, Q1, FY26, SA, SQ, YRS, aaum, yld, opBps, AS } = X;
const P = C.profile, S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares (Nippon analyst-day deck p.5)
const fy26Op = (FY26.revenue - FY26.fees - FY26.employee - FY26.otherExp - FY26.dep - FY26.finCost) / (FY26.aaumBn * 100) * 1e4;
const q1Op = (Q1.ebitda - Q1.dep - Q1.finCost) * 4 / (P.qaaumBn * 100) * 1e4;

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: the mutual fund grows 6% while the industry grows 15%; alternates and passives are the bright spots',
  blocks: [
    { p: `Mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +${P.qaaumGrowth}% in a year and −2% on Q4FY26 (deck p.11): duration-fund money left in a volatile May and came back in June-July, too late for the quarterly average (call). Equity QAAUM was ₹${n0(P.eqQaaumBn)} bn (+${P.eqGrowth}%), ${P.eqMix}% of the mix. SIP flows were ₹${P.sipJunBn} bn in June (about 10% below March), with ${P.sipAccountsMn} mn contributing accounts and SIP AUM of ~₹${P.sipAumBn} bn; quarterly SIP collections were ~₹${P.sipQBn} bn, flat on Q4. Folios ${P.foliosMn} mn. **Passives**: QAAUM ₹${P.passiveBn} bn (+${P.passiveGrowth}%), of which ETFs ₹${P.etfBn} bn (+${P.etfGrowth}% against the industry's +${P.etfIndustryGrowth}%), index funds ₹${P.indexBn} bn and FoFs ₹${P.fofBn} bn; a new head of passives was hired. **Alternates**: PMS/AIF QAAUM ₹${n0(P.altBn)} bn (₹${P.altPrevBn} bn a year earlier), almost all of it the ₹${n0(P.mandateBn)} bn ESIC and EPFO mandates; offshore ₹${P.offshoreBn} bn, real estate ₹${P.realEstateBn} bn. PMS and AIFs bring ~${P.pmsAifGrossPct}% of gross and ~${P.pmsAifNetPct}% of net revenue (call).` },
    { pair: [
      { type: 'column', title: 'MF QAAUM: +6% in a year', unit: 'Quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => q.qaaumBn), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.11; Q2-Q3FY26 from MOSL revenue ÷ yield (GAM arithmetic)' },
      { type: 'line', title: 'Market share: 6.89% to 5.14% in three years', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['Aditya Birla Sun Life', 'Nippon India', 'UTI', 'Axis'].map(n => ({ name: n, values: S10.rows.find(r => r[0] === n).slice(1), fmt: 'pct' })), labels: 'last', min: 3, max: 10, source: 'Nippon analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Annual mix: equity up from 35% to 44%, debt down', unit: '% of AAAUM (MOSL classification; others = ETFs, FoFs)', x: SA.map(a => a.fy), series: [{ name: 'Equity incl. hybrid', values: SA.map(a => a.eqPct), fmt: 'pct' }, { name: 'Debt', values: SA.map(a => a.debtPct), fmt: 'pct' }, { name: 'Liquid', values: SA.map(a => a.liquidPct), fmt: 'pct' }, { name: 'ETFs and others', values: SA.map(a => a.othersPct), fmt: 'pct', color: '#8a8f98' }], minLabel: 5, source: 'MOSL 21-Jul-2026 p.9' },
      { type: 'column', title: 'Average AUM: +11% a year FY21-26', unit: 'Annual average MF AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (21-Jul-2026) p.9; GAM estimates' },
    ] },
    { callout: `**Our read.** ABSL has the pieces (a broad product shelf, ${n0(P.mfds)}+ distributors, a big fixed-income franchise) but has been losing the equity flow battle; management's fix is a short list of "focus" funds (Flexi Cap, Balanced Advantage, Multi-Asset, Small Cap), new bank empanelments and alternates. We model average AUM of ₹${aaum.map(v => n0(v)).join(' / ')} bn in FY27-29E (+${AS.revenueBuild.aaumGrowthPct.join('% / +')}%), below the industry's ~15%: we assume share losses slow, not that they stop.` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the 2026 rules', kicker: 'Segment: fees and margins', title: 'Yields held at ~43 bps through the 2026 rules; a new ESOP plan pushed costs up',
  blocks: [
    { p: `Revenue yield was ${SA.find(a => a.fy === 'FY20').yieldBps} bps in FY20 and ${SA.find(a => a.fy === 'FY26').yieldBps} bps in FY26 (our arithmetic: revenue ÷ MOSL's average AUM): a gentler fall than at Nippon, because ABSL has fewer low-fee ETFs and equity rose from 36% to 44% of its mix. From 1-Apr-2026 the expense ratio became a base expense ratio (BER) with statutory levies on top, the extra 5 bps for schemes with exit loads went and brokerage caps fell. ABSL re-cut distributor commissions to keep the change "neutral" for both sides (call): Q1FY27 yield was ${Q1.yieldBps} bps against ${Q1.yieldPrevQ} bps in Q4FY26 and ${Q1.yieldPrev} bps a year earlier (MOSL). The CFO said the Q1 yield "reflects the true picture and will be maintained", barring 1-2 bps from mix and telescopic pricing as schemes grow.` },
    { pair: [
      { type: 'line', title: 'Quarterly yield: up after the 2026 rule change', unit: 'Revenue ÷ QAAUM (bps)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.yieldBps), fmt: 'n1' }], labels: 'all', min: 38, max: 46, source: 'MOSL 21-Jul-2026 p.3' },
      { type: 'line', title: 'Opex per rupee of AUM: 17-21 bps', unit: 'Operating expenses ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Opex', values: SA.map(a => a.opexBps), fmt: 'n1' }], labels: 'all', min: 10, max: 25, source: 'MOSL opex and AAAUM; GAM arithmetic' },
    ] },
    { p: `**Costs.** Opex was ₹${n0(FY26.employee + FY26.otherExp + FY26.fees)} cr in FY26: employees ₹${n0(FY26.employee)} cr incl. share-based pay of ₹${n1(FY26.esopAbcl + FY26.esopOwn)} cr (₹${n1(FY26.esopAbcl)} cr of it charged by Aditya Birla Capital); other expenses ₹${n0(FY26.otherExp)} cr incl. business promotion ₹${n1(FY26.marketing)} cr, legal and professional ₹${n1(FY26.legal)} cr, technology ₹${n1(FY26.it)} cr and CSR ₹${n1(FY26.csr)} cr; fees and commission ₹${n1(FY26.fees)} cr (AR FY26 notes 20, 22). In Q1FY27 employee cost rose ${Math.round((Q1.employee / Q1.employeePrev - 1) * 100)}% to ₹${n1(Q1.employee)} cr on a new ESOP plan (~₹${Q1.esopQ} cr a quarter from Jan-2026) and opex was ${Q1.opexBps} bps of AUM. Guidance: employee cost stays at the Q1 level, other costs grow with inflation, fees and commissions with the alternates business.` },
    { exhibit: { type: 'table', title: 'Our fee and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM (₹ bn)', n0(SA.at(-1).aaumBn), ...aaum.map(n0)],
      ['Fee yield (bps)', n1(SA.at(-1).yieldBps), ...yld.map(n1)],
      ['Revenue (₹ cr)', n0(SA.at(-1).rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', '59.9%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating margin after depreciation and lease interest (bps of AUM)', n1(fy26Op), ...opBps.map(n1)],
    ], source: `GAM estimates; FY26 from AR and MOSL. Q1FY27 annualised: ${n1(q1Op)} bps` } },
    { callout: '**The honest point.** ABSL earns more per rupee of AUM than Nippon (43 vs 41 bps) but keeps less of it: its operating margin of ~25 bps of AUM in FY26 falls to ~22-23 bps in our forecasts, because the ESOP plan resets costs and AUM grows slowly. Each 1 bp of yield on Sep-28E AUM is worth ~₹' + n0(X.yieldCut / 2 * X.pem.base) + ' a share at our multiple.' },
  ],
};

module.exports = { franchise, fees };
