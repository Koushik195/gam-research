// Sterlite Technologies report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./STLTECH.ctx');
const { C, D, F, A, b, Q1, FY26, SQ, n0, n1, n2, pc, ADJ, PRYS, DCFX, nuvEb } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');
const q1p = SQ.find(q => q.q === 'Q1FY26'), q4 = SQ.find(q => q.q === 'Q4FY26');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueYoY}%, operating margin ${n1(Q1.ebitdaOpMargin)}%, profit ₹${Q1.pat} cr; margin guide raised to 23%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), n0(q1p.rev), `+${Q1.revenueYoY}%; Q4FY26 ₹${n0(q4.rev)} cr`],
      ['Optical Networking revenue / EBITDA', `${n0(Q1.onbRev)} / ${n0(Q1.onbEbitda)}`, `${n0(q1p.onbRev)} / ${n0(q1p.onbEbitda)}`, 'Segment margin 21.8% (14.3%)'],
      ['Digital revenue / EBITDA', `${n0(Q1.digRev)} / ${n0(Q1.digEbitda)}`, `${n0(q1p.digRev)} / ${n0(q1p.digEbitda)}`, 'Breakeven'],
      ['Operating EBITDA (excl. other income)', n0(Q1.ebitdaOp), n0(q1p.ebitdaOp), `${n1(Q1.ebitdaOpMargin)}%; company EBITDA incl. other income ₹${n0(Q1.ebitdaCo)} cr (${n1(Q1.ebitdaCoMargin)}%)`],
      ['Depreciation / interest', `${n0(Q1.dep)} / ${n0(Q1.interest)}`, '–', 'Interest falls as the QIP repays debt'],
      ['Profit after tax', n0(Q1.pat), n0(q1p.pat), `Basic EPS ₹${n2(Q1.epsBasic)}, diluted ₹${n2(Q1.epsDiluted)}`],
      ['Order book', n0(Q1.orderBook), '–', `Inflow ~₹${n0(Q1.orderInflow)} cr; ₹${n0(Q1.q2Executable)} cr executable in Q2`],
      ['Net cash (company)', n0(Q1.netCash), '–', rup(Q1.netCashNote)],
    ], source: 'Q1FY27 results, presentation and call (24-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (29-Apr, 24-Jul and 3-Sep-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Margin', rup(G.margin), 'Operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (excl. other income, so ~0.5-1pp below the company basis)'],
      ['Revenue', rup(G.revenue), 'Revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (FY27-29E); ~70% of the Lakshya revenue in FY29E'],
      ['Mix', rup(G.mix), 'Supports the margin'],
      ['Connectivity', rup(G.attach), 'In our optical margin'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr'],
      ['Debt', rup(G.debt), 'Interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr'],
    ], source: 'Q4FY26 call (29-Apr-2026); Q1FY27 call (24-Jul-2026); investor meet (3-Sep-2026)' } },
    { callout: '**So what:** management raised its margin guide from "20% by end-FY27" (April) to 23% for FY27 (July) and in September set Lakshya targets (₹20,000 cr revenue, 27%+ margin by FY29) and a capex plan double the one given in July. The direction is clear; the size depends on fibre prices that STL does not set. Note that management gives no revenue guidance and chooses orders by capacity.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Clean audit, but an unprovided US award, restricted cash and a restated base',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Green'],
      ['US litigation', `${rup(C.litigation.what)} At ₹86.9/US$ the award is ~₹${n0(PRYS)} cr (~₹${DCFX.prysmian} a share). Wording: ${rup(C.litigation.wording)}`, 'Amber'],
      ['Restricted cash', '~₹391 cr of cash restricted for the US legal matter at 30-Jun-2026 (presentation p29); ₹372 cr earmarked at Mar-2026 (AR FY26)', 'Amber'],
      ['Exceptional items', `FY26 +₹${FY26.exceptional} cr: ${rup(FY26.exceptionalNote)}`, 'Green'],
      ['Cash conversion', 'Operating cash flow ₹791 / 348 / 520 cr in FY24-26 against operating EBITDA ₹471 / 416 / 569 cr (Screener): conversion near 100%', 'Green'],
      ['Restated history', 'FY24-25 restated for the demerger; FY23 and earlier include the services business. Long-run multiples and returns are not comparable', 'Amber'],
      ['Other income', `₹${FY26.otherIncome} cr in FY26 (company), ₹75 cr on Screener; −₹15 cr in FY25 and −₹64 cr in FY23 (exchange and fair-value losses). We forecast ₹{{as.otherIncome.0|num}} cr`, 'Amber'],
    ], source: 'AR FY26; Q1FY27 results notes 6 and 8 (24-Jul-2026); Screener.in cash flow' } },
    { callout: '**Accounting flag: AMBER.** Profit converts to cash and the audit is clean. The flags are the Prysmian award (large relative to FY26 profit, on appeal, with no provision disclosed), the restricted cash, and a history that changed shape with the demerger. None of this is in our EBITDA; the award is ~2% of the market value.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (Twin Star Overseas, part of Anil Agarwal's Vedanta group) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, domestic institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. After the Jul-2026 QIP the promoter share was ${OH.postQip.promoter}%; when the 4.53 cr warrants convert it rises again. Named holders at Mar-2026: ${OH.named.map(r => `${rup(r[0])} ${r[1]}%`).join(', ')}. Foreign institutions went from 11.47% (Mar-26) to 18.22% (Jun-26).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Jun-2024', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '53.98', '44.18', '44.16', '44.44', '44.52'], ['Foreign institutions', '5.02', '7.77', '7.28', '11.47', '18.22'], ['Domestic institutions', '2.00', '11.73', '11.60', '10.84', '11.43'], ['Public and others', '38.99', '36.31', '36.95', '33.24', '25.82'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const M = C.management;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Cheap promoter warrants, pay above limits, and a defendant still on the payroll',
  blocks: [
    { p: `Chairman: ${rup(M.chair)}. Vice Chairman: ${rup(M.vc)}. Managing Director: ${rup(M.md)}. ${rup(M.cfo)}. Auditor: ${rup(M.auditor)}.` },
    { verdicts: [
      ['Promoter warrants', 'Poor', 'EGM of 4-Mar-2026 approved 4.53 cr warrants at ₹110 for Twin Star (allotted 30-Mar-2026, 25% paid); the stock was ~₹186 on 27-Mar and ₹910 on 30-Sep', 'Intrinsic value ~₹3,600 cr against ₹498 cr payable; whatever the pricing formula, the timing favoured the promoter'],
      ['Managerial pay', 'Poor', rup(C.managerialPay.what) + ' ' + rup(C.managerialPay.wording), 'Paid before approval'],
      ['US litigation', 'Moderate', 'The individual defendant in the Prysmian case is listed as VP & GM Americas in the AR FY26 leadership page', 'A judgement call by the board; disclosed'],
      ['Execution', 'Good', 'Turnaround to profit, hyperscaler qualification, record order book, ICRA upgrade to AA (6-Jul-2026)', 'The operating turn is real'],
      ['Capital allocation', 'Moderate', 'Heavy FY19-22 capex earned poor returns; equity raised in FY25 and FY27; ₹3,000 cr more capex planned', 'Growth funded by shareholders'],
      ['Disclosure', 'Moderate', 'No product split or realisation per fibre-km; targets change quickly (capex ₹500 cr to ₹1,000 cr a year in six weeks)', 'Treat targets as ambitions'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 results notes (24-Jul-2026); exchange filings; Screener.in prices' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; well below what the brokers\' targets imply',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}}. Shares 56.07 cr fully diluted (48.82 cr at Jun-2026, 2.57 cr QIP shares, 4.53 cr warrants, 0.15 cr options); FY26 EPS is restated on that count (₹${n2(A.eps[b])}; reported ₹1.15). The engine has no equity-issue line, so the ₹${n0(ADJ)} cr of new cash is added in the valuation, not in the balance sheet: forecast ROE and net debt are overstated.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. Forecast net cash excludes the ₹${n0(ADJ)} cr QIP and warrant money.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (what we can see)', head: ['', 'GAM', 'Street'], wide: [2], rows: [
      ['Revenue FY27E / FY28E / FY29E (₹ cr)', '{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}}', 'CLSA (27-Aug): 14-21% revenue and EBITDA CAGR FY27-29E; full estimates not published in the reports we found'],
      ['EBITDA FY28E (₹ cr)', '{{F.ebitda.1|num}}', `Nuvama's ₹1,100 at its 15x implies ~₹${n0(nuvEb)} cr of Mar-28E EBITDA (our back-solve, on our net cash), ${pc((nuvEb / F.ebitda[1] - 1) * 100)} vs ours`],
      ['EBITDA revisions', '–', 'Nuvama (5-Sep): FY27E / FY28E EBITDA +22% / +38%, profit +29% / +40% after Lakshya'],
    ], source: 'Press reports of broker notes as dated (see the street chapter); GAM Research' } },
    { callout: '**Where we differ.** We take the order book and the capacity plan at face value for volumes but do not extrapolate Q1FY27 prices or the Lakshya margin. That leaves our FY28E EBITDA well below what Nuvama\'s target implies. The gap between our target and the street is partly multiple (Nuvama 15x vs our 11.5x) and, more, estimates.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
