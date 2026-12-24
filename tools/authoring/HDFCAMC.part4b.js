// HDFC AMC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./HDFCAMC.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, coreEps, MO, aaum, yld } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, below MOSL on slower AUM growth`,
  blocks: [
    { p: `Average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at yields of ${yld.join(' / ')} bps gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% as the ESOP charge peaks in FY27. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (a ${AS.treasuryYield[0]}% return on the investment book in FY27, helped by ₹263 cr in Q1, then ${AS.treasuryYield[1]}%); tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n0).join(' / ')} a share at an 80% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the broker whose full estimates we found (15-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(MO.FY27E.core), pcs(coreEps[0], MO.FY27E.core), n1(coreEps[1]), n1(MO.FY28E.core), pcs(coreEps[1], MO.FY28E.core)],
    ], source: 'MOSL HDFC AMC 1QFY27 result update (15-Jul-2026) pp.3, 8-9; GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, bonus-adjusted)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Treasury income is 13-16% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** MOSL grows average AUM +13.4% and +16.6% (₹10,097 bn and ₹11,774 bn) in FY27-28E and holds the yield at 46.7 / 45.7 bps; we grow AUM +${AS.revenueBuild.aaumGrowthPct[0]}% and +${AS.revenueBuild.aaumGrowthPct[1]}% because markets were flat to weaker after June and HDFC AMC's share is slipping. Our FY28E EPS is ${pcs(F.eps[1], MO.FY28E.eps)} against MOSL's. ICICI Direct expects 13-14% earnings growth a year over FY26-28E; we have ~${Math.round(epsCagr)}% to FY29E.` },
  ],
};
module.exports = { forecasts };
