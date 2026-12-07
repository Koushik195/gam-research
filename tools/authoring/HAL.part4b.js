// HAL report, part 4b: our forecasts vs the street.
const X = require('./HAL.ctx');
const { F, A, AS, n0, n1, pc, b, ST, withEps, streetEps, epsCagr, sd } = X;
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].mfg + BL[y].roh + BL[y].other;
const g = (y, p, k) => pc((BL[y][k] / BL[p][k] - 1) * 100);
const gap = (a, s) => s ? pc((a / s - 1) * 100) : 'n.a.';

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +11% / +16% / +16%, EPS ~${Math.round(epsCagr)}% a year, close to the street`,
  blocks: [
    { p: 'We forecast revenue by line (new-build manufacturing, repair and overhaul with spares, and design/exports/other), then a group EBITDA margin (HAL does not report margins by line), depreciation on the gross block, interest on the cash balance, tax at 25% and a 33% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'table', title: 'Revenue build by line (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Manufacturing (new aircraft, helicopters, engines)', n0(BL.FY26.mfg), ...YRS.map(y => n0(BL[y].mfg))],
      ['  growth', '+16%', g('FY27E', 'FY26', 'mfg'), g('FY28E', 'FY27E', 'mfg'), g('FY29E', 'FY28E', 'mfg')],
      ['Repair & overhaul, spares', n0(BL.FY26.roh), ...YRS.map(y => n0(BL[y].roh))],
      ['Design & development, exports, other', n0(BL.FY26.other), ...YRS.map(y => n0(BL[y].other))],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Manufacturing share', `${Math.round(BL.FY26.mfg / blSum('FY26') * 100)}%`, ...YRS.map(y => `${Math.round(BL[y].mfg / blSum(y) * 100)}%`)],
    ], source: 'Q4FY26 call (FY26 manufacturing ₹9,227 cr, +16% on FY25\'s ₹7,957 cr; ROH ₹20,524 cr); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'Group P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts show net cash (HAL has no debt).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['EPS (₹)', 'Date', 'FY27E', 'FY28E', 'GAM vs broker, FY28E'], rows: [
      ...withEps.map(s => [s.broker, sd(s.date), n1(s.eps.FY27E), n1(s.eps.FY28E), gap(F.eps[1], s.eps.FY28E)]),
      ['Median of the four', '', n1(streetEps('FY27E')), n1(streetEps('FY28E')), gap(F.eps[1], streetEps('FY28E'))],
      { hl: true, cells: ['**GAM Research**', '**30-Sep-26**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '–'] },
    ], source: 'ICICI Direct, PL and MOSL Q1FY27 PDFs (12-13 Aug 2026); Anand Rathi via DSIJ (22-Jul-2026). MOSL FY29E ₹218; Nomura Sep-28E ₹211; JM H1FY29E ₹180 (press).' } },
    { callout: `We are in the middle of the street for FY27-28. Nomura (Sep-28E ₹211) and MOSL (FY29E ₹218) are above our Sep-28E ₹${n0(X.epsSep.base)} and FY29E ₹{{F.eps.2|num}} because they assume a much faster delivery ramp: MOSL has revenue of ₹47,290 cr in FY28E and ₹60,860 cr in FY29E (ours ₹{{F.sales.1|num}} cr and ₹{{F.sales.2|num}} cr), even with a lower FY29E margin (27.2%). On revenue we are below all three brokers whose notes we read (FY28E: PL ₹43,875 cr, ICICI Direct ₹44,471 cr, MOSL ₹47,290 cr); our margin and interest income are a little higher, which is why EPS ends up close. Our FY29 margin of {{F.ebitdaMargin.2|pct}} is below management's "30-31%"; at 30% our FY29E EPS would be ~₹${n0(F.eps[2] + F.sales[2] * 0.02 * (1 - AS.taxRate[2] / 100) / F.shares)}.` },
  ],
};

module.exports = { forecasts };
