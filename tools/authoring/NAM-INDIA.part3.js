// Nippon Life India AMC report, part 3: the two business chapters: the franchise (AUM, flows, investors, ETFs) and fees (yields,
// the 2026 rules, costs and the operating margin in bps).
const X = require('./NAM-INDIA.ctx');
const { C, n0, n1, Q1, FY26, SA, SQ, YRS, aaum, yld, opBps, AS } = X;
const P = C.profile, SEG = C.shares10;
const fy26Op = (FY26.revenue - FY26.fees - FY26.employee - FY26.otherExp - FY26.dep - FY26.finCost) / (FY26.aaumBn * 100) * 1e4;
const q1Op = Q1.coreOpProfit * 4 / (P.qaaumBn * 100) * 1e4;

const franchise = {
  id: 'franchise', nav: 'AUM and flows', kicker: 'Segment: the franchise', title: 'AUM: gaining share in equity, ETFs and the smaller cities',
  blocks: [
    { p: `Quarterly average AUM was ₹${n0(P.qaaumBn)} bn in Q1FY27, +23% in a year and +4% on Q4FY26 (deck p.10), with market share at ${P.qaaumShare}%, the highest since June 2019 (call) and the largest share gain in the industry over the year. Equity share rose to ${P.eqShare}% from ${P.eqSharePrev}%. ETF QAAUM was ₹${n0(P.etfQaaumBn)} bn (+40%), a ${P.etfShare}% share; gold and silver ETFs had ~₹827 bn of closing AUM, about 12% of MF QAAUM (call). Systematic flows (SIP and STP) were ₹${n1(P.sysQ1Bn)} bn in the quarter, an annualised book of ₹${P.sysAnnualBn} bn; SIP AUM was ₹${P.sipAumTrn} trillion. Unique investors rose 12.9% to ${P.uniqueInvestorsMn} mn (${P.investorShare}% of the industry's) and folios to ${P.foliosMn} mn. Digital channels brought ${P.digitalPct}% of new purchases and SIPs.` },
    { pair: [
      { type: 'column', title: 'QAAUM: +23% in a year', unit: 'Quarterly average AUM (₹ bn)', x: SQ.map(q => q.q), series: [{ name: 'QAAUM', values: SQ.map(q => q.qaaumBn), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.14; MOSL 22-Jul-2026' },
      { type: 'column', title: 'Unique investors: 24 mn, 39% of India\'s fund investors', unit: 'Unique investors (mn)', x: SQ.map(q => q.q), series: [{ name: 'Investors', values: SQ.map(q => q.uniqueInvestorsMn), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p.17; MOSL 22-Jul-2026' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Annual mix: ETFs and equity up, liquid and debt down', unit: '% of AAAUM (MOSL classification; others = ETFs, FoFs, arbitrage)', x: SA.map(a => a.fy), series: [{ name: 'Equity incl. hybrid', values: SA.map(a => a.eqPct), fmt: 'pct' }, { name: 'Debt', values: SA.map(a => a.debtPct), fmt: 'pct' }, { name: 'Liquid', values: SA.map(a => a.liquidPct), fmt: 'pct' }, { name: 'ETFs and others', values: SA.map(a => a.othersPct), fmt: 'pct', color: '#8a8f98' }], minLabel: 5, source: 'MOSL 22-Jul-2026 p.8' },
      { type: 'line', title: 'Market share gains across segments', unit: 'Share of industry MAAUM (%)', x: SEG.segHead.slice(1), series: SEG.segments.filter(s => s[0] !== 'Total').map(s => ({ name: s[0], values: s.slice(1), fmt: 'pct' })), labels: 'last', min: 5, max: 11, source: 'Analyst-day deck, 31-Aug-2026, p.6 (AMFI)' },
    ] },
    { callout: `**Our read.** Nippon is winning on breadth: the largest investor base, the ETF franchise, a 5-year SIP retention of ${P.sip5yr}% against ${P.sip5yrIndustry}% for the industry (deck) and ${P.b30Pct}% of AUM from beyond the top 30 cities. The risk is that a third of AUM is ETFs and an eighth is bullion, so flows and mix swing with gold and silver prices. We model average AUM of ₹${aaum.map(v => n0(v)).join(' / ')} bn in FY27-29E (+${AS.revenueBuild.aaumGrowthPct.join('% / +')}%), assuming share gains slow.` },
  ],
};

const fees = {
  id: 'fees', nav: 'Fees, costs and the 2026 rules', kicker: 'Segment: fees and margins', title: 'Yields fall 1-2 bps a year; the 2026 rules passed to distributors; costs guided up 18-20%',
  blocks: [
    { p: `Revenue yield fell from ${SA.find(a => a.fy === 'FY20').yieldBps} bps in FY20 to ${SA.find(a => a.fy === 'FY26').yieldBps} bps in FY26 (our arithmetic: revenue ÷ MOSL's average AUM), as schemes grew into lower expense-ratio slabs and ETFs took a larger share. Three changes took effect on 1-Apr-2026: the expense ratio became a base expense ratio (BER) with statutory levies on top, the extra 5 bps for schemes with exit loads was scrapped, and brokerage caps were cut. Management says it "mostly passed on everything to the distributors through the commission alignment and there is no impact per se on the financials" (CFO, Q1FY27 call): the quarterly yield held at ${Q1.yieldBps} bps (company basis: 38 bps on MF AUM, flat on the quarter). Guidance is a 1-2 bps fall a year in the blended yield as AUM grows.` },
    { pair: [
      { type: 'line', title: 'Quarterly yield: flat through the 2026 rule change', unit: 'Revenue ÷ QAAUM (bps)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.yieldBps), fmt: 'n1' }], labels: 'all', min: 36, max: 44, source: 'MOSL 22-Jul-2026; GAM arithmetic' },
      { type: 'line', title: 'Opex per rupee of AUM halved since FY20', unit: 'Operating expenses ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Opex', values: SA.map(a => a.opexBps), fmt: 'n1' }], labels: 'all', min: 10, max: 30, source: 'Screener expenses; MOSL AAAUM; GAM arithmetic' },
    ] },
    { p: `**Costs.** Opex was ₹${n0(FY26.employee + FY26.otherExp + FY26.fees)} cr in FY26: employees ₹${n0(FY26.employee)} cr incl. a ₹${n1(FY26.esop)} cr non-cash ESOP charge; other expenses ₹${n0(FY26.otherExp)} cr incl. technology ₹${n1(FY26.it)} cr, marketing ₹${n1(FY26.marketing)} cr and CSR ₹${n1(FY26.csr)} cr; fees and commission ₹${n1(FY26.fees)} cr (AR FY26 notes 18-22). In Q1FY27 opex rose ${Math.round((Q1.opex / Q1.opexPrev - 1) * 100)}% to ₹${n1(Q1.opex)} cr (${Q1.opexBps} bps of AUM). Guidance: costs excluding ESOP grow **~18-20% a year for six to eight quarters** (technology, brand, digital; the CFO corrected 15% to 18-20% on the call), ESOP ~₹60 cr in FY27 and falling. That is faster than our revenue growth, so we do not assume further margin expansion.` },
    { exhibit: { type: 'table', title: 'Our fee and margin build', head: ['', 'FY26', ...YRS], rows: [
      ['Average AUM (₹ bn)', n0(SA.at(-1).aaumBn), ...aaum.map(n0)],
      ['Fee yield (bps)', n1(SA.at(-1).yieldBps), ...yld.map(n1)],
      ['Revenue (₹ cr)', n0(SA.at(-1).rev), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', '66.3%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Operating margin after depreciation and lease interest (bps of AUM)', n1(fy26Op), ...opBps.map(n1)],
    ], source: `GAM estimates; FY26 from AR and MOSL. Q1FY27 annualised: ${n1(q1Op)} bps` } },
    { callout: '**The honest point.** Our operating margin drifts from ~26 to ~24 bps of AUM because the guided cost growth (18-20%) outruns revenue (~12%). If AUM keeps growing 20%+ as in FY24-26, margins hold and profit beats us; if yields fall faster (another SEBI round, more ETFs), it falls further. Each 1 bp of yield on Sep-28E AUM is worth ~₹' + n0(X.yieldCut / 2 * X.pem.base) + ' a share at our multiple.' },
  ],
};

module.exports = { franchise, fees };
