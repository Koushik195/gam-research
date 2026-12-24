// Star Health report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./STARHEALTH.ctx');
const { F, AS, MO, EM, n0, n1, n2, pc, patNorm27, sh } = X;
const JM = X.ST.find(s => /JM/.test(s.broker));
const d = (a, z) => pc((a / z - 1) * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our FY28E EPS of ₹${n2(F.eps[1])} is in line with MOSL and ~1% below Emkay; we differ more on FY29E than on the near term`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (Ind AS, ₹ crore unless stated)', head: ['', 'FY26A', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['GWP, 1/n', '18,606', '{{F.gwp.0|num}}', '{{F.gwp.1|num}}', '{{F.gwp.2|num}}'],
      ['  growth', '+11%', `+${AS.gwpGrowth[0]}%`, `+${AS.gwpGrowth[1]}%`, `+${AS.gwpGrowth[2]}%`],
      ['Insurance revenue', '17,999', '{{F.nep.0|num}}', '{{F.nep.1|num}}', '{{F.nep.2|num}}'],
      ['Claims ratio', '68.2%', `${AS.lossRatio[0]}%`, `${AS.lossRatio[1]}%`, `${AS.lossRatio[2]}%`],
      ['Combined ratio', '98.9%', '{{F.combinedRatio.0|pct}}', '{{F.combinedRatio.1|pct}}', '{{F.combinedRatio.2|pct}}'],
      ['Underwriting result', '198', '{{F.uwResult.0|num}}', '{{F.uwResult.1|num}}', '{{F.uwResult.2|num}}'],
      ['Investment income', '1,091', '{{F.investmentIncome.0|num}}', '{{F.investmentIncome.1|num}}', '{{F.investmentIncome.2|num}}'],
      ['  total yield', '5.8%', `${AS.investmentYield[0]}%`, `${AS.investmentYield[1]}%`, `${AS.investmentYield[2]}%`],
      ['Profit before tax', '1,234', '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      { hl: true, cells: ['**Net profit**', '**911**', '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**'] },
      ['  normalised (8% yield)', '1,222', n0(patNorm27), '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      ['EPS (₹)', '15.49', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      ['ROE', '10.0%', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
      ['Book value / share (₹)', '163', '{{F.bvps.0|num}}', '{{F.bvps.1|num}}', '{{F.bvps.2|num}}'],
    ], source: 'Company (FY26A, Ind AS restated); GAM estimates. Shares 58.9 cr (Jun-2026)' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates dated on or before 30-Sep-2026)', head: ['Source', 'Date', 'FY27E EPS (₹)', 'FY28E EPS (₹)', 'GAM vs them, FY28E'], rows: [
      ['GAM Research', '30-Sep-26', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '–'],
      ['Motilal Oswal (PAT ÷ 58.9 cr shares; GAM arithmetic)', '30-Jul-26', n2(MO.patFY27E / sh), n2(MO.patFY28E / sh), d(F.eps[1], MO.patFY28E / sh)],
      ['Emkay', '31-Jul-26', n2(EM.epsFY27E), n2(EM.epsFY28E), d(F.eps[1], EM.epsFY28E)],
      ['JM Financial (Ind AS; pre-Q1)', '29-Apr-26', '23', '30', d(F.eps[1], JM.epsIndAsFY28E)],
    ], source: 'Broker notes as cited in deep.json; no dated consensus EPS found' } },
    { callout: `**Where we differ.** Near-term we sit with MOSL (FY27E includes Q1's mark-to-market gain) and above Emkay, which is more cautious on FY27 claims. Our FY29E EPS (₹{{F.eps.2|n2}}, +{{F.epsGrowth.2|pct}}) assumes no further claims improvement and an 8% yield; the upside case is a claims ratio that keeps falling, the downside a reversal towards 70% (risks chapter).` },
  ],
};

module.exports = { forecasts };
