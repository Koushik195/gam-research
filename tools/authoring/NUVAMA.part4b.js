// Nuvama Wealth report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./NUVAMA.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, MO, bridge, BR, FY26 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const ours = { rev: bridge.rev, pat: F.pat, eps: F.eps };
const row = (lab, k, f = n0) => [lab, f(ours[k][0]), f(MO.FY27E[k]), pcs(ours[k][0], MO.FY27E[k]), f(ours[k][1]), f(MO.FY28E[k]), pcs(ours[k][1], MO.FY28E[k])];
const moShares = MO.FY28E.pat / MO.FY28E.eps;
const segPbt = YRS.map((y, i) => Math.round(bridge.pbt[i]));

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, ~9% below MOSL in FY28E`,
  blocks: [
    { p: `Company-basis revenue ₹${bridge.rev.map(n0).join(' / ')} cr (FY27-29E; FY26 ₹${n0(FY26.rev)} cr): Nuvama Wealth ₹${BR.nw.map(n0).join(' / ')} cr, Nuvama Private ₹${BR.np.map(n0).join(' / ')} cr, asset services ₹${BR.as.map(n0).join(' / ')} cr, capital markets ₹${BR.cm.map(n0).join(' / ')} cr, asset management ₹${BR.am.join(' / ')} cr. Cost-to-income ${BR.costIncomePct.join('% / ')}%; associates and JV ₹${BR.associates.join(' / ')} cr; profit before tax ₹${segPbt.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr; EPS ₹${F.eps.map(n2).join(' / ')} (FY26 ₹${n2(A.eps[b])}) on ${n1(X.sh)} cr shares; Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n0).join(' / ')} a share at a ${AS.payout.join('% / ')}% payout. No ESAR cost or dilution is included (not disclosed by 30-Sep-2026).` },
    { exhibit: { type: 'table', title: `GAM vs MOSL, the broker whose full estimates we found (${MO.broker.replace('MOSL ', '').replace(/[()]/g, '')})`, head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue, company basis (₹ cr)', 'rev'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: `${MO.src}; GAM Research. MOSL's EPS implies ~${n1(moShares)} cr shares; ours uses ${n1(X.sh)} cr` } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(x => `${x >= 0 ? '+' : '−'}${Math.abs(Math.round(x))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, post-split)', x: [...A.labels, ...YRS], series: [{ name: 'EPS', values: [...A.eps, ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Revenue by segment, FY26 and our forecasts', unit: '₹ crore, company basis', x: ['FY26', ...YRS], series: [{ name: 'Wealth', values: [FY26.wm, ...bridge.wm.map(Math.round)], fmt: 'num' }, { name: 'Asset services', values: [FY26.as, ...BR.as], fmt: 'num' }, { name: 'Capital markets', values: [FY26.cm, ...BR.cm], fmt: 'num' }, { name: 'Asset management', values: [FY26.am, ...BR.am], fmt: 'num' }], labels: 'none', source: 'Company FY26 deck; GAM estimates' },
    ] },
    { callout: `**Where we differ.** MOSL expects revenue to grow ~23% a year over FY26-28E (₹${n0(MO.FY28E.rev)} cr in FY28E) as asset services recovers and the equity capital-markets pipeline reopens; we have ₹${n0(bridge.rev[1])} cr (${pcs(bridge.rev[1], MO.FY28E.rev)}), with capital markets near guidance (~₹180 cr a quarter) and asset services slowing as collateral moves from cash to government securities. Our FY28E profit is ${pcs(F.pat[1], MO.FY28E.pat)} against MOSL. Investec (press summary) expected revenue and profit growth of ~16% and ~18% a year over FY26-29E, close to ours. Our FY26-29E EPS growth is ~${Math.round(epsCagr)}% a year.` },
  ],
};
module.exports = { forecasts };
