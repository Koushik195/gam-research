// CAMS report, part 3: the business chapters: the MF franchise (AUM serviced, volumes), fees and the price resets, and the
// non-MF businesses.
const X = require('./CAMS.ctx');
const { C, n0, n1, Q1, FY26, SA, SQ, YRS, aaum, yld, assetRev, nonAsset, nonMf, AS } = X;
const P = C.profile, f26 = SA.find(a => a.fy === 'FY26'), f25 = SA.find(a => a.fy === 'FY25');
const RB = AS.revenueBuild;

const franchise = {
  id: 'franchise', nav: 'MF franchise', kicker: 'Segment: mutual-fund services', title: 'Serviced AUM nearly trebled since FY20; equity, the higher-fee part, is now 56% of it',
  blocks: [
    { p: `Average AUM serviced by CAMS rose from ₹${SA[0].aaumTn.toFixed(1)} trillion in FY20 to ₹${f26.aaumTn} trillion in FY26 (+${Math.round((Math.pow(f26.aaumTn / SA[0].aaumTn, 1 / 6) - 1) * 100)}% a year), and equity AUM from ₹${SA[0].eqAaumTn.toFixed(1)} trillion to ₹${f26.eqAaumTn} trillion (MOSL). In Q1FY27 serviced QAAUM was ₹${P.qaaumTn} trillion (+${P.qaaumGrowth}%), equity ₹${P.eqQaaumTn} trillion (+${P.eqGrowth}%); management said July had "grazed close to ₹60 lakh crore" (call). CAMS's clients took ${P.eqNetSalesShare}% of the industry's equity net sales, and ${P.liveSipShare}% of live SIPs (${n1(P.liveSipMn)} mn, +${P.liveSipGrowth}%) run on its platform, so the flows that build next year's AUM favour it slightly more than today's share.` },
    { pair: [
      { type: 'column', title: 'Average AUM serviced: ₹18 tn to ₹53 tn in six years', unit: 'Annual average AUM (₹ trillion); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAUM', values: [...SA.map(a => a.aaumTn), ...aaum.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'MOSL (4-Aug-2026); GAM estimates' },
      { type: 'line', title: 'Equity share of serviced AUM keeps rising', unit: 'Equity ÷ total AAUM (%)', x: SA.map(a => a.fy), series: [{ name: 'Equity share', values: SA.map(a => Math.round(a.eqAaumTn / a.aaumTn * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 30, max: 60, source: 'MOSL (4-Aug-2026); GAM arithmetic' },
    ] },
    { callout: `**Our read.** Volumes are not the problem: CAMS services the large retail-equity fund houses, and SIPs (₹${n0(P.sipCollectionsCr)} cr collected in Q1FY27, +${P.sipGrowth}%) keep adding AUM even in flat markets. We model average AUM of ₹${aaum.map(n1).join(' / ')} trillion in FY27-29E (+${RB.aaumGrowthPct.join('% / +')}%), in line with the industry and a steady ~67% share.` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees and price resets', kicker: 'Segment: fees and margins', title: 'The fee per rupee fell 10% in FY26 on contract resets; from here we model a 2-3% drift a year',
  blocks: [
    { p: `Total revenue per rupee of serviced AUM fell from ${SA[0].totalYieldBps} bps in FY20 to ${f26.totalYieldBps} bps in FY26 (MOSL). Two forces: **telescopic slabs**, under which each fund house pays a lower rate on each additional rupee as it grows (management: 2.5-3% off the yield a year), and **contract renewals**, where the large fund houses negotiate. FY25-26 was a renewal round: the asset-based yield fell from ${f25.assetYieldBps.toFixed(2)} bps to ${f26.assetYieldBps.toFixed(2)} bps (−${Math.round((1 - f26.assetYieldBps / f25.assetYieldBps) * 100)}%), and revenue grew only ${FY26.revenueGrowth}% in FY26 on AUM up 19.5%. Management says those resets are now "in the base" and this year's renewals (a few mid-sized AMCs) are "very muted" (Q1FY27 call). Q1FY27's asset-based yield was ${Q1.yieldBps} bps, against ${Q1.yieldPrevQ} bps in Q4FY26 (Emkay).` },
    { pair: [
      { type: 'line', title: 'Quarterly asset-based yield has been flat since the resets', unit: 'Asset-based revenue ÷ QAAUM (bps)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.assetYieldBps), fmt: 'n2' }], labels: 'all', min: 1.9, max: 2.3, source: 'Emkay (5-Aug-2026) exhibit 1' },
      { type: 'line', title: 'Total revenue per rupee of AUM, FY20-26', unit: 'Revenue ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Yield', values: SA.map(a => a.totalYieldBps), fmt: 'n2' }], labels: 'all', min: 2.5, max: 4, source: 'MOSL (4-Aug-2026)' },
    ] },
    { p: `**Costs.** Total costs were ₹${n0(FY26.employee + FY26.otherExp)} cr in FY26 (employees ₹${n0(FY26.employee)} cr incl. ₹${n1(FY26.esop)} cr of share-based pay; other expenses ₹${n0(FY26.otherExp)} cr). Management guides total cost growth **under 10% a year** for the next two to three years, with employee cost up ~5% in FY27 on a 4-5% smaller headcount, and about **1 point of EBITDA margin a year** (possibly 1.5). Q1FY27 showed it: costs +${Math.round(((Q1.employee + Q1.otherExp) / (Q1.employeePrev + Q1.otherExpPrev) - 1) * 1000) / 10}% against revenue +${Q1.revenueGrowth}%, margin ${Q1.opEbitdaMargin}% from ${Q1.opEbitdaMarginPrev}% (salary increases moved from April to July flatter the quarter).` },
    { exhibit: { type: 'table', title: 'Our revenue and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM serviced (₹ trillion)', n1(RB.baseFy26.aaumTn), ...aaum.map(n1)],
      ['Asset-based yield (bps)', RB.baseFy26.yieldBps.toFixed(3), ...yld.map(v => v.toFixed(3))],
      ['MF asset-based revenue (₹ cr)', n0(RB.baseFy26.assetRev), ...assetRev.map(n0)],
      ['MF non-asset revenue (₹ cr)', n0(RB.baseFy26.nonAssetRev), ...nonAsset.map(n0)],
      ['Non-MF revenue (₹ cr)', n0(RB.baseFy26.nonMfRev), ...nonMf.map(n0)],
      ['Revenue (₹ cr)', n0(f26.rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', '45.1%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'GAM estimates; FY26 from AR FY26, MOSL and Emkay. Guidance: FY27 revenue ~+13%, EBITDA ~+16% (Q1FY27 call)' } },
    { callout: `**The honest point.** Our yield path (−${Math.round((1 - yld[0] / RB.baseFy26.yieldBps) * 1000) / 10}%, −2.6%, −2.7% a year) assumes no new renewal round before FY29. The FY25-26 round showed that large clients can take ~10% in one renewal; if another round comes before FY29, a 5% reset on the asset-based fee in FY28-29E would take ~₹${n1(X.yieldCut)} off Sep-28E EPS (~₹${n0(X.yieldCut * X.pem.base)} a share at our multiple).` },
  ],
};

const nonmf = {
  id: 'nonmf', nav: 'Non-MF businesses', kicker: 'Segment: beyond mutual funds', title: `Non-MF businesses: ${Math.round(f26.nonMfRev / f26.rev * 100)}% of revenue, growing ~20%, at a fraction of the MF margin`,
  blocks: [
    { p: `Non-MF revenue was ₹${n0(f26.nonMfRev)} cr in FY26 (+${Math.round((f26.nonMfRev / f25.nonMfRev - 1) * 100)}%) and ₹${n1(SQ.at(-1).nonMfRev)} cr in Q1FY27 (+${Q1.nonMfGrowth}%). The largest pieces are payments (CAMSPay, now an RBI-authorised payment aggregator), services to alternative funds (AIF and PMS administration; ${P.aifMandatesQ1} new mandates in Q1), KYC registration (CAMSKRA, hit by a ~29% industry price cut from 1-Apr-2026: KRA revenue −2.6% in Q1 even after the NSE KRA purchase) and the insurance repository. Smaller bets (account aggregator, pension record-keeping, Think360.ai, GIFT City) are not yet profitable. Non-MF EBITDA margin was ${Q1.nonMfMarginPct}% in Q1FY27; management guides 16-17% for FY27 and close to 20% later (call).` },
    { pair: [
      { type: 'column', title: 'Non-MF revenue by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Non-MF', values: SQ.map(q => q.nonMfRev), fmt: 'n1' }], labels: 'all', source: 'Emkay (5-Aug-2026) exhibit 1' },
      { type: 'hbar', title: 'Non-MF revenue by business, Q1FY27', unit: '% of group revenue', x: ['Payments (CAMSPay)', 'Alternatives (AIF/PMS)', 'KYC registration (KRA)', 'Other non-MF', 'Insurance repository', 'Think360.ai'], series: [{ name: 'Share', values: ['CAMSPay', 'AIF', 'KRA', 'Others', 'CAMSRep', 'Think360'].map(k => SQ.at(-1).nonMfMix[k]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck (revenue mix)' },
    ] },
    { callout: `**Our read.** Diversification is real but small: at a 16-17% margin, ₹${n0(nonMf[2])} cr of non-MF revenue in FY29E adds about ₹${n0(nonMf[2] * 0.165)} cr of EBITDA, ~${Math.round(nonMf[2] * 0.165 / X.F.ebitda[2] * 100)}% of the total. The stock is still priced on the MF franchise. We model non-MF growth of +${RB.nonMfGrowthPct.join('% / +')}%.` },
  ],
};

module.exports = { franchise, fees, nonmf };
