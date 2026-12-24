// Inox Wind report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders &
// execution, O&M, group dealings, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in INOXWIND.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./INOXWIND.ctx');
const { F, V, A, n0, n1, n2, b, SA, SQ, QL, price, OWN, MULT, altTp, epsSep, sectorS, PX25, NPRE, rating, latest, medTp, stMult, fwdNow, trailPe, fwd, mv, Q1, FY26, drS } = X;
const P2 = require('./INOXWIND.part2'), P3 = require('./INOXWIND.part3'), P4 = require('./INOXWIND.part4'), P5 = require('./INOXWIND.part5'), P6 = require('./INOXWIND.part6');
const peMult = MULT.base, dcfV = Math.round(mv('dcf').value);

const cover = {
  headline: `Inox Wind: our valuation rule says ${rating}, but little else we look at supports a target this high`,
  lead: `Inox Wind is India's second listed wind-turbine maker, after Suzlon. It lost money for seven years to FY24 and has since earned profits for two. FY26 revenue was ₹${n0(FY26.revenue)} cr (+24%) at a 20.3% EBITDA margin, but customers owe it almost a full year of sales and operations used ₹598 cr of cash. Q1FY27 revenue fell 1% in a year management guides to grow 75%. Brokers value the stock on **P/E (19-20x FY28E)**, with a median target of ₹${n0(medTp)}. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, well below the street. Our house method takes the stock's own ${n1(OWN.med)}x median forward P/E since April 2025, when its first full year of profit was complete, and adjusts it for the sector's ${Math.abs(sectorS).toFixed(1)}% fall. That gives **${peMult}x** Sep-28E EPS of ₹${n2(epsSep.base)}, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** **Treat this target with great caution.** The median is high because it divides 2025 share prices of ₹${n0(PX25.min)}-${n0(PX25.max)} by our own FY27E EPS. Brokers have cut their forecasts since then, and ours are lower still. The history is also short: 18 months, ${OWN.n} readings. At the brokers' ${stMult}x our own EPS gives ₹${n0(altTp.street)}, below today's price. The multiple the market has paid since the February 2026 guidance reset gives ₹${n0(altTp.post)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Demand is strong and the order book is large', p: `India added a record 6 GW of wind in FY26 and needs wind for evening power. Inox Wind had a ${(Q1.orderBookMw / 1000).toFixed(1)} GW order book in July 2026. About 1 GW of that is a non-binding part of an agreement with its own group company, so the firm book is nearer 3.4 GW.` },
    { h: 'Delivery keeps falling short', p: `FY26 missed a target set only weeks before year end. Q1FY27 was flat. Meeting the FY27 guide would need about ₹7,100 cr of income in nine months, against ₹4,569 cr in all of FY26. We model +${Math.round(F.salesGrowth[0])}%, not +75%. The company no longer discloses the megawatts it executes.` },
    { h: 'Profit is not turning into cash', p: `Receivables are ₹${n0(FY26.receivables)} cr (353 days). Bills over a year old tripled to ₹${n0(FY26.receivablesOver1yr)} cr. Capex was ₹649 cr in the audited group cash flow statement. We see net debt rising from ₹${n0(A.netDebt[b])} cr to ~₹${n0(-F.treasury[1])} cr by Mar-2028.` },
    { h: 'The valuation answer depends on the method', p: `At ₹${n2(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Our rule gives ₹${n0(V.tp)}; the last 12 months' multiple ₹${n0(altTp.r12)}; the brokers' multiple ₹${n0(altTp.street)}; a cash-flow valuation about ₹${dcfV}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit to owners (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'RED' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management expects 70-75% of the year\'s revenue in the second half, so Q2 must already show a clear step up.',
    'Receivable days (353 at Mar-2026): management promises a fall from Q2-Q3FY27 as plain turbine supply grows.',
    'Wind World India (4.5 GW of service contracts): completion and first consolidation, expected in Q2FY27.',
    'Commercial launch of the 4.X MW turbine, guided for calendar 2026.',
    'Listing of the projects arm, Inox Renewable Solutions, after its August 2026 demerger record date.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FW = fwd.filter(x => x[0] >= '2023-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a sharp recovery; we forecast slower growth than the guide', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Revenue', values: [...SA.map(a => a.rev), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Quarterly revenue fell 1% in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 16-19% in the last two quarters', unit: 'EBITDA margin (%, before other income)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 28, source: 'Screener.in' },
      { type: 'column', title: 'Receivables grew far faster than sales', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Revenue', values: SA.map(a => a.rev), fmt: 'num' }, { name: 'Receivables (year end)', values: SA.map(a => a.receivables), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA is positive; operating cash flow mostly is not', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'EBITDA', values: SA.map(a => a.ebitda), fmt: 'num' }, { name: 'Cash from operations', values: SA.map(a => a.cfo), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'EPS fell in FY26 and recovers slowly', unit: 'EPS to owners (₹); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [...SA.map(a => a.eps), ...F.eps].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; FY26 on 172.82 cr shares; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x now, against a ${n1(OWN.med)}x median since Apr-2025`, unit: 'Price ÷ next full-year EPS (x)', x: FW.map(x => x[0]), series: [{ name: 'Forward P/E', values: FW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: peMult, text: `Our rule: ${peMult}x`, color: '#cf8f1f' }, { v: stMult, text: `Brokers: ${stMult}x` }], source: 'Screener.in prices (every fifth week) and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} is well above every broker target', unit: `₹ per share; price ₹${n2(price)}`, x: [...latest.map(s => s.broker), 'GAM (rule)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (rule)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.oms, P3.group, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
