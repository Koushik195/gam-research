// Triveni Turbine report, part 3: product, aftermarket, exports and the US, competitive advantage.
const X = require('./TRITURBINE.ctx');
const { C, A, AS, n0, n1, SA, SQ, A26, A25, Q1 } = X;
const SAY = SA.filter(a => a.product), BL = AS.businessLines;
const g = (a, z) => Math.round((z / a - 1) * 100);
const QS = SQ.filter(q => q.product);

const product = {
  id: 'product', nav: 'Product', kicker: 'Segment: Product', title: `Product: ₹${n0(A26.product)} cr in FY26 (+${g(A25.product, A26.product)}%), but the product order book is shrinking`,
  blocks: [
    { p: `Product revenue grew from ₹${n0(SAY[0].product)} cr (FY22) to ₹${n0(A26.product)} cr (FY26), ${Math.round((Math.pow(A26.product / SAY[0].product, 1 / 4) - 1) * 100)}% a year. FY26's +${g(A25.product, A26.product)}% included the strategic NTPC CO2-based energy-storage project (₹175 cr left at the end of FY26, executed at near-zero margin in Q1-Q3FY27 to prove the technology; Q1FY27 call). The forward picture is weaker: product orders fell 11.5% in Q1FY27 and the product order book was ₹${n0(Q1.orderBook - Q1.aftermarketBook)} cr at Jun-2026, 13% lower than a year earlier (PL). Domestic orders, mostly products, fell 35% as Indian customers "wait and watch" (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Product revenue: 2.5x in four years', unit: 'Product revenue (₹ crore)', x: [...SAY.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Product', values: [...SAY.map(a => Math.round(a.product)), BL.FY27E.product, BL.FY28E.product, BL.FY29E.product], fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'column', title: 'Product vs aftermarket revenue by quarter', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Product', values: QS.map(q => Math.round(q.product)), fmt: 'num' }, { name: 'Aftermarket', values: QS.map(q => Math.round(q.aftermarket)), fmt: 'num' }], labels: 'all', source: 'PL Q1FY27 result update (company data)' },
    ] },
    { callout: `**Our forecast:** product revenue ₹${n0(BL.FY27E.product)} / ${n0(BL.FY28E.product)} / ${n0(BL.FY29E.product)} cr in FY27-29E (+${g(A26.product, BL.FY27E.product)}% / +${g(BL.FY27E.product, BL.FY28E.product)}% / +${g(BL.FY28E.product, BL.FY29E.product)}%). FY27E is held back by the shrinking product book; FY28-29E assume the 18 GW enquiry book (2x FY25) converts at roughly past rates and the first US orders execute in FY28, as management expects.` },
  ],
};

const aftermarket = {
  id: 'aftermarket', nav: 'Aftermarket', kicker: 'Segment: Aftermarket', title: `Aftermarket: revenue fell ${Math.abs(g(A25.aftermarket, A26.aftermarket))}% in FY26, but the order book doubled`,
  blocks: [
    { p: `Aftermarket revenue rose from ₹${n0(SAY[0].aftermarket)} cr (FY22) to ₹${n0(A25.aftermarket)} cr (FY25), then fell to ₹${n0(A26.aftermarket)} cr in FY26 when spares dispatches and service visits to the Middle East were deferred (AR FY26 risk section). Orders turned sharply up: aftermarket order booking was ₹${n0(A26.aftermarketOrders)} cr in FY26 (+121% in Q4FY26 alone) and ₹${n0(Q1.aftermarketOrders)} cr in Q1FY27 (+53%), taking the aftermarket order book to ₹${n0(Q1.aftermarketBook)} cr, 29% of the total (14% a year earlier). The wins are larger refurbishment jobs: geothermal and utility steam turbines and gas-turbine overhauls, mainly abroad (Q1FY27 call). These run longer than spares orders, so revenue lags.` },
    { exhibit: { type: 'table', title: 'Aftermarket at a glance (₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Aftermarket revenue', ...SAY.map(a => n0(a.aftermarket)), n0(Q1.aftermarket)],
      ['Share of revenue', ...SAY.map(a => Math.round(a.aftermarket / a.rev * 100) + '%'), Math.round(Q1.aftermarket / Q1.revenue * 100) + '%'],
      ['Aftermarket order book (period end)', '', '', '', '', '539', n0(Q1.aftermarketBook)],
    ], source: 'Annual reports FY23-FY26; PL Q1FY27 result update; Q1FY27 presentation' } },
    { callout: `**Our forecast:** aftermarket ₹${n0(BL.FY27E.aftermarket)} / ${n0(BL.FY28E.aftermarket)} / ${n0(BL.FY29E.aftermarket)} cr (+${g(A26.aftermarket, BL.FY27E.aftermarket)}% / +${g(BL.FY27E.aftermarket, BL.FY28E.aftermarket)}% / +${g(BL.FY28E.aftermarket, BL.FY29E.aftermarket)}%), taking it back above 30% of revenue by FY29E. This is the main reason we expect the margin to return to ~21%.` },
  ],
};

const exports_ = {
  id: 'exports', nav: 'Exports & the US', kicker: 'Geography', title: 'Exports are now 58% of revenue; the US is the big option and a current loss',
  blocks: [
    { p: `Exports grew from ₹${n0(SAY[0].exports)} cr (FY22, 30% of revenue) to ₹${n0(A26.exports)} cr (FY26, 58%), +${g(A25.exports, A26.exports)}% in FY26 alone, while domestic revenue fell ${Math.abs(g(A25.domestic, A26.domestic))}%. In Q1FY27 exports were 68% of new orders and 57% of the order book. Markets: Southeast Asia, Africa, Europe and Turkey strong; North Africa, the Middle East and SAARC depressed (Q4FY26 and Q1FY27 calls). Freight rates up 3-4x after the West Asia conflict pushed some customers to defer dispatches from Q1 to Q2-Q3FY27; contracts are FOB, so the cost is the customer's but the revenue is delayed.` },
    { p: `**The US.** Triveni Turbines Americas (Texas, set up in FY24) started with refurbishment, which needs state-by-state certification and has been slow: less than 10% of the recent aftermarket wins came from North America (Q1FY27 call). The bigger prize is products: gas-turbine lead times of 3-5 years push data-centre and utility developers to combined-cycle and steam bottoming cycles, and ~3 GW of Triveni's 18 GW product enquiry book is US-related. The subsidiary lost ~₹8 cr in FY26 and "a substantial loss" in Q1FY27; management targets break-even in FY27 and expects US product orders to execute mostly in FY28 (calls).` },
    { pair: [
      { type: 'column', title: 'Exports overtook domestic sales in FY26', unit: 'Revenue (₹ crore)', x: SAY.map(a => a.fy), series: [{ name: 'Domestic', values: SAY.map(a => Math.round(a.domestic)), fmt: 'num' }, { name: 'Exports', values: SAY.map(a => Math.round(a.exports)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26' },
      { type: 'column', title: 'Q1FY27 orders: exports up 53%, domestic down 35%', unit: 'Order booking (₹ crore)', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Domestic', values: [Math.round(SQ.find(q => q.q === 'Q1FY26').orders - SQ.find(q => q.q === 'Q1FY26').exportOrders), Math.round(Q1.domesticOrders)], fmt: 'num' }, { name: 'Exports', values: [Math.round(SQ.find(q => q.q === 'Q1FY26').exportOrders), Math.round(Q1.exportOrders)], fmt: 'num' }], labels: 'all', source: 'PL Q1FY27 result update; Q1FY27 presentation' },
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real but narrow moat: cost, engineering and an installed base in a niche the global majors under-serve',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Scale in a niche', 'Top two globally in sub-100 MW industrial steam turbines (AR FY26, McCoy); 6,000+ installations, 16+ GW', '**Strong**'],
      ['Cost and engineering', 'Indian engineering and manufacturing; ~400 IPR filings; 2.3% of standalone turnover on R&D in FY26 (1.4% in FY25)', '**Good**'],
      ['Installed base → aftermarket', 'Spares and service on its own fleet plus refurbishment of others\' machines; aftermarket 27-33% of revenue', '**Good, growing**'],
      ['Pricing power', '"What we get is what our competitors get"; fixed-price orders; FY26 margin fell 1.2 points on mix (Q1FY27 call)', '**Weak**'],
      ['Diversification', 'One product family; new lines (CO2 storage, heat pumps, ORC, geothermal) still tiny', '**Weak**'],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM Research' } },
    { callout: `**Verdict:** ${X.D.moat}` },
  ],
};

module.exports = { product, aftermarket, exports: exports_, moat };
