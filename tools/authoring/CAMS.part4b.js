// CAMS report, part 4b: our forecasts vs the street (MOSL and Emkay, the two notes with full estimates standing on 30-Sep-2026).
const X = require('./CAMS.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, MO, aaum, yld } = X;
const EM = D.street.estimates.find(e => /Emkay/.test(e.broker));
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), f(EM.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), f(EM.FY28E[k]), `${pcs(F[key(k)][1], MO.FY28E[k])} / ${pcs(F[key(k)][1], EM.FY28E[k])}`];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, between MOSL and Emkay`,
  blocks: [
    { p: `Average AUM serviced ₹${aaum.map(n1).join(' / ')} trillion (FY27-29E) at asset-based yields of ${yld.join(' / ')} bps, plus transaction and non-MF fees, gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%, a little under management's "1 point a year". Depreciation rises to ₹${F.dep.map(n0).join(' / ')} cr as the re-architecture is capitalised. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (${AS.treasuryYield[0]}% on the cash book in FY27, then ${AS.treasuryYield[1]}%); tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at a ${AS.payout}% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL (4-Aug-2026) and Emkay (5-Aug-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'Emkay FY27E', 'GAM FY28E', 'MOSL FY28E', 'Emkay FY28E', 'GAM FY28E vs MOSL / Emkay'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: 'MOSL CAMS 1QFY27 result update (4-Aug-2026); Emkay CAMS Q1FY27 result update (5-Aug-2026); GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, post-split, profit to owners)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Company; GAM estimates' },
      { type: 'line', title: 'EBITDA margin: ~1 point a year', unit: 'EBITDA ÷ revenue (%)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Margin', values: [...A.ebitdaMargin.slice(b - 2), ...F.ebitdaMargin].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 40, max: 52, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** MOSL is the more cautious on revenue (FY27E ₹${n0(MO.FY27E.rev)} cr, +9%, below management's ~13%); Emkay takes the guidance at face value (₹${n0(EM.FY27E.rev)} cr, +13%) with faster margin gains. We sit between them: revenue +${n1(F.salesGrowth[0])}% because July's AUM recovery came after a flat April-June, and a margin path just short of guidance. Our FY28E EPS is ${pcs(F.eps[1], MO.FY28E.eps)} against MOSL's and ${pcs(F.eps[1], EM.FY28E.eps)} against Emkay's: the estimates are close, so **the debate is the multiple, not the earnings**.` },
  ],
};
module.exports = { forecasts };
