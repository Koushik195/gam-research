// SBI Funds Management report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./SBIFUNDS.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, coreEps, MO, aaum, yld, FY26 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];
const ES = D.street.estimates, pats28 = ES.map(e => e.FY28E.pat), eps28 = ES.map(e => e.FY28E.eps);
const lo = a => Math.min(...a), hi = a => Math.max(...a);
const g = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const [oi27, oi28] = MO.otherIncome;
const coreShare = F.ebitda.map((e, i) => (e - F.dep[i] - F.interest[i]));
const oiPct = F.otherIncome.map((o, i) => Math.round(o / (o + coreShare[i]) * 100));

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ~7-12% below the street on AUM growth and treasury income`,
  blocks: [
    { p: `Average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at yields of ${yld.join(' / ')} bps gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% (FY26: ${n1(A.ebitdaMargin[b])}%; Q1FY27 ${X.Q1.ebitdaMargin}%): employee cost grows ~10% a year with training costs from Q2, other expenses with AUM, a little operating leverage. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (a ${AS.treasuryYield[0]}% return on opening cash and investments in FY27, helped by ₹${n0(X.Q1.consOtherIncome)} cr in Q1, then ${AS.treasuryYield[1]}% on a book that shrinks after the ₹${n0(FY26.dividendCr)} cr FY26 payout); associate income ₹${AS.otherIncome.join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at a ${AS.payout[0]}% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the broker with the fullest estimates (31-Aug-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(MO.FY27E.core), pcs(coreEps[0], MO.FY27E.core), n1(coreEps[1]), n1(MO.FY28E.core), pcs(coreEps[1], MO.FY28E.core)],
      ['Other income (₹ cr)', n0(F.otherIncome[0]), n0(oi27), pcs(F.otherIncome[0], oi27), n0(F.otherIncome[1]), n0(oi28), pcs(F.otherIncome[1], oi28)],
    ], source: 'MOSL SBI Funds Management initiating coverage (31-Aug-2026); GAM Research. MOSL core EPS = core PAT ÷ 203.7 cr shares (our arithmetic)' } },
    { exhibit: { type: 'table', title: 'Net profit: GAM vs the brokers with published estimates (₹ crore)', head: ['Broker (date)', 'FY27E', 'FY28E', 'EPS FY28E (₹)', 'GAM FY28E vs'], rows: [
      ...ES.map(e => [e.broker, n0(e.FY27E.pat), n0(e.FY28E.pat), n1(e.FY28E.eps), pcs(F.pat[1], e.FY28E.pat)]),
      ['GAM', n0(F.pat[0]), n0(F.pat[1]), n1(F.eps[1]), '–'],
    ], source: 'MOSL (31-Aug-2026), Emkay (21-Jul-2026); GAM Research. Other brokers\' estimates were reported only in the press' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g).join(', ')} in FY27-29E`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `Treasury income: ${oiPct.join('%, ')}% of profit before tax in FY27-29E`, unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...coreShare.map(Math.round)], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (patched); GAM estimates' },
    ] },
    { callout: `**Where we differ.** The two brokers' FY28E net profit runs ₹${n0(lo(pats28))}-${n0(hi(pats28))} cr (EPS ₹${n1(lo(eps28))}-${n1(hi(eps28))}); ours is ₹${n0(F.pat[1])} cr (₹${n1(F.eps[1])}). Two things: revenue (we grow average AUM +${AS.revenueBuild.aaumGrowthPct[1]}% in FY28E; MOSL's revenue is ${pcs(MO.FY28E.rev, F.sales[1])} above ours, Emkay's ${pcs(X.EK.FY28E.rev, F.sales[1])}) and treasury income (MOSL ₹${n0(oi28)} cr in FY28E, ours ₹${n0(F.otherIncome[1])} cr at a 7.5% return on a book reduced by dividends). On core EPS we are ${pcs(coreEps[1], MO.FY28E.core)} against MOSL in FY28E; on reported EPS ${pcs(F.eps[1], MO.FY28E.eps)}. With MOSL's earnings our target would be ~₹${n0(X.VAR3[0].tp)} (valuation sensitivities).` },
  ],
};
module.exports = { forecasts };
