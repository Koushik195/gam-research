// Nippon Life India AMC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./NAM-INDIA.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, coreEps, MO, aaum, yld } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];
const ES = D.street.estimates, pats27 = ES.map(e => e.FY27E.pat), pats28 = ES.map(e => e.FY28E.pat);
const lo = a => Math.min(...a), hi = a => Math.max(...a);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, below every broker on slower AUM growth and the cost guidance`,
  blocks: [
    { p: `Average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at yields of ${yld.join(' / ')} bps gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%, with costs growing at the guided 18-20% in FY27 and slower after. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (a ${AS.treasuryYield[0]}% return on the investment book in FY27, helped by ₹170 cr in Q1, then ${AS.treasuryYield[1]}%); tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at a 90% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the broker with the fullest estimates (22-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(MO.FY27E.core), pcs(coreEps[0], MO.FY27E.core), n1(coreEps[1]), n1(MO.FY28E.core), pcs(coreEps[1], MO.FY28E.core)],
    ], source: 'MOSL Nippon Life India AMC 1QFY27 result update (22-Jul-2026) pp.1, 8-9; GAM Research' } },
    { exhibit: { type: 'table', title: 'Net profit: GAM vs four brokers (₹ crore)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...ES.map(e => [e.broker, n0(e.FY27E.pat), n0(e.FY28E.pat), pcs(F.pat[1], e.FY28E.pat)]),
      ['GAM', n0(F.pat[0]), n0(F.pat[1]), '–'],
    ], source: 'MOSL (22-Jul-2026), ICICI Direct (23-Jul-2026), Prabhudas Lilladher (2-Sep-2026), Axis Securities (5-Sep-2026); GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Treasury income is 11-16% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** The street's FY28E net profit runs ₹${n0(lo(pats28))}-${n0(hi(pats28))} cr; ours is ₹${n0(F.pat[1])} cr. Three things: we grow AUM +${AS.revenueBuild.aaumGrowthPct[0]}% and +${AS.revenueBuild.aaumGrowthPct[1]}% (MOSL +19.5% in FY27E) because share gains should slow; we take the guided 1-2 bps yearly fall in yield; and we take the 18-20% cost guidance at face value, so the EBITDA margin stays ~65% (MOSL 67%). Our FY28E EPS is ${pcs(F.eps[1], MO.FY28E.eps)} against MOSL's. If AUM keeps compounding at 20%+, the street is right and our numbers are too low: the AUM sensitivity in the valuation chapter shows what that is worth.` },
  ],
};
module.exports = { forecasts };
