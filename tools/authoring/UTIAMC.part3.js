// UTI AMC report, part 3: the two business chapters: the franchise (AUM, flows, subsidiaries) and fees (yields, costs, the
// operating margin in bps, the revenue build).
const X = require('./UTIAMC.ctx');
const { C, A, b, n0, n1, Q1, FY26, FY25, SQ, YRS, aaum, yld, mfFees, opBps, AS, F } = X;
const P = C.profile, RB = AS.revenueBuild;
const fy26Op = (A.ebitda[b] - A.dep[b] - A.interest[b]) / (FY26.aaumBn * 100) * 1e4;
const q1Op = (Q1.ebitda - 13 - 3) * 4 / (P.qaaumBn * 100) * 1e4; // Q1FY27 depreciation Rs13 cr, lease interest Rs3 cr (deck)

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: growing in passive and cash funds, flat in active equity; the pension arm keeps growing',
  blocks: [
    { p: `Quarterly average MF AUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +${n1((P.qaaumBn / P.qaaumPrevBn - 1) * 100)}% in a year and +${n1((P.qaaumBn / P.qaaumMar26Bn - 1) * 100)}% on Q4FY26; market share fell to ${P.share}% from ${P.sharePrev.toFixed(2)}% (Q1FY27 deck). SIP inflows were ₹${n0(P.sipQCr)} cr in the quarter and SIP AUM ₹${n0(P.sipAumCr)} cr (+${P.sipAumGrowth}%); folios ${P.foliosCr} cr; ${P.b30Pct}% of AUM came from beyond the top 30 cities. **UTI Pension Fund** manages ₹${n0(P.npsAumCr)} cr of NPS money (+${n1((P.npsAumCr / P.npsAumPrevCr - 1) * 100)}%), ${P.npsShare}% of the NPS market; management plans to more than double its headcount over 12-18 months to win private-sector NPS money (call). **UTI International** manages US$${P.intlAumUsdBn} bn offshore (its India Dynamic Equity Fund US$${n0(P.idefUsdMn)} mn); its revenue fell to ₹${Q1.intl} cr in Q1 from ₹${Q1.intlPrev} cr. **UTI Alternatives** has ₹${n0(P.altAumCr)} cr of AUM (₹${n0(P.altAumPrevCr)} cr a year earlier). PMS AUM fell to ₹${n1(P.pmsAumCr / 1e5)} lakh crore from ₹${n1(P.pmsAumMar26Cr / 1e5)} lakh crore in a quarter as a retirement-fund mandate was revised (call); PMS fees were ₹${Q1.pms} cr in Q1.` },
    { pair: [
      { type: 'column', title: `QAAUM: +${Math.round((P.qaaumBn / P.qaaumPrevBn - 1) * 100)}% in a year (industry +${Math.round(P.industryGrowth)}%)`, unit: 'MF quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => Math.round(q.qaaumBn)), fmt: 'num' }], labels: 'all', source: 'Quarterly decks; Emkay 24-Jul-2026' },
      { type: 'column', title: 'Core profit: ₹93-138 cr a quarter', unit: 'Core PAT, company normalised (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Core PAT', values: SQ.map(q => q.corePat), fmt: 'num' }], labels: 'all', source: 'Quarterly decks (normalised core PAT); Emkay 24-Jul-2026' },
    ] },
    { callout: `**Our read.** UTI is not short of distribution (${P.ufc} financial centres, ~${n0(P.mfdApprox)} distributors, ${P.districts} districts); it is short of flows into its active equity funds, which depend on fund performance. The pension and passive businesses grow with the market but earn little per rupee. We model MF average AUM of ₹${aaum.map(n0).join(' / ')} bn in FY27-29E (+${RB.aaumGrowthPct.join('% / +')}%), below the industry's ~15%, so the share loss continues but slows.` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the margin', kicker: 'Segment: fees and margins', title: 'Fee yield falls as passive grows; the VRS reset costs; margin ~43-45%',
  blocks: [
    { p: `The MF fee yield (MF fees ÷ average MF AUM, our arithmetic) was ${RB.baseFy26.yieldBps} bps in FY26 and ${Q1.mfYieldBps} bps in Q1FY27 (${Q1.mfYieldPrevBps} bps a year earlier): passive funds grew faster than active equity, and schemes move into lower expense-ratio slabs as they grow. The Apr-2026 expense-ratio rules were passed to distributors. On the consolidated revenue line the Q1 yield was ${Q1.consYieldBps} bps. **Costs.** Employee cost was ₹${n0(FY26.employee)} cr in FY26 (₹${n0(FY25.employee)} cr in FY25), incl. a ₹${FY26.familyPension} cr one-off family-pension revision; other expenses ₹${n0(FY26.otherExp)} cr. The voluntary retirement scheme in Q3FY26 cost ₹${n1(FY26.exceptional)} cr (exceptional) and cut the employee bill to ₹${n1(Q1.employee)} cr in Q1FY27 (₹${n1(Q1.employeePrev)} cr a year earlier). Guidance: employee cost ~₹130 cr a quarter consolidated; other expenses +8-10% (CFO, Q1FY27 call). EBITDA margin was ${n1(Q1.ebitda / Q1.services * 100)}% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Employee cost: lower after the VRS', unit: 'Employee cost, consolidated (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Employee cost', values: SQ.map(q => q.employee), fmt: 'n1' }], labels: 'all', source: 'Quarterly decks; Emkay 24-Jul-2026 (Q2FY26 includes the ₹25 cr family-pension charge)' },
      { type: 'column', title: 'Mutual-fund fees: flat for five quarters', unit: 'UTI MF management fees (₹ crore; Q2-Q3FY26 not split)', x: SQ.map(q => q.q), series: [{ name: 'MF fees', values: SQ.map(q => q.mfFees), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks p.13' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue and margin build (₹ crore unless stated)', head: ['', 'FY26', ...YRS], rows: [
      ['MF average AUM (₹ bn)', n0(RB.baseFy26.aaumBn), ...aaum.map(n0)],
      ['MF fee yield (bps)', n1(RB.baseFy26.yieldBps), ...yld.map(n1)],
      ['MF fees', n0(RB.baseFy26.mfFees), ...mfFees.map(n0)],
      ['UTI Pension Fund', n0(RB.baseFy26.pfl), ...RB.pfl.map(n0)],
      ['UTI International', n0(RB.baseFy26.intl), ...RB.intl.map(n0)],
      ['PMS, alternatives, eliminations', n0(RB.baseFy26.pms + RB.baseFy26.alt + RB.baseFy26.elim), ...YRS.map((_, i) => n0(RB.pms[i] + RB.alt[i] + RB.elim[i]))],
      ['Sale of services', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating profit after depreciation and lease interest (bps of MF AUM)', n1(fy26Op), ...opBps.map(n1)],
    ], source: `GAM estimates; FY26 from AR and Q4FY26 deck p.13. Q1FY27 annualised: ${n1(q1Op)} bps` } },
    { callout: `**The honest point.** UTI earns ~15 bps of operating profit on its MF AUM against ~26 at Nippon and more at HDFC AMC: a legacy cost base. The VRS helps, but growth in pension headcount and other expenses absorbs part of it, so we expect the margin to recover only to ~${n0(F.ebitdaMargin[2])}% by FY29E. Each 1 bp of MF yield on Sep-28E AUM is worth ~₹${n0(X.yieldCut / 2 * X.pem.base)} a share at our multiple.` },
  ],
};

module.exports = { franchise, fees };
