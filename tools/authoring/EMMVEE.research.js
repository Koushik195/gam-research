// Emmvee report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, cells &
// modules, customers & order book, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in EMMVEE.ctx.js / ctx2.js. Forecast figures are live tokens.
const X = require('./EMMVEE.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, MULT, epsSep, sectorEv, evMULT, EVS, ebSep, ncSep27, evNow, evNow28, fwdEv, rating, latest, medTp, fwdNow, fwd27, mv, Q1, IPO, streetEps } = X;
const P2 = require('./EMMVEE.part2'), P3 = require('./EMMVEE.part3'), P4 = require('./EMMVEE.part4'), P5 = require('./EMMVEE.part5'), P6 = require('./EMMVEE.part6');
const peMult = MULT.base, evMult = evMULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const gap28 = () => { const g = streetEps('FY28E').map(e => Math.round((1 - F.eps[1] / e) * 100)).sort((a, c) => a - c); return `${g[0]}-${g.at(-1)}%`; };

const cover = {
  headline: 'Emmvee Photovoltaic: the best margins in Indian solar, earned from a cell shortage that is closing',
  lead: `Emmvee makes solar modules (10.3 GW) and TOPCon solar cells (2.94 GW) in Bengaluru and listed in Nov-2025 at ₹217. Because it had working cells when India's ALMM-II rule began requiring Indian cells (Jun-2026), it sells scarce domestic-content (DCR) modules and merchant cells: FY26 revenue rose ${Math.round(A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr at a ${n1(A.ebitdaMargin[b])}% EBITDA margin, and Q1FY27 EBITDA was ₹${n0(Q1.ebitda)} cr (${Q1.opm}%). A 6 GW cell-and-module plant (₹5,500 cr) starts between Dec-2026 and Mar-2027. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E: EBITDA in line with management's ~₹2,400 cr for FY27, then margins easing to {{F.ebitdaMargin.2|pct}} as rivals' cell lines erode the DCR premium; FY28E EPS is ${gap28()} below the brokers that publish it. Like the street, we value Emmvee on **EV/EBITDA**: **${evMult}x** (its ${n1(EVS.med)}x one-year-forward median since listing, adjusted ${sectorEv >= 0 ? 'up' : 'down'} ${Math.abs(sectorEv).toFixed(1)}% for the peers' move over the same window) on **Sep-28E EBITDA of ₹${n0(ebSep)} cr**, less net debt of ₹${n0(-ncSep27)} cr at Sep-27E, gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (7.5-9x FY28E EV/EBITDA) has a median target of ₹${n0(medTp)}. Cross-checks: P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}) ₹${n0(mv('pe').value)}; DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real operating edge, today', p: `Emmvee has run TOPCon cells since FY24 and now at 83% utilisation (Q1FY27); its ${n1(A.ebitdaMargin[b])}% FY26 EBITDA margin is the highest of the listed makers (Premier 30%, Waaree 22%). Over half of Q1FY27 sales were DCR modules and cells, which earn ₹6-9 a watt of EBITDA against ₹2-2.5 for modules with imported cells (management).` },
    { h: 'But the edge is a shortage, and it is closing', p: 'The premium exists because Indian cell capacity is scarce while ALMM-II makes it compulsory. Every large rival (Waaree, Premier, Tata, Adani, ReNew and others) is adding cells; Ambit (24-Sep-2026) says cell oversupply "has arrived earlier than expected". Emmvee\'s own 6 GW cell line arrives into that market in Mar-2027.' },
    { h: 'Concentrated and cash-hungry', p: `The top customer was 28% and the top five 53% of FY26 revenue. Inventory rose from ₹758 cr to ₹${n0(A.inventories[b])} cr in FY26 and operating cash was only ₹${n0(A.cfo[b])} cr. With ₹{{F.capex.0|num}} cr of capex in FY27E and a wafer plant to follow, net debt returns to ~₹${n0(-F.treasury[1])} cr by Mar-2028 on our numbers. The promoters hold 80% (free float 20%).` },
    { h: 'Valuation: the market already pays for the good years', p: `At ₹${n0(price)} the stock trades at ${n1(evNow)}x our FY27E and ${n1(evNow28)}x our FY28E EV/EBITDA, above its ${n1(EVS.med)}x forward median since listing (the stock is up ${Math.round((price / IPO.price - 1) * 100)}% from its IPO price), and at ${n1(fwd27)}x / ${n1(fwdNow)}x FY27E / FY28E EPS. Our target needs no collapse, only margins that drift down as cells become plentiful, plus ~₹${n0(-ncSep27)} cr of net debt at Sep-27E from the 6 GW plant and the start of the wafer plant, which earns nothing before FY29.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether quarterly EBITDA stays near ₹550-600 cr, as the ~₹2,400 cr FY27 target needs.',
    'Commissioning of the 6 GW module line (by Dec-2026) and cell line (by Mar-2027), and the cell line\'s ALMM-II listing.',
    'DCR module and merchant-cell prices as rivals\' ALMM-II cell lines start; the end of grandfathering for non-DCR utility projects.',
    'Decision on the 9 GW ingot-wafer plant (timing tied to ALMM-III, expected from Jun-2028).',
    'Promoter sell-down to meet the 25% minimum public shareholding; expiry of IPO lock-ins.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const ob = SQ.filter(q => q.orderBookMW);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹618 cr (FY23) to ₹5,050 cr (FY26); +20-60% a year in FY27-29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Quarterly EBITDA margin: 33-36% for six quarters', unit: 'Operating EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 15, max: 40, source: 'Screener.in (results published from Q2FY25)' },
    ] },
    { pair: [
      { type: 'column', title: 'Production: modules 2x and cells 3x in FY26', unit: 'MW produced', x: SA.filter(a => a.modProdMW).map(a => a.fy), series: [{ name: 'Modules', values: SA.filter(a => a.modProdMW).map(a => a.modProdMW), fmt: 'num' }, { name: 'Cells', values: SA.filter(a => a.cellProdMW).map(a => a.cellProdMW), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 7' },
      { type: 'column', title: 'Order book: 1.1 GW (FY24) to 9.9 GW (Jun-2026)', unit: 'Order book (MW)', x: [...SA.filter(a => a.orderBookMW).map(a => a.fy), 'Q1FY27'], series: [{ name: 'Order book', values: [...SA.filter(a => a.orderBookMW).map(a => a.orderBookMW), Q1.orderBookMW], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 9' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹15.6 in FY26, flat after FY28E as margins and depreciation bite', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Customer concentration is easing but still high', unit: '% of revenue', x: C.q1fy27.customers.periods, series: [{ name: 'Largest customer', values: C.q1fy27.customers.largest, fmt: 'pct0' }, { name: 'Top 5', values: C.q1fy27.customers.top5, fmt: 'pct0' }, { name: 'Top 10', values: C.q1fy27.customers.top10, fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation slide 18' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(Math.min(...fwdEv.map(x => x[1])))}-${n1(Math.max(...fwdEv.map(x => x[1])))}x; median ${n1(EVS.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: EVS.med, text: `Median since listing: ${n1(EVS.med)}x` }, { v: evMult, text: `Our target: ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices plus the 30-Sep-2026 close; EV with the last reported year-end net debt (Mar-25 pro forma for the IPO); GAM FY27-28E EBITDA' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Mar-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Mar-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cells, P3.customers, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
