// 360 ONE WAM report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./360ONE.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, epsSep28, epsCagr, MO, bridge, BR, FY26 } = X;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const ours = { revOps: bridge.rev, pat: F.pat, eps: F.eps };
const row = (lab, k, f = n0) => [lab, f(ours[k][0]), f(MO.FY27E[k]), pcs(ours[k][0], MO.FY27E[k]), f(ours[k][1]), f(MO.FY28E[k]), pcs(ours[k][1], MO.FY28E[k])];
const moShares = MO.FY28E.pat / MO.FY28E.eps;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(epsCagr)}% a year to ₹${n2(F.eps[2])} in FY29E, in line with MOSL per share`,
  blocks: [
    { p: `Average ARR AUM grows ${BR.avgArrGrowthPct.join('% / ')}% (FY27-29E) to ₹${bridge.avg.map(v => (v / 100000).toFixed(2)).join(' / ')} lakh crore, at a fee rate ex-carry of ${BR.retExCarryPct.join('% / ')}%; carry ₹${BR.carry.join(' / ')} cr; TBR ₹${BR.tbr.join(' / ')} cr. Revenue from operations (company basis) ₹${bridge.rev.map(n0).join(' / ')} cr (FY26 ₹${n0(FY26.revOps)} cr). Other income ₹${BR.otherIncome.join(' / ')} cr; cost-to-income ${BR.costIncomePct.join('% / ')}%; profit before tax ₹${F.pbt.map(n0).join(' / ')} cr; tax ${AS.taxRate.join('% / ')}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr; EPS ₹${F.eps.map(n2).join(' / ')} (FY26 ₹${n2(A.eps[b])}) on ${n1(X.sh)} cr shares (warrants excluded); Sep-28E EPS ₹${n2(epsSep28)}. Dividend ₹${F.dps.map(n0).join(' / ')} a share at a ${AS.payout.join('% / ')}% payout.` },
    { exhibit: { type: 'table', title: `GAM vs MOSL, the broker whose full estimates we found (${MO.broker.replace('MOSL ', '').replace(/[()]/g, '')})`, head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM vs MOSL', 'GAM FY28E', 'MOSL FY28E', 'GAM vs MOSL'], rows: [
      row('Revenue from operations, company basis (₹ cr)', 'revOps'), row('Net profit (₹ cr)', 'pat'), row('EPS (₹)', 'eps', n1),
    ], source: `${MO.src}; GAM Research. MOSL's EPS implies ~${n1(moShares)} cr shares (warrants converted); ours uses ${n1(X.sh)} cr` } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹, split- and bonus-adjusted)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Profit before tax: recurring vs the rest', unit: '₹ crore, company basis (GAM split: TBR, carry and other income at the same cost ratio)', x: YRS, series: [{ name: 'From recurring fees ex-carry', values: bridge.arrEx.map((v, i) => Math.round(v * (1 - BR.costIncomePct[i] / 100))), fmt: 'num' }, { name: 'From carry, TBR and other income', values: YRS.map((y, i) => Math.round((BR.carry[i] + BR.tbr[i] + BR.otherIncome[i]) * (1 - BR.costIncomePct[i] / 100))), fmt: 'num' }], labels: 'all', source: 'GAM estimates' },
    ] },
    { callout: `**Where we differ.** MOSL expects net flows of 15-18% of opening AUM and cost-to-income near 48% by FY28E; we use ~13% flows plus markets (average ARR AUM +${BR.avgArrGrowthPct[0]}% / +${BR.avgArrGrowthPct[1]}%) and ${BR.costIncomePct[1]}% in FY28E. MOSL's profit is higher (FY28E ${pcs(F.pat[1], MO.FY28E.pat)} for us), but on its larger share count its EPS (₹${MO.FY28E.eps}) is close to ours (₹${n2(F.eps[1])}). JM Financial (Apr-2026) had FY28E EPS of ₹45; the note reported as UBS's ₹38.7. Our FY26-29E EPS growth is ~${Math.round(epsCagr)}% a year; Kotak cites 20-25% profit growth.` },
  ],
};
module.exports = { forecasts };
