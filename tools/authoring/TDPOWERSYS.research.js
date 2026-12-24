// TD Power Systems report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, demand segments, capacity, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in TDPOWERSYS.ctx.js / ctx2.js. Live tokens ({{...}}).
const X = require('./TDPOWERSYS.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNP, OWN12, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, minTp, maxTp, fwdNow, fwd27, trailPe, fwd, mv, Q1, byFY } = X;
const P2 = require('./TDPOWERSYS.part2'), P3 = require('./TDPOWERSYS.part3'), P4 = require('./TDPOWERSYS.part4'), P5 = require('./TDPOWERSYS.part5'), P6 = require('./TDPOWERSYS.part6');
const peMult = MULT.base;
const tp50 = X.tpAt(50);

const cover = {
  headline: 'TD Power Systems: a real US power boom, priced as if it never ends; we initiate at SELL',
  lead: `TD Power makes the generators that sit behind gas engines, gas and steam turbines and hydro turbines, and sells 84% abroad to the world's engine and turbine makers. US data-centre power has turned it into one of India's fastest-growing capital-goods companies: FY26 revenue ₹${n0(A.sales[b])} cr (+${Math.round(A.salesGrowth[b])}%), Q1FY27 +${Math.round(Q1.revenueGrowth)}%, orders +87%, FY27 guidance raised to ₹2,600 cr. The market has noticed: the stock is up ~145% in twelve months to ₹${n0(price)} (post-split) and trades at ${n1(fwd27)}x our FY27E and ${n1(fwdNow)}x FY28E EPS. Our EPS (₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E) is close to the street's; the gap is the multiple. The street uses **P/E** (MNCL 50x Mar-28E) or a DCF (Anand Rathi); median target ₹${n0(medTp)}. The house rule applies TD Power's own ${n1(OWN.med)}x forward-P/E median since Apr-2021, ${sector5.toFixed(1)}% for the capital-goods peers, to **Sep-28E EPS of ₹${n1(epsSep.base)}**: **${peMult}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): SELL.** Flag (regime break): the multiple tripled since 2021, so the window decides the number. Since Apr-2023 it gives ₹${n0(altTp.postBreak)}; the last twelve months, which accept the data-centre re-rating as permanent, give ₹${n0(altTp.last12)} (${Math.round((altTp.last12 / price - 1) * 100)}%). That is the value we would underwrite, and it is still a SELL. The DCF (₹${n0(Math.round(mv('dcf').value / 5) * 5)}) agrees. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The tailwind is real and it reaches TD Power', p: `Gas-engine and gas-turbine makers are capacity-short and "planning to double capacity by 2030"; TD Power has a capacity agreement with INNIO to 2030 and volume orders from a major US gas-turbine maker. Q1FY27 orders ₹${n0(Q1.orderInflow)} cr (+87%), 93% export; order book ₹${n0(Q1.orderBook)} cr.` },
    { h: 'But growth is capped by capacity and customers', p: `Capacity is ~₹3,200 cr for FY28; more needs a capex round not decided by 30-Sep, and >100 MW generators would ramp only from CY28. The top ten customers are 84% of revenue, and TD Power is a build-to-print supplier: "we are not going to make the same kind of money that the turbine guys make".` },
    { h: 'Cash lags profit', p: `FY22-26 profit ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr, cash from operations ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr. Receivables reached ₹${n0(Q1.receivables)} cr at Jun-2026, and the company is raising equity (₹75 cr from promoters at ₹600 in Sep-2026, a QIP of up to ₹600 cr approved).` },
    { h: 'Valuation: three windows, three SELLs', p: `Forward P/E medians: ${n1(OWN.med)}x since Apr-2021, ${n1(OWNP.med)}x since Apr-2023, ${n1(OWN12.med)}x in the last year; the stock is at ${n1(fwdNow)}x. Even the street's 50x on our Sep-28E EPS gives only ₹${n0(tp50)} (${Math.round((tp50 / price - 1) * 100)}%).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): run-rate against the ₹2,600 cr guidance, gross margin with copper, receivables.',
    'The capacity plan for FY29-30 (management: details at the Q2 call) and its capex.',
    'The promised large-generator (>100 MW) partnership announcement and business plan.',
    'Timing and price of the QIP of up to ₹600 cr approved at the 10-Sep-2026 EGM.',
    'US data-centre power ordering by the gas-engine and gas-turbine makers (their order books and capacity plans).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAO = SA.filter(a => a.orders);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +45% in FY26, +43% in FY27E on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order inflow doubled in two years', unit: '₹ crore', x: [...SAO.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Order inflow', values: [...SAO.map(a => Math.round(a.orders)), Math.round(Q1.orderInflow)], fmt: 'num' }, { name: 'Order book (end)', values: [...SAO.map(a => Math.round(a.orderBookEnd)), Math.round(Q1.orderBook)], fmt: 'num' }], labels: 'all', source: 'Anand Rathi (FY24-26, company data); Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27 orders: 93% export', unit: 'Order inflow (₹ crore)', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Exports incl. deemed', values: [257, 684], fmt: 'num' }, { name: 'Domestic', values: [135, 51], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.28' },
      { type: 'column', title: 'Order book at Jun-2026: 70% export', unit: '₹ crore', x: ['Exports', 'Domestic', 'Railways (India)', 'Turkey', 'Railways (export)', 'Spares'], series: [{ name: 'Order book', values: [Q1.bookExports, Q1.bookDomestic, Q1.bookRailDomestic, Q1.bookTurkey, Q1.bookRailExports, Q1.bookSpares].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.29' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 17-19%', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
      { type: 'column', title: 'Quarterly revenue: ₹640 cr in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWN12.med, text: `Last 12 months: ${n1(OWN12.med)}x`, color: '#5a7d9a' }], source: 'Screener.in prices (every fifth week); split-adjusted reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street`, unit: `₹ per share (post-split); CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)', 'GAM (last-12-month window)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp, altTp.last12], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes (Dec-2025 to Aug-2026), pre-split targets halved; median ₹${n0(medTp)}, range ₹${n0(minTp)}-${n0(maxTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.demand, P3.capacity, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
