// Garden Reach Shipbuilders report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./GRSE.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, shortDate } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, FY = C.fy26;
const yo = k => pc((q1[k] / q0[k] - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +39%, profit +44% as the big programmes finish; the corvette contract still missing',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), yo('rev')],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(Q1.ebitdaMarginPct)}%`, '−30bp'],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      ['Profit before tax', n0(Q1.pbtQ1fy26), n0(Q1.pbt), pc((Q1.pbt / Q1.pbtQ1fy26 - 1) * 100)],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['EPS (₹)', n1(Q1.epsQ1fy26), n1(Q1.eps), pc((Q1.eps / Q1.epsQ1fy26 - 1) * 100)],
    ], source: 'Screener.in (standalone quarters); Q1FY27 call (6-Aug-2026)' } },
    { bullets: [
      '**Execution, not new orders.** Revenue came from the third P-17A frigate and the ASW craft (Antique); three ships were commissioned on 21-Jun-2026 and the order book fell to ₹13,596 cr.',
      `**Margin slightly lower** (${n1(Q1.ebitdaMarginPct)}%, −30bp) on material costs; other expenses and contract labour fell after Q4's three deliveries and will rise again in delivery quarters (CMD). Other income rose to ₹${n0(q1.otherIncome)} cr (₹${n0(q0.otherIncome)} cr a year earlier).`,
      '**Brokers:** Antique kept Buy but cut its target 5% to ₹2,990 on the order delay (30-Jul-2026); ICICI Direct kept Hold, cut to ₹2,850 and trimmed estimates for lower inflows (7-Aug-2026).',
    ] },
    { exhibit: { type: 'table', title: 'Management guidance and our model', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['FY27 revenue', rup(G.revenue), '{{F.salesGrowth.0|chg}} (₹{{F.sales.0|num}} cr)'],
      ['FY28 revenue', rup(G.fy28), '{{F.salesGrowth.1|chg}} (₹{{F.sales.1|num}} cr)'],
      ['EBITDA margin', rup(G.margin), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (before other income)'],
      ['NGC', rup(G.ngc), 'Signed in H2FY27; ₹1,500 / 2,500 cr in FY28-29E'],
      ['Pipeline', rup(G.pipeline), 'Small-ship tenders only; no P-17B, MCMV, LPD'],
      ['Wages', rup(G.wages), 'In the 9% margin from FY28E'],
    ], source: 'Q4FY26 (12-May-2026) and Q1FY27 (6-Aug-2026) call transcripts' } },
    { callout: '**Why it matters:** management talks about pipelines (₹1.5 lakh cr of defence tenders) and capacity; it gives no revenue or margin numbers beyond "similar". The one hard fact is the book: it is shrinking, and the order that refills it books slowly. We take FY27 at face value and are cautious on FY28.' },
  ],
};

const OI = FY.otherIncomeDetail, N48 = FY.note48;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean opinion, but re-estimates, write-backs and interest are a big share of profit',
  blocks: [
    { bullets: [
      `**Revenue rests on cost estimates.** GRSE books shipbuilding revenue by the input method (costs incurred ÷ total expected cost), a key audit matter. In FY26 it re-estimated three programmes after contract amendments: revenue +₹${n0(N48.revenueUp)} cr, cost +₹${n0(N48.costUp)} cr, profit +₹${n1(N48.profitUp)} cr (AR note 48, the auditor's emphasis of matter). That is ~8% of FY26 pre-tax profit and ~7% of revenue.`,
      `**Write-backs and provisions move margins.** Antique asked on the May call whether FY25-26 margins were helped by Q4 write-backs of excess provisions (sustainable ~9.5-10%, it suggested); management did not quantify. FY26 also carried a ₹${n0(FY.guaranteeProvision.addedFY26)} cr guarantee-repair provision for delivered ships (note 19), which may be released later.`,
      `**A quarter of pre-tax profit is interest.** FY26 other income ₹${n0(A.otherIncome[b])} cr: interest ₹${n1(OI.interest)} cr, write-backs ₹${n1(OI.provisionsWrittenBack)} cr (note 21); ${Math.round(A.otherIncomeShare[b])}% of pre-tax profit (${Math.round(A.otherIncomeShare[b - 5])}% in FY21). It depends on customer advances and deposit rates, not on shipbuilding.`,
      `**Cash does not follow profit.** Operating cash flow (excluding interest) was −₹${n0(-A.cfo[b])} cr in FY26 and −₹${n0(-A.cfo[b - 2])} cr in FY24; three ships delivered on 31-Mar-2026 left receivables at ₹${n0(A.receivables[b])} cr.`,
      '**Provisional numbers moved a lot:** the CMD explained a large gap between the provisional FY26 revenue given on 31-Mar and the audited figure by three last-day deliveries (12-May-2026 call).',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the accounts are wrong (unmodified opinion; C&AG-appointed auditor), but reported margins depend on cost-to-complete estimates, contract re-pricing and provisions, and about a quarter of profit is interest on customer money.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Defence, owned ${OH.categoriesPct.promoter}% at Jun-2026, unchanged since the 2018 IPO. Foreign investors held ${OH.categoriesPct.fii}%, domestic institutions ${OH.categoriesPct.dii}% (mutual funds 1.50% and insurers 0.14% at Mar-2026) and individuals and others ${OH.categoriesPct.public}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.ofs)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholders by category (31-Mar-2026)', head: ['Category', 'Stake'], wide: [0], rows: [['President of India (promoter)', '74.50%'], ['Foreign portfolio investors', '3.51%'], ['Mutual funds', '1.50%'], ['Insurance companies', '0.14%'], ['Alternative investment funds', '0.05%'], ['Individuals and others', '~20.3%']], source: rup(OH.src) } },
  { callout: '**Our read:** the government has room to sell 23.5% and has sold in both listed peers (Mazagon Dock in Apr-2025, Cochin Shipyard in Oct-2024 and Jul-2026), each at a discount to the market. An OFS in GRSE is a matter of when. Institutions own barely 5%, so retail sets the price, which adds to the volatility (−54% from Jul-2024 to Feb-2025).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable naval CMD, frequent finance-director changes and a board that broke the composition rules',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Cmde P R Hari, IN (Retd.)', 'Chairman & Managing Director since 10-Jun-2022', 'Ran the P-17A/ASW delivery years; leads every call'],
      ['Niranjan Mukund Bhalerao', 'Director (Finance) & CFO from 6-Oct-2025', 'Third finance head in about a year (Ramesh Kumar Dash from 1-Jun-2025)'],
      ['Dr Vijay Namdeorao Zade', 'Government nominee director (Joint Secretary, Naval Systems, MoD)', 'The customer\'s ministry on the board'],
      ['Sandeep Mahapatra', 'Company Secretary', ''],
    ], source: 'AR FY26 (board profiles, directors\' report)' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Guha Nandi & Co. (C&AG-appointed); unmodified opinion with emphasis of matter on contract re-estimates (note 48).', 'Clean, judgement-heavy.'],
      ['Board independence', 'Weak', 'Did not meet SEBI LODR/DPE board-composition rules during FY26 and could not reconstitute audit and nomination committees for part of the year; appointments rest with the government (AR FY26).', 'A standard PSU failing, but a real one.'],
      ['Execution', 'Good', 'P-17A frigates ahead of schedule; eight ships delivered in FY26; three commissioned on one day.', 'Credible builder.'],
      ['Disclosure', 'Watch', 'No segment profit, no margin guidance in numbers; large provisional-to-final revenue gap in FY26.', 'Forecasting is harder than it needs to be.'],
      ['Capital allocation', 'Watch', '30% payout; ~₹4,200 cr of greenfield yards planned, structure and returns undisclosed.', 'First big test of capital discipline.'],
      ['Related parties', 'Fine', 'The controlling shareholder is also the main customer and price-setter.', 'A structural conflict, not misconduct.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; GRSE calls; GAM Research' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: a FY27 peak at ₹{{F.eps.0|n1}} EPS, then ₹{{F.eps.1|n1}} in FY28E as the book thins',
  blocks: [
    { p: 'We forecast revenue by source (the Jun-2026 order book, the NGC once signed, other new orders), then an EBITDA margin on Screener\'s basis (before other income), depreciation on the gross block, other income as a yield on net cash plus small non-treasury items, interest on leases and LD liabilities, tax at 25.5% and a 30% payout. Working capital stays at FY26\'s share of revenue (negative: advances exceed inventory), so when revenue falls in FY28E, cash falls too. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings and leases.' } },
    ...(SE.length ? [{ exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${shortDate(s.date)})${s.epsDerived ? '*' : ''}`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: `${rup(D.street.epsSrc)}.` } }] : []),
    { callout: rup(D.street.forecastNote) },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
