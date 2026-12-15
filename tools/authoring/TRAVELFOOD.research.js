// Travel Food Services report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in TRAVELFOOD.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./TRAVELFOOD.ctx');
const { C, F, V, n0, n1, pc, Q1, FY26, price, mv, pem, HPE, peNow, peSep, rating, ST, sectorPe, drPe, RET, medAll, fwdPeChart, shortDate, YRS, build, SQ, multForBuy, multForSell, epsCagr, D, VAR, VAR2, VAR3, buyBelow, epsSep28 } = X;
const P2 = require('./TRAVELFOOD.part2'), P3 = require('./TRAVELFOOD.part3'), P4 = require('./TRAVELFOOD.part4'), P4b = require('./TRAVELFOOD.part4b'), P5 = require('./TRAVELFOOD.part5'), P6 = require('./TRAVELFOOD.part6');
const noMove = VAR.at(-1), kotak = VAR2.find(v => /Kotak/.test(v.name)), b40 = VAR2.find(v => /40x/.test(v.name)), qsr = VAR[2], keps = VAR3[0], loss = VAR3[1], five = VAR.find(v => /five-year/.test(v.name));

const cover = {
  headline: 'The airport\'s favourite caterer, priced about right',
  lead: `Travel Food Services runs food outlets and lounges at 21 Indian airports and is the market leader in both. The business is excellent (ROE ~35%, no debt, ₹970 cr of cash) and Q1FY27 revenue rose ${Q1.revenueGrowthPct}% on new contracts even with flat air traffic. The street values it on **P/E, 33-42x one- to two-year-forward EPS** and four of five brokers say Buy. Our problem is the history: TFS listed in July 2025, so we have **only 12 months of its own multiple** (median ${n1(HPE.med)}x forward EPS since Oct-2025), and consumer stocks are ${Math.abs(Math.round(sectorPe))}% below their medians of the same period. The house rule gives **${pem.base}x Sep-28E EPS of ₹${epsSep28.toFixed(2)} and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The cross-checks bracket it (EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}). The rating is sensitive: with no sector cut it is ₹${noMove.tp} (${noMove.rating}); at Kotak's 33x ₹${kotak.tp} (${kotak.rating}); on Kotak's lower earnings ₹${keps.tp} (${keps.rating}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A leader that keeps its contracts', p: `26% of airport QSR and 45% of lounges (CRISIL); 93.9% of expiring concessions renewed since 2009; system-wide sales +25% in FY26 to ₹${n0(FY26.systemSales)} cr, with ${FY26.netContractGainsPct} points from new contracts.` },
    { h: 'But the biggest airports are short-dated', p: 'Five airports made 86% of FY25 revenue with 3.5 years left on average. Delhi T3 has just moved from a 60% subsidiary to a 30% GMR venture; Chennai and Kolkata come up in 2027. We assume both are kept on tougher terms.' },
    { h: 'Profit grows slower than system sales', p: `More of the business sits in Adani and GMR ventures where TFS has 25-30%. EPS +{{F.epsGrowth.0|pct}} in FY27E, only +{{F.epsGrowth.1|pct}} in FY28E as T3 leaves the accounts; ~${Math.round(epsCagr)}% a year to FY29E.` },
    { h: 'A 14% float that has to grow', p: `Promoters SSP (50.01%) and the Kapur family trust (36.18%) must take the public to 25%; no pledges and no selling since the IPO. A BUY needs ~${n1(multForBuy)}x Sep-28E or a price below ~₹${n0(buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with Noida for three months and the last with Delhi T3 consolidated.',
    'Air traffic in H2FY27: management expects a strong rebound as long-haul routes return.',
    'Chennai (end-March 2027) and Kolkata (early FY28) renewals.',
    'The promoters\' route to 25% public holding: any offer for sale or block deal after the 18-month lock-in on their minimum stake (about January 2027).',
    'Navi Mumbai and Noida ramp-up; the new Delhi T3 venture opening.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'System-wide sales keep rising; Q1FY27 dipped on traffic', unit: 'System-wide sales incl. joint ventures (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'System-wide sales', values: SQ.map(q => q.systemSales), fmt: 'num' }], labels: 'all', source: 'Quarterly decks' },
      { type: 'column', title: 'Growth came from new contracts, not LFL', unit: 'System-wide, % year on year', x: SQ.slice(-5).map(q => q.q), series: [{ name: 'LFL', values: SQ.slice(-5).map(q => q.lfl), fmt: 'pct' }, { name: 'Net contract gains', values: SQ.slice(-5).map(q => q.ncg), fmt: 'pct' }], labels: 'all', source: 'Quarterly decks' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Delhi T3 leaves the accounts from October 2026', unit: 'Revenue (₹ crore); FY27E-29E GAM', x: ['FY26', ...YRS], series: [{ name: 'Everything except Delhi T3', values: [X.BL.base.exT3, ...build.map(r => r.exT3)].map(Math.round), fmt: 'num' }, { name: 'Delhi T3', values: [X.BL.base.t3, ...build.map(r => r.t3)].map(Math.round), fmt: 'num' }], minLabel: 100, source: 'AR FY26; GAM estimates' },
      { type: 'column', title: 'EPS grows ~13% a year, with a pause in FY28E', unit: 'EPS (₹)', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [27.58, 33.49, ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Oct-2025, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), since listing', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Consumer peers de-rated over the same 12 months', unit: `Trailing P/E on ${X.ASOF_TXT} vs median since 1-Oct-2025 (%)`, x: ['TRAVELFOOD', ...RET].map(X.shortName), series: [{ name: 'Move', values: ['TRAVELFOOD', ...RET].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Travel Food Services', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Jan-Aug 2026); HSBC and B&K from secondary sources' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Lose a 15% airport', 'Kotak\'s EPS', 'GAM base', 'QSR EV/EBITDA move', 'No sector cut', 'Kotak\'s 33x', 'Brokers\' 40x'], series: [{ name: 'Target', values: [X.SC.bear.tp, loss.tp, keps.tp, V.tp, qsr.tp, noMove.tp, kotak.tp, b40.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.concessions, P3.ventures, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
