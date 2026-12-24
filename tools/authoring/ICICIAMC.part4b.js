// ICICI Prudential AMC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./ICICIAMC.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, coreEps, MO, aaum, yld } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];
const ES = D.street.estimates, pats28 = ES.map(e => e.FY28E.pat), eps28 = ES.map(e => e.FY28E.eps);
const lo = a => Math.min(...a), hi = a => Math.max(...a);
const g = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const [oi27, oi28] = MO.otherIncome;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ~5-8% below the street on AUM growth and treasury income`,
  blocks: [
    { p: `Average AUM ₹${aaum.map(n0).join(' / ')} bn (FY27-29E) at yields of ${yld.join(' / ')} bps gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%: employee cost at ~₹200 cr a quarter in FY27 (the CFO's base, incl. ₹64-68 cr of ESOP cost), then +10% a year; fees and commission grow with alternates; operating leverage after FY27. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (a ${AS.treasuryYield[0]}% return on the investment book in FY27, helped by ₹181 cr in Q1, then ${AS.treasuryYield[1]}%); tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); core EPS before treasury income ₹${coreEps.map(n1).join(' / ')}; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n1).join(' / ')} a share at an 80% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs MOSL, the broker with the fullest estimates (13-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['Core EPS (₹)', n1(coreEps[0]), n1(MO.FY27E.core), pcs(coreEps[0], MO.FY27E.core), n1(coreEps[1]), n1(MO.FY28E.core), pcs(coreEps[1], MO.FY28E.core)],
      ['Other income (₹ cr)', n0(F.otherIncome[0]), n0(oi27), pcs(F.otherIncome[0], oi27), n0(F.otherIncome[1]), n0(oi28), pcs(F.otherIncome[1], oi28)],
    ], source: 'MOSL ICICI Prudential AMC 1QFY27 result update (13-Jul-2026) pp.1, 3, 7; GAM Research' } },
    { exhibit: { type: 'table', title: 'Net profit: GAM vs the brokers with estimates (₹ crore)', head: ['Broker (date)', 'FY27E', 'FY28E', 'EPS FY28E (₹)', 'GAM FY28E vs'], rows: [
      ...ES.map(e => [e.broker, n0(e.FY27E.pat), n0(e.FY28E.pat), n1(e.FY28E.eps), pcs(F.pat[1], e.FY28E.pat)]),
      ['GAM', n0(F.pat[0]), n0(F.pat[1]), n1(F.eps[1]), '–'],
    ], source: 'MOSL (13-Jul-2026), Emkay (14-Jul-2026), PL (14-Jul-2026; EPS = PAT ÷ 49.43 cr shares, our arithmetic); GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g).join(', ')} in FY27-29E`, unit: 'EPS (₹; FY24-25 adjusted for the 2025 bonus)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Treasury income is 5-8% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Core profit before tax', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** The street's FY28E net profit runs ₹${n0(lo(pats28))}-${n0(hi(pats28))} cr (EPS ₹${n1(lo(eps28))}-${n1(hi(eps28))}); ours is ₹${n0(F.pat[1])} cr (₹${n1(F.eps[1])}). Two things: revenue (we grow average AUM +${AS.revenueBuild.aaumGrowthPct[1]}% in FY28E with yield easing to ${yld[1]} bps; MOSL's revenue is ${pcs(MO.FY28E.rev, F.sales[1])} above ours) and treasury income (MOSL ₹${n0(oi28)} cr in FY28E, ours ₹${n0(F.otherIncome[1])} cr at a 7.5% return). On core EPS we are ${pcs(coreEps[1], MO.FY28E.core)} against MOSL in FY28E; on reported EPS ${pcs(F.eps[1], MO.FY28E.eps)}. The gap is modest: the rating comes from the multiple, not the earnings (see valuation).` },
  ],
};
module.exports = { forecasts };
