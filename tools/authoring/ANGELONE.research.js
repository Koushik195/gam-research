// Angel One report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ANGELONE.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ANGELONE.ctx');
const { F, V, n0, n1, n2, pc, Q1, P, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, minSt, maxSt, sectorPe, drPe, BASE, OUT, fwdPeChart, shortDate, YRS, SQ, SA, epsSep28, shortName, FM, VAR, VAR2, VAR3, UW, multForSell, RB } = X;
const P2 = require('./ANGELONE.part2'), P3 = require('./ANGELONE.part3'), P4 = require('./ANGELONE.part4'), P4b = require('./ANGELONE.part4b'), P5 = require('./ANGELONE.part5'), P6 = require('./ANGELONE.part6');
const [brk, l12] = UW, noMove = VAR[8], wealth = VAR[3], capm = VAR[5], mkt = VAR2[0], fnoCut = VAR3[2];
const flips = [...VAR, ...VAR2, ...VAR3].filter(v => v.rating !== rating);

const cover = {
  headline: 'A good franchise at a fair price: BUY, but the rating rests on the peer set and on orders recovering',
  lead: `Angel One is one of India's largest retail brokers: ${P.clientsAug26Mn} mn clients (August 2026), 20.2% of retail equity turnover and a client funding book of ₹${n0(P.fundBookAvgAug26)} cr. SEBI's F&O rules cut profit 22% in FY26; Q1FY27 doubled it year on year (₹${n0(Q1.pat)} cr), but daily orders then fell to ${P.adoAug26Mn} mn in August from ${P.adoQ1Mn} mn in Q1. The street values it on **P/E on FY28E (20-24x)**. Our rule takes Angel One's own forward P/E median since Apr-2021 (${n1(FM.median)}x) times the broking-and-wealth peers' re-rating (${pc(sectorPe)}) and gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, below the street median of ₹${n0(medAll)} (${ST.length} targets) because our EPS uses the July-August order data. **Flag: regime break.** The post-F&O-rules window gives ₹${n0(brk.tp)}; the last 12 months ₹${n0(l12.tp)}. **The rating is sensitive to the peer set:** wealth managers alone or no sector move give HOLD (₹${n0(noMove.tp)}); the capital-market set gives SELL (₹${n0(capm.tp)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Scale that keeps compounding', p: `${P.clientsMn} mn clients at Jun-2026 (37.4 mn at Mar-2026, 9.2 mn at Mar-2022) and ${P.dematShare}% of India's demat accounts; ${P.grossAcqQ1Mn} mn gross additions in Q1FY27 alone. Overall retail turnover share ${P.msOverall}% (F&O ${P.msFno}%, cash ${P.msCash}%).` },
    { h: 'Less dependent on F&O than it was', p: `Interest income was ${n0(Q1.interestIncome / Q1.revenue * 100)}% of Q1FY27 revenue (${n0(SA[2].interest / SA[2].rev * 100)}% in FY24); distribution, wealth (AUM ₹${n0(P.wealthAumCr)} cr) and the AMC add the rest. F&O broking was still ${n0(Q1.fnoBroking / Q1.revenue * 100)}% of revenue in Q1FY27, down from ${n0(SA[2].fnoBroking / SA[2].rev * 100)}% in FY24.` },
    { h: 'But orders slipped after Q1', p: `Average daily orders ${P.adoAug26Mn} mn in August (−11% MoM, −10% YoY) against ${P.adoQ1Mn} mn in Q1FY27. We cut broking to ~₹${n0(RB.broking[0])} cr in FY27E (+2%); EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} for FY27-28E, below MOSL's ₹14.9 / ₹17.6 written in July.` },
    { h: 'Why BUY at a modest multiple', p: `The stock trades at ${n1(peSep)}x Sep-28E EPS, under its own ${n1(FM.median)}x median, while listed wealth managers and IIFL Capital trade above theirs. A HOLD needs the market to pay under ${n1(X.multForBuy)}x and a SELL under ${n1(multForSell)}x; a 20% further F&O hit gives ₹${n0(fnoCut.tp)} (HOLD).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): orders after July-August\'s slump, funding-book interest, cost control after the IPL quarter.',
    'Monthly business updates (early each month): average daily orders against Q1FY27\'s 6.77 mn, the funding book against August\'s ₹7,421 cr.',
    'SEBI\'s review of the derivatives settlement price (consultation paper expected; reported 4-Sep-2026) and any further retail F&O measures.',
    'Effect of the RBI\'s bank-guarantee rules on market volumes (analysts said July "started on quite a weak note" on the Q1 call).',
    'Wealth and AMC: AUM growth and the AMC strategy, on which management expects "far greater visibility" over "the next 3 or 4 quarters".',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue stalled in FY26 after the F&O rules', unit: 'Revenue from operations (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a.rev), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Interest income: the cushion that kept growing', unit: 'Interest income (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Interest income', values: [...SA.map(a => Math.round(a.interest)), ...RB.interest], fmt: 'num' }], labels: 'all', source: 'MOSL 16-Jul-2026 p.9; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Orders peaked in Q4FY26 and fell in Q1FY27', unit: 'Orders per quarter (mn)', x: SQ.map(q => q.q), series: [{ name: 'Orders', values: SQ.map(q => q.orders), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.33' },
      { type: 'column', title: 'Quarterly profit: doubled YoY in Q1, down 28% QoQ', unit: 'Net profit by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Broking and wealth peers re-rated', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['ANGELONE', ...BASE, ...OUT.filter(s => s !== 'GROWW')].map(shortName), series: [{ name: 'Move', values: ['ANGELONE', ...BASE, ...OUT.filter(s => s !== 'GROWW')].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Angel One', source: 'Screener.in; GAM Research (Motilal Oswal, Choice, 5paisa excluded as distorted)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Apr-Jul 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Capital-market set', 'F&O 20% lower', 'Market multiple', 'No sector move', 'GAM base', 'Since Dec-2024', 'Bull case'], series: [{ name: 'Target', values: [X.SC.bear.tp, capm.tp, fnoCut.tp, mkt.tp, noMove.tp, V.tp, brk.tp, X.SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, flips,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.broking, P3.funding, P3.newbiz, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
