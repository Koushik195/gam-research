// AFCONS report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in AFCONS.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./AFCONS.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWN26, MULT, altTp, epsSep, sectorW, rating, latest, medTp, fwdNow, sepNow, fwd, mv, Q1, FY26, nBuy, nHold, nSell, pc1, tpAt, DCFALT, byFY } = X;
const P2 = require('./AFCONS.part2'), P3 = require('./AFCONS.part3'), P4 = require('./AFCONS.part4'), P5 = require('./AFCONS.part5'), P6 = require('./AFCONS.part6');
const peMult = MULT.base, OB = C.orderBook.history;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);

const cover = {
  headline: 'A record order book, a year of broken promises on revenue and cash; cheap if the work finally starts',
  lead: `Afcons Infrastructure (Shapoorji Pallonji group) builds the difficult end of infrastructure: metro and rail tunnels, marine works, long bridges, dams. After winning ₹${n0(Q1.orderInflow)} cr of orders in Q1FY27 its order book is ₹${n0(Q1.orderBook)} cr, 3.6x revenue. But revenue has not grown since FY23, FY26 profit halved to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}) with a loss in Q4, Q1FY27 revenue fell 21%, operating cash has been negative for two years and net working capital has gone from 38 to 143 days. The stock has fallen from ₹545 to ₹${n0(price)}. Brokers stand ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell with a median target of ₹${n0(medTp)}; those that use **P/E** apply 25x FY28E. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The house rule applies **${peMult}x** (the ${n1(OWN.med)}x median of Afcons's one-year-forward P/E since Feb-2025, adjusted ${pc1(sectorW)} for the construction peers over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag this plainly: that multiple is an artefact of earnings halving after listing, and no investor or broker pays it. Using only evidence from after the break the target is ₹${n0(tpAt(25))}-${n0(altTp.r12)} (the street's 25x; the last 12 months), still a BUY. The DCF, at today's working-capital intensity, is ₹${n0(DCFALT.engine)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The order book is real and rare', p: `₹${n0(Q1.orderBook)} cr at Jun-2026 and over ₹45,000 cr by 10-Aug-2026, including Afcons's largest ever order (a railway in Croatia) and the Vadhvan port breakwater. Few Indian contractors can pre-qualify for this work. FY27 order target: ₹30,000 cr.` },
    { h: 'Turning it into revenue is the problem', p: `Revenue was ₹${n0(A.sales[A.labels.indexOf('FY23')])} cr in FY23 and ₹${n0(A.sales[b])} cr in FY26. Land, clearances, labour and client cash have each held work back. Management gives no FY27 guidance; we assume {{F.salesGrowth.0|chg}}, then {{F.salesGrowth.1|chg}} and {{F.salesGrowth.2|chg}}.` },
    { h: 'Cash and the balance sheet are the weak spot', p: `₹3,115 cr went into working capital in FY25-26; net debt rose from ₹1,465 cr to ₹${n0(FY26.balance.netDebt)} cr in FY26 and further in Q1FY27. ₹${n0(FY26.balance.contractAssets)} cr of contract assets and ₹${n0(FY26.arbitration.netReceivable)} cr of contested arbitration awards sit against net worth of ₹${n0(A.netWorth[b])} cr.` },
    { h: 'Valuation: BUY on every P/E view, by very different amounts', p: `At ₹${n0(price)} Afcons trades at ${n1(sepNow)}x our Sep-28E EPS. The rule's ${peMult}x gives {{dcf.tp|inr}}; the street's 25x gives ₹${n0(tpAt(25))}; the post-April-2026 median gives ₹${n0(altTp.w26)}. The DCF does not support today's price unless working capital falls. The call rests on earnings recovering to ₹${n1(F.eps[1])} in FY28E.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Operating margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): revenue against the ₹2,671 cr of Q1, net debt, and whether management gives guidance.',
    'H2FY27 execution: management says Q3 and Q4 return to earlier quarterly levels (above ₹3,000 cr).',
    'Collections: Jal Jeevan Mission dues in Uttar Pradesh (close to ₹400 cr), arbitration awards; net debt against the ₹2,700-2,800 cr Mar-2027 target.',
    'Orders: the remaining ₹14,000 cr or so of the ₹30,000 cr FY27 target; start of Vadhvan and Croatia.',
    'Mumbai-Ahmedabad high-speed rail tunnel: main tunnel boring drives.',
    'Promoter group: any change in the pledged holding or a stake sale.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Order book: ₹31,000 cr to ₹43,300 cr; most of the jump in one quarter', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Afcons investor presentations' },
      { type: 'column', title: 'Revenue: flat since FY23; we assume −3%, then +14% a year', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly net profit: a loss in Q4FY26, ₹30 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Afcons investor presentations' },
      { type: 'column', title: 'EPS: ₹13.2 in FY24-25, ₹6.8 in FY26; back to ₹13 only by FY29E', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net working capital: 38 days to 143 days', unit: 'Days of revenue (company)', x: SA.filter(a => a.nwcDays).map(a => 'Mar-' + a.fy.slice(2)), series: [{ name: 'NWC days', values: SA.filter(a => a.nwcDays).map(a => a.nwcDays), fmt: 'num' }], labels: 'all', source: 'Afcons investor presentations' },
      { type: 'column', title: 'Operating cash: negative in FY25 and FY26', unit: 'Cash from operations (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(byFY(2027).med)}x median on FY27E through FY26; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x), every weekly close', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.med, text: `Median since Feb-2025: ${n1(OWN.med)}x` }, { v: peMult, text: `Rule: ${peMult}x`, color: '#cf8f1f' }, { v: 25, text: 'Street: 25x', color: '#b4232a' }], source: 'Screener.in weekly prices from listing; FY26 EPS before the labour-code charge, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => s.broker), 'GAM: post-break range (low)', 'GAM (rule)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), tpAt(25), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (rule)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
