// Aditya Birla Sun Life AMC report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ABSLAMC.ctx.js
// (ctx1 / ctx2). Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ABSLAMC.ctx');
const { SYM, C, F, V, n0, n1, pc, price, mv, pem, HPE, HPEpre, HPE24, HPE12, peNow, rating, ST, medAll, sectorPe, drPe, AMC, CM, fwdPeChart, shortDate, YRS, SQ, SA, epsSep28, aaum, shortName, VAR, VAR2, VAR3 } = X;
const P2 = require('./ABSLAMC.part2'), P3 = require('./ABSLAMC.part3'), P4 = require('./ABSLAMC.part4'), P4b = require('./ABSLAMC.part4b'), P5 = require('./ABSLAMC.part5'), P6 = require('./ABSLAMC.part6');
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)
const P = C.profile, list = VAR[0], w23 = VAR[2], w24 = VAR[3], l12 = VAR[4], cmv = VAR[5], selfV = VAR[9], noMove = VAR.at(-1), core = VAR2[0], mkt = VAR2[1], mosl = VAR2[2], emk = VAR2[3];
const sh10 = name => S10.rows.find(r => r[0] === name).slice(1);

const cover = {
  headline: 'A share-losing fund house priced for a recovery: the rule says SELL',
  lead: `Aditya Birla Sun Life AMC runs India's sixth-largest mutual fund (QAAUM ₹${n0(P.qaaumBn)} bn, ${P.qaaumShare}% of the industry, down from ${P.qaaumShare23}% in Jun-2023), with ${P.foliosMn} mn folios, ~60% EBITDA margins, no debt and a 75% payout. Its fee yield has held at 43-45 bps, but its AUM has grown more slowly than the industry's for three years. The market has re-rated it anyway: on 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS, against a forward median of ${n1(HPE.med)}x since 11-Apr-2022 (six months after listing), and its trailing P/E was ${pc(drPe[SYM])} above its median over that window while the listed AMCs were ${pc(sectorPe)}. The street values it on **P/E on FY28E (20x reported, 42x core) or a DCF (~29x implied)**. The house rule takes its own forward median times the AMCs' move over the same window and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, below all ${ST.length} dated targets (median ₹${n0(medAll)}). **Flag:** a regime break; the post-break windows give the same answer (${w23.mult}-${l12.mult}x, ₹${n0(w23.tp)}-${n0(l12.tp)}), and only treating ABSL's own re-rating as permanent (₹${n0(selfV.tp)}) or today's multiple holding (₹${n0(mkt.tp)}) gives a HOLD. Core P/E gives ₹${n0(core.tp)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Still losing share', p: `QAAUM share ${sh10('Aditya Birla Sun Life').join('% → ')}% (Jun-23, Mar-26, Jun-26), the largest loss among the top ten after SBI's; MF QAAUM +${P.qaaumGrowth}% in the year to Jun-2026 against the industry's +${P.industryGrowth}%. SIP flows ₹${P.sipJunBn} bn a month in June, below March. The ₹${n0(P.mandateBn)} bn of ESIC and EPFO mandates swell total AUM but earn "very marginal" revenue.` },
    { h: 'Yield holds; costs rise', p: `Equity is ${P.eqMix}% of MF QAAUM; yield ${SA.map(a => a.yieldBps).slice(-4).join(' → ')} bps (FY23-26) and 43.3 bps in Q1FY27, which management says will hold. Employee cost +26% in Q1 on a new ESOP plan; EBITDA margin 55.6% from 59.5%. We model yields ${X.yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.` },
    { h: 'EPS growth of ~7% a year', p: `AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}} (FY28E grows slowly because Q1's ₹162 cr lifts FY27E treasury income). Treasury income is ~17-26% of profit before tax. Our FY28E EPS is ~${Math.round((1 - F.eps[1] / X.MO.FY28E.eps) * 100)}% below MOSL's, mostly on other income.` },
    { h: 'Why the gap with the street', p: `Mostly the multiple. ${pem.base}x is the own median lifted by the AMCs' ${pc(sectorPe)} move; the price pays ${n1(X.peSep)}x Sep-28E, near the last 12 months' ${n1(HPE12.med)}x and far above the ${n1(HPEpre.med)}x before Apr-2024: it prices a recovery in share. Emkay's ~29x on our EPS gives ₹${n0(emk.tp)}; MOSL's 42x on core EPS ₹${n0(mosl.tp)}. It stays a SELL while the price is above ~₹${n0(X.sellAbove)} on our target.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): AUM, yield after the April 2026 expense rules, employee cost against the "Q1 level" guidance, and treasury income.',
    'Monthly and quarterly AMFI data: whether ABSL\'s share of QAAUM (5.14% in Jun-2026) stops falling, and SIP flows and registrations.',
    'Alternates: PMS growth toward the ₹20,000 cr three-year aim, AIF credit funds, two more SIFs and the retail GIFT City funds.',
    'Any further SEBI action on expense ratios, distributor commissions or ETF expenses.',
    'Equity markets, which drive both AUM and treasury income.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average AUM: +70% in six years', unit: 'Annual average AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (21-Jul-2026) p.10; GAM estimates' },
      { type: 'line', title: 'Fee yield has held at 43-46 bps', unit: 'Revenue ÷ average AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...X.yld], fmt: 'n1' }], labels: 'all', min: 30, max: 50, source: 'AR, MOSL; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Market share: ABSL down, Nippon up', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['Nippon India', 'Kotak', 'Aditya Birla Sun Life', 'UTI', 'Axis'].map(n => ({ name: n, values: sh10(n), fmt: 'pct' })), labels: 'last', min: 3, max: 10, source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
      { type: 'column', title: 'Treasury income swings with markets', unit: 'Other income by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'MOSL 21-Jul-2026 p.3; Q1FY27 deck' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2022, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'ABSL re-rated more than any AMC peer', unit: 'Trailing P/E on 30-Sep-26 vs median since 11-Apr-22 (%)', x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aditya Birla Sun Life AMC', source: 'Screener.in; GAM Research (AMCs = base, HDFC AMC rebuilt; capital-market set = sensitivity)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL, Emkay and Centrum notes (Jan-Jul 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Capital-market set', 'No sector move', 'Core P/E', 'GAM base', 'Since listing', 'Since Apr-2024', 'MOSL earnings', 'Market multiple', 'Own re-rating', 'Emkay ~29x', 'MOSL 42x core'], series: [{ name: 'Target', values: [X.SC.bear.tp, cmv.tp, noMove.tp, core.tp, V.tp, list.tp, w24.tp, VAR3[0].tp, mkt.tp, selfV.tp, emk.tp, mosl.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
