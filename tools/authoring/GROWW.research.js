// Groww report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in GROWW.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./GROWW.ctx');
const { F, V, n0, n1, n2, pc, pc1, Q1, P, price, pem, HPE, peNow, peSep, rating, ST, medAll, minSt, maxSt, sectorPe, drPe, BASE, fwdPeChart, shortDate, YRS, SQ, SA, epsSep28, shortName, VAR, VAR2, multForBuy, RB, FROM } = X;
const P2 = require('./GROWW.part2'), P3 = require('./GROWW.part3'), P4 = require('./GROWW.part4'), P4b = require('./GROWW.part4b'), P5 = require('./GROWW.part5'), P6 = require('./GROWW.part6');
const [list, jan, weekly, five] = VAR, noMove = VAR[11], angel = VAR[6], today = VAR2[0], moslE = VAR2[3];
const flips = [...VAR, ...VAR2].filter(v => v.rating !== rating);

const cover = {
  headline: 'India\'s largest broker, priced for it: HOLD until the price or the earnings move',
  lead: `Groww is India's largest broker by active clients (${P.nseShareJun26}% of NSE's in June 2026, about twice Zerodha or Angel One), with a fast-growing margin-trading (MTF) book (₹${n0(P.mtfBookQ1Cr)} cr at Jun-2026) and a young AMC, lending and wealth arm. Q1FY27 profit rose ${n0((Q1.pat / Q1.patPrev - 1) * 100)}% to ₹${n0(Q1.pat)} cr. The street values it on **P/E (30-38x FY28E / Sep-28E)**. Groww listed in Nov-2025, so our rule uses its own forward P/E on every daily close since 12-May-2026, six months after listing (${HPE.n} closes; only ${X.HPEW.n} weekly points), median ${n1(HPE.med)}x, times the broking-and-wealth peers' move over the same window (${pc1(sectorPe)}): **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}, target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${n2(price)}), ${rating}**. The street median is ₹${n0(medAll)} (${ST.length} targets, all buyers): its EPS is higher and so is its multiple. **The rating is close to BUY**: the windows since listing or since January give ₹${n0(list.tp)} (${list.rating}); a BUY needs ${n1(multForBuy)}x. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The largest and still gaining', p: `${P.transactingUsersMn} mn transacting users; ${n0(P.nseNetAddQ1K)}k net NSE active clients added in Q1FY27 while the industry lost ${n0(-P.industryNetQ1K)}k. Share of retail options premium ${P.fnoShareQ1Prev}% → ${P.fnoShareQ1}% and of stocks turnover ${P.stocksShareQ1Prev}% → ${P.stocksShareQ1}% in a year (Q1 letter).` },
    { h: 'More than a trading app', p: `MTF book ₹${n0(P.mtfBookQ1PrevCr)} cr → ₹${n0(P.mtfBookQ1Cr)} cr in a year at a fixed ${P.mtfYield}%; personal loans and LAS, an AMC (AUM ₹${n0(P.amcAumQ1Cr)} cr; State Street agreed to buy ~${P.ssgaStake}%) and Fisdom (wealth). Derivative broking was still ${n0(Q1.mix.eqDeriv + Q1.mix.commodity)}% of Q1FY27 total income.` },
    { h: 'Operating leverage is real', p: `Q1FY27 EBITDA margin ${n1(Q1.ebitdaMargin)}% (costs +${n0((Q1.costs / Q1.costsPrev - 1) * 100)}% YoY against revenue +${n0((Q1.revenue / Q1.revenuePrev - 1) * 100)}%). We forecast EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E, ${n0((1 - F.eps[1] / X.MO.FY28E.eps) * 100)}% under MOSL in FY28E, because we assume Q1's volatility does not last.` },
    { h: 'Why only HOLD', p: `At ₹${n2(price)} the stock trades at ${n1(peSep)}x our Sep-28E EPS, near the ${n1(HPE.p25)}-${n1(HPE.p75)}x band it has held since May; the peers de-rated over the same months. Upside needs earnings to beat again (MOSL's EPS at our multiple gives ₹${n0(moslE.tp)}) or the market to pay ${n1(multForBuy)}x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether trading held up after Q1\'s volatility, the MTF book against ₹600-700 cr a quarter of additions, and costs after the IPL quarter.',
    'End of the one-year lock-in on promoter and pre-IPO shares in November 2026: more supply from the venture funds, which sold ₹5,326 cr in May.',
    'SEBI on retail derivatives (expiry-day margins, weekly expiries): the CFO said in July "we are not hearing anything from SEBI perspective".',
    'New products: US stocks through GIFT City (licence received, in testing), bonds, MF Prime and the W wealth brand.',
    'State Street\'s investment in Groww AMC (up to ₹580 cr for ~23%) and the AMC\'s path to break-even.',
  ],
};

const MIX4 = [['Derivatives (equity + commodity)', ['eqDeriv', 'commodity']], ['Stocks', ['stocks']], ['MTF interest', ['mtf']], ['Float and loans', ['float', 'plLas']]];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: eleven times FY22 by FY26', unit: 'Revenue from operations (₹ crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => Math.round(a.rev)), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
      { type: 'stacked', title: 'Income by product: derivatives still half', unit: 'Total income by product (₹ crore, approx.)', x: SQ.map(q => q.q), series: MIX4.map(([nm, ks]) => ({ name: nm, values: SQ.map(q => Math.round(ks.reduce((s, k) => s + q[k], 0))), fmt: 'num' })), labels: 'none', source: 'Shareholders\' letters (income mix %) × total income (MOSL 15-Jul-2026 p.3); GAM calculation' },
    ] },
    { pair: [
      { type: 'column', title: 'MTF book: ₹1,036 cr to ₹3,775 cr in a year', unit: 'MTF book at quarter end (₹ crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'MTF book', values: [602, P.mtfBookQ1PrevCr, Math.round(P.mtfBookMar26Cr), P.mtfBookQ1Cr], fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 letter' },
      { type: 'column', title: 'Quarterly profit nearly doubled in a year', unit: 'Net profit by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ${n1(HPE.med)}x median since May, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), daily', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', maxTicks: 6, lines: [{ v: HPE.med, text: `Median since 12-May: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; FY26 actual, FY27-28E GAM' },
      { type: 'hbar', title: 'Peers de-rated since May-2026', unit: 'Trailing P/E on 30-Sep-26 vs median since 12-May-26 (%)', x: ['GROWW', ...BASE, 'MOTILALOFS'].map(shortName), series: [{ name: 'Move', values: ['GROWW', ...BASE, 'MOTILALOFS'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Groww', source: 'Screener.in; GAM Research (Motilal Oswal shown, excluded)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (Apr-Jul 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Angel One\'s move', 'Today\'s multiple', 'GAM base', 'No sector move', 'Since listing', 'MOSL\'s EPS', 'Bull case'], series: [{ name: 'Target', values: [X.SC.bear.tp, angel.tp, today.tp, V.tp, noMove.tp, list.tp, moslE.tp, X.SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, flips,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.broking, P3.books, P3.newbiz, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
