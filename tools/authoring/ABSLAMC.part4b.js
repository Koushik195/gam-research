// Aditya Birla Sun Life AMC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./ABSLAMC.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, coreEps, MO, aaum, yld } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];
const ES = D.street.estimates, pats28 = ES.map(e => e.FY28E.pat);
const lo = a => Math.min(...a), hi = a => Math.max(...a);
const g = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, below MOSL and Emkay on slower AUM growth and less treasury income`,
  blocks: [
    { p: `Average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at yields of ${yld.join(' / ')} bps gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%, with employee cost held at the Q1 run-rate in FY27 and opex +9% a year after. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (a ${AS.treasuryYield[0]}% return on the investment book in FY27, helped by ₹162 cr in Q1, then ${AS.treasuryYield[1]}%); tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at a 75% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the broker with the fullest estimates (21-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(MO.FY27E.core), pcs(coreEps[0], MO.FY27E.core), n1(coreEps[1]), n1(MO.FY28E.core), pcs(coreEps[1], MO.FY28E.core)],
      ['Other income (₹ cr)', n0(F.otherIncome[0]), '447', pcs(F.otherIncome[0], 447.3), n0(F.otherIncome[1]), '527', pcs(F.otherIncome[1], 526.8)],
    ], source: 'MOSL Aditya Birla Sun Life AMC 1QFY27 result update (21-Jul-2026) pp.1, 3, 9-10; GAM Research' } },
    { exhibit: { type: 'table', title: 'Net profit: GAM vs the brokers with estimates (₹ crore)', head: ['Broker (date)', 'FY27E', 'FY28E', 'EPS FY28E (₹)', 'GAM FY28E vs'], rows: [
      ...ES.map(e => [e.broker, n0(e.FY27E.pat), n0(e.FY28E.pat), n1(e.FY28E.eps), pcs(F.pat[1], e.FY28E.pat)]),
      ['Centrum (22-Jan-2026, pre-Q4)', '–', '–', '46.3', '–'],
      ['GAM', n0(F.pat[0]), n0(F.pat[1]), n1(F.eps[1]), '–'],
    ], source: 'MOSL (21-Jul-2026), Emkay (22-Jul-2026), Centrum (22-Jan-2026); GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g).join(', ')} in FY27-29E`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Treasury income is 17-26% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** The street's FY28E net profit runs ₹${n0(lo(pats28))}-${n0(hi(pats28))} cr; ours is ₹${n0(F.pat[1])} cr. Two things: revenue (we grow AUM +${AS.revenueBuild.aaumGrowthPct[0]}% and +${AS.revenueBuild.aaumGrowthPct[1]}%, MOSL +9.6% and +12.2%, because share is still being lost) and, above all, treasury income: MOSL has ₹527 cr of other income in FY28E, ~${Math.round(526.8 / 4581 * 100)}% of its own Mar-27E cash and investments of ₹4,581 cr, against our 7%. On core EPS we are ${pcs(coreEps[1], MO.FY28E.core)} against MOSL in FY28E; on reported EPS ${pcs(F.eps[1], MO.FY28E.eps)}. If markets are kind, treasury income will beat us; we do not capitalise it at a growth multiple.` },
  ],
};
module.exports = { forecasts };
