// IEX report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./IEX.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, vol, paise } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const PL = D.street.estimates.find(e => /PL/.test(e.broker)), JM = D.street.estimates.find(e => /JM/.test(e.broker));
const key = k => (k === 'rev' ? 'sales' : k);
const row = (lab, k, f = n0) => [lab, f(F[key(k)][0]), f(PL.FY27E[k]), pcs(F[key(k)][0], PL.FY27E[k]), f(F[key(k)][1]), f(PL.FY28E[k]), pcs(F[key(k)][1], PL.FY28E[k]), f(JM.FY28E[k])];
const RB = AS.revenueBuild;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])}, in line with PL for FY27-28E; we add coupling in FY29E`,
  blocks: [
    { p: `Volume (electricity plus certificates) grows ${RB.volumeGrowthPct.join('% / ')}% to ${vol.map(n0).join(' / ')} BU in FY27-29E (FY26: ${n1(RB.baseFy26.volumeBu)} BU; Q1FY27 +16%, August +20%). Revenue per unit falls ${RB.paiseGrowthPct.map(Math.abs).join('% / ')}% to ${paise.map(n2).join(' / ')} paise as renewable-energy certificates (which earn more per unit) shrink and, in FY29E, as Day-Ahead Market coupling takes volume and puts pressure on the fee. That gives revenue of ₹${F.sales.map(n0).join(' / ')} cr (growth ${F.salesGrowth.map(n1).join('% / ')}%). EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}%. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (treasury on own cash at ${AS.treasuryYield[0]}%, float income on clients' money, and the IGX share); tax ${AS.taxRate}%. EPS ₹${F.eps.map(n2).join(' / ')} (FY26: ₹${n2(A.eps[b])}), +${Math.round(epsCagr)}% a year; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n2).join(' / ')} a share at a ${AS.payout}% payout.` },
    { exhibit: { type: 'table', title: 'GAM vs PL (25-Jul-2026, the only full post-Q1 note we found) and JM (6-Jan-2026)', head: ['', 'GAM FY27E', 'PL FY27E', 'GAM vs PL', 'GAM FY28E', 'PL FY28E', 'GAM vs PL', 'JM FY28E'], rows: [
      row('Revenue (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: 'PL IEX Q1FY27 result update (25-Jul-2026), standalone; JM Financial initiation (6-Jan-2026), consolidated; GAM Research (consolidated)' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, bonus-adjusted, consolidated)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2, b + 1), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Volume up, revenue per unit down', unit: 'Traded volume (BU)', x: ['FY26', ...YRS], series: [{ name: 'Volume', values: [RB.baseFy26.volumeBu, ...vol].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { callout: `**Where we differ.** For FY27-28E we are within a few per cent of PL on profit (our numbers are consolidated, so they include IGX; PL's are standalone). JM's FY28E (EPS ₹${n1(JM.FY28E.eps)}) is lower because, in January, it assumed coupling from FY28 with IEX's share falling to ~75%; PL now puts coupling in FY28-29. We hold FY28E close to PL and put the coupling hit in FY29E, when our revenue grows only ${n1(F.salesGrowth[2])}% and EPS is flat. If coupling comes a year earlier, FY28E EPS falls by about ₹${n2(X.coupleCut)} (valuation chapter).` },
  ],
};
module.exports = { forecasts };
