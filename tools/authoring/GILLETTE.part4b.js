// Gillette India report, part 4b: our forecasts (segment build, margin, other-income build) against the street.
const X = require('./GILLETTE.ctx');
const { C, D, F, SC, AS, BL, build, YRS, A, b, n0, n1, n2, openCash, oiTreas, OIN, ttmOi, oiBuildUp, oiRecurring, TR, JUN, epsSep, ST, SHARES, FY26, COMP } = X;
const nb = ST.find(s => s.broker === 'Nirmal Bang'), yes25 = ST.find(s => s.broker === 'YES Securities' && s.date === '2025-02-26'), yesNow = ST[0];
const yesImplied = yes25.tp / parseFloat(yes25.multiple);
const row = (name, vals, note = '') => [name, ...vals, note];

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: revenue +${n0(X.cagr(A.sales[b], F.sales[2], 3))}% a year and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; there is no live street consensus to compare with`,
  blocks: [
    { p: `We forecast by segment and check that the segments add up to the model's revenue. **Grooming** grows +${BL.growth.grooming[0]}% / +${BL.growth.grooming[1]}% / +${BL.growth.grooming[2]}% and **Oral Care** +${BL.growth.oralCare[0]}% / +${BL.growth.oralCare[1]}% / +${BL.growth.oralCare[2]}%, which gives revenue of ₹{{F.sales.0|num}} cr, ₹{{F.sales.1|num}} cr and ₹{{F.sales.2|num}} cr (+{{F.salesGrowth.0|pct}}, +{{F.salesGrowth.1|pct}}, +{{F.salesGrowth.2|pct}}). The EBITDA margin goes to {{F.ebitdaMargin.0|pct}} in FY27E from ${n1(A.ebitdaMargin[b])}% in FY26 and recovers to {{F.ebitdaMargin.2|pct}} by FY29E (see Margins). Depreciation is ${AS.depRateOnGrossBlock}% of the gross block (falling, as old plant is written off), capex ₹${AS.capex.join(' / ')} cr, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. All growth rates below compare 12 months with 12 months: FY26 is a reported April-March year and FY25 is the comparable 12 months.` },
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      row('Revenue', [n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'], 'Sum of the two segments'),
      row('growth', [`+${n1(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|chg}}', '{{F.salesGrowth.1|chg}}', '{{F.salesGrowth.2|chg}}'], 'FY26 vs comparable FY25; Q1FY27 +10.8%'),
      row('Grooming', [n0(BL.base.grooming), ...build.grooming.map(n0)], `+${BL.growth.grooming.join('% / +')}%: Q1FY27 run-rate, launches, clean export base`),
      row('Oral Care', [n0(BL.base.oralCare), ...build.oralCare.map(n0)], `+${BL.growth.oralCare.join('% / +')}%: manual high single digit, power brushes fast from a small base`),
      row('EBITDA margin', [`${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'], 'Input inflation in FY27E; mix and leverage after'),
      row('EBITDA', [n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}']),
      row('Depreciation', [n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'], `Q1FY27 ₹18 cr`),
      row('Other income', [n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'], 'Built below'),
      row('Finance cost', [n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'], 'Interest on employee-benefit and disputed-tax provisions; no debt'),
      { hl: true, cells: row('**Net profit**', [`**${n0(A.pat[b])}**`, '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**']) },
      row('EPS (₹)', [n1(A.eps[b]), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'], `Sep-28E EPS ₹${n1(epsSep.base)} (half FY28E + half FY29E)`),
      row('EPS growth', [`+${n1(A.epsGrowth[b])}%`, '{{F.epsGrowth.0|chg}}', '{{F.epsGrowth.1|chg}}', '{{F.epsGrowth.2|chg}}'], 'FY26 vs comparable FY25'),
      row('Dividend per share (₹)', ['240', '{{F.dps.0|num}}', '{{F.dps.1|num}}', '{{F.dps.2|num}}'], 'FY26 includes a ₹60 special; we forecast none'),
    ], source: 'Company; GAM Research estimates' } },
    { h: 'Other income: built from parts, not plugged' },
    { exhibit: { type: 'table', title: 'Other income build (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Source'], wide: [4], rows: [
      ['Opening (March) net cash', ...openCash.map(n0), `FY27E opens with the company's ₹${n1(TR.mar26.cashEq)} cr of cash and deposits`],
      [`× yield ${AS.treasuryYield[0]}%`, ...oiTreas.map(n1), 'Q1FY27 other income ₹5.2 cr on an average balance of ~₹435 cr; FY26 deposit interest was 4.9% of the average balance'],
      ['+ interest on cash built up between dividends', ...AS.otherIncome.map(v => n1(v - oiRecurring)), `March is the yearly low; average balance ~₹${TR.avgFy27E} cr vs ₹${n0(TR.mar26.cashEq)} cr at March: ~₹${n0(TR.avgFy27E - TR.mar26.cashEq)} cr × ${AS.treasuryYield[0]}% = ₹${n1(oiBuildUp)} cr`],
      ['+ recurring non-treasury income', ...YRS.map(() => n1(oiRecurring)), 'AR FY26 note 21: interest on other financial assets ₹0.9 cr, write-backs ₹0.9 cr, miscellaneous ₹0.7 cr'],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n1(v)}**`), `FY26 ₹${n1(OIN.fy26.total)} cr; twelve months to Jun-26 ₹${n1(ttmOi)} cr`] },
    ], source: 'AR FY26 notes 10 and 21; quarterly results; GAM Research' } },
    { p: `FY27E other income of ₹${n1(F.otherIncome[0])} cr is below FY26's ₹${n1(OIN.fy26.total)} cr and the ₹${n1(ttmOi)} cr of the twelve months to June 2026 for two sourced reasons: the first quarter was already 22% lower (₹${OIN.quarters.Q1FY27} cr vs ₹${OIN.quarters.Q1FY26} cr) as deposit rates fell, and the year opened with ₹${n0(TR.mar25.cashEq - TR.mar26.cashEq)} cr less cash after the special dividend. It is ~${n1(F.otherIncome[0] / F.pbt[0] * 100)}% of profit before tax, so the forecast does not depend on it.` },
    { h: 'Against the street' },
    { p: `Coverage is thin, and we could not read any broker note written after the FY26 or Q1FY27 results, so there is no live consensus. The dated estimates we have are old, and they are instructive. In November 2024 Nirmal Bang forecast EPS of ₹${nb.eps['Jun-25E']} and ₹${nb.eps['Jun-26E']} for the years to June 2025 and June 2026; the four-quarter totals turned out to be ₹${n2(JUN[2025])} and ₹${n2(JUN[2026])}, ${n0((JUN[2025] / nb.eps['Jun-25E'] - 1) * 100)}% and ${n0((JUN[2026] / nb.eps['Jun-26E'] - 1) * 100)}% higher, because the margin rose far more than anyone modelled. In February 2025 YES Securities' ₹${n0(yes25.tp)} target at ~${yes25.multiple} implied Mar-27E EPS of about ₹${n0(yesImplied)}; we are at ₹{{F.eps.0|n1}}. Analysts who have updated since will be much closer to us on earnings; the gap between their targets (₹${n0(nb.tp)}-${n0(yesNow.tp)}, set when the stock was above ₹9,000) and ours is about the multiple, not the earnings.` },
    { exhibit: { type: 'table', title: 'Street estimates we could date, against what happened and our numbers', head: ['Source', 'Date', 'Estimate', 'Outcome / GAM'], rows: [
      ['Nirmal Bang', '29-Nov-2024', `EPS ₹${nb.eps['Jun-25E']} (year to Jun-2025)`, `₹${n2(JUN[2025])} (four reported quarters)`],
      ['Nirmal Bang', '29-Nov-2024', `EPS ₹${nb.eps['Jun-26E']} (year to Jun-2026)`, `₹${n2(JUN[2026])} (four reported quarters)`],
      ['YES Securities', '26-Feb-2025', `~₹${n0(yesImplied)} Mar-27E EPS (implied by ₹${n0(yes25.tp)} at ~${yes25.multiple})`, 'GAM FY27E ₹{{F.eps.0|n1}}'],
      ['YES Securities', '31-Oct-2025', `Target ₹${n0(yesNow.tp)}, Add (headline only; no estimates)`, 'GAM target {{dcf.tp|inr}}'],
    ], source: 'Broker notes as cited in GAM research files; company results' } },
    { exhibit: { type: 'table', title: 'Scenarios (₹)', head: ['', 'Bear', 'Base', 'Bull'], rows: [
      ['Revenue growth FY27E / FY28E / FY29E', F.salesGrowth.map(g => n1(g + AS.scenarios.bear.revenueGrowthDelta)).join(' / ') + '%', F.salesGrowth.map(n1).join(' / ') + '%', F.salesGrowth.map(g => n1(g + AS.scenarios.bull.revenueGrowthDelta)).join(' / ') + '%'],
      ['EBITDA margin', SC.bear.ebitdaMargin.map(n1).join(' / ') + '%', F.ebitdaMargin.map(n1).join(' / ') + '%', SC.bull.ebitdaMargin.map(n1).join(' / ') + '%'],
      ['EPS FY27E / FY28E / FY29E', SC.bear.eps.map(n0).join(' / '), F.eps.map(n0).join(' / '), SC.bull.eps.map(n0).join(' / ')],
      ['Sep-28E EPS', n1(epsSep.bear), n1(epsSep.base), n1(epsSep.bull)],
      { hl: true, cells: ['**Target (P/E)**', '**{{scen.bear.tp|inr}}**', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**'] },
    ], source: 'GAM Research' } },
    { callout: `**Where we could be wrong.** Up: resin costs ease, Guard 3-in-1 and trimmers add two points of growth, and the FY26 margin proves a floor (bull EPS ₹${n0(SC.bull.eps[1])} in FY28E). Down: brand spending has to be restored while input costs stay high (bear ₹${n0(SC.bear.eps[1])}). The street's record here is of under-estimating margins for three years running; we have chosen not to extrapolate that, because the last quarter shows the strain.` },
  ],
};

module.exports = { forecasts, _u: { C, D, SHARES, FY26, COMP } };
