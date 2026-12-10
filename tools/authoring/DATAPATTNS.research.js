// Data Patterns report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, orders & programmes, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in DATAPATTNS.ctx.js / ctx2.js. Forecast and valuation figures are live tokens.
const X = require('./DATAPATTNS.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwd, mv, stMult, stEps28, trailPe, FROM } = X;
const P2 = require('./DATAPATTNS.part2'), P3 = require('./DATAPATTNS.part3'), P4 = require('./DATAPATTNS.part4'), P5 = require('./DATAPATTNS.part5'), P6 = require('./DATAPATTNS.part6');
const peMult = MULT.base, Q1 = C.q1fy27, F26 = C.fy26;

const cover = {
  headline: 'A rare private defence-electronics designer with 40% margins, priced for earnings the order book does not yet support',
  lead: `Data Patterns designs and builds radars, electronic-warfare systems, avionics and BrahMos fire-control electronics, mostly for DRDO, the MoD and the defence PSUs. FY26 revenue rose 31% to ₹${n0(A.sales[b])} cr at a ${n1(A.ebitdaMargin[b])}% EBITDA margin, but Q1FY27 revenue was only ₹${n0(Q1.revenue)} cr (+17%), profit fell 14%, the firm order book (₹${n0(Q1.orderBookEnd)} cr) is barely one year of revenue and ₹${n0(Q1.negotiated)} cr of negotiated orders were still unsigned in July. The street values it on **P/E (45-65x FY28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ~${Math.round((1 - F.eps[1] / stEps28) * 100)}% below the street's FY28E, because we take revenue growth at the bottom of the 20-25% guidance and a 37% margin. Applying **${peMult}x** (its ${n1(OWN.med)}x forward-P/E median since Apr-2022, raised ${pc(sector)} for the defence sector's premium over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated in 2023; on the post-2023 window the same method gives ₹${n0(altTp.postBreak)}. Cross-checks: EV/EBITDA ₹${n0(Math.round(mv('ev').value / 5) * 5)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Real engineering, real margins', p: `One of very few Indian private firms that designs complete radars and EW systems in-house, from boards and firmware to antennas, cooling and software (~1,100 engineers). That shows in a ${n1(A.ebitdaMargin[b])}% EBITDA margin, a 63% gross margin and qualified positions on BrahMos, LCA and DRDO radar programmes. Debt-free, ₹${n0(F26.cashDepositsInvestments)} cr of cash and investments.` },
    { h: 'But the order book is thin and lumpy', p: `Firm orders were ₹${n0(Q1.orderBookEnd)} cr at Jun-2026 (~1.0x FY26 revenue), 37% of it long-dated maintenance and services. Growth needs the ₹${n0(Q1.negotiated)} cr negotiated (one programme has slipped 1.5 years) plus ~₹2,000 cr of new FY27 orders. Quarterly revenue swings 3x; Q4 was 55% of FY25 and 37% of FY26 revenue.` },
    { h: 'Cash lags profit; margins are drifting down', p: `Operating cash was ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; receivables are ~290 days. Development cost is partly capitalised. Management cut its FY27 margin range from 38-40% to 35-40% as it hires ahead of orders; we model {{F.ebitdaMargin.0|pct}}, below the street's ~40%.` },
    { h: 'Valuation: ~66x our FY28E EPS', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Its forward P/E has been ~50x since 2023 (${n1(OWN.med)}x median since Apr-2022); on the house rule we get ${peMult}x and {{dcf.tp|inr}}. Even the street's median ${stMult}x on its own higher FY28E EPS gives ~₹${n0(Math.round(stMult * stEps28 / 5) * 5)}. The upside case needs the jammer-pod, seeker and air-defence-radar production orders that are not yet signed.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    `Conversion of the ₹${n0(Q1.negotiated)} cr of negotiated orders (management: "in the next few months", after a further two-month extension) and the ~₹2,000 cr FY27 inflow target.`,
    'Q2FY27 results (due by mid-November 2026): whether the inspection-delayed Q1 revenue is recovered and the margin returns toward 35-40%.',
    'Su-30 jammer-pod flight trials (expected to start before December 2026) and a BrahMos seeker production order (expected in FY27).',
    'Counter-drone radar and ELINT orders (MoD trials of 10-20 systems per vendor) and first multi-million-dollar export orders from European/US OEMs.',
    'Capex of ₹150-200 cr over two years and the integration of ST Advanced Composites (₹10 cr acquisition).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fy = SA.filter(a => a.orderBookEnd);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue ~30% a year to FY26; we forecast ~21% for FY27-29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'The firm order book is about one year of revenue', unit: 'Order book at period end (₹ crore)', x: [...fy.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...fy.map(a => a.orderBookEnd), Q1.orderBookEnd], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (30-Jul-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin ~40% for six years; we expect a little less', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly revenue swings 3x within a year', unit: 'Revenue by quarter (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash from operations far below profit', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit', values: A.pat.slice(-6), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-6), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'Order inflow tripled in FY26 but fell 36% in Q1FY27', unit: 'Orders won (₹ crore)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Orders', values: [F26.ordersWonFy25, F26.ordersWon, Q1.ordersQ1fy26, Q1.orders], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2022`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= '2022-01-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= '2022-01-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2022: ${n1(OWN.med)}x` }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker.replace(/ \(.*\)/, '').replace(' Institutional Equities', '')), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.programmes, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
