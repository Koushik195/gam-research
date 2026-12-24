// MCX report, part 3: the options shift (volumes and mix) and fees and costs (unit economics). As of 30-Sep-2026.
const X = require('./MCX.ctx');
const { n0, n1, SQ, Q1, FY26, RB, YRS, futRev, optRev, F, costs } = X;
const opex26 = FY26.employee + FY26.licence + FY26.it + FY26.sgf + FY26.otherExp;
const opexQ1 = Q1.employee + Q1.licence + Q1.it + Q1.sgf + Q1.otherExp;
const A = X.A, ib = X.b, c25 = A.sales[ib - 1] - A.ebitda[ib - 1], c26 = A.sales[ib] - A.ebitda[ib], costG = (Math.pow(costs[2] / c26, 1 / 3) - 1) * 100;
const sh = v => Math.round(v / FY26.revenue * 1000) / 10;

const franchise = {
  id: 'options', nav: 'The options shift', kicker: 'Volumes', title: 'Options now earn three-quarters of transaction fees, and energy options most of those',
  blocks: [
    { p: `Commodity options on MCX are options on futures, and the exchange charges on the **premium**, not the notional value. Premium turnover is a small fraction of notional (₹${n0(Q1.optPremiumAdt)} cr against ₹${n0(Q1.optNotionalAdt)} cr a day in Q1FY27), but the fee rate on it is ~20 times the futures rate: by our arithmetic ~₹87.5 per ₹1 lakh of premium against ~₹4.35 per ₹1 lakh of futures turnover (implied by Q4FY26 and Q1FY27 revenue; see the forecasts chapter). So options earned ~₹${Q1.optFees} cr and futures ~₹${Q1.futFees} cr in Q1FY27 (75:25; HSIE, MOSL), against ₹231 cr and ₹109 cr in Q1FY26 (68:32).` },
    { p: 'Two things changed in FY25-26. Energy options (crude oil and natural gas) took off with retail traders, and bullion options grew more than five-fold in a year as gold and silver set records: in Q1FY27 bullion options notional ADT was ₹6.8 lakh cr, up from ₹1.1 lakh cr in Q1FY26 (deck p.9). Energy is still ~73% of the premium. The risk in the mix: options revenue rests on retail traders, who are the most likely target of any regulatory tightening, and on volatility, which fades.' },
    { pair: [
      { type: 'column', title: 'Transaction fees by product (₹ crore)', unit: 'Quarterly fees; Q2-Q3FY26 not disclosed', x: SQ.filter(q => q.futFees).map(q => q.q), series: [{ name: 'Futures', values: SQ.filter(q => q.futFees).map(q => q.futFees), fmt: 'num' }, { name: 'Options', values: SQ.filter(q => q.futFees).map(q => q.optFees), fmt: 'num' }], labels: 'all', source: 'Q4FY26 call (11-May-2026); MOSL 5-Aug-2026; HSIE 6-Aug-2026' },
      { type: 'hbar', title: 'Options premium ADT by commodity, Q1FY27', unit: '₹ crore a day', x: ['Energy', 'Bullion', 'Base metals'], series: [{ name: 'Premium ADT', values: [6647, 2371, 69], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.9' },
    ] },
    { exhibit: { type: 'table', title: 'Our turnover and fee build (FY27-29E)', head: ['', ...YRS], rows: [
      ['Futures ADT (₹ cr)', ...RB.futuresAdt.map(n0)], ['Options premium ADT (₹ cr)', ...RB.premiumAdt.map(n0)], ['Trading days', ...RB.days.map(String)],
      ['Futures fees (₹ cr) at ₹4.35 per ₹1 lakh', ...futRev.map(n0)], ['Options fees (₹ cr) at ₹87.5 per ₹1 lakh', ...optRev.map(n0)],
      ['Other operating revenue (₹ cr; margin-money interest, connectivity, data)', ...RB.otherOpRev.map(n0)],
      { hl: true, cells: ['**Revenue (₹ cr)**', ...F.sales.map(v => `**${n0(v)}**`)] },
    ], source: `GAM estimates. FY26 actual: futures ADT ₹${n0(RB.fy26.futuresAdt)} cr, premium ADT ₹${n0(RB.fy26.premiumAdt)} cr, transaction fees ₹${n0(RB.fy26.transactionFees)} cr, other operating revenue ₹${n0(RB.fy26.otherOpRev)} cr (AR FY26)` } },
  ],
};

const fees = {
  id: 'economics', nav: 'Fees and costs', kicker: 'Unit economics', title: `Costs are largely fixed: opex rose ${Math.round((c26 / c25 - 1) * 100)}% in FY26 while revenue doubled`,
  blocks: [
    { p: `FY26 operating costs were ₹${n0(opex26)} cr (${n1(opex26 / FY26.revenue * 100)}% of revenue): employees ₹${n0(FY26.employee)} cr (${sh(FY26.employee)}%), product licence fees ₹${n0(FY26.licence)} cr (${sh(FY26.licence)}%), technology ₹${n0(FY26.it)} cr (${sh(FY26.it)}%), contributions to statutory funds and regulatory fees ₹${n0(FY26.sgf)} cr (${sh(FY26.sgf)}%) and other expenses ₹${n0(FY26.otherExp)} cr. Licence fees and SGF contributions rise with volumes; people and technology do not. In Q1FY27 opex was ₹${n0(opexQ1)} cr against ₹${n0(Q1.revenue)} cr of revenue (EBITDA margin ${n1((Q1.revenue - opexQ1) / Q1.revenue * 100)}% before other income; the company's own 72% includes other income). Employee cost rose 28% YoY, part of it one-off (CFO, Q1FY27 call).` },
    { pair: [
      { type: 'hbar', title: 'Where the FY26 costs went', unit: '% of revenue from operations', x: ['Employees', 'Statutory funds and regulatory fees', 'Product licence fees', 'Technology', 'Other'], series: [{ name: '% of revenue', values: [sh(FY26.employee), sh(FY26.sgf), sh(FY26.licence), sh(FY26.it), sh(FY26.otherExp)], fmt: 'pct' }], labels: 'all', source: 'AR FY26 consolidated P&L; GAM arithmetic' },
      { type: 'column', title: `Operating costs: we grow them ~${Math.round(costG)}% a year to FY29E`, unit: 'Revenue less EBITDA (₹ crore); FY27-29E GAM', x: ['FY26', ...YRS], series: [{ name: 'Operating costs', values: [Math.round(c26), ...costs.map(Math.round)], fmt: 'num' }], labels: 'all', source: `Screener.in basis (FY26 ₹${n0(c26)} cr; the AR FY26 cost lines in the text sum to ₹${n0(opex26)} cr); GAM estimates` },
    ] },
    { callout: `**Operating leverage both ways.** With ~₹${n0(opex26)} cr of costs a year, a 10% swing in transaction fees moves EBITDA by ~₹${n0(FY26.txnFees * 0.1 * 0.9)} cr (~${n0(FY26.txnFees * 0.1 * 0.9 / 1642 * 100)}% of FY26 EBITDA), allowing ~10% of fees as volume-linked cost. That is why FY24 margins were 9% and FY26 margins 71%, and why our bear case cuts margins as well as revenue.` },
  ],
};

module.exports = { franchise, fees };
