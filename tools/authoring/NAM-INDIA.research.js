// Nippon Life India AMC report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in NAM-INDIA.ctx.js
// (ctx1 / ctx2). Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NAM-INDIA.ctx');
const { SYM, C, F, V, n0, n1, pc, Q1, price, mv, pem, HPE, HPEpre, HPE24, peNow, peSep, rating, ST, medAll, sectorPe, drPe, AMC, CM, fwdPeChart, shortDate, YRS, SQ, SA, multForSell, epsCagr, VAR, VAR2, VAR3, epsSep28, aaum, shortName, coreMult } = X;
const P2 = require('./NAM-INDIA.part2'), P3 = require('./NAM-INDIA.part3'), P4 = require('./NAM-INDIA.part4'), P4b = require('./NAM-INDIA.part4b'), P5 = require('./NAM-INDIA.part5'), P6 = require('./NAM-INDIA.part6');
const P = C.profile, S10 = C.shares10, w23 = VAR[0], w24 = VAR[1], cmv = VAR[3], selfV = VAR[7], noMove = VAR.at(-1), core = VAR2[0], mkt = VAR2[1], idir = VAR2[2], mosl = VAR2[3];
const sh10 = name => S10.rows.find(r => r[0] === name).slice(1);

const cover = {
  headline: 'India\'s fastest-growing big fund house, priced for it: the rule says SELL',
  lead: `Nippon Life India AMC runs India's fourth-largest mutual fund (QAAUM ₹${n0(P.qaaumBn)} bn, ${P.qaaumShare}% of the industry, up from 7.28% in Jun-2023), the largest ETF book (${P.etfShare}% share) and the largest investor base (${P.uniqueInvestorsMn} mn, ${P.investorShare}% of India's fund investors), with ~66% EBITDA margins, no debt and a 90% payout. The market has paid for the share gains: on 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS, against a forward median of ${n1(HPE.med)}x since Apr-2021, and its trailing P/E was ${pc(drPe[SYM])} above its five-year median while the listed AMCs were ${pc(sectorPe)}. The street values it on **P/E on FY28E or Sep-28E (38-47x core EPS; ~41x reported)**. The house rule takes its own forward median times the AMCs' move and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, below all ${ST.length} brokers (median ₹${n0(medAll)}). **Flag:** a regime break; the post-break windows give the same answer (${w23.mult}-${w24.mult}x, ₹${n0(w23.tp)}-${n0(w24.tp)}), and only treating Nippon's own re-rating as permanent gives a ${selfV.rating} (₹${n0(selfV.tp)}). Core P/E gives ₹${n0(core.tp)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The share-gainer of the industry', p: `QAAUM share ${sh10('Nippon India').join('% → ')}% (Jun-23, Mar-26, Jun-26), the largest gain among the top ten; equity share ${P.eqSharePrev}% → ${P.eqShare}% in a year; gains in retail, HNI, corporate and B-30 money. QAAUM +23% against the industry's +${P.industryGrowth}%.` },
    { h: 'But a lower-fee mix, and costs guided up', p: `${P.etfMix}% of QAAUM is ETFs (~${Q1.etfYield} bps) and ~12% is gold and silver; equity is ${P.eqMix}% against ${P.eqMixIndustry}% for the industry. Yield ${SA.map(a => a.yieldBps).slice(3).join(' → ')} bps (FY23-26), guided to fall 1-2 bps a year; costs guided +18-20% for six to eight quarters. We model yields ${X.yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth normalises to ~11%', p: `AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E after +46% and +25% in FY25-26; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}} (FY28E dips because Q1's ₹170 cr lifts FY27E treasury income). Our FY28E EPS is ~${Math.round((1 - F.eps[1] / X.MO.FY28E.eps) * 100)}% below MOSL's, the most bullish full set we found.` },
    { h: 'Why the gap with the street', p: `Mostly the multiple. ${pem.base}x is the own median lifted by the AMCs' ${pc(sectorPe)} move; the street's 38-47x sits above even the re-rated median since Apr-2024 (${n1(HPE24.med)}x; ${n1(HPEpre.med)}x before Apr-2023): it prices share gains continuing. At ICICI Direct's 41x the target is ₹${n0(idir.tp)}; MOSL's 47x on core EPS gives ₹${n0(mosl.tp)}. It stays a SELL while the price is above ~₹${n0(X.sellAbove)} on our target.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): AUM growth, yield and opex against the 18-20% guidance; treasury income after a weaker quarter for markets.',
    'The SEBI show cause notice (pending since Aug-2024): a settlement order or a company disclosure of the outcome it promised "upon conclusion".',
    'Monthly AMFI data: whether the share gains continue in equity and ETFs, and what happens to gold and silver ETF flows if bullion prices turn.',
    'DWS taking 40% of the AIF subsidiary (approvals pending) and the first SIF strategies.',
    'Any further SEBI action on expense ratios, distributor commissions or ETF expenses.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average AUM more than doubled since FY23', unit: 'Annual average AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (22-Jul-2026) p.8; GAM estimates' },
      { type: 'line', title: 'Fee yield falls 1-3 bps a year', unit: 'Revenue ÷ average AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...X.yld], fmt: 'n1' }], labels: 'all', min: 30, max: 60, source: 'AR, MOSL; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Market share: Nippon up, SBI down', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['SBI', 'ICICI Prudential', 'HDFC', 'Nippon India'].map(n => ({ name: n, values: sh10(n), fmt: 'pct' })), labels: 'last', min: 5, max: 19, source: 'Analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
      { type: 'column', title: 'Treasury income swings with markets', unit: 'Other income by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'MOSL 22-Jul-2026; Q1FY27 deck' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Nippon re-rated far more than the AMCs', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Nippon Life India AMC', source: 'Screener.in; GAM Research (AMCs = base, HDFC AMC rebuilt; capital-market set = sensitivity)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings (Apr-Sep 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Capital-market set', 'No sector move', 'Core P/E', 'GAM base', 'Since Apr-2024', 'MOSL earnings', 'Market multiple', 'Own re-rating', 'Street 41x'], series: [{ name: 'Target', values: [X.SC.bear.tp, cmv.tp, noMove.tp, core.tp, V.tp, w24.tp, VAR3[0].tp, mkt.tp, selfV.tp, idir.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
