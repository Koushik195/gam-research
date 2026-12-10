// Syrma SGS report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./SYRMA.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr, minShare26 } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +67%, profit +112%; margin 10.2% as consumer and component costs rose',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue from operations', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Broad-based; consumer front-loaded; no one-offs (MD)'],
      ['Gross margin', `${n1(Q1.grossMarginPct)}%`, `vs ${n1(Q1.grossMarginPrev)}%`, 'Higher consumer mix; component inflation passed through without mark-up'],
      ['Operating EBITDA (excl. other income)', n0(Q1.ebitdaOp), `+${n1(Q1.ebitdaOpYoY)}%`, `Margin ${n1(Q1.ebitdaOpMargin)}% (11.9% in Q4FY26)`],
      ['Profit before tax', n0(Q1.pbt), `+${n1(Q1.pbtYoY)}%`, `Other income ₹${n0(Q1.otherIncome)} cr, interest ₹${n0(Q1.interest)} cr, depreciation ₹${n0(Q1.dep)} cr`],
      ['Net profit (owners)', n0(Q1.patOwners), '+100%', `Group PAT ₹${n0(Q1.pat)} cr; EPS ₹${n2(Q1.eps)}`],
      ['Exports / ODM', `${n0(Q1.exports)} / ${n0(Q1.odm)}`, `+${Q1.exportsYoY}% / +116%`, 'Exports 24% of revenue; ODM 17%'],
      ['Order book', n0(Q1.orderBook), '', `~₹${n0(Q1.orderBookNext12m)} cr to be executed in 12 months; ${Q1.newClients} new clients`],
      ['Balance sheet (Jun-2026)', `Net cash ${n0(Q1.netCash)}`, '', `Debt ₹${n0(Q1.debt)} cr, cash and investments ₹${n0(Q1.cashAndInvestments)} cr; NWC ${Q1.nwcDays} days (63 at Mar-26)`],
    ], source: 'Q1FY27 presentation (29-Jul-2026) and call (30-Jul-2026); Screener.in for owners\' profit' } },
    { p: `**FY26 in one paragraph.** Revenue ₹${n0(FY26.revenue)} cr (+${n1(FY26.revenueYoY)}%), operating EBITDA ₹${n0(FY26.ebitdaOp)} cr (${n1(FY26.ebitdaOpMargin)}%, +270bp), owners' profit ₹${n0(FY26.patOwners)} cr, EPS ₹${n2(FY26.eps)} (+73%). Management beat its own start-of-year targets (₹400 cr+ EBITDA, ₹1,100 cr exports) even excluding Elcome, cut net working capital from 69 to 63 days and generated ₹${n0(FY26.cfo)} cr of operating cash (${n1(FY26.ocfToEbitda)}% of EBITDA). The ₹1,000 cr QIP turned net debt into net cash.` },
    { exhibit: { type: 'table', title: 'What management has said (12-May and 30-Jul-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Growth', rup(G.growth), 'Revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (FY27-29E)'],
      ['Margin', rup(G.margin), 'Operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Exports and ODM', rup(G.exports), 'Mix supports the margin; no separate line in our model'],
      ['Consumer', rup(G.consumer), 'Consumer ~30% of FY27E revenue in our build'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr, gross of subsidies'],
      ['Working capital', rup(G.workingCapital), 'The engine holds working capital at FY26\'s share of sales'],
    ], source: 'Q4FY26 call (12-May-2026); Q1FY27 call (30-Jul-2026)' } },
    { callout: '**So what:** Syrma is running ahead of a guidance it has beaten for a year, and management says it will "exceed" the FY27 35%. Our FY27E (+{{F.salesGrowth.0|pct0}}) already assumes it does. The questions for the next two quarters are the margin (Q1 was below the 10.5-11% guided range) and the cash: inventory built against component shortages pushed debt up by ~₹340 cr in one quarter.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: GREEN-AMBER. Clean audit; watch PLI, minorities and working capital',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Green'],
      ['Incentives', rup(FY26.pliNote), 'Amber'],
      ['Minorities', `Minorities took ₹${FY26.minorities} cr (${n1(minShare26)}%) of FY26 group profit and ₹6 cr in Q1FY27; more growth sits in partly owned units. Our EPS is after minorities (Screener "Profit for EPS")`, 'Amber'],
      ['Elcome purchase accounting', 'Goodwill ₹133 cr; NCI ₹86 cr; a ₹152 cr liability for the remaining 40% booked against equity (Ind AS 32); acquisition-date fair values from an external valuer (key audit matter)', 'Green'],
      ['Cash conversion', `Operating cash flow −₹192 cr over FY22-FY24, then ₹176 cr (FY25) and ₹${n0(FY26.cfo)} cr (FY26, ${n1(FY26.ocfToEbitda)}% of EBITDA)`, 'Amber'],
      ['Other income', `₹37 cr in FY26 before exceptional items (bank-deposit interest ₹18.7 cr on QIP cash); year to Jun-2026 ~₹${n0(ttmOI)} cr. We forecast ₹{{F.otherIncome.0|num}} cr in FY27E`, 'Green'],
      ['Exceptional items', 'Small: +₹15 cr after tax in FY25, −₹5 cr in FY26; reported EPS used for the valuation', 'Green'],
      ['Contingent liabilities', `~₹${n1(C.contingent.totalCr)} cr of tax disputes; capital commitments ₹${n0(C.contingent.capitalCommitments)} cr`, 'Green'],
    ], source: 'AR FY26 (auditor\'s report, notes 32, 40, 52, 54); Q4FY26 call; Screener.in cash flow and schedules' } },
    { callout: '**Accounting flag: GREEN-AMBER (we show AMBER on the cover).** Nothing looks aggressive: a Grant Thornton network auditor, an unmodified opinion and small exceptional items. The two things to watch are the share of profit that belongs to minority partners (rising with every JV) and cash conversion, which was negative for three years before FY25 and weakened again in Q1FY27.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (${rup(OH.promoterGroup)}) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mf)}%) and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.trend)} We could not find a dated list of named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Jun-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '46.89', '46.53', '46.43', '42.98', '42.28', '42.28'], ['Foreign institutions', '12.95', '6.20', '6.34', '7.02', '6.60', '7.51'], ['Domestic institutions', '5.80', '7.74', '9.15', '16.38', '16.59', '15.90'], ['Public and others', '34.36', '39.55', '38.10', '33.61', '34.52', '34.28'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: two promoter families, a new CEO from consulting, conservative guidance that it beats',
  blocks: [
    { p: `Chairman: ${rup(C.management.chairman)}. MD: ${rup(C.management.md)}. CEO: ${rup(C.management.ceo)}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. Credit rating: ${rup(C.management.rating)}.` },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Walker Chandiok (Grant Thornton network); unmodified; KAMs on goodwill and the Elcome deal', 'Clean.'],
      ['Execution', 'Good', 'Beat FY26 targets on EBITDA, exports, cash flow and working capital; FY27 running ahead', 'The recent record is strong; FY23-24 was weak.'],
      ['Capital allocation', 'Moderate', '₹1,000 cr QIP (8% dilution) used to repay debt; four partly owned deals or JVs in a year; PCB ₹1,600 cr over 3-5 years', 'More complexity and minorities; returns to be proven.'],
      ['Promoter behaviour', 'Good', 'No pledge; holding fell through QIP dilution, not selling (46.4% to 43.0% in Sep-2025)', 'Aligned.'],
      ['Management continuity', 'Watch', 'CEO Satendra Singh left; Jaidit Singh Brar (ex-McKinsey, 24 years) joined 29-Jun-2026', 'A new operating leader in a growth phase.'],
      ['Guidance and disclosure', 'Good', 'Quarterly vertical revenue, order book, exports, ODM, customer concentration; guidance conservative and beaten in FY26', 'Above average for Indian EMS.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; BSE shareholding; PL (30-Jul-2026) on pledges' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}/${s.date.slice(5, 7)})`;
const fmt = (v, f) => (v == null ? 'n.d.' : f(v));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; in line with the street on FY28E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} of profit before tax (tax ~25%, minorities ~7.5% of profit after tax; the engine has no minority line). EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])}. Shares 19.28 cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. Forecast working capital is held at FY26\'s share of sales (engine) and capex is gross of ECMS subsidies, so free cash flow is conservative.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => fmt(s.revenue?.FY28E, n0))],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => fmt(s.margin?.FY28E, v => n1(v) + '%'))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'ICICI Direct (31-Jul-2026), BOB Capital (31-Jul-2026) and PL (30-Jul-2026) reports read. Motilal Oswal (30-Jul-2026) estimates not available to us. n.d. = not disclosed in the pages we read.' } },
    { callout: '**Where we differ.** Our FY28E EPS sits inside the street\'s ₹29.9-32.3 range, slightly at the low end: our revenue is close to PL and BOB, but we put more of the profit with minority partners (tax line ~30.5%), carry higher interest because working capital stays heavy, and keep the margin below FY26\'s 11.3% as PCB starts up. ICICI Direct\'s 12% FY28E margin is the most optimistic view.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
