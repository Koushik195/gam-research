// NETWEB report, part 3b: our forecasts (revenue build: organic + large AI orders; P&L summary; other-income build; GAM vs
// the street). Every forecast figure is a live token or computed from the model in NETWEB.ctx.js.
const X = require('./NETWEB.ctx');
const { F, A, AS, n0, n1, pc1, b, eps, RB, REV, OI_PARTS, OI_BUILD, Q1, FY26, EPS26, EPS26REP, MN, IC, MNPS, shortDate, depRate, QIPD, owcNow } = X;
const g = i => (F.sales[i] / (i ? F.sales[i - 1] : A.sales[b]) - 1) * 100;
const iiflFy29 = EPS26REP * Math.pow(1.52, 3), mnPost = y => MNPS(MN.eps[y]);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +${Math.round(g(0))}% in FY27E, then flat as the strategic orders roll off; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, below the street from FY28E`,
  blocks: [
    { p: `We build revenue in two parts. **Organic** (everything except the two Sep-2025 strategic orders) was ₹${n0(RB.organicBase)} cr in FY26 (+41%); we grow it ${RB.organicGrowth.join('% / ')}% in FY27-29E, in line with management's "base business" 30-35% and Q1's ~30%. **Large AI orders**: FY27E carries the ₹${n0(RB.large[0])} cr of strategic orders still unbilled at Mar-26 (contracted; ~₹430 cr done in Q1); for FY28E and FY29E we assume new large orders of ₹${n0(RB.large[1])} cr and ₹${n0(RB.large[2])} cr, about two-thirds of FY27's level, because none of that size had been announced by 30-Sep and the IndiaAI budget is finite. The result is revenue of {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (+${n0(g(0))}% / +${n0(g(1))}% / +${n0(g(2))}%). EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (guidance 13-14%; FY28E lower as a flat year meets a growing cost base). Interest falls from Q1's ₹${n1(Q1.financeCr)} cr run-rate as QIP money replaces short-term loans; other income includes interest on the unspent QIP cash. Tax ${AS.taxRate[0]}%. EPS is on the post-QIP ${F.shares.toFixed(3)} cr shares: FY26 pro forma ₹${n1(EPS26)} (reported ₹${n1(EPS26REP)}).` },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore; growth in brackets)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Organic business (HPC, private cloud, enterprise AI, servers, storage, services)', n0(RB.organicBase), ...REV.map((r, i) => `${n0(r.organic)} (+${RB.organicGrowth[i]}%)`)],
      ['Large strategic AI orders (FY27E contracted; FY28-29E assumed)', n0(FY26.strategicRevCr), ...REV.map(r => n0(r.large))],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'Q4FY26 and Q1FY27 presentations and calls (strategic execution Rs558.8 cr in FY26, Rs1,625.2 cr unbilled at Mar-26); GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹; FY26 pro forma, post-QIP shares)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Net cash (forecasts: excl. the QIP cash)', ref: 'fin.treasury' }, { name: 'ROE (forecasts: excl. QIP equity)', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. Engine limits: the model holds working capital at FY26's ${n1(owcNow)}% of revenue (flattered by customer advances; ~25% at the guided 90-110-day cycle) and cannot add the Rs1,185 cr net QIP cash or equity, so forecast net cash is understated and ROE overstated (on equity incl. the QIP, FY28E ROE would be ~${n0(F.pat[1] / ((F.netWorth[1] + F.netWorth[0]) / 2 + QIPD.netCrEst) * 100)}%). Cash is gross in actual years and net of borrowings in forecasts (engine convention). Dividend per share in actual years follows Screener's payout (FY26 declared: Rs3.00); forecasts at 8% payout.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Q1FY27 reported other income', '–', n1(OI_PARTS.q1[0]), '–', '–'],
      [`Interest on margin-money and term deposits (FY26: ${(depRate * 100).toFixed(2)}% of revenue; FY27E Q2-Q4 only)`, n1(FY26.otherIncomeParts.depositInterest), ...OI_PARTS.deposits.map(n0)],
      ['Interest on unspent QIP proceeds (~₹1,185 cr net from ~20-Aug-2026, ~6.5%, drawn into working capital)', '–', ...OI_PARTS.qip.map(n0)],
      ['FX forward gains (offset by FX losses in expenses: not income)', n1(FY26.otherIncomeParts.derivativeGain), ...OI_PARTS.fx.map(n0)],
      ['Other (profit on asset sales, liabilities written back)', n1(FY26.otherIncomeParts.saleOfPpe + FY26.otherIncomeParts.other), '0', '0', '0'],
      { hl: true, cells: ['**Total other income**', `**${n1(FY26.otherIncomeCr)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs', n1(FY26.financeCr), ...F.interest.map(n1)],
      { hl: true, cells: ['**Net**', `**${n1(FY26.otherIncomeCr - FY26.financeCr)}**`, ...OI_BUILD.map(o => `**${n1(o.net)}**`)] },
    ], source: 'AR FY26 note 28 (other income Rs18.84 cr) and note 32 (finance cost Rs12.95 cr); Q1FY27 presentation (other income Rs8.47 cr, finance cost Rs11.52 cr); QIP allotment (Aug-2026); GAM Research. Treasury yield in the engine is zero: each part is sourced instead.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'Revenue FY27E / FY28E / FY29E (₹ cr)', 'EBITDA margin FY27-29E', 'EPS FY27E / FY28E / FY29E (₹)'], rows: [
      ['**GAM** (post-QIP shares)', '**{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}}**', `**${AS.ebitdaMargin.join('% / ')}%**`, `**${eps.map(n1).join(' / ')}**`],
      [`MNCL, Hold (${shortDate(MN.date)})`, ['FY27E', 'FY28E', 'FY29E'].map(y => n0(MN.sales[y])).join(' / '), ['FY27E', 'FY28E', 'FY29E'].map(y => MN.ebitda[y]).join('% / ') + '%', `${['FY27E', 'FY28E', 'FY29E'].map(y => n1(MN.eps[y])).join(' / ')} (pre-QIP); ${['FY27E', 'FY28E', 'FY29E'].map(y => n1(mnPost(y))).join(' / ')} on post-QIP shares`],
      [`IIFL Capital, Buy (${shortDate('2026-07-31')})`, 'FY27 "visibility" ~4,000; n.d.', 'n.d.', `n.d.; "~52% earnings CAGR FY26-29E" implies FY29E ~₹${n0(iiflFy29)}`],
      [`ICICI Securities, Buy (${shortDate(IC.date)})`, 'n.d.', 'n.d.', 'n.d.; 66x one-year-forward for ₹5,360 implies ~₹81'],
    ], source: 'MNCL Q1FY27 note (read in full); IIFL and ICICI Securities as reported (30-31 Jul 2026); GAM Research' } },
    { callout: `**Where we differ:** our FY27E EPS (₹${n1(eps[0])}) is ${n0(Math.abs((eps[0] / mnPost('FY27E') - 1) * 100))}% ${eps[0] < mnPost('FY27E') ? 'below' : 'above'} MNCL's (₹${n1(mnPost('FY27E'))} on the same share count) on a similar revenue view: FY27 is mostly contracted. From FY28E we are below: ${n0(Math.abs((eps[1] / mnPost('FY28E') - 1) * 100))}% under MNCL for FY28E and ${n0(Math.abs((eps[2] / mnPost('FY29E') - 1) * 100))}% for FY29E, and far below IIFL's implied ~₹${n0(iiflFy29)} for FY29E. The gap is one assumption: how much of FY27's ₹1,625 cr of strategic revenue comes back each year. IIFL's numbers need it to come back and grow; ours need two-thirds of it.` },
  ],
};
module.exports = { forecasts };
