// Hitachi Energy India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind,
// orders & HVDC, revenue lines, moat, Q1FY27, earnings quality & the parent, ownership, governance, forecasts, street, valuation,
// verdict, glossary, notes). Shared inputs in POWERINDIA.ctx.js / ctx2.js; forecast and valuation figures are live tokens.
const X = require('./POWERINDIA.ctx');
const { C, F, V, A, n0, n1, pc1, SA, SQ, QL, b, price, OWN, OWN21, MULT, altTp, epsSep, sectorB, rating, ST, medTp, fwdNow, fwd, mv, Q1, FY26, nBuy, nHold, streetEps } = X;
const P2 = require('./POWERINDIA.part2'), P3 = require('./POWERINDIA.part3'), P4 = require('./POWERINDIA.part4'), P5 = require('./POWERINDIA.part5'), P6 = require('./POWERINDIA.part6');
const peMult = MULT.base;
const latest = ST.filter(s => s.tp).sort((a, c) => c.tp - a.tp);
const OBY = SA.filter(a => a.orderBookEnd), OBX = [...OBY.map(a => 'Mar-' + a.fy.slice(2)), 'Jun-26'], OBV = [...OBY.map(a => a.orderBookEnd), Q1.orderBook];

const cover = {
  headline: 'A real grid boom, a real margin reset, and a price that has already banked both',
  lead: `Hitachi Energy India makes HVDC systems, transformers, switchgear and grid controls under its Swiss-Japanese parent's technology. The grid cycle transformed it: revenue rose 82% in three years to ₹${n0(A.sales[b])} cr in FY26, EBITDA margin went from 5.6% to ${n1(A.ebitdaMargin[b])}%, EPS from ₹22 to ₹${n1(A.eps[b])}, and two 6 GW HVDC links lifted the order backlog to ₹${n0(Q1.orderBook)} cr (30-Jun-2026, ~4x revenue). None of the eight brokers with a target says Sell (median ₹${n0(medTp)}), valuing it on **P/E of 60-75x FY28E-Dec-28E**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below the street on margin. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x forward-P/E median since the Apr-2024 earnings break, turnaround rule, adjusted ${pc1(sectorB)} for the peers' move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The house since-2021 window (${n1(OWN21.med)}x, inflated by depressed pre-break EPS) would give ₹${n0(altTp.since21)}, a HOLD. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The order book is real and long', p: `Orders of ₹18,174 cr (FY25) and ₹18,457 cr (FY26) against ₹5,536 cr in FY24, led by the Khavda-Nagpur and Bhadla-Fatehpur HVDC links (48-54 months to complete). The ₹${n0(Q1.orderBook)} cr backlog covers our FY27-29E revenue ({{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}) with little new HVDC needed; base orders rose 26% in Q1FY27 on data centres, BESS and exports.` },
    { h: 'Margins reset, but some of it is the cycle', p: `Operational EBITDA margin: 5.7% (FY23) to 15.4% (FY26) and 16.0% in Q1FY27, as tight supply allowed repricing and royalty fell to 3.0% of revenue. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (street 17-20%): Q1 gross margin fell ~380bp on mix, BESS and first-year HVDC dilute, and Chinese GIS and transformer makers have been let in.` },
    { h: 'The parent takes a cut', p: `No R&D in India: technology comes from Hitachi Energy for a ₹242 cr royalty (FY26), plus ₹361 cr of IT, engineering and management fees; group companies bought ₹1,928 cr and sold ₹1,350 cr. Exports (~25% of revenue) depend on markets the parent allocates. Disclosure is thin (no HVDC values, no guidance) and ₹2,007 cr of QIP money was idle at Mar-2026.` },
    { h: 'Valuation leaves no room for a stumble', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x our FY28E EPS (street median FY28E EPS ₹${n0(streetEps('FY28E'))}). Its post-break median is ${n1(OWN.med)}x; the street pays 60-75x for one HVDC award a year (MOSL). Our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) shows how much growth the price assumes beyond FY29.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): H1 margin, HVDC revenue ramp, H1 balance sheet and orders.',
    'Award of the greenfield HVDC project under bidding (management expects it within ~6 months of Aug-2026) and Hitachi\'s share of it.',
    'Data-centre and BESS orders; transmission ordering after a slow Q1FY27; rail/metro recovery in H2FY27.',
    'Royalty and group-fee terms; any change to the related-party framework; use of the idle QIP money.',
    'Karjan transformer factory progress (production targeted by Q4 of calendar 2028).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY23, ~30% a year to FY29E', unit: 'Revenue (₹ crore); FY22 = 15 months; FY27-29E = GAM', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order backlog: ₹4,672 cr to ₹32,222 cr in four years', unit: "Order backlog (₹ '000 crore)", x: OBX, series: [{ name: 'Backlog', values: OBV.map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Company presentations (Q4FY23, Q4FY24, Q4FY26, Q1FY27)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 5.6% to 15.6%; we model 16.5-18.25%', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'Dec19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly margin: 3.6% (Q1FY25) to ~15-17% since Q2FY26', unit: 'EBITDA margin by quarter (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Orders: two HVDC quarters of ~₹11,500 cr each', unit: 'Orders received (₹ crore)', x: SQ.filter(q => q.orders).map(q => q.q), series: [{ name: 'Orders', values: SQ.filter(q => q.orders).map(q => q.orders), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls; Q2FY26 derived' },
      { type: 'column', title: 'Royalty and group fees: 6.5% of revenue in FY26', unit: 'Payments to group companies (% of revenue)', x: C.relatedParty.paymentsToGroupPctSales.map(r => r[0]), series: [{ name: 'Group payments', values: C.relatedParty.paymentsToGroupPctSales.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'MOSL 1QFY27 update (7-Aug-2026), Exhibit 8: royalty, technology, trade mark, IT and management fees' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since the break; 80-115x on depressed EPS before`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.filter(x => x[0] >= '2021-04-01').map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.filter(x => x[0] >= '2021-04-01').map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2024: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Aug 2026); median target ₹${n0(medTp)}; ${nBuy} positive, ${nHold} neutral` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.lines, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
