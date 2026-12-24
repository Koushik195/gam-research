// Star Health report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in STARHEALTH.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./STARHEALTH.ctx');
const { V, n0, n1, n2, pc, Q1, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, medPost, sectorPe, drPe, BASE, fwdPeChart, shortDate, shortName, epsSep28, VAR, VAR2, multForBuy, buyBelow, F } = X;
const P2 = require('./STARHEALTH.part2'), P3 = require('./STARHEALTH.part3'), P4 = require('./STARHEALTH.part4'), P4b = require('./STARHEALTH.part4b'), P5 = require('./STARHEALTH.part5'), P6 = require('./STARHEALTH.part6');
const p24 = VAR[2], l12 = VAR[3], mkt = VAR2[0], rep = VAR[0];
const RC = [['Bear case', X.SC.bear.tp], ['Market multiple (16x)', mkt.tp], ['Since Apr-2024 (flagged)', p24.tp], ['Last 12 months (flagged)', l12.tp], ['Street median', medAll], ['GAM base', V.tp], ['Reported Ind AS EPS', rep.tp], ['Bull case', X.SC.bull.tp]].sort((p, q) => p[1] - q[1]);

const cover = {
  headline: 'The retail health leader has fixed its underwriting; the market has not paid for it yet. BUY on the rule, with a regime-break flag',
  lead: `Star Health is India's largest standalone health insurer: 31% of retail health, 8.5 lakh agents, ₹18,606 cr of premium in FY26. After a loss on underwriting in FY25, the combined ratio fell to 98.9% in FY26 and ${Q1.combinedRatio}% in Q1FY27, and premium grew ${Q1.gwpGrowth}% in Q1 with the GST exemption. The company now reports on Ind AS: FY26 profit ₹911 cr (₹557 cr on IGAAP), ₹1,222 cr normalised. We forecast Ind AS EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E), in line with MOSL. The street values the stock on **P/E on FY28E Ind AS earnings** (MOSL 25x, Emkay ~22x). The house rule gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, a little above the street (median ₹${n0(medAll)}; ₹${n0(medPost)} after Q1). **Flag: regime break.** The stock has traded at 16-19x forward earnings since Apr-2025 (${n1(peSep)}x Sep-28E today); on that window the rule gives ₹${n0(p24.tp)}-${n0(l12.tp)} (HOLD). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Underwriting has turned', p: `Claims ratio 69.8% (FY25) → 68.2% (FY26) → ${Q1.lossRatio}% (Q1FY27) after repricing, tighter underwriting and fraud controls; underwriting result −₹151 cr → ₹198 cr → ₹${Q1.uw} cr in Q1 alone. We hold the claims ratio near Q1's level (combined ratio 98.1%): no further gains assumed.` },
    { h: 'Growth from its own channels', p: `GWP +${Q1.gwpGrowth}% and retail fresh +${Q1.retailFreshGrowth}% in Q1FY27; agents and the direct channel bring 90%+ of retail business. We forecast +17% / +15% / +14% (FY27-29E) as the GST boost fades.` },
    { h: 'Two sets of books, one swing factor', p: 'Ind AS lifts profit (deferred commissions) and adds equity-market noise: −₹558 cr of marks in Q4FY26, +₹296 cr in Q1FY27. We value on normalised Ind AS earnings (8% yield), which our FY28-29E forecasts are. Each point of yield is ~11% of FY28E profit, each point of claims ratio ~10%.' },
    { h: 'The multiple: own history vs the last 18 months', p: `${pem.base}x = own median ${n1(HPE.med)}x since Jul-2022 × the insurer set's ${pc(sectorPe)} (ICICI Lombard, GIC Re, SBI Life). The BUY needs ${n1(multForBuy)}x in a year; the market pays ${n1(peSep)}x. Trust (2024 data leak, an open IRDAI notice on claims) and a reported WestBridge exit are why we would underwrite less than the full multiple.` },
  ],
  keyRows: [['GWP, 1/n (₹ cr)', 'kpi.gwp', 'num'], ['Combined ratio', 'kpi.combinedRatio', 'pct'], ['Net profit, Ind AS (₹ cr)', 'kpi.pat', 'num'], ['EPS, Ind AS (₹)', 'kpi.eps', 'n2'], ['ROE, Ind AS', 'kpi.roe', 'pct'], ['Book value / share, Ind AS (₹)', 'kpi.bvps', 'n1']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the claims ratio in the seasonally worst quarter, and the equity marks.',
    'IRDAI: revised expenses-of-management rules; the outcome of the Dec-2024 show-cause notice on claims practices.',
    'WestBridge\'s ~40% stake: press reports of an exit process (Jul-2026); any block, sale of control or open offer.',
    'The GST base effect from Q3FY27, when growth comparisons get harder.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Premium growth picked up again', unit: 'GWP, 1/n basis (₹ crore); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GWP', values: [11463, 12952, 15254, 16716, 18606, ...F.gwp], fmt: 'num' }], labels: 'all', source: 'AR FY26 (FY22-23, IGAAP GWP); company decks; GAM estimates' },
      { type: 'line', title: 'Combined ratio back below 100%', unit: 'Ind AS combined ratio (%); FY27-29E GAM', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Combined ratio', values: [100.9, 98.9, Q1.combinedRatioPrev, Q1.combinedRatio, ...F.combinedRatio], fmt: 'pct' }], labels: 'all', min: 95, max: 102, lines: [{ v: 100, text: 'Break-even' }], source: 'Company decks; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Ind AS profit: reported swings with markets, normalised rises', unit: 'Net profit (₹ crore); FY27-29E GAM (8% yield after FY27)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [1103, 787, 911, ...F.pat], fmt: 'num' }, { name: 'Normalised', values: [1034, 840, 1222, Math.round(X.patNorm27), F.pat[1], F.pat[2]], fmt: 'num' }], labels: 'none', source: 'FY26 deck p.5; GAM estimates' },
      { type: 'column', title: 'Investments carry the profit', unit: 'Ind AS, ₹ crore', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Underwriting result', values: [-151, 198, Q1.uw], fmt: 'num' }, { name: 'Investment income', values: [1260, 1091, Q1.invInc], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.5, 7' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(HPE.med)}x median since Jul-2022, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year normalised Ind AS EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company Ind AS normalised profit; GAM estimates' },
      { type: 'hbar', title: 'Insurers de-rated over the same window', unit: 'Trailing P/E on 30-Sep-26 vs median since 1-Jul-2022 (%)', x: ['STARHEALTH', ...BASE].map(shortName), series: [{ name: 'Move', values: ['STARHEALTH', ...BASE].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Star Health', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries as cited in the valuation chapter' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: RC.map(r => r[0]), series: [{ name: 'Target', values: RC.map(r => r[1]), fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.underwriting, P3.growth, P3.invest, P4.moat, p.financials, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
