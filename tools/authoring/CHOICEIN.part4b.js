// Choice International report, part 4b: our forecasts. No broker publishes estimates (deep.json street.estimates is empty), so
// the comparison is with management's guidance (company-level PAT, before minorities).
const X = require('./CHOICEIN.ctx');
const { F, A, b, n0, n1, n2, YRS, RB, MB, FY26, epsCagr, patPre, mgmtEps, NH } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const j = a => a.map(n0).join(' / ');
const mg = [mgmtEps.p27, mgmtEps.p28, mgmtEps.p29];
const minPct = YRS.map((_, i) => MB.amount[i] / patPre[i] * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E; below management's guide because we do not assume FY28's 50% jump`,
  blocks: [
    { p: `**Revenue.** We build revenue by segment: organic broking and distribution ₹${j(RB.brokingOrganic)} cr, MTF income funded by NH's money ₹${j(RB.nh)} cr, NBFC ₹${j(RB.nbfc)} cr, advisory ₹${j(RB.advisory)} cr and other ₹${j(RB.otherNet)} cr, giving ₹${j(F.sales)} cr in ${YRS.join(' / ')} (growth ${F.salesGrowth.map(g => `${n1(g)}%`).join(', ')}; FY26 ₹${n0(A.sales[b])} cr). The NH income assumes the ₹${n0(NH.amountCr)} cr arrives in Q2FY27 and is lent out through the MTF book from H2. **Costs.** EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% (FY26 ${n1(A.ebitdaMargin[b])}%; Q1FY27 35.8%): finance cost on the NH-funded book falls away, which lifts FY28E. Finance cost ₹${j(F.interest)} cr as the NBFC book grows.` },
    { p: `**Minorities.** The engine has no minority line, so we carry minorities inside the tax rate: tax at 25% plus minorities gives ${AS().join('% / ')}% of profit before tax. Minorities are 10% of the consulting arm's profit plus outside holders' share of the broking arm: 10% until NH's CCPS count, then ~39% from H2FY27 (we treat the CCPS as sharing profit as if converted). That is ₹${j(MB.amount)} cr, ${minPct.map(n0).join('% / ')}% of group profit after tax, against ₹${n0(FY26.minority)} cr (${n0(FY26.minority / FY26.patCo * 100)}%) in FY26. Profit to owners ₹${j(F.pat)} cr; EPS ₹${F.eps.map(n2).join(' / ')} on ${n2(X.sh)} cr shares.` },
    { exhibit: { type: 'table', title: 'GAM vs management\'s guidance', head: ['', 'FY26 actual', 'GAM FY27E', 'Guide FY27', 'GAM FY28E', 'Guide FY28', 'GAM FY29E', 'Guide FY29'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b]), n0(F.sales[0]), n0(A.sales[b] * 1.3), n0(F.sales[1]), '–', n0(F.sales[2]), '–'],
      ['Group PAT before minorities (₹ cr)', n0(FY26.patCo), n0(patPre[0]), n0(mg[0]), n0(patPre[1]), n0(mg[1]), n0(patPre[2]), n0(mg[2])],
      ['Profit to owners (₹ cr)', n0(FY26.patAttrib), n0(F.pat[0]), '–', n0(F.pat[1]), '–', n0(F.pat[2]), '–'],
      ['EPS (₹)', n2(A.eps[b]), n2(F.eps[0]), '–', n2(F.eps[1]), n2(mgmtEps.fy28), n2(F.eps[2]), n2(mgmtEps.fy29)],
    ], source: 'Q4FY26 call (24-Apr-2026: ~30% a year) and Q1FY27 call (11-Aug-2026: "another 50% growth" in FY28); GAM Research. Guide FY27 = FY26 x 1.3; FY28 = FY27 x 1.5; FY29 = FY28 x 1.3 (the 30% run-rate). Guide EPS uses our minority share' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS to owners (₹, 30-Sep-2026 share basis)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 4, b + 1), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Group PAT: GAM vs management\'s guide', unit: 'PAT before minorities (₹ crore)', x: YRS, series: [{ name: 'GAM', values: patPre.map(Math.round), fmt: 'num' }, { name: 'Management guide', values: mg.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 call; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our group PAT is ${pcs(patPre[0], mg[0])} against the guide in FY27 and ${pcs(patPre[1], mg[1])} in FY28. Revenue was ₹303-310 cr a quarter for three quarters to Jun-2026, so FY27 needs a sharp H2 step-up just to grow 30%; we assume ${n0(F.salesGrowth[0])}%. Owners' EPS grows more slowly than group profit in every case (${n0(epsCagr)}% a year FY26-29E against ${n0(X.patPreCagr)}%), because minorities rise from ${n0(FY26.minority / FY26.patCo * 100)}% to ~${n0(minPct[1])}% of group profit. No broker publishes estimates, so there is no street figure to compare.` },
  ],
};
function AS() { return X.AS.taxRate.map(n1); }
module.exports = { forecasts };
