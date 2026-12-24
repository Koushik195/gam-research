// NSE (544937) report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./544937.ctx');
const { D, F, AS, A, b, n0, n1, n2, YRS, RB, epsSep28, epsCagr, optRev, cashRev, futRev } = X;
const E = n => D.street.estimates.find(e => e.broker.startsWith(n));
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} (FY27-29E), ~${Math.round(epsCagr)}% a year from a normalised FY26, a little below the street`,
  blocks: [
    { p: `Revenue ₹${F.sales.map(n0).join(' / ')} cr (FY27-29E; growth ${F.salesGrowth.map(n1).join('% / ')}%): options ₹${optRev.map(n0).join(' / ')} cr, cash ₹${cashRev.map(n0).join(' / ')} cr, futures ₹${futRev.map(n0).join(' / ')} cr and non-transaction ₹${RB.nonTxn.map(n0).join(' / ')} cr (build in the options and other-business chapters). EBITDA margin ${AS.ebitdaMargin.join('% / ')}% with no settlements or extra Core SGF contributions (FY26 reported ${n1(A.ebitdaMargin[b])}%; ~77% without its one-offs). Other income ₹${F.otherIncome.map(n0).join(' / ')} cr: ${AS.treasuryYield[0]}% on own net cash of ~₹${n0(X.ownCash0)} cr at Mar-2026, growing with retained profit, plus associates. Tax ${AS.taxRate[0]}%. Net profit ₹${F.pat.map(n0).join(' / ')} cr; EPS ₹${F.eps.map(n2).join(' / ')} (FY26 reported ₹${n2(A.eps[b])}, normalised ~₹${n2(X.normEps26)}); Sep-28E ₹${n2(epsSep28)}. Payout ${AS.payout[0]}%.` },
    { exhibit: { type: 'table', title: 'GAM vs the earnings the street implies (notes standing on 30-Sep-2026)', head: ['Broker', 'Their EPS', 'Year', 'GAM EPS', 'GAM vs them'], rows: [
      ['Asian Markets Securities (stated)', n2(E('Asian').FY28E.eps), 'FY28E', n2(F.eps[1]), pcs(F.eps[1], E('Asian').FY28E.eps)],
      ['Emkay (target ÷ 38x)', n2(E('Emkay').Sep28E.eps), 'Sep-28E', n2(epsSep28), pcs(epsSep28, E('Emkay').Sep28E.eps)],
      ['PL Capital (target ÷ 35x)', n2(E('PL').FY29E.eps), 'FY29E', n2(F.eps[2]), pcs(F.eps[2], E('PL').FY29E.eps)],
      ['Macquarie (issue price ÷ 29.5x)', n2(E('Macquarie').FY29E.eps), 'FY29E', n2(F.eps[2]), pcs(F.eps[2], E('Macquarie').FY29E.eps)],
    ], source: 'Business Today and Goodreturns summaries of the 24-Sep-2026 initiations; implied EPS is our arithmetic from the stated targets and multiples; GAM Research' } },
    { pair: [
      { type: 'column', title: `EPS: ${F.epsGrowth.map(g => `${g >= 0 ? '+' : '−'}${Math.abs(Math.round(g))}%`).join(', ')} in FY27-29E`, unit: 'EPS (₹; FY24-26 reported, with one-offs)', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 2), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'RHP; Screener.in; GAM estimates' },
      { type: 'column', title: 'Other income stays ~14% of profit before tax', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'Operating profit after depreciation and interest', values: [Math.round(A.pbt[b] - A.otherIncome[b]), ...F.ebitda.map((e, i) => Math.round(e - F.dep[i] - F.interest[i]))], fmt: 'num' }, { name: 'Other income', values: [Math.round(A.otherIncome[b]), ...F.otherIncome.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (FY26 other income includes the NSDL gain)' },
    ] },
    { callout: `**Where we differ.** Our EPS is a few per cent below the earnings the street's targets imply: we grow revenue ~${Math.round(X.revCagr)}% a year (FY26-29E) against 11-12% at PL Capital, Emkay and Macquarie, because we assume NSE keeps losing some index-options share. The larger difference is the multiple: the street pays 35-40x; the peer set's own forward multiple at 30-Sep is ${n1(X.medPe)}x.` },
  ],
};
module.exports = { forecasts };
