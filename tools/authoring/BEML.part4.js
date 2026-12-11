// BEML report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./BEML.ctx');
const { C, D, F, A, n0, n1, pc, rup, SQ, b, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, FY = C.fy26, GV = C.governance;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +29% and a first positive Q1 EBITDA; the year still depends on Q4',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), pc((q1.rev / q0.rev - 1) * 100)],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), 'loss to profit'],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `+${Math.round((q1.opm - q0.opm) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), pc((q1.otherIncome / q0.otherIncome - 1) * 100)],
      ['Interest', '10', n0(Q1.interest), '+41%'],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, '**loss halved**'] },
      ['EPS (₹)', n1(q0.eps), n1(q1.eps), ''],
    ], source: 'Screener.in (consolidated quarters); PL Capital (13-Aug-2026); Q1FY27 call (13-Aug-2026)' } },
    { bullets: [
      `**Rail drove it:** Rail & Metro revenue +${Q1.groupGrowth.rm}%, Defence +${Q1.groupGrowth.def}%, Mining ${Q1.groupGrowth.mc}% (L1 contracts not finalised). ${rup(Q1.notes)}`,
      '**Margin still near zero** (0.2%) because Q1 carries a full quarter of fixed costs (employee cost ₹203 cr, 25% of revenue) on ~15% of the year\'s sales; gross margin fell 456bp (PL Capital).',
      `**Order inflow ₹${n0(Q1.orderInflow)} cr** (defence ~50%, mining and exports ~25% each); book ₹${n0(Q1.orderBook)} cr at 1-Jul-2026.`,
      '**Brokers:** PL Capital raised its target to ₹2,011 (Accumulate, 13-Aug-2026); ICICI Securities initiated at Buy, ₹2,765 (3-Sep-2026).',
    ] },
    { exhibit: { type: 'table', title: 'Management guidance and our model', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['FY27 revenue', rup(G.revenue), '{{F.salesGrowth.0|chg}} (₹{{F.sales.0|num}} cr)'],
      ['EBITDA margin', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis)'],
      ['Working capital', rup(G.workingCapital), `Held at FY26's ${Math.round(F.owcPct)}% of revenue`],
      ['R&D', rup(G.rAndD), 'Inside the margin'],
      ['FY26 forex losses', rup(G.forex), 'No write-back assumed'],
    ], source: 'Investor meet (10-Jun-2026) and Q1FY27 call (13-Aug-2026) transcripts' } },
    { callout: '**Why it matters:** BEML guides growth confidently and has a record book, but its record on timing is poor: it expected a ₹20,000 cr book at Mar-2026 and got ₹15,896 cr, and the ₹20,000 cr FY27 inflow target comes with a stated 30-40% probability. We take the order book as real and the timing with a discount.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean opinion, but fixed-price contract estimates can swing profit by ₹200 cr+',
  blocks: [
    { bullets: [
      `**Onerous contracts.** In FY26 BEML expensed ₹232.6 cr for onerous contracts (₹20.0 cr in FY25) and ₹67.9 cr of liquidated damages (₹18.5 cr); the provision on the balance sheet rose to ₹250.2 cr. The auditor made both key audit matters (estimates of costs to complete, escalation recoveries and exchange rates). ${rup(FY.oneOffs)}`,
      '**Reversals are possible, not certain.** Management expects 20-30% of the forex-related loss to be recovered as rupee-denominated costs meet dollar/euro revenue and a price-variation clause applies; we assume none.',
      `**Revenue is back-ended.** Q4 was ${Math.round(1794 / 4351 * 100)}% of FY26 revenue and 41% of FY25; year-end billing lifts receivables (₹${n0(A.receivables[b])} cr, 191 days) and makes provisional numbers sensitive to a few deliveries.`,
      `**Cash conversion is weak.** FY15-26 operating cash flow ₹${n0(A.cumulative.cfo)} cr vs profit ₹${n0(A.cumulative.pat)} cr looks fine, but FY24-26 cash flow was ₹${n0(A.cfo[b - 2] + A.cfo[b - 1] + A.cfo[b])} cr against ₹${n0(A.pat[b - 2] + A.pat[b - 1] + A.pat[b])} cr of profit as receivables rose.`,
      `**Emphasis of matter:** ₹73 cr advanced to the MAMC consortium (assets of a liquidated PSU), backed by a valuation of BEML\'s 48% share at ₹85 cr.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the accounts are wrong, and FY26 was a conservative clean-up rather than an aggressive one. But reported profit depends on cost-to-complete estimates on long fixed-price contracts, and the one-time charges of FY26 are the kind of item that can recur when the next old contract meets new prices.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Defence, owned ${OH.categoriesPct.promoter}% at Jun-2026. Mutual funds held ${OH.mutualFundsPct}% (PL Capital), domestic institutions in total ${OH.categoriesPct.dii}%, foreign investors ${OH.categoriesPct.fii}% (9.9% in Mar-2024) and individuals and others ${OH.categoriesPct.public}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders (1.2 lakh in Mar-2024). ${rup(OH.ofs)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholders by category (31-Mar-2026)', head: ['Category', 'Stake'], wide: [0], rows: [['Government of India', '54.03%'], ['Mutual funds', '17.55%'], ['Resident individuals', '18.21%'], ['Foreign portfolio investors', '5.59%'], ['Bodies corporate', '1.49%'], ['Qualified institutional buyers', '1.00%'], ['NRIs and others', '~2.1%']], source: 'Investor presentation (10-Jun-2026), slide 14' } },
  { callout: '**Our read:** the overhang is not an OFS (the government can sell only ~3% before reaching 51%) but the long-pending 26% strategic sale with management control, approved in 2016-17. It would change who runs BEML; there is no sign of a bid process since the 2021 EoIs, so we give it no value.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an energetic CMD with big plans, a government-appointed board and a weak forecasting record',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Shantanu Roy', 'Chairman & Managing Director since 1-Aug-2023', 'Led the HSR, Vande sleeper and new-plant push; leads every call'],
      ['Anil Jerath', 'Director (Finance)', ''],
      ['Sanjay Som / Sachin Dighde / Rajeev Kumar Gupta', 'Directors: Mining & Construction / Defence & Aerospace / Rail & Metro', 'Business-group heads on the board'],
      ['Government nominee', 'MoD Joint Secretary level', 'Changed twice in FY26-27 (Jul-2025, Jun-2026)'],
    ], source: 'AR FY26; Q1FY27 call' } },
    { verdicts: [
      ['Audit and accounts', 'Good', rup(GV.auditor), 'Clean, judgement-heavy.'],
      ['Board independence', 'Watch', 'All directors appointed by the President; nominee changes; standard PSU limits.', 'Little independent check on capital allocation.'],
      ['Execution', 'Mixed', 'Aditya plant built in ~8 months; Vande sleeper delivered; but FY26 order and margin targets missed.', 'Builds well, forecasts poorly.'],
      ['Disclosure', 'Weak', 'No segment profit (exempt); quarterly presentations only promised from Aug-2026.', 'Hard to see which business earns money.'],
      ['Capital allocation', 'Watch', 'Capex rising to ~₹600 cr a year plus BRAHMA (~₹900 cr, debt); new products (TBMs, port cranes) years from revenue.', 'Returns on the new plants unproven.'],
      ['Related parties', 'Fine', 'The controlling shareholder is also a large customer; land leased back from BLAL.', 'Structural, not misconduct.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, below the street on margin and interest',
  blocks: [
    { p: 'We forecast revenue by business group, then an EBITDA margin on Screener\'s basis (before other income), depreciation on the gross block, other income as entered (BEML has net debt), interest on the debt that working capital creates, tax at 26% and a 30% payout. Working capital stays at FY26\'s share of revenue, so growth adds debt. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings (negative = net debt).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'PL Capital Q1FY27 update (13-Aug-2026); ICICI Securities initiation (3-Sep-2026)' } },
    { callout: '**Where we differ:** revenue is close (PL ₹6,493 cr, ICICI Securities ₹6,930 cr vs our ₹{{F.sales.1|num}} cr for FY28E). The gap is the margin (street 13.6-14.8% on its basis for FY28E vs our {{F.ebitdaMargin.1|pct}}) and interest: PL\'s debt rises to ₹1,159 cr by FY28E but its interest only to ₹68 cr, while our working-capital assumption needs more debt and ~₹{{F.interest.1|num}} cr of interest.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
