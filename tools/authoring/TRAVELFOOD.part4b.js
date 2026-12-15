// Travel Food Services report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./TRAVELFOOD.ctx');
const { D, F, AS, n0, n1, YRS, FY26, BL, build, epsCagr, ebitdaCagr, kotakEps, epsSep28 } = X;
const pcs = (a, b) => { const v = (a / b - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const IS = D.street.estimates.find(e => /ICICI/.test(e.broker)), MN = D.street.estimates.find(e => /MNCL/.test(e.broker));
const row = (lab, k, f = n0) => [lab, f(F[k === 'rev' ? 'sales' : k][0]), f(MN.FY27E[k]), pcs(F[k === 'rev' ? 'sales' : k][0], MN.FY27E[k]), f(F[k === 'rev' ? 'sales' : k][1]), f(MN.FY28E[k]), pcs(F[k === 'rev' ? 'sales' : k][1], MN.FY28E[k]), f(IS.FY28E[k])];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${F.eps[2].toFixed(2)} in FY29E; FY28E is slowed by Delhi T3 and renewals`,
  blocks: [
    { p: `Revenue grows ${F.salesGrowth.map(g => n1(g)).join('% / ')}% (FY27-29E). Excluding Delhi T3 the business grows ${BL.growth.exT3.join('% / ')}%: FY27E is carried by contracts already won (Noida, Cochin, Delhi T1/T2, ~50 outlets under construction), FY28-29E by LFL of ~8-9% plus 5-6 points of new contracts. T3 contributes ₹${n0(build[0].t3)} cr in FY27E and nothing after. EBITDA margin ${F.ebitdaMargin.map(m => n1(m)).join('% / ')}% (FY26: ${n1(FY26.marginPct)}%), as opening costs normalise but renewals cost more. Other income incl. the ventures ₹${F.otherIncome.map(n0).join(' / ')} cr; tax and minorities ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(e => e.toFixed(2)).join(' / ')} (FY26: ₹33.49); Sep-28E ₹${epsSep28.toFixed(2)}. EBITDA grows ${Math.round(ebitdaCagr)}% a year (FY26-29E).` },
    { exhibit: { type: 'table', title: 'GAM vs the brokers whose full estimates we found (MNCL, 29-Apr-2026; ICICI Securities FY28E, 26-Nov-2025)', head: ['', 'GAM FY27E', 'MNCL FY27E', 'GAM vs MNCL', 'GAM FY28E', 'MNCL FY28E', 'GAM vs MNCL', 'ICICI Sec. FY28E'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', v => v.toFixed(1)),
    ], source: 'MNCL initiation (29-Apr-2026); ICICI Securities initiation (26-Nov-2025); GAM Research. Both were written before the Delhi T3 award. Kotak\'s 17-Aug-2026 target implies Sep-28E EPS of ~₹' + kotakEps.toFixed(1) + ' (₹1,365 ÷ 33x)' } },
    { pair: [
      { type: 'column', title: 'EPS: +14% in FY27E, +8% in FY28E, +16% in FY29E', unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [21.86, 27.58, 33.49, ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Other income and ventures stay ~25% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'EBITDA less depreciation and interest', values: [434, ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income incl. ventures', values: [161, ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our FY27-28E EPS is close to MNCL's and ICICI Securities' (both before the T3 news). Our Sep-28E EPS (₹${epsSep28.toFixed(1)}) is ~${Math.round((epsSep28 / kotakEps - 1) * 100)}% above what Kotak's target implies (~₹${kotakEps.toFixed(1)}). The difference with the Buy-rated brokers is not earnings: it is the multiple (40-42x against our ${X.pem.base}x).` },
  ],
};
module.exports = { forecasts };
