// Bharat Electronics report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./BEL.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, blSum, lineShare, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance.fy27;
const yo = k => pc((q1[k] / q0[k] - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +25%, margin 25%, orders thin; FY27 guidance kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['EBITDA', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin (Screener)', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `${Math.round((q1.opm - q0.opm) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['Orders won in the quarter', '', n0(Q1.ordersWon), ''],
      ['Order book (period end)', '', n0(Q1.orderBook1Jul26), ''],
    ], source: 'Screener.in (consolidated quarters); Q1FY27 call (27-Jul-2026) for orders' } },
    { bullets: [
      `**Revenue strong, margin weak.** Revenue grew ${yo('rev')} (standalone ₹${n0(Q1.standalone.revenue)} cr, +25.3%), but EBITDA only ${yo('ebitda')}: material cost was ~54% of revenue against ~47% a year earlier. Management blamed product mix, "not due to input cost", and repeated it will "cross 28%" for the year (quarterly range 25-31%). Other expenses fell ~20% because Q1FY26 carried large liquidated-damages provisions.`,
      `**Orders thin.** ₹${n0(Q1.ordersWon)} cr in the quarter vs a ₹55,000 cr+ full-year target; QRSAM awaited CCS approval. The order book slipped to ₹${n0(Q1.orderBook1Jul26)} cr from ₹73,882 cr.`,
      `**Cash better.** Receivable days fell to ${Q1.receivableDays} at 30-Jun from 176 at 31-Mar (CFO).`,
    ] },
    { exhibit: { type: 'table', title: 'FY27 guidance (May-2026, reaffirmed 27-Jul-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1], rows: [
      ['Revenue growth', rup(G.revenueGrowth), `+${n1(F.salesGrowth[0])}% (₹{{F.sales.0|num}} cr)`],
      ['EBITDA margin (company basis)', rup(G.ebitdaMargin), '{{F.ebitdaMargin.0|pct}} on Screener\'s basis (~0.8pp lower than the company\'s for the same profit)'],
      ['Order inflow', rup(G.orderInflow), 'Not a model input; QRSAM affects FY29E onwards'],
      ['R&D / capex', `${rup(G.rAndD)} / ${rup(G.capex)}`, `Capex ₹${n0(AS.capex[0])} cr`],
      ['Defence : non-defence', rup(G.mix), `${n1(100 - lineShare('FY27E', 'defence'))}% outside Indian defence (incl. exports)`],
      ['Employee cost', rup(G.employeeCost), 'In the margin'],
    ], source: 'Q4FY26 call (May-2026); Q1FY27 call (27-Jul-2026)' } },
    { callout: '**Why it matters:** BEL usually meets or beats its guidance (FY26: revenue +16% and a 30% company-basis margin, "we have met all the guidance parameters"). Q1 revenue supports +15%; the margin needs ~28.5% for the rest of the year on the company\'s basis. We sit a little below guidance on margin because the wage revision starts in Jan-2027.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and real profits, but cash conversion has weakened sharply',
  blocks: [
    { bullets: [
      `**Cash lagged profit in FY25-26.** Operating cash flow was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr vs ₹${n0(A.pat[b])} cr) and ${Math.round(A.cfoToPat[b - 1])}% in FY25, after ${Math.round(A.cfoToPat[b - 2])}% in FY24 and over 170% in FY21-22. Over FY15-26 operating cash was ${Math.round(A.cumulative.cfo / A.cumulative.pat * 100)}% of profit. The causes: customer advances fell from ₹${n0(A.customerAdvances[b - 2])} cr to ₹${n0(A.customerAdvances[b])} cr, receivables rose by ₹${n0(A.receivables[b] - A.receivables[b - 2])} cr and inventory by ₹${n0(A.inventories[b] - A.inventories[b - 2])} cr in two years. When an analyst asked about 19% EBITDA-to-cash conversion, management said only that "the current cash position is reasonably okay".`,
      '**Revenue is recognised over time on long contracts**, using estimates of cost to complete; contract assets are tested for impairment (₹52 cr charged in FY26, ₹170 cr in FY25) and liquidated-damages provisions for late delivery swing quarterly other expenses (Q1FY26 high, Q1FY27 low).',
      '**Other income is real interest**: ₹535 cr of interest on term deposits in FY26 out of ₹566 cr; it falls as cash is used and as deposit rates ease (FY25: ₹622 cr of interest plus a ₹68 cr forex gain).',
      `**One-offs are small.** A ₹102 cr gratuity charge under the new labour codes (FY26); Screener's "exceptional items" are ₹23 cr a year. Minorities are negligible, so consolidated EPS (₹${n1(A.eps[b])}) is the right base.`,
      '**Disclosure is thin for a ₹2.8 lakh crore company:** no investor presentation, no programme or segment margins, half-yearly balance sheets, and call transcripts with obvious errors (the Q1FY27 closing remarks give a 21-23% margin and ₹20,000 cr of orders, contradicting the rest of the call).',
    ] },
    { callout: '**Accounting flag: AMBER.** Statutory audits are clean and profits are real (debt-free, interest-earning cash), but two years of weak cash conversion and falling customer advances mean reported profit currently overstates cash generation, and disclosure is below what a stock on ~40x earnings should offer.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Defence, owns ${OH.categoriesPct.promoter}% (Jun-2026), unchanged across the quarters we show. Foreign investors held ${OH.categoriesPct.fii}% and domestic institutions ${OH.categoriesPct.dii}% at Jun-2026; individuals and others ~${n1(OH.categoriesPct.public)}%. BEL has ~${n1(OH.shareholders / 1e5)} lakh shareholders, among the most widely held PSUs. At Mar-2026 mutual funds owned 14.3%, insurers 3.5% and pension funds 2.1%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders other than the government (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['President of India (promoter)', '51.14%'], ...OH.namedMar26.map(([n, p]) => [n, `${n1(p)}%`])], source: rup(OH.src) } },
  { callout: '**Our read:** a 51% government owner gives BEL its customer access, cheap capital and dividend discipline (30% of profit minimum), but also makes it a policy instrument: prices are benchmarked by its main customer, and the government can sell shares. At 51.14% only ~1% can go before control is lost, so a large offer for sale is unlikely without a policy change to hold less than 51%.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a well-run PSU, with the usual PSU limits on board independence and disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Manoj Jain', 'Chairman and Managing Director', 'Leads guidance and the calls'],
      ['Damodar Bhattad', 'Director (Finance) and CFO', 'Margin, cash and wage-revision commentary'],
      ['S Sreenivas', 'Company Secretary', ''],
    ], source: 'Q4FY26 and Q1FY27 call transcripts' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Statutory auditors (Rao & Emmar) appointed by the C&AG; we saw no qualification in the FY26 report; revenue recognition was tested in detail.', 'No red flags.'],
      ['Board independence', 'Weak', 'Board composition did not meet SEBI LODR Regulation 17(1) during FY26, and the audit committee did not meet Regulation 18 from 1-Apr-2025 to 15-May-2025 (AR FY26); independent directors are appointed by the government.', 'A standard PSU issue, outside the company\'s control.'],
      ['Execution and guidance', 'Strong', 'Met all FY26 guidance parameters (CMD, May-2026); Q1FY27 revenue ahead of the +15% guide.', 'Credible management.'],
      ['Capital allocation', 'Good', 'Asset-light; ~30-45% dividend payout; no acquisitions; capex rising for capacity.', 'Cash builds up rather than being misused.'],
      ['Government control', 'Watch', 'MoD is both majority owner and main customer; pricing is benchmarked; possible share sales.', 'Minority holders depend on policy.'],
      ['Disclosure', 'Weak', 'No investor presentation; transcripts with errors; programme-level data only in the AR.', 'Below what a ₹2.8 lakh crore company should offer.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report); BEL calls; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ~15% a year, EPS ~${Math.round(X.epsCagr)}% a year as the margin eases`,
  blocks: [
    { p: 'We forecast revenue by customer line, then a company-level EBITDA margin (BEL reports one segment and no margins by programme), depreciation on the gross block, interest income on net cash at 5.75%, tax at 25.5% and a 32% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'table', title: 'Revenue build by line (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['defence', 'Defence (India)'], ['nonDefence', 'Non-defence (India)'], ['exports', 'Exports'], ['others', 'Others and subsidiaries']].map(([k, nm]) => [nm, n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Defence share', `${Math.round(lineShare('FY26', 'defence'))}%`, ...YRS.map(y => `${Math.round(lineShare(y, 'defence'))}%`)],
    ], source: 'AR FY26 (FY26 mix); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of lease liabilities.' } },
    ...(SE.length ? [{ exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: rup(D.street.epsSrc || D.street.src) } }] : []),
    { callout: rup(D.street.forecastNote || `Our FY27E EPS (₹{{F.eps.0|n1}}) grows only ${Math.round(F.epsGrowth[0])}% because we take the margin from 29.2% to 27.8% and other income stays flat; FY28-29E EPS grows ~15% a year with revenue.`) },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
