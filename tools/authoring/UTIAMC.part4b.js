// UTI AMC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./UTIAMC.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, coreSep28, epsCagr, coreEps, EM, aaum, yld, Q1 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(EM.FY27E[k]), pcs(F[key(k)][0], EM.FY27E[k]), f(F[key(k)][1]), f(EM.FY28E[k]), pcs(F[key(k)][1], EM.FY28E[k])];
const ES = D.street.estimates, pats28 = ES.map(e => e.FY28E.pat);
const lo = a => Math.min(...a), hi = a => Math.max(...a);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E on a weak FY26 base, ₹${n2(F.eps[2])} by FY29E; below Emkay and PL on revenue and margin`,
  blocks: [
    { p: `MF average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at fee yields of ${yld.join(' / ')} bps, plus the pension fund, UTI International, PMS and alternatives, gives sale of services of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%, with employee cost near the guided ~₹130 cr a quarter and other expenses +8-10%. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr: Q1FY27's ₹${n0(Q1.treasury)} cr plus ~7% a year for the rest of FY27 (${AS.treasuryYield[0]}% of the opening book), then ${AS.treasuryYield[1]}% a year, plus ~₹15 cr of rent; tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)} (core ₹${n1(coreSep28)}). Dividend ₹${F.dps.map(n1).join(' / ')} a share at 85% of consolidated EPS. FY28E EPS dips because FY27E carries Q1's strong treasury quarter.` },
    { exhibit: { type: 'table', title: 'GAM vs Emkay, the broker with the fullest estimates (24-Jul-2026)', head: ['', 'GAM FY27E', 'Emkay FY27E', 'GAM vs Emkay', 'GAM FY28E', 'Emkay FY28E', 'GAM vs Emkay'], rows: [
      row('Sale of services (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(EM.FY27E.core), pcs(coreEps[0], EM.FY27E.core), n1(coreEps[1]), n1(EM.FY28E.core), pcs(coreEps[1], EM.FY28E.core)],
    ], source: 'Emkay UTI AMC Q1FY27 result update (24-Jul-2026) p.1 and exhibits; GAM Research' } },
    { exhibit: { type: 'table', title: 'Net profit and EPS: GAM vs the two brokers whose notes we read', head: ['Broker (date)', 'FY27E PAT (₹ cr)', 'FY28E PAT (₹ cr)', 'FY28E EPS (₹)', 'FY28E core EPS (₹)', 'GAM FY28E PAT vs'], rows: [
      ...ES.map(e => [e.broker, n0(e.FY27E.pat), n0(e.FY28E.pat), n1(e.FY28E.eps), n1(e.FY28E.core), pcs(F.pat[1], e.FY28E.pat)]),
      ['GAM', n0(F.pat[0]), n0(F.pat[1]), n1(F.eps[1]), n1(coreEps[1]), '–'],
    ], source: 'Emkay (24-Jul-2026), Prabhudas Lilladher (24-Jul-2026); GAM Research. MOSL, ICICI Securities and BOB Capital Markets estimates not available to us' } },
    { pair: [
      { type: 'column', title: 'EPS: treasury swings, then steadier growth', unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in (profit to owners); GAM estimates' },
      { type: 'column', title: 'Treasury income: about a third of profit before tax in a normal year', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.ebitda[b] - A.dep[b] - A.interest[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income (FY26 after exceptional items)', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** The two full sets we read put FY28E net profit at ₹${n0(lo(pats28))}-${n0(hi(pats28))} cr; ours is ₹${n0(F.pat[1])} cr (${pcs(F.pat[1], EM.FY28E.pat)} vs Emkay). Most of the gap is core earnings: our FY28E sale of services is ${pcs(F.sales[1], EM.FY28E.rev)} against Emkay's (we start from Q1's ₹${n0(Q1.services)} cr quarter and keep losing share) and our margin is ${n1(F.ebitdaMargin[1])}% against Emkay's ${n1(EM.FY28E.ebitda / EM.FY28E.rev * 100)}%. If fund performance turns and flows return to active equity, the street is right and our numbers are too low.` },
  ],
};
module.exports = { forecasts };
