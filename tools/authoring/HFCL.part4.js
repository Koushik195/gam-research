// HFCL report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./HFCL.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr, SEG } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +120%, operating margin 21.6%, profit to owners ₹229 cr; guidance raised to 40%+',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), '871', `+${n1(Q1.revenueYoY)}%; Q4FY26 ₹1,824 cr; exports ₹${n0(Q1.exports)} cr (55.5%)`],
      ['Telecom products / turnkey', `${n0(Q1.tpRev)} / ${n0(Q1.tkRev)}`, '543 / n.d.', `Telecom products result ₹${n0(Q1.tpResult)} cr; turnkey loss ₹${n1(-Q1.tkResult)} cr`],
      ['Gross margin', `${n1(Q1.grossMargin)}%`, '27.1%', 'Mix (exports, high-count cable) and prices'],
      ['Operating EBITDA (excl. other income)', n0(Q1.ebitdaOp), '28', `${n1(Q1.ebitdaOpMargin)}%; company EBITDA incl. other income ₹${n0(Q1.ebitdaCo)} cr (${n1(Q1.ebitdaCoMargin)}%)`],
      ['Depreciation / interest', `${n0(Q1.dep)} / ${n0(Q1.interest)}`, '32 / 56', 'Capacity coming on; debt ~flat'],
      ['Profit after tax / to owners', `${n0(Q1.pat)} / ${n0(Q1.patOwners)}`, '−29 / −32', `Minorities ₹${Q1.minorities} cr (7% of PAT); basic EPS ₹${n2(Q1.epsBasic)}`],
      ['Order book', n0(Q1.orderBook), '10,480', `OFC ~₹${n0(Q1.orderBookOfc)} cr; ₹${n0(Q1.orderBookWithin5y)} cr+ within five years`],
    ], source: 'Q1FY27 presentation and call (22-Jul-2026); segment figures as reported on 22-Jul-2026; Arihant Capital (24-Jul-2026) for gross margin; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (30-Apr and 22-Jul-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Growth', rup(G.growth), 'Revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (FY27-29E): Q1 annualised in FY27'],
      ['Margin', rup(G.margin), 'Operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; telecom-products margin faded to 28% by FY29E'],
      ['Exports', rup(G.exports), 'Consistent with the order book'],
      ['Defence', rup(G.defence), `₹${n0(SEG.def.revenue[0])} / ₹${n0(SEG.def.revenue[1])} / ₹${n0(SEG.def.revenue[2])} cr: below management until the deal closes and orders arrive`],
      ['Turnkey', rup(G.epc), 'Loss ~₹158 cr in FY27E, then small profits'],
      ['Leverage and funding', rup(G.leverage), 'Interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr'],
      ['Restructuring', rup(G.restructuring), 'Not modelled; a demerger could change the valuation basis'],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 call and presentation (22-Jul-2026)' } },
    { callout: '**So what:** management has raised its FY27 growth target twice in three months (20-25% in April, 40%+ in July) and says the 23% margin is a floor "to the best of my information". Q1 is a strong base: annualised it already gives ~55% growth. The risks are not in FY27 but in 2027-28, when preform contracts and customer prices reset and new global capacity arrives.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Real profit, poor cash conversion, rising minorities',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Green'],
      ['Cash conversion', 'Operating cash flow −₹378 cr in FY26 against profit of ₹329 cr; ₹413 cr in total over FY22-26 against ~₹1,500 cr of profit. Receivables ₹2,212 cr (+₹320 cr), inventory ₹1,416 cr (+₹517 cr), vendor advances ₹791 cr (+₹303 cr)', 'Red'],
      ['Unbilled revenue and supplier finance', 'Contract assets (unbilled) ₹604 cr; ₹434 cr of payables financed by a third party on 120-240-day terms (AR FY26 note 46): payables look shorter-dated than they are, and operating cash flow is flattered by it', 'Amber'],
      ['Other income', `₹65 cr in FY26: interest ₹25 cr, net exchange gain ₹35 cr. Year to Jun-2026 ~₹${n0(ttmOI)} cr. We forecast ₹{{F.otherIncome.0|num}} cr in FY27E`, 'Amber'],
      ['Minorities', rup(FY26.nci) + `; Q1FY27 ₹${Q1.minorities} cr. Screener's "Net Profit" is before minorities; we use profit to owners (HFCL.patch.js)`, 'Amber'],
      ['Exceptional items', 'None material in FY23-FY26 (Screener: −₹2 cr in FY26)', 'Green'],
      ['Contingent liabilities', rup(FY26.contingent), 'Amber'],
    ], source: 'AR FY26 (auditor\'s reports; consolidated notes 21, 32, 46, 47); Screener.in cash flow; CARE (14-Jul-2026)' } },
    { callout: '**Accounting flag: AMBER.** Profit is real (cash taxes are paid, exports are invoiced in dollars), but cash conversion is weak and depends on how quickly turnkey receivables, vendor advances and unbilled revenue unwind. Supplier finance makes working capital look lighter than it is. As data-centre and defence profits grow inside 74%- and 51%-owned subsidiaries, a larger share of consolidated profit belongs to others.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (Mahendra Nahata's family companies, chiefly MN Ventures and NextWave Communications) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, domestic institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${rup(OH.trend)} Named holders above 5% at Mar-2026: ${OH.named.map(r => `${rup(r[0])} ${r[1]}%`).join(', ')}. ${rup(OH.pledge)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '37.69', '34.37', '30.02', '28.29', '28.29'], ['Foreign institutions', '7.66', '6.97', '7.48', '7.08', '15.74'], ['Domestic institutions', '5.68', '13.26', '13.57', '8.57', '10.92'], ['Public and others', '48.97', '45.40', '48.93', '56.04', '45.04'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: RED. Promoter dealings and the defence structure work against minority shareholders',
  blocks: [
    { p: `Managing Director: ${rup(C.management.md)}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. ${rup(C.management.auditor)}. ${rup(C.management.history)}.` },
    { verdicts: [
      ['Promoter dealings', 'Poor', 'MN Ventures sold from 18.98% (Mar-25) to 13.92% (Mar-26) in a falling market; in Mar-2026 the board gave promoters 7.5 cr warrants at ₹74 (25% paid) just before the order and results that tripled the stock', 'The warrants carry ~₹1,150 cr of intrinsic value at ₹227 ((₹227 − ₹74) × 7.5 cr) against ₹139 cr paid so far.'],
      ['Group structure', 'Poor', 'Defence moves into HASPL: HFCL 51%, the MD\'s son 6.5%, sellers 9.5%, employee trust 15%, investors 18%; data-centre growth in 74%-owned HTL', 'Value leaks below the listed company; a restructuring review (EY) is under way.'],
      ['Execution', 'Good', 'Export pivot, capacity on time, hyperscaler qualification, record order book', 'The operating turn is real.'],
      ['Capital allocation', 'Moderate', 'Equity raised in FY22, FY24, FY26 and FY27; negative free cash flow in four of five years; capex ₹1,255 cr planned for FY27-28', 'Growth funded by shareholders and lenders.'],
      ['Guidance and disclosure', 'Moderate', 'Guidance changed from 20-25% to 40%+ in three months; quarterly segment data not in the presentations; receivable ageing not given when asked on the Q4FY26 call', 'Treat targets as aspirations.'],
      ['Audit and board', 'Adequate', 'Joint auditors, unmodified opinions; no regular chairperson (the MD chairs meetings)', 'Independent oversight is thin.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; exchange filings (25-Mar and 25-May-2026); Screener.in shareholding; calls' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; above the street in FY27-28E, below in FY29E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (9% of gross block, the FY26 rate); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}} of PBT. Shares 160.56 cr fully diluted (153.06 cr plus 7.5 cr promoter warrants). EPS grows ~${Math.round(epsCagr)}% a year from FY26's pro forma ₹${n2(A.eps[b])}, almost all of it in FY27E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit (to owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. The engine holds working capital at FY26\'s 90.6% of revenue, so forecast free cash flow and net debt are very conservative (see the valuation chapter).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E / FY28E (₹ cr)', '{{F.sales.0|num}} / {{F.sales.1|num}}', ...withEps.map(s => `${n0(s.revenue.FY27E)} / ${n0(s.revenue.FY28E)}`)],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%')],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['EPS FY29E (₹)', '{{F.eps.2|n2}}', ...withEps.map(s => n1(s.eps.FY29E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Arihant Capital Q1FY27 result update (24-Jul-2026). Deven Choksey (20/23-Jul-2026) estimates not available to us.' } },
    { callout: '**Where we differ.** We take Q1FY27 as the FY27 run-rate (Arihant models +40%, management\'s guide); that puts our FY27-28E EPS 17-12% above Arihant\'s. From FY29E we are below (₹{{F.eps.2|n2}} vs ₹10.1) because we fade the telecom-products margin to 28% and are slower on defence; Arihant has group margins rising to 22.6%. Both of us depend on the fibre price.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
