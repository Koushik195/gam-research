// HEXT report, part 3b: forecasts (US$ build, P&L, other-income build, GAM vs street). As of 30-Sep-2026.
const X = require('./HEXT.ctx');
const { A, F, b, n0, n1, n2, YRS, usd, usdGrowth, fxPath, ebitM, OI, TY, T0, mosl, isec, Y25, UB } = X;
const ebit25 = (A.ebitda[b] - A.dep[b]) / A.sales[b] * 100;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Forecasts: EPS ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])}, below the street because growth and margins are lower`,
  blocks: [
    { p: `We build revenue in US dollars by vertical (CY26E = reported H1 + our H2) and convert at ₹95.0 for H2CY26, ₹96.4 for CY27 and ₹97.8 for CY28. US$ revenue grows ${usdGrowth.map(n1).join('% / ')}% (CY26-28E): CY26E below the 6-7% CC guide (Q3 +2.0%, Q4 +0.7% QoQ), then a recovery on the consolidation wins that is held back by AI price give-backs. Rupee revenue grows faster in CY26E (+${n1(F.salesGrowth[0])}%) because the CY25 average rate was ~₹87.4. EBIT margin ${ebitM.map(n1).join('% / ')}% (H1CY26 13.5%; CY25 ${n1(ebit25)}% after one-offs, 14.3% before). Other income is built from its parts (table below): negative in CY26E on hedge losses, small after. Tax 25.5%; payout 70% in CY26E (₹8.50 first interim already paid), 55% after. No acquisitions, no buybacks, no exceptional items.` },
    { exhibit: { type: 'table', title: 'The model in one table (₹ crore unless stated)', head: ['', 'CY25', ...YRS], rows: [
      ['US$ revenue (m)', n1(UB.cy25UsdM), ...usd.map(u => n1(u.tot))],
      ['US$ growth', '+7.6%', ...usdGrowth.map(g => `+${n1(g)}%`)],
      ['INR/US$ (average)', n2(fxPath[0]), ...fxPath.slice(1).map(n2)],
      ['Revenue', n0(A.sales[b]), ...F.sales.map(n0)],
      ['EBIT (after D&A)', n0(A.ebitda[b] - A.dep[b]), ...F.ebit.map(n0)],
      ['EBIT margin', `${n1(ebit25)}%`, ...ebitM.map(m => `${n1(m)}%`)],
      ['Other income', n0(A.otherIncome[b]), ...F.otherIncome.map(n0)],
      ['Finance cost', n0(A.interest[b]), ...F.interest.map(n0)],
      ['Net profit (attributable)', n0(A.pat[b]), ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(A.eps[b])}**`, ...F.eps.map(e => `**${n2(e)}**`)] },
      ['EPS growth', `+${n1(A.epsGrowth[b])}%`, ...F.epsGrowth.map(g => `${g >= 0 ? '+' : ''}${n1(g)}%`)],
      ['Dividend per share (₹)', '11.50 (paid)', ...F.dps.map(n2)],
      ['Net treasury at year-end (cash − leases − earn-outs)', n0(T0), ...F.treasury.map(n0)],
      ['ROE', `${n1(A.roe[b])}%`, ...F.roe.map(r => `${n1(r)}%`)],
    ], source: 'Screener.in (CY25, consolidated; other income includes the ₹382 cr earn-out write-back and the −₹111 cr Labour Codes charge); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Other income, built from its parts (₹ crore)', head: ['Part', ...YRS, 'Source'], wide: [4], rows: [
      ['H1CY26 reported (Q1 −4.7 + 26.4 earn-out reversal; Q2 −50.1)', n1(OI[0].h1), '–', '–', 'Q1/Q2CY26 presentations'],
      [`Interest on cash and funds (${TY[0]}%)`, n1(OI[0].h2Interest) + ' (H2, ~₹1,600 cr)', n1(OI[1].eng + OI[1].grossUp), n1(OI[2].eng + OI[2].grossUp), 'CY25: ₹64 cr on ~₹2,060 cr (AR note 22); much of the cash is in US$'],
      ['Hedge losses', n1(OI[0].fx) + ' (US$5 m Q3 + US$3 m Q4)', n1(OI[1].fx) + ' (US$4 m)', n1(OI[2].fx), 'Guided on 30-Jul-2026; book rolls to near spot'],
      ['Miscellaneous (lease remeasurement, asset sales, other)', n1(OI[0].misc), n1(OI[1].misc), n1(OI[2].misc), 'CY25 ~₹6 cr (AR note 22)'],
      { hl: true, cells: ['**Total = model**', `**${n1(OI[0].total)}**`, `**${n1(OI[1].total)}**`, `**${n1(OI[2].total)}**`, 'Checked against the engine in HEXT.ctx.js'] },
      ['of which engine treasury income (yield × net treasury)', n1(OI[0].eng), n1(OI[1].eng), n1(OI[2].eng), `Net treasury ₹${n0(T0)} cr at Dec-25`],
    ], source: 'GAM Research. CY25 for reference: FX −₹64 cr, interest ₹52 cr, fund gains ₹12 cr, other ₹6 cr = ₹6 cr, plus the ₹382 cr earn-out write-back and −₹111 cr exceptional = Screener\'s ₹277 cr.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street', head: ['', 'GAM CY26E', 'MOSL CY26E', 'GAM CY27E', 'MOSL CY27E', 'ICICI Sec. CY27E (implied)'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), '15,429', n0(F.sales[1]), '17,042', '–'],
      ['Constant-currency / US$ growth', `+${n1(usdGrowth[0])}% (US$)`, '+6.4% (CC)', `+${n1(usdGrowth[1])}% (US$)`, '+9.7% (CC)', '–'],
      ['EBIT margin', `${n1(ebitM[0])}%`, '13.7%', `${n1(ebitM[1])}%`, '13.9%', '–'],
      ['Other income (₹ cr)', n0(F.otherIncome[0]), '−125', n0(F.otherIncome[1]), '−17', '–'],
      { hl: true, cells: ['**EPS (₹)**', `**${n2(F.eps[0])}**`, `**${n1(mosl.eps.CY26E)}**`, `**${n2(F.eps[1])}**`, `**${n1(mosl.eps.CY27E)}**`, `**~${n1(isec.eps.CY27E)}** (₹580 ÷ 20x)`] },
    ], source: 'Motilal Oswal (23-Aug-2026); ICICI Securities target and multiple (23-Aug-2026); GAM. MOSL EPS is adjusted.' } },
    { callout: `**Where we differ:** our CY27E EPS (₹${n2(F.eps[1])}) is ${n1(Math.abs((F.eps[1] / mosl.eps.CY27E - 1) * 100))}% below Motilal Oswal and ~${n1(Math.abs((F.eps[1] / isec.eps.CY27E - 1) * 100))}% below the ~₹29 implied by ICICI Securities, because we model US$ growth of ${n1(usdGrowth[1])}% (MOSL 9.7% CC) and a slower margin climb. A new CEO usually resets the first year's guidance lower; we would rather start below the street.` },
  ],
};

module.exports = { forecasts };
