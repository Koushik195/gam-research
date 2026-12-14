// P&G Hygiene and Health Care report, part 4b: our forecasts (product build, margin, other-income build) against the street.
const X = require('./PGHH.ctx');
const { C, F, SC, AS, BL, build, YRS, A, b, n0, n1, pc, pc1, openCash, oiTreas, OIN, ttmOi, oiBuildUp, oiRecurring, TR, epsSep, ST, Q1 } = X;
const MO = ST[0], row = (name, vals, note = '') => [name, ...vals, note], g3 = k => BL.growth[k].map(v => `+${v}%`).join(' / ');
const MOS = { sales: [4507.7, 4821.9], margin: [26.1, 26.7], eps: [MO.eps.FY27E, MO.eps.FY28E], impl: MO.tp / MO.eps.FY28E }, vs = (a, c) => pc1((a / c - 1) * 100);
const q24 = (F.sales[0] - Q1.revenue) / (A.sales[b] - 937.03) * 100 - 100;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS falls ${n0(Math.abs(F.epsGrowth[0]))}% in FY27E and is back at the FY26 level only in FY28E; we are about ${n0(Math.abs((F.eps[0] / MOS.eps[0] - 1) * 100))}% below the one broker we can compare with`,
  blocks: [
    { p: `We forecast the two product lines and check that they add up to the model's revenue. **Hygiene** grows ${g3('hygiene')} and **health care** ${g3('healthcare')}. The EBITDA margin falls to {{F.ebitdaMargin.0|pct}} in FY27E from ${n1(A.ebitdaMargin[b])}% and recovers to {{F.ebitdaMargin.2|pct}} by FY29E. Depreciation is ${AS.depRateOnGrossBlock}% of gross fixed assets, capex ₹${AS.capex.join(' / ')} cr, tax ${AS.taxRate[0]}% and payout ${AS.payout[0]}%. All growth rates compare 12 months with 12 months.` },
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      row('Revenue', [n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'], 'Sum of the two product lines'),
      row('growth', [pc1(A.salesGrowth[b]), '{{F.salesGrowth.0|chg}}', '{{F.salesGrowth.1|chg}}', '{{F.salesGrowth.2|chg}}'], `Q1FY27 ${pc1(Q1.revenueYoY)}; FY27E needs ${pc1(q24)} in the other three quarters`),
      row('Hygiene', [n0(BL.base.hygiene), ...build.hygiene.map(n0)], 'Share still slipping in FY27E; period pants and night pads after'),
      row('Health care', [n0(BL.base.healthcare), ...build.healthcare.map(n0)], 'Poor monsoon in FY27E; normal season after'),
      row('EBITDA margin', [`${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'], 'Resin, pulp and higher brand spending in FY27E'),
      row('EBITDA', [n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}']),
      row('Depreciation', [n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'], 'Q1FY27 ₹9.6 cr'),
      row('Other income', [n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'], 'Built below'),
      row('Finance cost', [n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'], 'Interest on employee benefits and tax; no debt'),
      { hl: true, cells: row('**Net profit**', [`**${n0(A.pat[b])}**`, '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**']) },
      row('EPS (₹)', [n1(A.eps[b]), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'], `Sep-28E EPS ₹${n1(epsSep.base)} (half FY28E + half FY29E)`),
      row('EPS growth', [pc1(A.epsGrowth[b]), '{{F.epsGrowth.0|chg}}', '{{F.epsGrowth.1|chg}}', '{{F.epsGrowth.2|chg}}'], 'FY26 vs comparable FY25'),
      row('Dividend per share (₹)', ['255', '{{F.dps.0|num}}', '{{F.dps.1|num}}', '{{F.dps.2|num}}'], 'FY26 includes a ₹25 special; we forecast none'),
    ], source: 'Company; GAM Research estimates' } },
    { h: 'Other income: built from parts' },
    { exhibit: { type: 'table', title: 'Other income build (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Source'], wide: [4], rows: [
      ['Opening (March) net cash', ...openCash.map(n0), `Company cash and deposits at Mar-26: ₹${n0(TR.mar26.cashEq)} cr`],
      [`× yield ${AS.treasuryYield[0]}%`, ...oiTreas.map(n1), 'Lower than the ~4.9% we estimate for FY26, after cuts in bank deposit rates'],
      ['+ interest on cash built up between dividends', ...AS.otherIncome.map(v => n1(v - oiRecurring)), `Average balance ~₹${n0(TR.avgFy27E)} cr (our estimate) less the opening balance, × ${AS.treasuryYield[0]}% = ₹${n1(oiBuildUp)} cr`],
      ['+ recurring items', ...YRS.map(() => n1(oiRecurring)), 'AR FY26: interest on other financial assets ₹1.7 cr, miscellaneous ₹0.5 cr'],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n1(v)}**`), `FY26 ₹${n1(OIN.fy26.total)} cr; twelve months to Jun-26 ₹${n1(ttmOi)} cr`] },
    ], source: 'AR FY26; quarterly results; GAM Research' } },
    { p: `Q1FY27 other income was ₹${n1(OIN.quarters.Q1FY27)} cr, or about ₹${n0(OIN.quarters.Q1FY27 * 4)} cr a year, in line with our FY27E figure. It is only ${n1(F.otherIncome[0] / F.pbt[0] * 100)}% of profit before tax.` },
    { h: 'Against the street' },
    { p: `Motilal Oswal's note of 29-Jul-2026 is the only dated set of estimates we could find. It was written after the Q1FY27 results and still assumes FY27 profit slightly above FY26. After a 34% fall in the first quarter that needs profit growth of about 12% in the remaining nine months. We are lower on both sales and margin.` },
    { exhibit: { type: 'table', title: 'GAM against Motilal Oswal (29-Jul-2026)', head: ['', 'GAM FY27E', 'Motilal FY27E', 'Difference', 'GAM FY28E', 'Motilal FY28E', 'Difference'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(MOS.sales[0]), vs(F.sales[0], MOS.sales[0]), n0(F.sales[1]), n0(MOS.sales[1]), vs(F.sales[1], MOS.sales[1])],
      ['EBITDA margin', `${n1(F.ebitdaMargin[0])}%`, `${MOS.margin[0]}%`, `${n1(F.ebitdaMargin[0] - MOS.margin[0]).replace('-', '−')}pp`, `${n1(F.ebitdaMargin[1])}%`, `${MOS.margin[1]}%`, `${n1(F.ebitdaMargin[1] - MOS.margin[1]).replace('-', '−')}pp`],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(F.eps[0])}**`, `**${n1(MOS.eps[0])}**`, vs(F.eps[0], MOS.eps[0]), `**${n1(F.eps[1])}**`, `**${n1(MOS.eps[1])}**`, vs(F.eps[1], MOS.eps[1])] },
    ], source: 'Motilal Oswal, 29-Jul-2026; GAM Research' } },
    { exhibit: { type: 'table', title: 'Scenarios (₹)', head: ['', 'Bear', 'Base', 'Bull'], rows: [
      ['Revenue growth FY27E / FY28E / FY29E', F.salesGrowth.map(g => pc1(g + AS.scenarios.bear.revenueGrowthDelta)).join(' / '), F.salesGrowth.map(pc1).join(' / '), F.salesGrowth.map(g => pc1(g + AS.scenarios.bull.revenueGrowthDelta)).join(' / ')],
      ['EBITDA margin', SC.bear.ebitdaMargin.map(n1).join(' / ') + '%', F.ebitdaMargin.map(n1).join(' / ') + '%', SC.bull.ebitdaMargin.map(n1).join(' / ') + '%'],
      ['EPS FY27E / FY28E / FY29E', SC.bear.eps.map(n0).join(' / '), F.eps.map(n0).join(' / '), SC.bull.eps.map(n0).join(' / ')],
      ['Sep-28E EPS', n1(epsSep.bear), n1(epsSep.base), n1(epsSep.bull)],
      { hl: true, cells: ['**Target (P/E)**', '**{{scen.bear.tp|inr}}**', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**'] },
    ], source: 'GAM Research' } },
    { callout: `**Where we could be wrong.** Up: resin costs ease and the new brand money stops the share loss, taking FY28E EPS to ₹${n0(SC.bull.eps[1])}. Down: sales stay flat and advertising has to go back to FY25 levels, leaving ₹${n0(SC.bear.eps[1])}. Q1FY27 was closer to the bear case: its margin of ${Q1.ebitdaMargin}% is below our bear assumption for the year.` },
  ],
};

module.exports = { forecasts, _u: { C, pc } };
