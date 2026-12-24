// Angel One report, part 4b: our forecasts vs the street (MOSL 16-Jul-2026, read in full; JM 18-Apr-2026, FY28E EPS only).
const X = require('./ANGELONE.ctx');
const { F, A, b, n0, n1, n2, YRS, D, epsCagr, RB, CB, FY26, P } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const [MO, JM] = D.street.estimates;
const netInc = i => F.sales[i] - F.sales[i] * CB.feesPct / 100 - F.interest[i];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ${pcs(F.eps[1], MO.FY28E.eps)} against MOSL in FY28E`,
  blocks: [
    { p: `**Revenue.** Broking ₹${RB.broking.map(n0).join(' / ')} cr, interest ₹${RB.interest.map(n0).join(' / ')} cr and other ₹${RB.other.map(n0).join(' / ')} cr give revenue of ₹${F.sales.map(n0).join(' / ')} cr in ${YRS.join(' / ')} (growth ${F.salesGrowth.map(g => `${n1(g)}%`).join(', ')}; FY26 ₹${n0(A.sales[b])} cr). **Costs.** Fees and commission at ${CB.feesPct}% of revenue; employee cost incl. ESOP ₹${CB.employee.map(n0).join(' / ')} cr (the CFO guided "about Rs11 billion" for FY27); other expenses incl. IPL ₹${CB.otherExp.map(n0).join(' / ')} cr. EBITDA margin ${F.ebitdaMargin.map(m => `${n1(m)}%`).join(' / ')} (FY26 ${n1(A.ebitdaMargin[b])}%). **Below EBITDA.** Finance cost ₹${F.interest.map(n0).join(' / ')} cr as the funding book grows; depreciation ₹${F.dep.map(n0).join(' / ')} cr; tax ${X.AS.taxRate}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr; EPS ₹${F.eps.map(n2).join(' / ')} on ${n2(X.sh)} cr shares.` },
    { exhibit: { type: 'table', title: 'GAM vs the brokers whose estimates we read', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'JM FY28E'], rows: [
      ['Revenue from operations (₹ cr)', n0(F.sales[0]), '–', n0(F.sales[1]), '–', '–'],
      ['Net income after fees and finance cost (₹ cr)', n0(netInc(0)), n0(MO.FY27E.rev), n0(netInc(1)), n0(MO.FY28E.rev), '–'],
      ['Net profit (₹ cr)', n0(F.pat[0]), n0(MO.FY27E.pat), n0(F.pat[1]), n0(MO.FY28E.pat), '–'],
      ['EPS (₹)', n2(F.eps[0]), n1(MO.FY27E.eps), n2(F.eps[1]), n1(MO.FY28E.eps), n1(JM.FY28E.eps)],
    ], source: `MOSL 1QFY27 result update (16-Jul-2026; ${MO.note}); JM Financial (18-Apr-2026; ${JM.note}); GAM Research. Our net income is revenue less fees at ${CB.feesPct}% and finance cost, to compare with MOSL's basis` } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, split-adjusted)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 4, b + 1), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'FY28E EPS: GAM vs the street', unit: '₹ per share', x: ['GAM', 'MOSL', 'JM Financial'], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 100) / 100, MO.FY28E.eps, JM.FY28E.eps], fmt: 'n2' }], labels: 'all', highlight: 'GAM', source: 'Broker notes as above; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our FY27E EPS (₹{{F.eps.0|n2}}) is ${pcs(F.eps[0], MO.FY27E.eps)} against MOSL's and our FY28E EPS ${pcs(F.eps[1], MO.FY28E.eps)} and ${pcs(F.eps[1], JM.FY28E.eps)} against MOSL and JM. Almost all of the gap is orders: both notes were written before the July-August updates, when average daily orders fell from ${P.adoQ1Mn} mn (Q1) to ${P.adoAug26Mn} mn (August); JM assumed 7.3 mn and 8.4 mn a day for FY27-28E. Our interest income (₹${n0(RB.interest[0])} cr in FY27E) is close to MOSL's ₹2,063 cr. If ESOP cost sits outside the CFO's "about Rs11 billion" employee guidance, FY27E EPS would be ~₹1.3 lower (see Conflicts). The rating table shows orders at Q1's rate kept for the year.` },
  ],
};
module.exports = { forecasts };
