// KEC report, part 4: Q1FY27 and outlook, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./KEC.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, blSum, sd, Q1, FY26, ND, avgND } = X;
const G = Q1.guidance, OE = FY26.otherExpenses, B = FY26.balance;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const NAME = { td: 'T&D (KEC)', sae: 'SAE Towers', civil: 'Civil', transport: 'Transportation', cables: 'Cables & conductors', renew: 'Renewables', oilGas: 'Oil & gas pipelines', inter: 'Inter-business eliminations' };

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: flat revenue, margin 5.8%, profit −42%; growth guidance kept, margin guidance withdrawn',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(Q1.revenuePrev), n0(Q1.revenue), pc((Q1.revenue / Q1.revenuePrev - 1) * 100)],
      ['EBITDA', n0(Q1.ebitdaPrev), n0(Q1.ebitda), pc((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)],
      ['EBITDA margin', `${n1(Q1.ebitdaMarginPrev)}%`, `${n1(Q1.ebitdaMargin)}%`, `−${Math.round((Q1.ebitdaMarginPrev - Q1.ebitdaMargin) * 100)}bp`],
      ['Finance costs', n0(Q1.interestPrev), n0(Q1.interest), pc((Q1.interest / Q1.interestPrev - 1) * 100)],
      ['Profit before tax', n0(Q1.pbtPrev), n0(Q1.pbt), pc((Q1.pbt / Q1.pbtPrev - 1) * 100)],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.patPrev)}**`, `**${n0(Q1.pat)}**`, `**${pc((Q1.pat / Q1.patPrev - 1) * 100)}**`] },
      ['Order book', n0(q0.orderBookEnd), n0(Q1.orderBook), q0.orderBookEnd ? pc((Q1.orderBook / q0.orderBookEnd - 1) * 100) : ''],
      ['Net debt incl. acceptances', n0(q0.netDebtAcc), n0(Q1.netDebtAcc), pc((Q1.netDebtAcc / q0.netDebtAcc - 1) * 100)],
      ['Net working capital (days)', q0.nwcDays, Q1.nwcDays, `+${Q1.nwcDays - q0.nwcDays} days`],
    ], source: 'KEC Q1FY27 results and presentation (10-Aug-2026)' } },
    { bullets: [
      `**What went wrong.** About ₹${Q1.revenueDeferred} cr of revenue slipped because shipments to and from the Gulf were delayed; freight, insurance and war-risk surcharges rose on fixed-price contracts; civil sites were short of labour; and transportation revenue fell 45%. The standalone company (the India-booked EPC business) made a profit before tax of ₹${Q1.standalone.pbt} cr on ₹${n0(Q1.standalone.revenue)} cr of revenue: the group's profit came from subsidiaries (SAE, cables, the Gulf entities).`,
      `**Guidance.** Revenue: ${rup(G.revenueGrowth)}. Margin: ${rup(G.margin.charAt(0).toLowerCase() + G.margin.slice(1))}. Orders: ${rup(G.orderIntake.charAt(0).toLowerCase() + G.orderIntake.slice(1))}.`,
      `**Debt and working capital.** ${rup(G.debt)}. Working capital: ${rup(G.nwc)}. Net debt including acceptances was ₹${n0(Q1.netDebtAcc)} cr at June 2026 against ₹${n0(Q1.netDebtAccMar26)} cr at March 2026 and ₹${n0(X.A25.netDebtAcc)} cr a year before that.`,
      `**Water.** ${rup(Q1.water)}.`,
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (Aug-2026)', 'GAM FY27E', 'Why we differ'], wide: [3], rows: [
      ['Revenue growth', '12-15%', '{{F.salesGrowth.0|pct}}', 'Q1 was flat and Q2 is also affected; 12% needs +16% in the remaining nine months'],
      ['EBITDA margin', 'No guidance; better from Q3', '{{F.ebitdaMargin.0|pct}}', 'Q1 at 5.8%; FY26 was 7.1% with a clean first nine months'],
      ['Net debt incl. acceptances, Mar-27', `~₹5,500 cr`, `₹${n0(ND[1])} cr (incl. ~₹265 cr of leases)`, 'Our engine holds working capital at FY26\'s share of revenue; KEC has missed debt targets before (see sensitivity in the forecasts chapter)'],
      ['Finance costs', 'Not guided', `₹${n0(F.interest[0])} cr`, `${AS._interestRate}% on our average net debt; FY26 was ₹${n0(FY26.financeCosts)} cr`],
    ], source: 'Q1FY27 call (11-Aug-2026); GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: profit is real but thin, and cash has lagged it for three years',
  blocks: [
    { bullets: [
      `**Cash conversion is poor.** Cash from operations was ₹${n0(A.cfo[b - 2])} cr, ₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr in FY24-26 against net profit of ₹${n0(A.pat[b - 2])} cr, ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr (Screener; before interest paid). FY26's negative figure reflects receivables up ₹${n0(B.tradeReceivables - B.tradeReceivablesPrev)} cr and contract assets up ₹${n0(B.contractAssets - B.contractAssetsPrev)} cr.`,
      `**Revenue rests on estimates.** KEC recognises revenue over time on estimated cost to complete; ₹${n0(B.contractAssets)} cr of contract assets (unbilled work and retentions) is ${n1(B.contractAssets / A.netWorth[b])} times net worth. The auditor (Price Waterhouse) lists contract revenue and cost estimates as the key audit matter. The opinion is unmodified.`,
      `**Bad-debt charges are recurring.** FY26 other expenses include a ₹${n0(OE.allowanceEcl)} cr allowance for expected credit losses (₹${n0(OE.allowanceEclPrev)} cr in FY25) and ₹${n0(OE.badDebtsWrittenOff)} cr of bad debts written off, of which ₹${n0(OE.badDebtsAgainstAllowance)} cr was against earlier allowances: a net charge of ₹${n0(OE.allowanceEcl + OE.badDebtsWrittenOff - OE.badDebtsAgainstAllowance)} cr, about ${Math.round((OE.allowanceEcl + OE.badDebtsWrittenOff - OE.badDebtsAgainstAllowance) / FY26.ebitda * 100)}% of EBITDA. These are inside EBITDA; we treat them as a normal cost of this business.`,
      `**Two definitions of EBITDA.** KEC puts bank guarantee and letter-of-credit charges (₹${n0(FY26.bankCharges)} cr in FY26) in other expenses; Screener's annual table moves them to interest, which shows FY26 EBITDA of ₹1,869 cr (8%) and interest of ₹872 cr. We use the company's lines throughout (EBITDA ₹${n0(FY26.ebitda)} cr, 7.1%; finance costs ₹${n0(FY26.financeCosts)} cr). Profit is the same either way.`,
      `**One-offs.** FY26 carries a ₹${n1(-FY26.exceptional)} cr provision for the new labour codes (Q3FY26); EPS was ₹${FY26.eps} after it and about ₹24.4 before. ${rup(FY26.afghanistan)}`,
      '**Acceptances are debt.** Suppliers\' bills that banks pay and KEC settles later with interest (₹2,121 cr at March 2026) sit in trade payables. KEC itself reports net debt including them, and so do we.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing in the audit or the notes suggests misstatement. The concern is structural: profit is 2.6% of revenue, contract assets are twice net worth, credit-loss charges take over a tenth of EBITDA each year, and three years of profit have not turned into cash.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `RPG group entities own ${n1(OH.categoriesPct.promoter)}% (June 2026), with no pledge reported. Domestic institutions hold ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFunds}%), foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders above 1% (31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.namedMar26.map(([n, p]) => [n, `${p.toFixed(2)}%`]), source: rup(OH.src) } },
  { exhibit: { type: 'table', title: 'The share price since the QIP', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const M = C.management;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional CEO in a promoter group; the record on guidance is the weak point',
  blocks: [
    { verdicts: [
      ['Board and control', 'Adequate', rup(`${M.board}. Chairman: ${M.chairman}.`), 'Majority-independent board; the promoter chairs it and is paid a commission'],
      ['Management', 'Adequate', rup(`${M.ceo}. CFO: ${M.cfo}.`), 'Long-serving CEO on one-year terms: succession is an open question'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Unmodified opinion; estimate-heavy revenue (see earnings quality)'],
      ['Related parties', 'Adequate', 'Dealings with RPG companies (CEAT, Raychem RPG, RPG Life Sciences, RPG Enterprises) for goods, services and construction; small against revenue (AR FY26 note)', 'No sign of value leaving the company'],
      ['Capital allocation', 'Weak', `₹870 cr QIP at ₹955 (Sep-2024); net debt incl. acceptances then rose ₹2,164 cr in FY26; ROE ~10%; payout ~25%`, 'Equity raised near the top funded working capital, not returns'],
      ['Guidance record', 'Weak', 'Margin and debt targets missed in FY23, FY24 and FY26; 12-15% growth kept for FY27 after a flat Q1; no margin guidance now', 'We forecast below guidance and treat targets as aspirations'],
      ['Disclosure', 'Good on volume, thin on profit', 'Quarterly revenue, orders and debt by business; no margin by business; statutory segments only EPC and Cables', 'Cannot see where money is lost'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, related-party note); Q1FY27 presentation and call; GAM Research' },
    { p: rup(C.governance) },
    { callout: '**Governance flag: AMBER.** No regulatory action, audit qualification or pledge. The amber is for capital allocation and for guidance that has repeatedly proved too optimistic.' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +7% then 11-12%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, below the street`,
  blocks: [
    { p: `We forecast revenue business by business from the order book and what each business did in FY26 and Q1FY27, then one company-level EBITDA margin on the company's basis (bank charges inside costs), depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income of ₹${n0(AS.otherIncome[0] ?? AS.otherIncome)} cr, finance costs at ${AS._interestRate}% of average net debt including acceptances and leases, tax at ${AS.taxRate[0]}-${AS.taxRate[2]}% and a ${AS.payout[0] ?? AS.payout}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's target.` },
    { exhibit: { type: 'table', title: 'Revenue build by business (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), k === 'inter' ? '' : pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'KEC Q4FY26 presentation (FY26); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance costs: the line that decides EPS (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net debt incl. acceptances and leases, year end', n0(ND[0]), n0(ND[1]), n0(ND[2]), n0(ND[3])], ['Average net debt', '', ...avgND.map(n0)],
      { hl: true, cells: ['**Finance costs**', `**${n0(FY26.financeCosts)}**`, ...F.interest.map(v => `**${n0(v)}**`)] }, ['Finance costs ÷ EBITDA', `${Math.round(FY26.financeCosts / FY26.ebitda * 100)}%`, ...F.interest.map((v, i) => `${Math.round(v / F.ebitda[i] * 100)}%`)],
    ], source: `GAM Research (${AS._interestRate}% on average net debt; FY26 finance costs were ${n1(FY26.financeCosts / ((X.A25.netDebtAcc + X.A26.netDebtAcc) / 2) * 100)}% of the company's average net debt incl. acceptances)` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''] },
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'HDFC Securities (26-May-2026, before Q1FY27), Emkay (11-Aug-2026), PL (12-Aug-2026)' } },
    { callout: `**Why we are below the street.** Brokers publish FY28E EPS of ₹37-39; ours is ₹${n1(F.eps[1])}. Two things explain it. First, margin: we assume {{F.ebitdaMargin.1|pct}} in FY28E and the brokers' higher EPS implies a faster recovery. Second, debt: our engine holds working capital at FY26's share of revenue, so net debt rises to ₹${n0(ND[2])} cr by Mar-28E and finance costs to ₹${n0(F.interest[1])} cr. If KEC met its ₹5,500 cr debt target and held it, finance costs would be about ₹${n0(Math.round((F.interest[1] - 5765 * AS._interestRate / 100) / 10) * 10)} cr lower in FY28E and EPS about ₹${n1((F.interest[1] - 5765 * AS._interestRate / 100) * (1 - AS.taxRate[1] / 100) / F.shares)} higher (₹5,765 cr with leases). We do not assume it: the target has been missed before.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
