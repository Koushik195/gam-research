// ICICI Lombard report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./ICICIGI.ctx');
const { F, AS, K, MO, EM, HS, n0, n1, n2, pc } = X;
const sh = AS.base.shares;
const d = (a, z) => pc((a / z - 1) * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our FY28E EPS of ₹${n2(F.eps[1])} is in line with Emkay and 7-9% below MOSL and HSIE: we assume no motor TP tariff hike`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (Indian GAAP, ₹ crore unless stated)', head: ['', 'FY26A', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gross written premium', n0(K.FY26.gwp), '{{F.gwp.0|num}}', '{{F.gwp.1|num}}', '{{F.gwp.2|num}}'],
      ['  growth', '+8.4%', `+${AS.gwpGrowth[0]}%`, `+${AS.gwpGrowth[1]}%`, `+${AS.gwpGrowth[2]}%`],
      ['Net written premium', n0(K.FY26.nwp), '{{F.nwp.0|num}}', '{{F.nwp.1|num}}', '{{F.nwp.2|num}}'],
      ['Net earned premium', n0(K.FY26.nep), '{{F.nep.0|num}}', '{{F.nep.1|num}}', '{{F.nep.2|num}}'],
      ['Claims ratio', '71.1%', `${AS.lossRatio[0]}%`, `${AS.lossRatio[1]}%`, `${AS.lossRatio[2]}%`],
      ['Combined ratio', '103.4%', '{{F.combinedRatio.0|pct}}', '{{F.combinedRatio.1|pct}}', '{{F.combinedRatio.2|pct}}'],
      ['Underwriting result', n0(K.FY26.uwResult), '{{F.uwResult.0|num}}', '{{F.uwResult.1|num}}', '{{F.uwResult.2|num}}'],
      ['Investment income', n0(K.FY26.investmentIncome), '{{F.investmentIncome.0|num}}', '{{F.investmentIncome.1|num}}', '{{F.investmentIncome.2|num}}'],
      ['  yield on average book', '8.6%', `${AS.investmentYield[0]}%`, `${AS.investmentYield[1]}%`, `${AS.investmentYield[2]}%`],
      ['Profit before tax', '3,659', '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      { hl: true, cells: ['**Net profit**', `**${n0(K.FY26.pat)}**`, '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**'] },
      ['EPS (₹)', n2(K.FY26.eps), '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      ['ROE', '17.8%', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
      ['Book value / share (₹)', n1(K.FY26.bvps), '{{F.bvps.0|num}}', '{{F.bvps.1|num}}', '{{F.bvps.2|num}}'],
      ['Dividend / share (₹)', '13.50', '{{F.dps.0|n2}}', '{{F.dps.1|n2}}', '{{F.dps.2|n2}}'],
    ], source: `Company and MOSL (FY26A); GAM estimates. Shares ${sh} cr` } },
    { exhibit: { type: 'table', title: 'Against the street (estimates dated on or before 30-Sep-2026)', head: ['Source', 'Date', 'FY27E EPS (₹)', 'FY28E EPS (₹)', 'GAM vs them, FY28E'], rows: [
      ['GAM Research', '30-Sep-26', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '–'],
      [`Motilal Oswal (PAT ÷ ${sh} cr shares; GAM arithmetic)`, '29-Sep-26', n2(MO.patFY27E / sh), n2(MO.patFY28E / sh), d(F.eps[1], MO.patFY28E / sh)],
      ['Emkay', '16-Jul-26', n2(EM.epsFY27E), n2(EM.epsFY28E), d(F.eps[1], EM.epsFY28E)],
      ['HDFC Securities (summary)', '16-Jul-26', n2(HS.epsFY27E), n2(HS.epsFY28E), d(F.eps[1], HS.epsFY28E)],
    ], source: 'Broker notes and summaries as cited in deep.json; no dated consensus EPS found' } },
    { callout: `**Where we differ.** Our FY27E EPS (₹{{F.eps.0|n2}}) is the lowest of the four (Emkay ₹${n2(EM.epsFY27E)}, HSIE ₹${n2(HS.epsFY27E)}, MOSL ₹${n2(MO.patFY27E / sh)}): like them we carry Q1 as reported, but we assume a lower investment yield (8.2%) for the year. For FY28E we are close to Emkay and below MOSL and HSIE, which assume a faster fall in the combined ratio (MOSL 102.2%, ours {{F.combinedRatio.1|pct}}). A motor TP tariff hike (not in our forecasts) would close part of the gap.` },
  ],
};

module.exports = { forecasts };
