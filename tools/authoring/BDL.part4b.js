// BDL report, part 4b: our forecasts vs the street.
const X = require('./BDL.ctx');
const { F, A, AS, n0, n1, pc, b, withEps, streetEps, epsCagr, sd, SG } = X;
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].domestic + BL[y].exports + BL[y].other;
const g = (y, p, k) => pc((BL[y][k] / BL[p][k] - 1) * 100);
const gap = (a, s) => s ? pc((a / s - 1) * 100) : 'n.a.';
const RPO = SG.rpo;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +84% / +31% / +19% from a depressed base; EPS below the street`,
  blocks: [
    { p: 'We forecast revenue by customer (domestic: the Government of India and other defence companies; exports; other operating revenue), anchored on the company\'s own schedule for executing its order book, then a single EBITDA margin (BDL does not report margins by programme), depreciation on the gross block, interest on the cash balance, tax at 25.5% and a 35% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Domestic (Government of India, HAL and other DPSUs)', n0(BL.FY26.domestic), ...YRS.map(y => n0(BL[y].domestic))],
      ['  growth', '−17%', g('FY27E', 'FY26', 'domestic'), g('FY28E', 'FY27E', 'domestic'), g('FY29E', 'FY28E', 'domestic')],
      ['Exports (incl. channel partner)', n0(BL.FY26.exports), ...YRS.map(y => n0(BL[y].exports))],
      ['Other operating revenue', n0(BL.FY26.other), ...YRS.map(y => n0(BL[y].other))],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Company\'s schedule for the Mar-2026 order book', '', n0(RPO.y1), n0(RPO.y2), n0(RPO.y3)],
    ], source: 'AR FY26 notes 38(20)B and D (FY26 domestic = GoI ₹1,449 cr + others ₹264 cr; FY25 domestic ₹2,053 cr); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts show net cash (BDL has no debt).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['EPS (₹)', 'Date', 'FY27E', 'FY28E', 'GAM vs broker, FY28E'], rows: [
      ...withEps.map(s => [s.broker, sd(s.date), n1(s.eps.FY27E), n1(s.eps.FY28E), gap(F.eps[1], s.eps.FY28E)]),
      [`Median of the ${withEps.length}`, '', n1(streetEps('FY27E')), n1(streetEps('FY28E')), gap(F.eps[1], streetEps('FY28E'))],
      { hl: true, cells: ['**GAM Research**', '**30-Sep-26**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '–'] },
    ], source: 'Broker PDFs: Choice, ICICI Direct, MOSL (Aug-2026), ICICI Securities (May-2026); Elara via DSIJ (PAT ₹944 / ₹1,267 cr ÷ 36.66 cr shares).' } },
    { callout: `We are below the street on EPS (FY28E ₹{{F.eps.1|n1}} vs a median of ₹${n1(streetEps('FY28E'))}) for three reasons. Revenue: our FY28E ₹{{F.sales.1|num}} cr is close to ICICI Securities' ₹5,720 cr but below ICICI Direct's ₹6,222 cr and management's ~₹6,500 cr. Margin: we model {{F.ebitdaMargin.1|pct}} for FY28E against ICICI Direct's 17.0%, because importing seekers and more bought-out content were the reasons brokers gave for the FY25-26 margin fall. And Choice's ₹39.8 assumes a much steeper ramp. EPS still grows ~${Math.round(epsCagr)}% a year from FY26's ₹11.5. A caveat on cash: the engine holds working capital at FY26's −67% of revenue, so it books ~₹1,400 cr of extra customer advances in FY27 as revenue rises; if advances lag deliveries, interest income would be ~₹${n0(1400 * 0.07)} cr (~₹${n1(1400 * 0.07 * 0.745 / F.shares)} of EPS) lower in FY28E.` },
  ],
};

module.exports = { forecasts };
