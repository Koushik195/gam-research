// NSDL (544467) report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./544467.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, segRev, segEb } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const MO = D.street.estimates.find(e => /MOSL/.test(e.broker));
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(MO.FY27E[k]), pcs(F[key(k)][0], MO.FY27E[k]), f(F[key(k)][1]), f(MO.FY28E[k]), pcs(F[key(k)][1], MO.FY28E[k])];
const mg = k => segEb(k).map((e, i) => n1(e / segRev(k)[i] * 100));

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, with margins recovering from FY28E`,
  blocks: [
    { p: `Revenue ₹${F.sales.map(n0).join(' / ')} cr (FY27-29E; growth ${F.salesGrowth.map(n1).join('% / ')}%). The depository grows ${AS.segments.find(s => s.key === 'dp').growth.join('% / ')}% on custody (more value held, more accounts) and a recovery in IPOs; NDML ${AS.segments.find(s => s.key === 'dm').growth.join('% / ')}%; the bank ${AS.segments.find(s => s.key === 'bs').growth.join('% / ')}% (FY27E includes the Q1 card project). Segment EBITDA margins: depository ${mg('dp').join('% / ')}%, NDML ${mg('dm').join('% / ')}%, bank ${mg('bs').join('% / ')}%. Group EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr (${F.ebitdaMargin.map(n1).join('% / ')}% of the gross revenue). Other income ₹${F.otherIncome.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); Sep-28E ₹${n2(epsSep28)}.` },
    { exhibit: { type: 'table', title: 'GAM vs the only broker whose full estimates we found (MOSL, 1-Aug-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: 'MOSL Q1FY27 result update (1-Aug-2026); GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Other income stays about a quarter of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Operating profit after depreciation and interest', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our profit and EPS are within ~2% of MOSL's for FY27-28E. Our revenue is lower because we grow the payments bank more slowly after the one-off card project (MOSL's FY28E revenue implies a much larger bank); since the bank's margin is thin, that barely moves profit. The difference with the street is the multiple, not earnings: MOSL pays 40x FY28E and ICICI Securities 35x, against our ${X.pem.base}x on Sep-28E.` },
  ],
};
module.exports = { forecasts };
