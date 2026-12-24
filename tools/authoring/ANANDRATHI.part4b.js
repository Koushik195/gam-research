// Anand Rathi Wealth report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./ANANDRATHI.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, CB, epsSep28, epsPreSep28, epsCagr, patPreEsop, MO, FY26, Q1 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const ours = { revOps: F.sales, pat: F.pat, eps: F.eps, otherIncome: F.otherIncome };
const row = (lab, k, f = n0) => [lab, f(ours[k][0]), f(MO.FY27E[k]), pcs(ours[k][0], MO.FY27E[k]), f(ours[k][1]), f(MO.FY28E[k]), pcs(ours[k][1], MO.FY28E[k])];
const fvAfterTax = Q1.fvGain * (1 - AS.taxRate[0] / 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: reported EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E through an ESOP dip; ~9% below MOSL for FY28E`,
  blocks: [
    { p: `Revenue from operations grows ${AS.revenueGrowth.join('% / ')}% (FY27-29E) to ₹${F.sales.map(n0).join(' / ')} cr (FY26 ₹${n0(FY26.revOps)} cr; FY27 guidance ₹1,415 cr of total revenue excluding fair-value gains). Core margin before ESOP ${CB.coreMarginPct.join('% / ')}% (FY26 ~${n1((A.ebitda[b] + FY26.esop) / A.sales[b] * 100)}%), less the ESOP charge of ₹${CB.esopCharge.join(' / ')} cr, gives EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr. Other income (interest on treasury, no fair-value gains) ₹${F.otherIncome.map(n0).join(' / ')} cr; profit before tax ₹${F.pbt.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr (₹${patPreEsop.map(n0).join(' / ')} cr before ESOP); EPS ₹${F.eps.map(n2).join(' / ')} (FY26 ₹${n2(A.eps[b])}) on ${n1(X.sh)} cr shares; Sep-28E EPS ₹${n2(epsSep28)} (₹${n2(epsPreSep28)} before ESOP). Dividend ₹${F.dps.map(n1).join(' / ')} a share at a ${AS.payout.join('% / ')}% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the only broker whose full estimates we found (10-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue from operations (₹ cr)', 'revOps'), row('Other income (₹ cr)', 'otherIncome'), row('Net profit, reported (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: `${MO.src}; GAM Research` } },
    { pair: [
      { type: 'column', title: `Reported EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, bonus-adjusted)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net profit before and after the ESOP charge', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Reported (our basis)', values: [Math.round(A.pat[b]), ...F.pat.map(Math.round)], fmt: 'num' }, { name: 'Before ESOP, no fair-value gains', values: [Math.round(FY26.patAdj), ...patPreEsop.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Revenue is close (FY28E ${pcs(F.sales[1], MO.FY28E.revOps)}). MOSL's FY27E other income (₹${MO.FY27E.otherIncome} cr) carries the Q1 fair-value gain (₹${Q1.fvGain} cr, ~₹${n0(fvAfterTax)} cr after tax at our rate), which we leave out; that explains most of the FY27E gap. For FY28E MOSL has ₹${MO.FY28E.otherIncome} cr of other income against our ₹${n0(F.otherIncome[1])} cr, and its note does not show how much ESOP charge it carries (we have ₹${CB.esopCharge[1]} cr); together these account for most of the ${pcs(F.pat[1], MO.FY28E.pat)} difference in profit. On the company's own adjusted basis our FY27E profit (₹${n0(patPreEsop[0])} cr) sits just above the ₹460 cr guidance.` },
  ],
};
module.exports = { forecasts };
