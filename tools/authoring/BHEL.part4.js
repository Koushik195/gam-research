// BHEL report, part 4: Q1FY27 momentum, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./BHEL.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, SA, b, BL, YRS, blSum, sd, Q1, FY26 } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const h2 = ['Q2FY26', 'Q3FY26', 'Q4FY26'].map(k => SQ.find(q => q.q === k)), h2Rev = h2.reduce((s, q) => s + q.rev, 0), h2Eb = h2.reduce((s, q) => s + q.ebitda, 0);
const yr = f => SA.find(a => a.fy === f);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +40%, a first June-quarter profit in eight years, record orders',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), pc((q1.rev / q0.rev - 1) * 100)],
      ['EBITDA (Screener)', n0(q0.ebitda), n0(q1.ebitda), 'turnaround'],
      ['EBITDA margin', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `+${n0((q1.opm - q0.opm) * 100)}bp`],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), pc((q1.otherIncome / q0.otherIncome - 1) * 100)],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, '**turnaround**'] },
      ['Orders won', '', n0(Q1.orders), '~2x a year earlier'],
      ['Order book (30-Jun)', n0(q0.orderBookEnd), n0(Q1.orderBook), pc((Q1.orderBook / q0.orderBookEnd - 1) * 100)],
      ['Customer collections', n0(q0.collections), n0(Q1.collections), pc((Q1.collections / q0.collections - 1) * 100)],
    ], source: 'Screener.in (consolidated quarters); Q1FY27 results and supplementary information (16-Jul-2026)' } },
    { bullets: [
      `**Execution picked up.** Power revenue +${n1(Q1.powerRevYoY)}%, Industry +${n1(Q1.industryRevYoY)}%. Gross margin 31% (+202bp, JM Financial). Q1 is seasonally the weakest quarter: in FY26, Q2-Q4 together earned an ${n1(h2Eb / h2Rev * 100)}% EBITDA margin on ₹${n0(h2Rev)} cr of revenue after a −9.8% Q1.`,
      '**Part of the margin was not operating.** Other expenses fell ~42% YoY partly on withdrawn provisions (JM Financial, PL); CLSA estimates ~56% of the FY26 margin gain came from lower other expenses, provisions and FX.',
      `**Cash and debt.** Collections ₹${n0(Q1.collections)} cr (+${Q1.collectionsYoY}%); interest fell to ₹${n0(Q1.interest)} cr from ₹${n0(Q1.interestQ4)} cr in Q4FY26 as borrowings were repaid.`,
      '**No numeric guidance.** BHEL gives none and published no call transcript; the Q1 presentation promises "growth with profitability" from operating leverage and faster execution. Brokers\' FY27E: revenue +24% (JM) to +32% (PL); EBITDA margin 10.4-10.9%.',
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: a decade of profits made of write-backs and other income; FY26 is better, not clean',
  blocks: [
    { exhibit: { type: 'table', title: 'What made up profit before tax (standalone, ₹ crore)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Profit before tax', '437', '686', '220', '725', '2,116'],
      ['Net provision write-back (credit)', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(-yr(f).provisionsPL))],
      ['Exchange gain', '82', '460', '105', '135', '440'],
      ['Other income', '368', '515', '588', '503', '846'],
      { hl: true, cells: ['**PBT without these three**', '**−1,539**', '**−1,372**', '**−1,510**', '**245**', '**653**'] },
    ], source: 'AR FY26 Financial Performance Trend (standalone); write-back shown positive when provisions were released; GAM calculation' } },
    { bullets: [
      '**FY22-24 profits were accounting, not operations.** Without provision releases, FX gains and other income, BHEL lost ~₹1,400-1,500 cr a year before tax. FY25-26 are the first years with an operating profit, still modest in FY25.',
      `**Cash was worse than profit for a decade.** Operating cash over FY15-26 totalled ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of profit (Screener); Kotak counts ₹7,100 cr of free cash flow over FY07-26 against ₹38,300 cr of adjusted profit. FY25-26 were the exception (₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr) because new orders brought advances.`,
      `**Revenue is recognised over time** on estimated cost to complete (key audit matter), and ₹${n0(FY26.balance.contractAssets)} cr of contract assets plus ₹${n0(FY26.balance.receivables)} cr of receivables sit on a ₹${n0(FY26.balance.netWorth)} cr net worth. A ₹196 cr Sudan receivable is treated as good. Liquidated-damages claims of ₹${n0(FY26.contingentLiabilities.liquidatedDamages)} cr are a contingent liability, not a provision.`,
      '**Other income is real interest** (₹643 cr from banks in FY26) but it is earned on cash held against short-term borrowings that cost ₹713 cr; net, BHEL earns little on its treasury.',
    ] },
    { callout: '**Accounting flag: RED.** Audits are clean and the FY26 operating improvement is genuine, but most of BHEL\'s reported profit in FY22-24 came from releasing provisions, a third of FY26 PBT came from other income and FX, and cash conversion has been poor for most of a decade. We base forecasts on operating EBITDA and assume no further write-backs.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India, through the Ministry of Heavy Industries, owns ${OH.categoriesPct.promoter}% (Jun-2026), down from 63.17% after the Feb-2026 OFS. Domestic institutions held ${OH.categoriesPct.dii}% and foreign investors ${OH.categoriesPct.fii}% at Jun-2026; individuals and others ~${n1(OH.categoriesPct.public)}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders. Mutual funds doubled their stake in FY26 (6.09% to 12.87%), taking most of the OFS.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders other than the government (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['President of India (promoter)', '58.17%'], ...OH.namedMar26.map(([n, p]) => [n, `${n1(p)}%`])], source: rup(OH.src) } },
  { callout: `**OFS risk:** ${rup(OH.ofs)} At 58.17% the government can sell another ~7% and keep a majority; BHEL is a natural candidate whenever the stock is strong, as it was in Feb-2026. A sale at a discount is an overhang, not a change in value.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: no independent directors, a government-run board and thin disclosure',
  blocks: [
    { verdicts: [
      ['Board independence', 'Poor', 'One independent director in FY26 and none by Jul-2026; the Q1FY27 results went straight to the Board because the Audit Committee could not be constituted (results note 2).', 'Minority shareholders have no independent voice; directors are appointed by the ministry, so the fix is outside the company\'s control.'],
      ['Audit and accounts', 'Adequate', 'C&AG-appointed auditors; key audit matters on revenue recognition, contract assets/receivables and contingent liabilities.', 'Judgement-heavy accounts; see earnings quality.'],
      ['Execution record', 'Weak, improving', 'Revenue below FY15 for a decade; LD claims ₹3,673 cr; FY26: 8.9 GW commissioned, receivable days at a ten-year low.', 'FY27-28 will test it.'],
      ['Capital allocation', 'Adequate', 'Little capex; dividends at the 30% DIPAM floor; one buyback (2018); corporate guarantee for the BCGCL JV.', 'Policy-driven rather than return-driven.'],
      ['Government control', 'Watch', 'The owner is also the policy-maker for coal capacity and a seller of shares (Feb-2026 OFS).', 'Orders and dilution both depend on policy.'],
      ['Disclosure', 'Weak', 'No guidance, no call transcripts since May-2024, no project-level margins; good AR data on orders and working capital.', 'Hard to track execution in real time.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Board\'s report, secretarial audit); Q1FY27 results (16-Jul-2026); GAM Research' },
    { p: rup(C.governance) },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue ~19% a year, EPS ~${Math.round(X.epsCagr)}% a year from a low base`,
  blocks: [
    { p: `We forecast revenue by segment from the order book, then a company-level EBITDA margin (Screener basis), depreciation on the gross block, interest income at ${AS.treasuryYield[0]}% on net treasury plus the interest earned on cash held against working-capital loans, interest cost of ₹${n0(AS.interest[0])} cr falling slowly, tax at ${AS.taxRate[0]}% and a ${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by segment (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Power', n0(BL.FY26.power), ...YRS.map(y => n0(BL[y].power))], ['Industry (incl. exports)', n0(BL.FY26.industry), ...YRS.map(y => n0(BL[y].industry))],
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'AR FY26 (FY26 segments); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of borrowings)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''],
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'JM Financial (16-Jul-2026), PL Capital (17-Jul-2026)' } },
    { callout: `**Why we are below the street:** our revenue is close to JM Financial's (FY27E ₹{{F.sales.0|num}} cr vs ₹41,922 cr) but our margin is a little lower ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} vs JM's 10.4% / 11.7% and PL's 10.9% / 13.3%), and our model holds working capital at FY26's share of revenue, so growth absorbs cash and other income falls (₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} cr). If working capital falls as JM expects, cash and other income, and so our EPS, would be higher.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
