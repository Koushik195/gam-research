// MCX report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026: MOSL, HSIE, ICICI Securities).
const X = require('./MCX.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, D, epsSep28, epsCagr, RB, txnRev } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const ES = D.street.estimates, key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), ...ES.map(e => f(e.FY27E[k])), f(F[key(k)][1]), ...ES.map(e => f(e.FY28E[k]))];
const avg28 = ES.reduce((s, e) => s + e.FY28E.eps, 0) / ES.length;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ${pcs(F.eps[1], avg28)} against the street in FY28E`,
  blocks: [
    { p: `**Volumes.** Futures ADT ₹${RB.futuresAdt.map(n0).join(' / ')} cr in FY27-29E (FY26 ₹${n0(RB.fy26.futuresAdt)} cr, inflated by the Q4FY26 spike; Q1FY27 ₹59,674 cr), then +8% a year. Options premium ADT ₹${RB.premiumAdt.map(n0).join(' / ')} cr (FY26 ₹${n0(RB.fy26.premiumAdt)} cr; Q1FY27 ₹9,086 cr), +14% a year after FY27E. **Fees** at ~₹4.35 per ₹1 lakh of futures turnover and ~₹87.5 per ₹1 lakh of premium give transaction fees of ₹${txnRev.map(n0).join(' / ')} cr; with other operating revenue, revenue ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). **Margins** ${F.ebitdaMargin.map(n1).join('% / ')}% (FY26 ${n1(A.ebitdaMargin[b])}%; Q1FY27 70.4%). **Other income** ₹${F.otherIncome.map(n0).join(' / ')} cr: ${AS.treasuryYield[0]}% on MCX's own cash only (members' money excluded). Tax ${AS.taxRate[0]}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26 ₹${n2(A.eps[b])}); Sep-28E EPS ₹${n2(epsSep28)}. Dividend at a ${AS.payout[0]}% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs the brokers whose full estimates we read (Aug-2026)', head: ['', 'GAM FY27E', ...ES.map(e => `${e.broker} FY27E`), 'GAM FY28E', ...ES.map(e => `${e.broker} FY28E`)], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: 'MOSL 1QFY27 result update (5-Aug-2026); HSIE Results Daily (6-Aug-2026); ICICI Securities result update (7-Aug-2026); GAM Research. Broker EBITDA definitions may include other income' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, split-adjusted)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'FY28E EPS: GAM vs the street', unit: '₹ per share', x: ['GAM', ...ES.map(e => e.broker)], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 10) / 10, ...ES.map(e => e.FY28E.eps)], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes as above; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our FY27E revenue (₹${n0(F.sales[0])} cr) is ${pcs(F.sales[0], ES[0].FY27E.rev)} against MOSL's and our FY28E EPS ${pcs(F.eps[1], ES[0].FY28E.eps)}, ${pcs(F.eps[1], ES[1].FY28E.eps)} and ${pcs(F.eps[1], ES[2].FY28E.eps)} against MOSL, HSIE and ICICI Securities. We start FY27 from Q1's run-rate rather than FY26's average (Q4FY26 was a spike) and grow options premium ~14% a year after FY27E against HSIE's ~25% a year over FY26-29E. HSIE expects FY29E EPS of ₹${ES[1].FY29E.eps}; we have ₹${n2(F.eps[2])}. We also earn treasury interest only on MCX's own cash, not on members' money.` },
  ],
};
module.exports = { forecasts };
