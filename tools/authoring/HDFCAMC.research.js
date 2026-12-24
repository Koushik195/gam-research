// HDFC AMC report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in HDFCAMC.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HDFCAMC.ctx');
const { C, F, V, n0, n1, pc, pc1, Q1, price, mv, pem, HPE, HPE24, HPE12, peNow, peSep, rating, ST, medAll, sectorPe, drPe, AMC, CM, fwdPeChart, shortDate, YRS, SQ, SA, multForBuy, epsCagr, VAR, VAR2, VAR3, buyBelow, epsSep28, aaum, shortName } = X;
const P2 = require('./HDFCAMC.part2'), P3 = require('./HDFCAMC.part3'), P4 = require('./HDFCAMC.part4'), P4b = require('./HDFCAMC.part4b'), P5 = require('./HDFCAMC.part5'), P6 = require('./HDFCAMC.part6');
const P = C.profile, w24 = VAR[1], l12 = VAR[2], cmv = VAR[3], noMove = VAR.at(-1), core = VAR2[0], mkt = VAR2[1], idir = VAR2[2];
const rv = C.rivals.iciciPruAmc;

const cover = {
  headline: 'A first-class fund manager the market has cooled on; the rule says BUY, we would underwrite less',
  lead: `HDFC AMC runs one of India's largest mutual funds (₹${n0(P.closingAumBn / 100)} lakh crore, ${P.qaaumShare}% of industry AUM) with the richest mix in the industry (${P.eqMix}% equity-oriented vs ${P.eqMixIndustry}%), ~80% EBITDA margins, no debt and an ~80% payout. Fee yields are drifting down under SEBI's 2026 rules and market share is slipping at the margin, and since ICICI Prudential AMC listed in Dec-2025 the market has paid for it instead: on 30-Sep-2026 HDFC AMC traded at ${n1(peNow)}x FY28E EPS, ${pc(drPe.HDFCAMC)} against its five-year trailing median, while the listed AMCs traded ${pc(sectorPe)} above theirs. The street values it on **P/E on FY28E (36-37x reported EPS; 36-44x core)**. The house rule takes its own forward median since Apr-2021 (${n1(HPE.med)}x) times the AMCs' re-rating and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, above all ${ST.length} brokers (median ₹${n0(medAll)}). **Flag:** the AMC factor reflects peers re-rating from a 2022-23 trough, not HDFC AMC's own trend. The values we would underwrite are lower: ₹${n0(w24.tp)} on the re-rated window since Apr-2024 (${w24.mult}x, the street's 36x) and ₹${n0(l12.tp)} on the last 12 months; both are still BUY. Only the capital-market set or HDFC AMC's own de-rating gives HOLD (₹${n0(cmv.tp)}). DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The best mix in the industry', p: `${P.eqMix}% of QAAUM is equity-oriented (industry ${P.eqMixIndustry}%); ${P.individualShare}% comes from individuals (industry ${P.individualShareIndustry}%); ${P.uniqueInvestorsMn} mn unique investors, ${P.penetration}% of the industry's. Equity earns ~${Q1.eqYield} bps, debt ${Q1.debtYield}, liquid ${Q1.liquidYield}.` },
    { h: 'Fees drift down, costs drift up', p: `Revenue yield ${SA.map(a => a.yieldBps).slice(2).join(' → ')} bps (FY23-26); SEBI's BER rules from 1-Apr-2026 removed the 5 bps exit-load add-on and cut brokerage caps. Opex +${Math.round((Q1.employee + Q1.otherExp) / (Q1.employeePrev + Q1.otherExpPrev) * 100 - 100)}% in Q1FY27 (ESOP, CSR, technology). We model yields ${X.yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth normalises to ~11-12%', p: `AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E after +38% and +19% in FY25-26; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}} (MOSL's FY28E EPS is ~${Math.round((X.MO.FY28E.eps / F.eps[1] - 1) * 100)}% above ours).` },
    { h: 'Why the gap with the street', p: `Our EPS is lower than MOSL's; the difference is the multiple. ${pem.base}x is above the ${n1(HPE.med)}x own median because the AMC peers trade ${pc(sectorPe)} above theirs. At the street's 36x the target is ₹${n0(idir.tp)}; a BUY needs only ${n1(multForBuy)}x Sep-28E (price below ~₹${n0(buyBelow)} on our target).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter of weaker markets after Q1; treasury income and whether the 47 bps yield holds.',
    'Monthly AMFI data: HDFC AMC\'s share of equity flows and SIPs versus ICICI Prudential AMC, SBI and Nippon.',
    'Any further SEBI action on expense ratios, distributor commissions or exit loads (the exit-load cap was cut to 3% under the 2026 rules).',
    'Scaling of alternatives (₹148 bn incl. PMS and AIF commitments) and the first SIF strategy.',
    'Equity markets: ~66% of AUM is equity-oriented, so a 10% move in markets moves revenue by ~6-7% with a lag.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average AUM more than doubled since FY23', unit: 'Annual average AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (15-Jul-2026); GAM estimates' },
      { type: 'line', title: 'Fee yield drifts down ~1 bp a year', unit: 'Revenue ÷ average AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...X.yld], fmt: 'n1' }], labels: 'all', min: 40, max: 52, source: 'AR, MOSL; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Market share of QAAUM slipping, equity share holding', unit: '% of industry', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Total QAAUM', values: [11.5, 11.4, 11.2], fmt: 'pct' }, { name: 'Active equity', values: [12.8, 13.0, 12.8], fmt: 'pct' }], labels: 'all', min: 10, max: 14, source: 'Q1FY27 deck pp.10, 12 (AMFI)' },
      { type: 'column', title: 'Treasury income swings with markets', unit: 'Other income by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'MOSL 15-Jul-2026; Q1FY27 deck' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (bonus-adjusted); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'The other AMCs re-rated; HDFC AMC did not', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['HDFCAMC', ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: ['HDFCAMC', ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'HDFC AMC', source: 'Screener.in; GAM Research (AMCs = base; capital-market set = sensitivity)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Jan-Sep 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Capital-market set', 'Market multiple', 'Bear case', 'Last 12 months', 'No sector move', 'Street 36x', 'GAM base', 'Core P/E'], series: [{ name: 'Target', values: [cmv.tp, mkt.tp, X.SC.bear.tp, l12.tp, noMove.tp, idir.tp, V.tp, core.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
