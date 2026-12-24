// Sammaan Capital report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise, spread and funding cost, asset quality and recoveries, funding, capital and the warrants,
// ROA tree, moat, Q1FY27 and the plan, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in SAMMAANCAP.ctx.js. As of 30-Sep-2026.
const X = require('./SAMMAANCAP.ctx');
const { F, V, SG, PJ, QK, Q1, n0, n1, pc, price, pbMult, bvSep28, HPB, HPB_IHC, PB5, fwdPbChart, fwdPbNow, trailPb, rating, ihcMult, tpIhc, ST, mv, recShare, patExRec, q1Rec, q1Core, ASOF_TXT } = X;
const P2 = require('./SAMMAANCAP.part2'), P3 = require('./SAMMAANCAP.part3'), P4 = require('./SAMMAANCAP.part4'), P5 = require('./SAMMAANCAP.part5'), P6 = require('./SAMMAANCAP.part6');

const cover = {
  headline: 'A clean slate with a strong new owner, but not yet a profitable lender: the price already pays for a plan that has to triple the old company\'s returns',
  lead: `Sammaan Capital, the former Indiabulls Housing Finance, wrote off its legacy developer book in two loss years (₹1,807 cr in FY25, ₹7,145 cr in FY26) and handed control to Abu Dhabi's IHC, which put in ₹5,653 cr at ₹139 a share and owes ₹3,197 cr more on warrants by Sep-2027. The ₹56,239 cr book is now 97% secured and net NPA is 0.15%. But the core lending spread does not yet cover the funding bill: in Q1FY27 interest income (₹1,078 cr) was below finance cost (₹1,335 cr), and ~₹680 cr of recoveries on the written-down pool made the ₹243 cr profit. We forecast PAT of ₹{{F.pat.0|num}} / ₹{{F.pat.1|num}} / ₹{{F.pat.2|num}} cr for FY27-29E (company: ₹1,400 / 3,200 / 4,500 cr) and ROE of {{F.roe.0|pct0}}-{{F.roe.2|pct0}}. On P/B, the way lenders are valued, **${pbMult}x Sep-28E book of ₹${n0(bvSep28)}** (its own forward median of ${n1(HPB.med)}x since 2021 × the housing-finance set's ${pc(PB5.f)} de-rating) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The stock re-rated on book after the IHC deal: the post-deal window would give ${ihcMult}x and ₹${n0(tpIhc)} (HOLD), still below the price. We would underwrite ₹75-90. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is done, and the new owner is real', p: `The ₹14,953 cr non-core pool went to an ARC or fair value in Mar-2026 (₹6,499 cr exceptional loss plus a ₹1,850 cr overlay); GNPA/NNPA were nil at Mar-2026. IHC holds 28.4%, rising to ~41-44% on its warrants; ratings went from AA to AA+ at CRISIL, CARE and ICRA in Apr-May 2026, and the stock cost of funds fell from 10.9% (Q2FY26) to 10.0% (Jun-2026).` },
    { h: 'But today\'s profit is recoveries, not lending', p: `Q1FY27 PBT of ₹${n0(Q1.pbt)} cr = ~₹${n0(q1Rec)} cr of recoveries (₹240 cr net write-back plus, by our split, ~₹440 cr of fair-value gains) and a core loss of ~₹${n0(-q1Core)} cr. In our forecast recoveries are ${n0(recShare[0])}% of FY27E and ${n0(recShare[1])}% of FY28E profit; without them FY27E would be a ₹${n0(-patExRec[0])} cr loss.` },
    { h: 'The plan needs everything to go right at once', p: `NIM 3.5% → 8.1%, ROA 1.8% → 4.4% and AUM ₹53,160 cr → ₹1.94 lakh cr by FY30, from a company whose AUM fell every year for seven years and which must grow branches 217 → ~800 and staff ~6,000 → 12,500 by FY28. We model a little over half of the AUM growth the plan has to FY29 and a cost of funds a year behind the company's path.` },
    { h: `Valuation: ${n1(trailPb)}x book for a 4-5% ROE`, p: `At ₹${n1(price)} the stock trades at ${n1(trailPb)}x Jun-26 book and ${n1(fwdPbNow)}x our FY28E book, above its ${n1(HPB.med)}x forward median since 2021 while housing-finance peers trade ~32% below theirs. Our cross-checks agree with the rule: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}; the price implies a ~{{dcf.impliedRoe|pct0}} ROE for ever. The one dated broker target (Ventura, Buy ₹377.7) is 2.8x the price.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Fees & other op. income (₹ cr)', 'feeIncome', 'num'], ['Recoveries / other income (₹ cr)', 'otherIncome', 'num'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'RED' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether H1 disbursals reach the ~₹10,000 cr promised, and how much of profit is again recoveries and fair-value gains.',
    'Conversion of IHC\'s Tranche I warrants (8.69 cr shares, ₹906 cr balance; due within 26 weeks of the open offer\'s 30-Apr-2026 close) and Tranche II (₹2,291 cr, by 30-Sep-2027).',
    'Ratings: the company targets domestic AAA in H2FY27-FY28; each notch is worth ~120-150bp of funding cost by management\'s estimate.',
    'Supreme Court proceedings on the Citizens Whistle Blower Forum appeal (allegations against the former promoters; CBI directed on 18-Aug-2026 to examine them).',
    'Branch roll-out (270 by Mar-2027, ~800 by Mar-2028) and the first full year of dividends under the 25-40% payout policy.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const aumX = ['Mar-24', 'Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26'], AQ = [SG.annual[0], SG.annual[1], ...SG.quarterly.slice(0, 4)];
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), mixK = ['housing', 'lap', 'cre', 'unsecured', 'las'], mixN = Object.fromEntries(SG.lines.map(l => [l.key, l.name]));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'The legacy book went from ₹38,807 cr to nil in two years', unit: 'AUM (₹ \'000 crore)', x: aumX, series: [{ name: 'Growth AUM', values: AQ.map(a => Math.round(a.growth / 100) / 10), fmt: 'n1' }, { name: 'Legacy AUM', values: AQ.map(a => Math.round(a.legacy / 100) / 10), fmt: 'n1' }], minLabel: 2, source: 'Earnings updates Q4FY25-Q4FY26' },
      { type: 'hbar', title: 'What is left: mostly home loans and LAP', unit: 'AUM, Jun-2026 (₹ crore)', x: mixK.map(k => mixN[k]), series: [{ name: 'AUM', values: mixK.map(k => QN[k]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings update p9' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27: recoveries made the profit', unit: 'Q1FY27 (₹ crore); recoveries = ₹240 cr net write-back + ~₹440 cr fair-value gains (our split)', x: ['Core business (PBT ex-recoveries)', 'Recoveries on the provided pool', 'Reported PBT'], series: [{ name: '₹ cr', values: [Math.round(q1Core), q1Rec, Math.round(Q1.pbt)], fmt: 'num' }], labels: 'all', highlight: 'Reported PBT', source: 'Q1FY27 earnings update p11; GAM Research' },
      { type: 'column', title: 'Our profit forecast vs the company\'s plan', unit: 'PAT (₹ crore)', x: ['FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GAM', values: F.pat.map(Math.round), fmt: 'num' }, { name: 'Company projection (May-2026)', values: PJ.pat.slice(0, 3), fmt: 'num' }], labels: 'all', source: 'Q4FY26 earnings update p17; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Funding cost: falling, but still ~10%', unit: 'Stock cost of funds (%): actual to Jun-26, then company targets', x: ['Q2FY26', 'Q4FY26', 'Q1FY27', 'Mar-27 (target)', 'FY28 (target)', 'FY29 (target)'], series: [{ name: 'Stock cost of funds', values: [10.9, 10.4, 10.0, 9.3, 8.9, 8.0], fmt: 'n1' }], labels: 'all', min: 6, max: 12, source: 'Q1FY27 earnings update p4-5; Q1FY27 call' },
      { type: 'line', title: 'ROE stays far below the cost of equity', unit: `ROE (%); red line = our ${n1(V.ke)}% cost of equity`, x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -40, max: 20, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(fwdPbNow)}x on 30-Sep, above the ${n1(HPB.med)}x median since 2021`, unit: `Price ÷ next full-year book per share (x); orange = our ${pbMult}x; median since the IHC deal ${n1(HPB_IHC.med)}x`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median since 2021: ${n1(HPB.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: `Screener.in prices; book value per share; GAM estimates FY27-28E; last point = ${ASOF_TXT} close` },
      { type: 'hbar', title: `Our ₹${V.tp} vs the only dated broker target`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM: post-IHC window (sensitivity)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), tpIhc, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Trendlyne (Ventura, 2-Sep-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
