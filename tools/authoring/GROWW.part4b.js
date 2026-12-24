// Groww report, part 4b: our forecasts vs the street (MOSL 15-Jul-2026, read in full; JM 16-Jul-2026, Sep-28E EPS from a press report).
const X = require('./GROWW.ctx');
const { F, A, b, n0, n1, n2, YRS, D, epsCagr, RB, CB, AS, MO, epsSep28 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const JM = D.street.estimates.find(e => e.broker === 'JM Financial');

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ${pcs(F.eps[1], MO.FY28E.eps)} against MOSL in FY28E`,
  blocks: [
    { p: `**Revenue.** Broking ₹${RB.broking.map(n0).join(' / ')} cr, MTF ₹${RB.mtf.map(n0).join(' / ')} cr, float ₹${RB.float.map(n0).join(' / ')} cr, credit ₹${RB.credit.map(n0).join(' / ')} cr and other ₹${RB.other.map(n0).join(' / ')} cr give revenue of ₹${F.sales.map(n0).join(' / ')} cr in ${YRS.join(' / ')} (growth ${F.salesGrowth.map(g => `${n1(g)}%`).join(', ')}; FY26 ₹${n0(A.sales[b])} cr). **Costs.** Employee incl. ESOP ₹${CB.employee.map(n0).join(' / ')} cr; marketing ₹${CB.marketing.map(n0).join(' / ')} cr (guided ₹450-500 cr, a little more for new brands); technology and transaction charges ₹${CB.techTxn.map(n0).join(' / ')} cr; other incl. credit impairment ₹${CB.other.map(n0).join(' / ')} cr. EBITDA margin ${F.ebitdaMargin.map(m => `${n1(m)}%`).join(' / ')} (FY26 ${n1(A.ebitdaMargin[b])}%, Q1FY27 ${n1(X.Q1.ebitdaMargin)}%). **Below EBITDA.** Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (treasury on own investments); finance cost ₹${F.interest.map(n0).join(' / ')} cr; depreciation ₹${F.dep.map(n0).join(' / ')} cr; tax ${AS.taxRate}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr; EPS ₹${F.eps.map(n2).join(' / ')} on ${n1(X.sh)} cr shares.` },
    { exhibit: { type: 'table', title: 'GAM vs the brokers whose estimates we read', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'GAM Sep-28E', 'JM Sep-28E'], rows: [
      ['Revenue from operations (₹ cr)', n0(F.sales[0]), n0(MO.FY27E.rev), n0(F.sales[1]), n0(MO.FY28E.rev), '–', '–'],
      ['Net profit (₹ cr)', n0(F.pat[0]), n0(MO.FY27E.pat), n0(F.pat[1]), n0(MO.FY28E.pat), n0(X.patSep28), '–'],
      ['EPS (₹)', n2(F.eps[0]), n1(MO.FY27E.eps), n2(F.eps[1]), n1(MO.FY28E.eps), n2(epsSep28), n1(JM.SEP28E.eps)],
    ], source: `MOSL 1QFY27 result update (15-Jul-2026; ${MO.note}); JM Financial (16-Jul-2026; ${JM.note}); GAM Research` } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, Screener basis); FY24 is the exit-tax loss', x: [...A.labels, ...YRS], series: [{ name: 'EPS', values: [...A.eps, ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'FY28E EPS: GAM vs MOSL', unit: '₹ per share', x: ['GAM', 'MOSL'], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 100) / 100, MO.FY28E.eps], fmt: 'n2' }], labels: 'all', highlight: 'GAM', source: 'MOSL 15-Jul-2026; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our revenue is ${pcs(F.sales[0], MO.FY27E.rev)} against MOSL in FY27E and ${pcs(F.sales[1], MO.FY28E.rev)} in FY28E; our profit ${pcs(F.pat[0], MO.FY27E.pat)} and ${pcs(F.pat[1], MO.FY28E.pat)}. Most of the gap is broking: we assume Q1FY27's volatility fades (the CFO said it helped; July turnover was lower), MOSL assumes orders grow over 20% a year. Our EPS also uses all ${n1(X.sh)} cr shares in issue (MOSL's basis is not stated). JM's Sep-28E EPS of ₹${n1(JM.SEP28E.eps)} (as reported) is far above both; we record it, but cannot reconcile it without the note.` },
  ],
};
module.exports = { forecasts };
