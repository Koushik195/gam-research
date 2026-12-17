// MAPMYINDIA report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and tailwind test,
// product lines, moat, latest quarter and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in MAPMYINDIA.ctx.js / MAPMYINDIA.mult.js. Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { F, A, MX, SG, n0, n1, n2, pc1, price, epsSep28, peMult, rating, ST, medTp, Q1, Y26, BUILD, fwdNow, peSepNow, Q, jm, ari, EPSX, CONS, buyBelow } = X;
const P2 = require('./MAPMYINDIA.part2'), P2b = require('./MAPMYINDIA.part2b'), P3 = require('./MAPMYINDIA.part3'), P3b = require('./MAPMYINDIA.part3b'), P4 = require('./MAPMYINDIA.part4');
const SQ = SG.quarterly, SA = SG.annual, s = key => MX.SENS.find(r => r.k.includes(key));
const flagged = [s('last 12 months'), s('13-Feb-2026')];

const cover = {
  headline: `India's own map, sold at half its old multiple after a lost year: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}; we start at ${rating}, with a loud caveat on the multiple`,
  lead: `C.E. Info Systems (MapmyIndia) owns a digital map of India built over 30 years and licenses it, with navigation software and tracking devices, to car makers, companies and government (FY26 revenue ₹${n0(Y26.revenueCr)} cr, company EBITDA margin ${n0(Y26.ebitdaMarginPct)}%, ₹${n0(Y26.cashCr.total)} cr of cash and investments, no debt). FY26 was a lost year: revenue +${n1(Y26.revenueGrowthPct)}%, EPS −9%, and the stock fell from ~₹1,800 to ₹${n2(price)}. Our rule values it on its own forward P/E since listing (median ${n1(MX.HB.med)}x) cut by the IT sector's de-rating (${pc1(MX.FW.pe)}): ${peMult}x, {{dcf.tp|inr}}, ${rating} ({{dcf.upside|chg}}). We publish that, but flag it: the stock's own multiple has fallen ${n0(Math.abs(MX.OWN_MOVE))}%, far more than the sector's, because growth broke. Windows after the break give ₹${n0(flagged[1].tp)}-${n0(flagged[0].tp)}, our DCF ₹${n0(X.mv('dcf').value)}, and the two brokers with dated methods use 22x and 34x. We think the truth is nearer those lower values.`,
  arguments: [
    { h: 'The business: a real asset, hard to copy, with two very different halves', p: `Map-led revenue (₹${n0(SA.mapLed[3])} cr in FY26: map licences, navigation, APIs) earns a ${n0(SA.mapEbitda[3] / SA.mapLed[3] * 100)}% EBITDA margin. IoT-led revenue (₹${n0(SA.iotLed[3])} cr: trackers, dash cameras and their software) earns ${n0(SA.iotEbitda[3] / SA.iotLed[3] * 100)}%. In FY26, ${n1(SA.vehiclesMn[3])} million new vehicles shipped with its software and ${n0(SA.customers[3])}+ customers paid for its platforms.` },
    { h: 'Growth: the map business has stopped growing; IoT hardware is doing the work', p: `Map-led revenue fell ${n1((1 - SA.mapLed[3] / SA.mapLed[2]) * 100)}% in FY26 and was flat in Q1FY27 (+${Q1.mapLedYoYPct}%); IoT-led grew ${Q1.iotLedYoYPct}% on hardware. Management blames deferred government orders and one car maker's 'time-shift', and points to a ₹${n0(Y26.orderBookCr)} cr open order book (+17%). The book converts over 3-4 years and has slipped before. We forecast revenue +${BUILD.map(r => n0(r.growth)).join('% / +')}% for FY27-29E, below every broker.` },
    { h: `Earnings: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])}, 14-25% below consensus`, p: `We hold the EBITDA margin near 36% (street 38-39%) because the low-margin half grows twice as fast. Consensus FY28E EPS is ₹${n2(CONS.eps.FY28E)}; ours is ₹${n2(F.eps[1])}. About ₹${n1(EPSX[4].oi)} of that is treasury income after tax: the map-and-IoT business itself earns ₹${n2(EPSX[4].core)} a share.` },
    { h: 'Valuation: the rule says BUY; the evidence after the break says much less', p: `At ₹${n2(price)} the stock trades at ${n1(fwdNow)}x our FY28E EPS (it was above 50x for most of its listed life). Rule-based target {{dcf.tp|inr}}. Last-12-month window: ₹${n0(flagged[0].tp)} (${X.pc1((flagged[0].tp / price - 1) * 100)}). Since the Q3FY26 result: ₹${n0(flagged[1].tp)} (${X.pc1((flagged[1].tp / price - 1) * 100)}, a HOLD). JM Financial: ₹${n0(jm.tp)}, Reduce. Street median of four: ₹${n0(medTp)}, but two of the four are from February.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the base is easy (Q2FY26 revenue ₹114 cr, map-led ₹63 cr). Map-led growth is the number to watch, not the total.',
    'H2FY27: whether the deferred government and defence orders are billed, and collected.',
    'The large car maker: restores full deployment, or more models move to another system.',
    'Year-end order-book disclosure (May-2027): new orders, and the fixed-price share.',
    `Capital return: ₹${n0(Q1.cashCr)} cr of cash and investments (Jun-26) against a 14% payout.`,
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsE = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], epsE = [...A.eps.slice(A.labels.indexOf('FY21')), ...F.eps];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: lumpy, and no higher in Q1FY27 than in Q4FY25`, unit: 'Revenue (₹ crore)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'EBITDA margin swings between the mid-20s and mid-40s with the mix', unit: 'EBITDA margin (%), Screener basis', x: Q.labels, series: [{ name: 'EBITDA margin', values: Q.opm, fmt: 'pct0' }], labels: 'all', min: 15, max: 50, source: 'Screener.in. Company basis: 40.2% in Q1FY27, 24.7% in Q2FY26.' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Map-led revenue has stalled; IoT-led is the growing part', unit: '₹ crore', x: SQ.q, series: [{ name: 'Map-led', values: SQ.mapLed, fmt: 'num' }, { name: 'IoT-led', values: SQ.iotLed, fmt: 'num' }], labels: 'all', source: 'Company presentations; JM Financial (5-Aug-2026) for the quarterly split' },
      { type: 'line', title: 'Two businesses: ~50% margin in maps, ~15% in IoT', unit: 'EBITDA margin (%), company basis', x: SQ.q, series: [{ name: 'Map-led', values: SQ.mapMarginPct, fmt: 'pct' }, { name: 'IoT-led', values: SQ.iotMarginPct, fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company presentations; JM Financial (5-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: `Open order book: ₹${n0(SA.openOrderBook[0])} cr to ₹${n0(SA.openOrderBook[3])} cr in three years; revenue did not keep up in FY26`, unit: '₹ crore', x: SA.y, series: [{ name: 'Open order book (year-end)', values: SA.openOrderBook.map(Math.round), fmt: 'num' }, { name: 'Revenue', values: SA.revenue.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company investor presentation, Q4FY26' },
      { type: 'column', title: `EPS: ₹${n2(epsE[0])} (FY21) to ₹${n2(F.eps[2])} (FY29E)`, unit: '₹ per share (reported)', x: yrsE, series: [{ name: 'EPS', values: epsE, fmt: 'n2' }], labels: 'all', source: 'Screener.in (FY21-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Jun-2022: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; rule-based ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS (actuals, then GAM FY27E and FY28E)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and our own cross-checks', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...ST.map(b => `${b.broker} (${X.sd(b.date)})`), 'GAM: last-12-month window', 'GAM: DCF', 'GAM (base, rule)'], series: [{ name: 'Target', values: [...ST.map(b => b.tp), flagged[0].tp, Math.round(X.mv('dcf').value), X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base, rule)', source: 'Broker notes to 30-Sep-2026 (Elara and Anand Rathi as reported on 18-Feb-2026); GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.products, P2b.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
