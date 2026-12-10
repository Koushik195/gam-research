// Emmvee report, part 3: cells & modules (per-watt economics, the 6 GW project), customers & order book, moat scorecard.
const X = require('./EMMVEE.ctx');
const { C, D, AS, n0, n1, SQ, Q1, FY26, BL, A, b } = X;
const SQP = SQ.filter(q => q.modProdMW), PW = C.perWatt, PJ = C.capex.project6GW, WF = C.capex.wafer;

const cells = {
  id: 'cells', nav: 'Cells & modules', kicker: 'Core business', title: 'Cells and modules: an Indian cell is worth ~₹6.5 a watt of EBITDA today; the 6 GW line triples cell capacity into a crowding market',
  blocks: [
    { p: `Management gives the economics per watt (Q1FY27 call). A module made with imported cells (non-DCR) earns ${PW.ebitdaNonDcrModule} of EBITDA; a TOPCon cell sold to another maker earns ${PW.ebitdaCell}; a module made with Emmvee's own cells and sold to a DCR buyer earns ${PW.ebitdaDcrModule}, the module and cell margins added together. Prices: DCR modules ${PW.priceDcrModule} against ${PW.priceNonDcrModule} for non-DCR (Q4FY26/Q1FY27 calls). So almost all of the profit is in the cell. In Q1FY27 Emmvee made ${Q1.cellProdMW} MW of cells (${Q1.cellUtil}% utilisation) and ${Q1.modProdMW} MW of modules (${Q1.modUtil}%); over half of sales were DCR modules or cells, which lifted the EBITDA margin to ${Q1.opm}%. Management guides "stable" per-watt spreads, an EBITDA of ~₹${n0(Q1.fy27EbitdaTarget)} cr for FY27, and more non-DCR modules than DCR in the next quarters because module capacity is 3.5x cell capacity.` },
    { p: `The 6 GW integrated project (₹${n0(PJ.cost)} cr; hard cost ₹${n0(PJ.hardCost)} cr; ₹${n0(PJ.debt)} cr IREDA loan below 8%) adds 6 GW of modules by Dec-2026 and 6 GW of cells by Mar-2027, taking capacity to 16.3 GW modules and 8.94 GW cells; all major equipment is ordered. A 9 GW ingot-wafer plant (${WF.cost}; ${WF.phase1}, ${WF.phase2}) is planned for ALMM-III. We model PV revenue of ₹${n0(BL.FY27E.pv)} / ${n0(BL.FY28E.pv)} / ${n0(BL.FY29E.pv)} cr (FY27-29E) and a group EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: FY28E EBITDA of {{F.ebitda.1|num}} cr implies about ₹4.4 a watt on ~7.5 GW sold, against ₹5.8 in FY26 (JM's estimate) and ₹6-9 for DCR products today.` },
    { pair: [
      { type: 'column', title: 'Cell utilisation 68% to 83% in a year; modules stuck at ~45%', unit: 'Effective utilisation (%)', x: SQP.map(q => q.q), series: [{ name: 'Modules', values: SQP.map(q => q.modUtil), fmt: 'pct0' }, { name: 'Cells', values: SQP.map(q => q.cellUtil), fmt: 'pct0' }], labels: 'all', min: 0, max: 100, source: 'Q1FY27 presentation slide 7' },
      { type: 'column', title: 'Quarterly output: record 970 MW modules and 454 MW cells', unit: 'MW produced', x: SQP.map(q => q.q), series: [{ name: 'Modules', values: SQP.map(q => q.modProdMW), fmt: 'num' }, { name: 'Cells', values: SQP.map(q => q.cellProdMW), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slide 7' },
    ] },
    { exhibit: { type: 'table', title: 'EBITDA per watt by product (management, Q1FY27 call)', head: ['Product', 'EBITDA per watt', 'Who buys it', 'Why it earns that'], wide: [2, 3], rows: [
      ['Module with imported cells (non-DCR)', PW.ebitdaNonDcrModule, 'Utility projects not covered by ALMM-II (grandfathered), some C&I', 'Assembly only; India has far more module lines than demand'],
      ['TOPCon cell sold to others', PW.ebitdaCell, 'Module makers without cells who need DCR', 'Indian cell capacity is short of DCR demand'],
      ['Module with own cells (DCR)', PW.ebitdaDcrModule, 'PM Surya Ghar, PM-KUSUM, CPSU, C&I under ALMM-II', 'Both the cell and module margins'],
    ], source: 'Q1FY27 call (16-Jul-2026); Q4FY26 call (29-Apr-2026)' } },
    { callout: `**Our view:** the arithmetic is attractive while cells are scarce, and Emmvee executes well (cells at 83%, a 6 GW line on schedule so far). But Emmvee's own expansion and every rival's add cell supply into the same DCR market, and module utilisation has stayed near 45% for a year. We assume per-watt EBITDA falls about a quarter by FY28E; the bull case is that it does not.` },
  ],
};

const cu = C.q1fy27.customers;
const customers = {
  id: 'customers', nav: 'Customers & order book', kicker: 'Demand', title: 'Customers and order book: 9.9 GW of orders, but a few large buyers',
  blocks: [
    { p: `The order book was ${n0(Q1.orderBookMW)} MW at Jun-2026 (${n0(FY26.orderBookMW)} MW at Mar-2026, ${n0(FY26.orderBookMWFY25)} MW a year earlier) after ${n0(Q1.inflowMW)} MW of new orders in Q1FY27; management expects ~7 GW of it to be delivered in 18 months. By customer type the module book was ${Q1.orderBookMix.ci}% C&I, ${Q1.orderBookMix.ipp}% IPPs and ${Q1.orderBookMix.others}% others. Concentration is falling but high: the largest customer was ${cu.largest[0]}% of revenue in FY25, ${cu.largest[1]}% in FY26 and ${cu.largest[2]}% in Q1FY27; the top five ${cu.top5.join('% / ')}%; the top ten ${cu.top10.join('% / ')}%. Repeat customers were ${cu.repeat[2]}% of the Q1FY27 book. Customer advances fell from ₹499 cr to ₹${FY26.customerAdvances} cr in FY26, so buyers now fund less of the working capital.` },
    { callout: '**So what:** a 9.9 GW book against ~4 GW of annual output gives two years of visibility at today\'s volume, and the new line needs it. But orders are priced in dollars at market rates and can be renegotiated or deferred; a book this concentrated is visibility, not protection.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'Competitive advantage: an early lead in cells, not a moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company filings and calls; Screener.in; GAM Research' } },
    { callout: `**Verdict: no durable moat; a timing advantage.** Emmvee is very well run on the factory floor (the best margin among listed peers, ${n1(A.ebitdaMargin[b])}% in FY26) and was early to TOPCon cells. But cells and modules are global commodities, the premium it earns is created by Indian rules, and rivals with more capital are building the same lines. If there is an edge, it is execution speed, which has to be re-earned with every capacity cycle.` },
  ],
};

module.exports = { cells, customers, moat };
