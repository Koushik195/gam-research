// Finolex Cables report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./FINCABLES.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, Q1, SQ, ST, ttmOI } = X;
const OH = D.ownership, MG = C.management, F26 = C.fy26, OI = F26.otherIncome;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +44%, EBITDA +90%, on copper and a fibre windfall',
  blocks: [
    { p: `Standalone revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: electrical cables +47% to ₹${n0(Q1.ecRev)} cr (copper pass-through plus "high double-digit" volume in auto, battery, flexible, solar and agri cables; building wire low single digits), communication cables +62% to ₹${n0(Q1.ccRev)} cr (fibre volume ~+30% and much higher prices), Others −2% and copper rod almost nil (plant shut for lack of LPG). EBITDA was ₹${Q1.ebitda} cr (${Q1.ebitdaMargin}% vs ${Q1.ebitdaMarginPrev}%), with segment EBIT of ₹${n0(Q1.ecRes)} cr in electrical cables (10.3%, flat) and ₹${n1(Q1.ccRes)} cr in communication cables (₹${n1(Q1.ccResPrev)} cr a year earlier): almost all of the margin gain came from fibre. Other income was ₹${n1(Q1.otherIncome)} cr (no FIL dividend in Q1), PBT ₹${n1(Q1.pbt)} cr and net profit ₹${n1(Q1.pat)} cr (+${Q1.patYoY}%; EPS ₹${Q1.eps}). Consolidated profit was ₹${n1(Q1.consPat)} cr including ₹${n1(Q1.assocJv)} cr from Finolex Industries and FJPS. There were no exceptional items.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 13-Aug-2026; Q4FY26 call, 29-May-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Electrical margin', '~10.5% "should be sustainable"'],
      ['Fibre margin', '~30% in Q1 on low-cost inventory; "refrain from annualising"; low double digits by year-end'],
      ['Fibre capacity', C.profile.ofc],
      ['Fibre revenue', '8 mn fkm × ~$11 ≈ $88 mn if sold as fibre; cabling adds 25-30%; ~₹300 cr a quarter "not a difficult number" at full sell-out'],
      ['Volumes', C.profile.fy26Volumes],
      ['Capex', 'About ₹300 cr in FY27, from internal accruals'],
      ['FMEG', '₹500 cr FMEG revenue by FY28 target maintained; Q1 hit by LPG and PVC shortages'],
      ['Exports', '~₹50 cr in Q1FY27 (mostly fibre to the US and Europe); target 2-3% of revenue in two years'],
      ['Copper', 'One ~3% price increase (May); channel destocked in building wire'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts; Q1FY27 presentation (BSE, finolex.com)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹131 cr (Q1FY26) to ₹248 cr (Q1FY27)', unit: 'EBITDA before other income (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'line', title: 'EBITDA margin: 7.5-10.4% for eight quarters, 12.3% in Q1FY27', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 5, max: 14, source: 'Screener.in (standalone)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; ~30% of profit is treasury income and a dividend',
  blocks: [
    { p: `Other income was ₹${n1(OI.total)} cr in FY26 (29% of pre-tax profit): gains on debt and arbitrage funds ₹${n1(OI.fvtpl)} cr, the Finolex Industries dividend ₹${n1(OI.filDiv)} cr, interest ₹${n1(OI.interest)} cr and other ₹${n1(OI.other + OI.otherDiv)} cr. It is recurring in kind but swings with interest rates and the FIL payout (₹${n1(OI.fy25FilDiv)} cr in FY25). Over the four quarters to Jun-2026 it was ₹${n0(ttmOI)} cr. Standalone results carry no exceptional items in FY26 or Q1FY27; the consolidated FY26 associate share included unquantified exceptional income at Finolex Industries. Cash conversion fell with copper: operating cash flow was ₹49 cr in FY26 (8% of EBITDA) as inventory rose ~₹300 cr, after ₹207 cr in FY25 and ₹577 cr in FY24.` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', F26.auditor],
      ['One-offs', 'None in standalone FY26 or Q1FY27'],
      ['Other income', `₹${n1(OI.total)} cr FY26 (₹${n1(OI.fy25Total)} cr FY25); 29% of PBT; includes the FIL dividend (₹${n1(OI.filDiv)} cr)`],
      ['Working capital', 'Inventory 73 days, receivables 21 days, payables 16 days (FY26, Screener); operating cash flow ₹49 cr'],
      ['Related parties', `Sales to the FJPS JV ₹${n1(F26.relatedSalesJv)} cr; guarantees for FJPS ₹${n0(F26.fjps.guarantee)} cr; dividends paid to FIL ₹${n1(F26.divPaidFil)} cr and to promoter entities ₹${n1(F26.divPaidPromoters)} cr`],
      ['Contingent liabilities', `₹${n0(F26.contingent)} cr (tax and duty disputes), ~3.5% of net worth`],
      ['Pay', `Total KMP and director pay ₹${n1(F26.kmpPay)} cr (~1.3% of profit)`],
    ], source: 'AR FY26 (notes 6-8, 25, related parties, contingent liabilities); Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Simple, audited by a large firm, no exceptional items, no debt. The amber notes are disclosure (no volume data, no split of fibre vs cable) and that close to a third of pre-tax profit is not from making cables.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.named} At Jun-2026 FIIs held ${n2(OH.fiis)}%, domestic institutions ${n2(OH.diis)}% (mutual funds ${n2(OH.mfs)}%, insurers ${n2(OH.insurance)}%) and ~${(OH.shareholders / 1e5).toFixed(1)} lakh shareholders the rest. The two blocks that matter are Orbit Electricals (30.70%) and Finolex Industries (14.51%): together ~45% of the votes, and both voted against the then chairman Deepak Chhabria in 2023. Shareholders rose from 1.25 lakh to 1.84 lakh since Dec-2023 as retail investors bought the cables story.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional team under a family feud that is quieter, not over',
  blocks: [
    { exhibit: { type: 'table', title: 'The Chhabria dispute: what happened', head: ['When', 'What'], wide: [1], rows: C.dispute, source: 'AR FY24-FY26 (incl. secretarial audit and Regulation 30A disclosure); AGM voting results (13-Oct-2023); Moneylife and M&A Critique (press) for the court rulings' } },
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.ceo}; ${MG.cfo}; ${MG.chair}`, 'Professional, new'],
      ['Board', MG.board, 'Amber'],
      ['Shareholder votes', `${MG.agm2026}; but nine directors failed or lapsed in 2023-24`, 'Improving'],
      ['Control', 'Orbit Electricals 30.70% (contested within the family) + Finolex Industries 14.51%; cross-holding MoU litigation pending', 'Red'],
      ['Capital allocation', 'Cash piles up (~₹2,600 cr liquid); ₹88 cr more into a JV written down by ₹209 cr; payout ~22%; no buyback', 'Fair'],
      ['Execution', 'Missed the power-cable and FMEG booms; quick on fibre (draw capacity doubled in one step)', 'Mixed'],
      ['Pay', `KMP and directors ₹${n1(F26.kmpPay)} cr in FY26`, 'Reasonable'],
      ['Disclosure', 'Quarterly segment results; volumes only as growth bands; results filed as scans', 'Fair'],
    ], source: 'AR FY26; AGM voting results (29-Sep-2026); calls; shareholding pattern (Jun-2026)' } },
    { callout: '**Governance flag: AMBER-RED.** Day-to-day management is professional and the 2026 AGM passed everything with 98%+. But ownership is contested: the founder\'s trust deed says Orbit\'s votes should support Deepak Chhabria at Finolex Cables, Orbit voted him out, and the cases on the cross-holding votes are still in the Bombay High Court. Any settlement that unwinds the cross-holding could unlock the FIL stake, or move control. We would not pay a premium for that option.' },
  ],
};

const withEps = ST.filter(s => s.eps);
const sdc = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+d.slice(5, 7) - 1]}`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}}; FY28 flat as fibre normalises',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (5.5% on the treasury plus ~₹55 cr of FIL dividend); tax {{as.taxRate.0|pct}}. EPS grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)}, ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)}: FY27 gets copper and the fibre windfall; FY28 loses most of the windfall and absorbs new depreciation; FY29 is volume growth of ~10%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, standalone)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash + investments (gross to FY26; net of debt in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹)', head: ['', 'GAM (standalone)', ...withEps.map(s => `${s.broker} (${sdc(s.date)})`)], rows: [
      ['EPS FY27E', '{{F.eps.0|num}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E', '{{F.eps.1|num}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Geojit 21-Aug-2026 (standalone, adjusted); Anand Rathi 14-Feb-2026 (consolidated incl. the FIL share, so not like-for-like)' } },
    { callout: '**Where we differ:** we are above Geojit for FY27 (we keep copper at Q1 levels and let more of the fibre windfall run into Q2) and a little below for FY28, because we take management at its word that the fibre margin falls back to low double digits and we let the electrical-cables margin drift down as Ultravolt ramps up. The bigger gap with the street is the multiple, not the earnings.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
