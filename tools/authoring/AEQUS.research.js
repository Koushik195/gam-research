// Aequs report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in AEQUS.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
const X = require('./AEQUS.ctx');
const { F, V, SA, SQ, n0, n1, price, mvM, EVW, secEv, evMULT, ALT, tpEv, ebitdaSep, rating, medTp, Q1, FY26, G, W, sa, sq, ISSUE, latest } = X;
const P2 = require('./AEQUS.part2'), P3 = require('./AEQUS.part3'), P4 = require('./AEQUS.part4'), P5 = require('./AEQUS.part5'), P6 = require('./AEQUS.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);
const fromIpo = (price / ISSUE - 1) * 100;
const f26 = sa('FY26');

const cover = {
  headline: 'Aequs: a genuine aerospace parts franchise, but the group still loses money and the stock has run ahead of what the house rule supports. SELL',
  lead: `Aequs makes precision parts and assemblies for Airbus, Boeing, Safran and Collins in a vertically integrated aerospace zone at Belagavi, and runs a young consumer-electronics, toys and cookware business. It listed on 10-Dec-2025 at ₹${ISSUE} and closed at ₹${n1(price)} on 30-Sep-2026 (+${n0(fromIpo)}%), an all-time high. FY26 revenue was ₹${n0(FY26.revenue)} cr (+${g(FY26.revenue, FY26.revenueFY25)}%); aerospace earned ₹${n0(f26.aeroE)} cr of segment EBITDA, the consumer segment lost ₹${n0(-f26.consE)} cr, and the group lost ₹${n0(-FY26.pat)} cr. Q1FY27 revenue grew ${g(Q1.revenue, Q1.revenueQ1FY26)}% and the loss was ₹${n0(-Q1.pat)} cr. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E and a first small profit in FY28E. JM Financial, the only broker we found that discloses a multiple, values the stock on EV/EBITDA. Our own forward EV/EBITDA since 1-Jan-2026 (${EVW.n} daily closes) has a median of ${n1(EVW.med)}x, and the defence/aerospace peers trade ${Math.abs(secEv).toFixed(1)}% below their medians over the same window: **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr less net debt = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, against a street median of ₹${n0(medTp)} (${latest.length} dated views, ₹210-444). The DCF is negative: free cash flow stays negative through FY29E. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Aerospace is the real business', p: `Aerospace revenue grew ${g(f26.aeroRev, sa('FY25').aeroRev)}% in FY26 to ₹${n0(f26.aeroRev)} cr and ${g(Q1.aeroRev, sq('Q1FY26').aeroRev)}% in Q1FY27, at a ${n1(Q1.aeroE / Q1.aeroRev * 100)}% segment margin. The order book was US$${Q1.orderBookUsd} mn at Jun-26, about 3x FY26 aerospace revenue, and approvals on ~5,740 parts are hard for rivals to replicate.` },
    { h: 'Consumer is the swing factor', p: `The consumer plants ran at ${Q1.consUtil}% utilisation in Q1FY27 and lost ₹${n0(-Q1.consE)} cr of EBITDA. Management guides consumer revenue +${G.consGrowth[0]}-${G.consGrowth[1]}% and EBITDA breakeven in ${G.consBreakevenQtr}; we assume a slower climb (breakeven in FY28E), which is why our FY27E EBITDA (₹{{F.ebitda.0|num}} cr) is below the ~₹${n0(FY26.opEbitda * 2)} cr guide.` },
    { h: 'Capital-hungry, and the promoter is paying in', p: `Capex of ₹${n0(G.capexFY27)} cr in FY27 and ~${G.nwcDays} days of working capital push net debt up (₹${n0(X.J.netDebt)} cr at Jun-26). On 25-Sep-2026 the board approved ₹${n0(W.amountCr)} cr of warrants to the promoter group at ₹${W.pricePerWarrant}; management has also spoken of a ~US$150 mn raise over its plan.` },
    { h: 'Valuation: the rule says less than today', p: `At ₹${n1(price)} the stock trades at ${n1(X.evSepNow)}x our Sep-28E EBITDA against an own median of ${n1(EVW.med)}x since January. The street's aerospace suppliers re-rated in the window and would give ~₹${n0(tpEv(ALT.aero))}; the company's working-capital plan ₹${n0(P5.tpOwc)}. No sensitivity row reaches the share price except JM's eight-name set (₹${n0(tpEv(ALT.jm))}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'EGM in October 2026 on the ₹650 cr promoter warrants; 50% of the money due on allotment.',
    'Q2FY27 results (due by mid-November 2026): consumer utilisation and losses against the Q4FY27 breakeven guide.',
    'Appointment of a full-time CFO (interim since end-June 2026).',
    'Approvals for merging three wholly owned subsidiaries into the parent, which may reduce tax leakage.',
    'New aerospace programme wins and order-book conversion; Hosur aero-engine plant progress.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY23', 'FY24', 'FY25', 'FY26'];
const QS = SQ.filter(q => q.aeroRev != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(sa('FY23').rev)} cr (FY23) to ₹${n0(f26.rev)} cr (FY26); {{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => Math.round(sa(y).rev)), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: losses until FY28E', unit: 'Net profit (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Net profit', values: [...X.A.pat.map(Math.round), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Segments by quarter: aerospace +${g(Q1.aeroRev, sq('Q1FY26').aeroRev)}% y/y in Q1FY27, consumer +${g(Q1.consRev, sq('Q1FY26').consRev)}%`, unit: 'Segment revenue (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Aerospace', values: QS.map(q => q.aeroRev), fmt: 'num' }, { name: 'Consumer', values: QS.map(q => q.consRev), fmt: 'num' }], labels: 'all', source: 'Company presentations Q3FY26-Q1FY27' },
      { type: 'column', title: 'Segment EBITDA: consumer losses absorb a large part of aerospace profit', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Aerospace', values: QS.map(q => q.aeroE), fmt: 'num' }, { name: 'Consumer', values: QS.map(q => q.consE), fmt: 'num' }], labels: 'all', source: 'As left' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA (ex other income): our forecasts', unit: '₹ crore', x: [...FYS, ...F.years], series: [{ name: 'EBITDA', values: [...X.A.ebitda.map(Math.round), ...F.ebitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Free cash flow negative through FY29E', unit: '₹ crore', x: [...FYS, ...F.years], series: [{ name: 'Cash from operations', values: [...X.A.cfo.map(Math.round), ...F.cfo.map(Math.round)], fmt: 'num' }, { name: 'Capex', values: [...X.A.capex.map(Math.round), ...F.capex.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(EVW.med)}x median since 1-Jan-2026; ${n1(X.evSepNow)}x Sep-28E today`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily closes; EBITDA FY27E-28E GAM; EV includes net debt' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => `${s.broker} (${s.date.slice(8, 10)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7) - 1]})`), 'GAM (base)'], series: [{ name: 'Value', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker targets as reported (latest dated view per broker on 30-Sep-2026); median ₹${n0(medTp)}; GAM Research. DCF negative, not shown` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
