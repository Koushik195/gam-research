// MCX report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in MCX.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MCX.ctx');
const { C, F, V, n0, n1, pc, Q1, price, mv, pem, HPE, HPE12, HPEpre, HPE23, peNow, peSep, rating, ST, medAll, minSt, sectorPe, drPe, WB, fwdPeChart, shortDate, YRS, SQ, SA, multForSell, epsCagr, VAR, VAR2, VAR3, UW, epsSep28, shortName, FM, ownCash0 } = X;
const P2 = require('./MCX.part2'), P3 = require('./MCX.part3'), P4 = require('./MCX.part4'), P4b = require('./MCX.part4b'), P5 = require('./MCX.part5'), P6 = require('./MCX.part6');
const P = C.profile, [w23, w24, l12] = UW, noMove = VAR[7], mkt = VAR2[0], s40 = VAR2[2], s45 = VAR2[4];

const cover = {
  headline: 'A near-monopoly at a cyclical peak: the rule says SELL, and so does every post-break window',
  lead: `MCX has over 99% of India's commodity futures turnover in bullion, base metals and energy, and since FY25 options have made it a different business: revenue ₹2,302 cr in FY26 (six times FY24), EBITDA margin 71%, ROE ${n0(X.A.roe[X.b])}%, no debt. On 30-Sep-2026 it traded at ${n1(peSep)}x Sep-28E EPS, near its five-year median on trailing P/E (${pc(drPe.MCX)}), while the capital-market peers (CDSL, CAMS, KFin) traded ${pc(sectorPe)} below theirs. The street values it on **P/E on FY28E (38-45x)**. The house rule takes MCX's own forward median since Apr-2021, with the FY24 trough excluded (${n1(FM.median)}x), times the peers' de-rating, and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, below all ${ST.length} brokers (median ₹${n0(medAll)}, lowest ₹${n0(minSt)}). **Flag: regime break.** The options boom is a break in the business; the post-break windows give ₹${n0(w23.tp)} (since Apr-2023) and ₹${n0(w24.tp)} (since Apr-2024), and **the value we would underwrite is ₹${n0(l12.tp)}** (last 12 months, ${l12.mult}x): all SELL. Only street multiples of 44-45x or today's ${mkt.mult}x give HOLD. DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A moat in liquidity', p: `Over 99% of futures turnover in its main contracts; gold and silver are 77% of futures turnover. ${P.members} members, ${P.tradedClientsFy26Lakh} lakh traded clients in FY26, a Core SGF of ₹${n0(P.coreSgfJun26)} cr. Rivals list the same contracts but have not drawn the liquidity.` },
    { h: 'Options changed the business', p: `Options premium ADT rose from ₹1,698 cr (FY24) to ₹${n0(Q1.optPremiumAdt)} cr (Q1FY27); options were ~75% of Q1FY27 transaction fees. Costs are largely fixed, so EBITDA margin went from 9% (FY24) to 71% (FY26).` },
    { h: 'FY26 was a peak year', p: `Futures ADT hit ₹90,200 cr in Q4FY26 on geopolitics and record bullion prices and fell to ₹${n0(Q1.futAdt)} cr in Q1FY27; profit fell 22% QoQ. We expect EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}} (FY27-29E), below the street (MOSL FY28E ₹73.5, HSIE ₹79.4).` },
    { h: 'Why the gap with the street', p: `Mostly the multiple. ${pem.base}x is below MCX's ${n1(FM.median)}x median because the peers trade ${pc(sectorPe)} below theirs. At the street's 40x the target is ₹${n0(s40.tp)} (still SELL); at 45x ₹${n0(s45.tp)} (HOLD). A HOLD needs ${n1(multForSell)}x Sep-28E EPS.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): futures and premium ADT after Q1\'s normalisation; employee and technology costs.',
    'SEBI\'s circular implementing wider FPI participation (board approval of 24-Sep-2026) and the first FPI volumes.',
    'Monthly turnover data: premium ADT against Q1FY27\'s ₹9,086 cr; bullion and crude prices and volatility.',
    'Effect of RBI\'s bank-guarantee rules (from July 2026) on members\' proprietary trading.',
    'Any SEBI action on retail options in commodities, and the Supreme Court petition on the 2020 negative-crude settlement.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue six-fold since FY24', unit: 'Revenue from operations (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a.rev), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company results; GAM estimates' },
      { type: 'column', title: 'Options premium turnover: 5x since FY24', unit: 'Average daily premium turnover (₹ crore)', x: [...SA.filter(a => a.optPremiumAdt).map(a => a.fy), 'Q1FY27'], series: [{ name: 'Premium ADT', values: [...SA.filter(a => a.optPremiumAdt).map(a => a.optPremiumAdt), Q1.optPremiumAdt], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.6' },
    ] },
    { pair: [
      { type: 'column', title: 'Q4FY26 was the spike; Q1FY27 normalised', unit: 'Net profit by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated)' },
      { type: 'column', title: 'Futures ADT by quarter', unit: 'Average daily futures turnover (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Futures ADT', values: SQ.map(q => q.futAdt), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021 (FY24 excluded), ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Peers de-rated; MCX did not', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['MCX', ...WB].map(shortName), series: [{ name: 'Move', values: ['MCX', ...WB].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'MCX', source: 'Screener.in; GAM Research (BSE excluded as distorted)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (May-Aug 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Since Apr-2023', 'GAM base', 'No sector move', 'Last 12 months (underwrite)', 'Street 40x', 'Street 45x', 'Market multiple'], series: [{ name: 'Target', values: [X.SC.bear.tp, w23.tp, V.tp, noMove.tp, l12.tp, s40.tp, s45.tp, mkt.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
