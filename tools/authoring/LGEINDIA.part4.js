// LG Electronics India report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./LGEINDIA.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, RP, ttmOI, withEps, epsCagrFwd, segM } = X;
const OI = C.otherIncomeFy26, G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +15.5%, EBITDA +26%, profit +27%; guidance of mid-teen growth kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Every major category in double digits; price rises taken in April; exports +30%'],
      ['Home Appliances & Air Solution', n0(Q1.haRevenue), `+${n1(Q1.haYoY)}%`, `Margin ${n1(Q1.haMargin)}%, flat: price rises and volume only offset commodity and rupee costs`],
      ['Home Entertainment', n0(Q1.heRevenue), `+${n1(Q1.heYoY)}%`, `Margin ${n1(Q1.heMargin)}% vs ${n1(Q1.heMarginLastYear)}%: TVs +25%, bigger screens, lower promotions, record signage sales`],
      ['EBITDA', n0(Q1.ebitda), '+26.2%', `Margin ${n1(Q1.ebitdaMargin)}% vs ${n1(Q1.ebitdaMarginLastYear)}%; almost all of the gain came from Home Entertainment`],
      ['Net profit', n0(Q1.pat), `+${n1(Q1.patYoY)}%`, `EPS ₹${n2(Q1.eps)}; depreciation +24% (₹${n0(Q1.depreciation)} cr); tax ${n1(Q1.taxRatePct)}%`],
      ['Cash and bank', n0(Q1.cash), '', `Up ₹1,231 cr in the quarter on seasonal working capital; capex ₹${n0(Q1.capex)} cr, of which Sri City ₹${n0(Q1.capexSriCity)} cr`],
    ], source: 'Q1FY27 earnings release (13-Aug-2026) and call (14-Aug-2026)' } },
    { p: `**FY26 in one paragraph.** ${rup(FY26.why)}` },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 growth and margin', rup(G.fy27), 'We model revenue +{{F.salesGrowth.0|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}}: the guidance, with Q1 already ahead. "Early double-digit" means 10-11%; we are at the top of that'],
      ['Capex', rup(G.capex), 'We model ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr for FY27-29E'],
      ['Dividend', rup(G.dividend), 'We assume a 20% payout for FY27E, 30% and 35% after: an assumption, not guidance'],
      ['Exports', rup(G.exports), 'In our H&A growth; not modelled separately because rupee figures are not disclosed'],
    ], source: 'Q3FY26, Q4FY26 and Q1FY27 calls; AR FY26' } },
    { callout: '**So what:** Q1 was a good quarter, and the stock rose as much as 9.7% the next day. Look at where the beat came from: the appliance margin, three-quarters of the business, did not improve despite 14% growth and price rises. The beat was televisions in a sports quarter with unusually low promotions. Q2 and Q3 have easy bases (margins of 8.9% and 4.8% last year), so reported growth will look strong through December; the real test is the March and June quarters against FY26\'s strong finish.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts: cash profits, no debt, and a tax history now settled',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', 'Price Waterhouse Chartered Accountants LLP; unmodified opinion for FY26. Key audit matter: variable consideration in revenue (trade schemes and discounts were ₹3,511 cr, 12.5% of the ₹28,116 cr contract price)', 'Green'],
      ['Cash conversion', 'Cash from operations ₹9,552 cr over FY21-FY26 against net profit of ₹9,448 cr: profit turns into cash', 'Green'],
      ['Other income', `₹${n0(OI.total)} cr in FY26 (14% of PBT): deposit interest ₹${n0(OI.interestOnDeposits)} cr, tax-refund interest ₹${n0(OI.interestOnTaxRefunds)} cr, derivative gains ₹${n0(OI.derivativeGain)} cr. We forecast ₹{{F.otherIncome.0|num}} cr for FY27E (year to Jun-2026: ₹${n0(ttmOI)} cr) and do not forecast derivative gains`, 'Green'],
      ['Depreciation', 'Shown net of government capital grants (M-SIPS); in Q3FY26 a delay in grants raised the charge. The company\'s "EBIT" by segment is before depreciation', 'Amber (presentation)'],
      ['One-offs', 'FY26: labour-code charge ₹12.5 cr in employee cost; one-time tax under the Advance Pricing Agreement (Q3FY26 tax rate 41%). Small: we do not adjust EPS history', 'Green'],
      ['Related parties', `Royalty ₹${n0(RP.royaltyFy26)} cr; goods bought from the parent ₹${n0(RP.purchasesFromParentFy26)} cr; transfer pricing for FY14-FY23 settled by agreement`, 'Amber (structural)'],
      ['Contingent liabilities', `₹2,768 cr not acknowledged as debt (36% of net worth), of which income tax ₹${n0(C.contingent.incomeTax)} cr; the royalty claim is nil after the APA`, 'Amber'],
      ['Incentives', rup(C.incentives), 'Green (disclosed)'],
    ], source: 'AR FY26 (auditor\'s report; notes 18, 19, 21, 28, 31, 37); Q3FY26 call; Screener.in cash flow' } },
    { callout: '**Accounting flag: GREEN.** We found nothing that makes reported profit unreliable. The items to keep in mind are presentational (segment "EBIT" is really EBITDA; depreciation is net of grants) and the ₹2,110 cr of disputed income-tax demands, which are large but old and not provided for.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `LG Electronics Inc. holds ${n1(OH.promoter)}% (576,956,527 shares). At Jun-2026 foreign funds held ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (of which mutual funds ${n2(OH.mutualFunds)}%) and the public ${n2(OH.public)}%, spread across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders, down from 10.9 lakh after the IPO. The free float is worth about ₹${n0(Math.round(X.mcap * 0.15 / 100) * 100)} cr. We could not find a dated list of named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Dec-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoter (LG Electronics Inc.)', '85.00', '85.00', '85.00'], ['Foreign institutions', '3.00', '2.73', '3.13'], ['Domestic institutions', '7.15', '8.03', '7.84'], ['Public and others', '4.85', '4.25', '4.03'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
  { callout: `**The overhang:** ${OH.mps}` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean and professional, but every big decision is the parent\'s',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. Managing Director: ${C.management.md}. CFO: ${C.management.cfo}. Chief Accounting Officer: ${C.management.cao}. Sales: ${C.management.sales}. ${C.management.independent} ${C.management.note.split(' Source')[0]}` },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Price Waterhouse; unmodified opinion; nine-year tax agreement signed', 'No accounting red flags.'],
      ['Board', 'Moderate', 'Korean non-executive chairman and executive directors; independents appointed in Nov-2024, a year before listing', 'Independent oversight is new and untested.'],
      ['Related-party flows', 'Moderate', `Royalty ${n2(RP.royaltyPctRevenueFy26)}% of revenue; the contingent "additional royalty" was removed only in Nov-2024`, 'Fair today; the terms are set by the parent.'],
      ['Capital allocation', 'Moderate', 'Paid out 1.5 times profit before listing; no dividend after; ₹5,000 cr plant from internal cash', 'Good project, but minorities waited and received nothing in FY26.'],
      ['Promoter behaviour', 'Moderate', 'IPO was a pure sale by the parent; it still holds 85% and must reduce to 75%', 'Supply overhang for years.'],
      ['Disclosure', 'Moderate', 'Segment revenue and profit each quarter; no category, export, B2B or AMC revenue in rupees', 'Adequate; the growth engines cannot be measured.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; BSE filings' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const loE = Math.min(...withEps.map(s => s.eps.FY28E)), hiE = Math.max(...withEps.map(s => s.eps.FY28E));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; with the street for FY27, below it for FY28',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (H&A +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}; HE +{{as.segments.1.growth.0|pct0}} / +{{as.segments.1.growth.1|pct0}} / +{{as.segments.1.growth.2|pct0}}); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr as Sri City is capitalised; tax {{as.taxRate.0|pct}}. EPS grows ~${Math.round(epsCagrFwd)}% a year over FY26-29E from a depressed FY26; against the FY25 peak (₹${n2(A.eps[b - 1])}) FY29E EPS is only ${Math.round((F.eps[2] / A.eps[b - 1] - 1) * 100)}% higher four years on.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and bank (gross to FY26; net of lease liabilities in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => n0(s.revenue.FY27E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => n0(s.revenue.FY28E))],
      ['EBITDA margin FY27E', '{{F.ebitdaMargin.0|pct}}', ...withEps.map(s => n1(s.margin.FY27E) + '%')],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%')],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'ICICI Direct (31-Aug-2026) and PL Capital (16-Aug-2026), reports read. Implied by target ÷ multiple: Motilal Oswal FY28E EPS ~₹44 (₹2,000 ÷ 45x); Elara Jun-28E EPS ₹43. Other brokers\' estimates were not published in the press.' } },
    { callout: `**Why we are below the street for FY28.** Brokers' FY28E EPS runs from ₹${n1(loE)} to ~₹44. Ours is ₹${n2(F.eps[1])}. Revenue is similar. The gap is (1) margin: we assume ${n1(F.ebitdaMargin[1])}% in FY28E against 11.8-12.5% and more, because H&A has reached ${n1(segM('ha')[1])}%+ only in the FY25 heatwave year; (2) depreciation, which we take from ₹396 cr to ₹${n0(F.dep[1])} cr as the first Sri City lines come on; and (3) other income, which we hold flat because capex absorbs the cash. Each can be argued; together they are 7-20% of FY28E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
