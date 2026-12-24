// KFin Technologies (KFINTECH) report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./KFINTECH.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const MO = D.street.estimates.find(e => /MOSL/.test(e.broker)), EM = D.street.estimates.find(e => /Emkay/.test(e.broker));
const key = k => (k === 'rev' ? 'sales' : k);
const cell = (o, k, f) => (o && o[k] != null ? f(o[k]) : 'n.d.');
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), cell(MO.FY27E, k, f), cell(EM.FY27E, k, f), f(F[key(k)][1]), cell(MO.FY28E, k, f), cell(EM.FY28E, k, f)];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E; below the street and guidance in FY27E`,
  blocks: [
    { p: `Revenue ₹${F.sales.map(n0).join(' / ')} cr (FY27-29E; growth ${F.salesGrowth.map(n1).join('% / ')}%), built from the four lines in the segment chapters. EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%: FY27E stays below FY26's ${n1(A.ebitdaMargin[b])}% because Ascent is in for a full year at a low margin and the MF yield keeps falling; it recovers as Ascent's margin and the cost programme improve. EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr. Depreciation ₹${F.dep.map(n0).join(' / ')} cr (incl. Ascent amortisation); other income ₹${F.otherIncome.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}); Sep-28E ₹${n2(epsSep28)}. Capex ₹${F.capex.map(n0).join(' / ')} cr; payout ${AS.payout}%.` },
    { exhibit: { type: 'table', title: 'GAM vs the two brokers whose estimates we found (MOSL 27-Jul-2026, Emkay 28-Jul-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'Emkay FY27E', 'GAM FY28E', 'MOSL FY28E', 'Emkay FY28E'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
      ['GAM EPS vs broker', '', pcs(F.eps[0], MO.FY27E.eps), pcs(F.eps[0], EM.FY27E.eps), '', pcs(F.eps[1], MO.FY28E.eps), pcs(F.eps[1], EM.FY28E.eps)],
    ], source: 'MOSL and Emkay Q1FY27 result updates; GAM Research. n.d. = not in the note we read' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2, b + 1), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'EBITDA margin: down in FY27E, back to ~40% by FY29E', unit: 'EBITDA ÷ revenue (%)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Margin', values: [...A.ebitdaMargin.slice(b - 2, b + 1), ...F.ebitdaMargin].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our FY27E EPS is ${pcs(F.eps[0], MO.FY27E.eps)} against MOSL and ${pcs(F.eps[0], EM.FY27E.eps)} against Emkay; FY28E ${pcs(F.eps[1], MO.FY28E.eps)} and ${pcs(F.eps[1], EM.FY28E.eps)}. Our FY27E revenue is ${pcs(F.sales[0], MO.FY27E.rev)} against MOSL and ${pcs(F.sales[0], EM.FY27E.rev)} against Emkay (their line-by-line forecasts were not in the notes we read), and our margin is lower: MOSL has ${n1(MO.FY27E.ebitda / MO.FY27E.rev * 100)}% for FY27E, close to management's 40%, against our ${F.ebitdaMargin[0]}% after Q1FY27's ${X.Q1.ebitdaMargin}%. On their earnings our multiple gives ~₹${n0(X.VAR3[0].tp)}; the difference from the street's targets is earnings, not the multiple (both pay 38-39x FY28E against our ${X.pem.base}x on Sep-28E).` },
  ],
};
module.exports = { forecasts };
