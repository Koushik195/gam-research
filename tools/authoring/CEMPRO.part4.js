// CEMPRO report, part 4: Q1FY27 and outlook, earnings quality (claims, working capital, joint operations), ownership,
// governance, forecasts against guidance.
const X = require('./CEMPRO.ctx');
const { C, D, F, A, AS, V, n0, n1, pc, SQ, b, sd, Q1, FY26, GD, avgGD, intParts, GDM, epsMgmtDebt, epsSep, MULT, ALT, price, shares, weekly } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const G = Q1.guidance, B = FY26.balance, OI = FY26.otherIncomeLines, FC = FY26.financeCostLines, R = FY26.related, J = C.jointArrangements, PV = FY26.provisions, M = C.management, GV = C.governance;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), q4 = SQ.find(q => q.q === 'Q4FY26');
const chg = (a, z) => pc((z / a - 1) * 100), tax = q => Math.round((1 - q.pat / q.pbt) * 100);
const taxFy = FY26.tax / FY26.pbt, normPbt = FY26.pbt - FY26.claims.year - OI.forexGain, normEps = normPbt * (1 - taxFy) / shares;
const coMargin = i => (F.ebitda[i] + F.otherIncome[i]) / F.sales[i] * 100;
const nonLoan = FY26.financeCosts - FC.bankLoans;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: record orders, revenue +6%, profit +3%; the year\'s 25% growth rests on the second half',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), chg(q0.rev, q1.rev)],
      ['EBITDA before other income (Screener)', n0(q0.ebitda), n0(q1.ebitda), chg(q0.ebitda, q1.ebitda)],
      ['EBITDA margin before other income', `${n1(q0.opm)}%`, `${n1(q1.opm)}%`, `+${Math.round((q1.opm - q0.opm) * 100)} bp`],
      ['EBITDA including other income (company)', n0(Q1.companyEbitdaPrev), n0(Q1.companyEbitda), chg(Q1.companyEbitdaPrev, Q1.companyEbitda)],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), chg(q0.otherIncome, q1.otherIncome)],
      ['Finance costs', n0(q0.interest), n0(q1.interest), 'flat'],
      ['Profit before tax', n0(q0.pbt), n0(q1.pbt), chg(q0.pbt, q1.pbt)],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${chg(q0.pat, q1.pat)}**`] },
      ['Order inflow', n0(q0.orders), n0(q1.orders), chg(q0.orders, q1.orders)],
      ['Order book, quarter end', n0(q0.orderBookEnd), n0(q1.orderBookEnd), chg(q0.orderBookEnd, q1.orderBookEnd)],
    ], source: 'Cemindia Q1FY27 results presentation (29-Jul-2026); Screener.in (consolidated quarters)' } },
    { bullets: [
      `**What happened.** Revenue grew 6% because the largest new orders had not started. The margin before other income rose to ${n1(q1.opm)}%. Profit before tax rose ${chg(q0.pbt, q1.pbt)} but net profit only ${chg(q0.pat, q1.pat)}: the tax charge was ${tax(q1)}% of profit against ${tax(q0)}% a year earlier (our arithmetic from the quarterly figures). The quarter before, Q4FY26, had a margin of ${n1(q4.opm)}% and other income of ₹${n0(q4.otherIncome)} cr, helped by a ₹100 cr claim and provision releases that management called one-time.`,
      `**Guidance (29-Jul-2026).** Revenue growth of ${G.revenueGrowth}% in FY27 and "${G.beyond}"; order inflow ₹${n0(G.orderInflow)} cr; EBITDA margin ${G.margin.split(';')[0]}; capex ${rup(G.capex)}; net working capital ${G.nwcDays} days; ${G.debt}.`,
      `**Balance sheet at June 2026.** Gross debt about ₹${n0(Q1.grossDebt)} cr, net debt ₹${n0(Q1.netDebt)} cr (₹${n0(B.netDebtCompany)} cr at March), net debt to equity ${Q1.netDebtEquity}x, receivables ${Q1.receivableDays} days and net working capital ${Q1.nwcDays} days on the company's measures.`,
      `**Fund-raising.** ${rup(Q1.fundRaise.what)} Management said the present order book does not need it.`,
      `**Not started.** ${rup(Q1.notStarted)}`,
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (Jul-2026)', 'GAM FY27E', 'Why'], wide: [3], rows: [
      ['Revenue growth', `${G.revenueGrowth}%`, '{{F.salesGrowth.0|pct}}', 'Q1 grew 6%; the other three quarters would have to grow about 31% to reach 25%. We assume about 23% for them, as the new jobs start from Q3'],
      ['EBITDA margin, company basis (with other income)', '10-10.5%', `${n1(coMargin(0))}%`, `Our {{F.ebitdaMargin.0|pct}} before other income plus ₹${n0(F.otherIncome[0])} cr of other income; FY26 was ${n1(FY26.companyEbitdaMargin)}% with the claims and the currency gain`],
      ['Capex', '₹350-400 cr', `₹${n0(F.capex[0])} cr`, 'Top of the range: four tunnel-boring machines are on order'],
      ['Gross debt, Mar-27', 'Up 10-25% on ₹1,000 cr', `₹${n0(GD[1])} cr`, 'Our engine holds working capital at FY26\'s share of revenue, so cash flow repays debt; see the capital chapter for what management\'s view does to EPS'],
      ['Order inflow', `₹${n0(G.orderInflow)} cr`, 'Not an input', `Revenue from July 2026 to March 2029 on our forecasts is about ₹${n0(F.sales[0] - q1.rev + F.sales[1] + F.sales[2])} cr against a June 2026 book of ₹${n0(Q1.orderBook)} cr: about ₹${n0(F.sales[0] - q1.rev + F.sales[1] + F.sales[2] - Q1.orderBook)} cr has to come from orders not yet won`],
    ], source: 'Cemindia Q1FY27 call (29-Jul-2026); GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: FY26 carried about ₹200 cr of items that will not repeat; cash trails profit when work grows',
  blocks: [
    { bullets: [
      `**Claims.** On the 30-Apr-2026 call the managing director said claims realised were "INR150 crores for the whole year. Quarter 4, INR100 crores", and that "a major part was towards the interest, which got reported as other income and the rest was towards part of the revenue". Management called the Q4 claim "onetime". Other income shows ₹${n1(OI.awardInterest)} cr of interest on awards.`,
      `**Other income.** ₹${n0(FY26.otherIncome)} cr in FY26 against ₹${n0(FY26.otherIncomePrev)} cr: award interest ₹${n1(OI.awardInterest)} cr, a foreign-exchange gain of ₹${n1(OI.forexGain)} cr, bank-deposit interest ₹${n1(OI.bankDeposits)} cr, gains on asset sales ₹${n1(OI.assetSales)} cr, interest on tax refunds ₹${n1(OI.taxRefunds)} cr. We assume ₹${n0(AS.otherIncome[0])} cr in FY27E; Q1FY27 had ₹${n0(q1.otherIncome)} cr.`,
      `**Provision releases.** The managing director on the Q4 margin: "the margin this quarter has come from a few provisions which we have kept for a few metro jobs, which we have to release ... this will not be a regular phenomenon. It will be around 10% to 10.5% going forward." The amount was not given. Against that, warranty provisions rose from ₹${n1(PV.warrantyPrev)} cr to ₹${n1(PV.warranty)} cr (a charge of ₹${n1(PV.warrantyCharge)} cr in the year).`,
      `**FY26 without the claims and the currency gain (our arithmetic).** Profit before tax of ₹${n0(FY26.pbt)} cr less ₹${FY26.claims.year} cr and ₹${n0(OI.forexGain)} cr is about ₹${n0(normPbt)} cr, or EPS of about ₹${n0(normEps)} at the year's tax rate, against ₹${FY26.eps.toFixed(2)} reported. This assumes all of the claims fell to profit and does not remove the metro provision releases. On that base our FY27E EPS of ₹${n1(F.eps[0])} is growth of about ${Math.round((F.eps[0] / normEps - 1) * 100)}%, not ${Math.round((F.eps[0] / FY26.eps - 1) * 100)}%.`,
      `**Royalty.** The royalty to the former Thai parent fell from ₹44.69 cr in FY25 to ₹4.32 cr in FY26. That saving is permanent.`,
      `**Depreciation** fell from ₹${n0(FY26.depreciationPrev)} cr to ₹${n0(FY26.depreciation)} cr while capex was ₹${n0(FY26.capex)} cr. We forecast it rising again (₹${n0(F.dep[0])} cr in FY27E) as the new machines arrive.`,
    ] },
    { h: 'Working capital' },
    { bullets: [
      `**Unbilled work grew faster than profit.** Contract assets rose ₹${n0(FY26.contractAssetsIncrease)} cr and receivables ₹${n0(FY26.receivablesIncrease)} cr in FY26; client advances and other contract liabilities rose ₹${n0(FY26.contractLiabilitiesIncrease)} cr. Cash from operations was ₹${n0(FY26.cfo)} cr against net profit of ₹${n0(FY26.pat)} cr, and ₹${n0(FY26.cfoPrev)} cr against ₹${n0(FY26.patPrev)} cr in FY25. Over FY20-26 cash from operations before interest paid was ₹${n0(A.cumulative.cfo)} cr against net profit of ₹${n0(A.cumulative.pat)} cr and finance costs of ₹${n0(A.interest.reduce((s, x) => s + x, 0))} cr.`,
      `**Three measures of working capital.** Screener's working-capital days were ${A.wcDays[b]} in FY26 (all current liabilities deducted). CARE counts gross current assets of 211 days in FY26 (190 in FY25). The company counts net working capital of ${Q1.nwcDays} days at June 2026 and guides to ${G.nwcDays}. Our model's ratio (about ${Math.round(F.owcPct)}% of revenue) is built from Screener's balance sheet and is the most favourable of the three.`,
      `**Advances fund the start of a job.** Mobilisation advances were about ₹${n0(B.mobilisationAdvances)} cr at March 2026, about ${B.advancesInterestBearingPct}% of them interest-bearing. ₹${n0(R.contractLiabilitiesAdani)} cr of contract liabilities was from group companies. Advances are recovered from later bills, so working capital rises as a job matures.`,
    ] },
    { h: 'Joint operations: how they are accounted' },
    { p: `${rup(J.basis)} The share recognised in FY26 was revenue of ₹${n1(J.shareRevenue)} cr (₹${n1(J.shareRevenuePrev)} cr in FY25) and expenditure of ₹${n1(J.shareExpenditure)} cr (₹${n1(J.shareExpenditurePrev)} cr), with assets of ₹${n1(J.shareAssets)} cr and liabilities of ₹${n1(J.shareLiabilities)} cr. Revenue less expenditure in joint operations was therefore ₹${n0(J.shareRevenue - J.shareExpenditure)} cr in FY26 against ₹${n0(J.shareRevenuePrev - J.shareExpenditurePrev)} cr in FY25 (our arithmetic; the note does not explain the change). Guarantees given for joint operations were ₹${n1(J.guarantees)} cr. ${rup(J.associate.split(';')[0])}; its effect on profit so far is nil.` },
    { exhibit: { type: 'table', title: 'Joint operations and the company\'s share (%)', head: ['Joint operation', 'Mar-2026', 'Mar-2025'], wide: [0], rows: J.list.map(l => [l[0], `${l[1]}%`, `${l[2]}%`]), source: 'Cemindia AR FY26, note 35 (Joint Arrangements). In the ITD Cemindia JV, five specified projects are 100% for Cemindia\'s account and treated as branch operations; the rest are shared 80:20 with Italian-Thai Development' } },
    { callout: '**Accounting flag: AMBER.** The audit opinion is unmodified and we found nothing in the notes that suggests misstatement. The amber is for three things: revenue is recognised on management\'s estimate of cost to complete (the auditor\'s one key audit matter) and unbilled work grew by more than the year\'s profit; FY26 profit carried claims, a currency gain and provision releases of a size the company has only partly quantified; and two-thirds of trade receivables are due from related parties.' },
  ],
};

const OH = D.ownership, closeOn = d => { const w = (weekly || []).filter(x => x[0] <= d).pop(); return w ? `₹${n0(w[1])}` : '–'; };
const ownership = base => ({ ...base, blocks: [
  { p: `Renew Exim DMCC, a Dubai company of the Adani group, holds ${OH.categoriesPct.promoter}% (June 2026); the ultimate controlling entity named in the accounts is Amulya Resources Family Trust, British Virgin Islands. None of the promoter's shares is pledged. Foreign investors hold ${OH.categoriesPct.fii}%, domestic institutions ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFunds}%) and the public ${OH.categoriesPct.public}%, across ${n0(OH.shareholders)} shareholders. ${rup(OH.history)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category (% of shares, 31-Mar-2026)', head: ['Category', 'Stake'], wide: [0], rows: [['Promoter (Renew Exim DMCC)', OH.mar26.promoter], ['Foreign portfolio investors', OH.mar26.fpi], ['Mutual funds, banks and alternative funds', OH.mar26.mutualFundsBanksAif], ['Bodies corporate', OH.mar26.bodiesCorporate], ['Indian public', OH.mar26.indianPublic], ['Non-resident Indians', OH.mar26.nri], ['Insurance and others', Math.round((OH.mar26.insurance + OH.mar26.others) * 100) / 100]].map(([k, v]) => [k, `${v.toFixed(2)}%`]), source: rup(OH.mar26.src) + '. Named holders above 1% other than the promoter were not found for June 2026 (see data gaps)' } },
  { exhibit: { type: 'table', title: 'The share price around the change of owner', head: ['Date', 'Event', 'Weekly close before'], wide: [1], rows: [...D.stockEvents.map(r => [sd(r[0]), rup(r[1]), closeOn(r[0])]), ['30-Sep-26', 'Our as-of date; 52-week range ₹527-1,615', `₹${price.toFixed(2)} (NSE close)`]], source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: sound structures on paper; the test is how the owner\'s contracts are priced and paid',
  blocks: [
    { verdicts: [
      ['Ownership and control', 'Mixed', `${GV.promoter.entity} holds ${GV.promoter.holding}%; ultimate controlling entity ${GV.promoter.ultimate}; no pledge`, 'A controlling owner through an offshore chain; the public holds about a third'],
      ['Board', 'Adequate', rup(`Chairman ${M.chairman}. Independent directors: ${M.independent}. ${GV.committees}`), 'Half the board is independent on the company\'s count (CARE counts four independent directors); the chairman is the owner\'s nominee'],
      ['Management', 'Adequate', rup(`${M.md}. CFO: ${M.cfo}.`), 'The operating head stayed through the change of owner; the finance head is new'],
      ['Pay', 'Adequate', rup(M.pay), `About ${n1(5.71 / FY26.pat * 100)}% of FY26 net profit for the managing director`],
      ['Related-party dealings', 'Watch', rup(GV.relatedParty), 'Large, growing and described as arm\'s length; contract terms are not disclosed'],
      ['Audit and accounts', 'Adequate', rup(FY26.auditor), 'Clean opinion from a large firm'],
      ['Capital raising and allocation', 'Mixed', rup(`${GV.fundRaise} ${GV.equityProjects} ${GV.dividend}`), 'A large approval with the use given only in outline; equity in group projects is small so far'],
      ['Disclosure', 'Mixed', 'Quarterly calls, guidance and order details are given. No revenue or margin by type of work; the net-debt series was restated between April and August 2026 (March 2026: ₹430 cr, then ₹527 cr)', 'Enough to follow orders; not enough to see where profit is made'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Cemindia AR FY26 (board\'s report, corporate governance report, related-party note); presentation (20-Aug-2026); Q4FY26 and Q1FY27 calls; CARE Ratings (3-Sep-2026); GAM Research' },
    { callout: '**Governance flag: AMBER.** We found no audit qualification, no pledge and no regulatory action against the company in the sources we read. The amber is structural: the controlling shareholder\'s group is also the largest client, the largest debtor and the main source of new orders; the terms of those contracts are not public; and the board has approved a fund-raising equal to about a quarter of the market value with its size, price and use described only in outline. An all-independent audit committee and the planned third-party review of related-party transactions are the safeguards.' },
  ],
};

const need = m => price / m;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +19% then 20-25%; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue in two parts (Adani group companies and all other clients; see the group-dependence chapter), then one EBITDA margin before other income, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income of ₹${n0(AS.otherIncome[0])}-${n0(AS.otherIncome[2])} cr, finance costs in two parts (below), tax at ${AS.taxRate[0]}% and a ${AS.payout[0]}% payout. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates this report's numbers. No share issue is assumed.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, consolidated)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in (consolidated), GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance costs (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gross debt, year end (engine)', ...GD.map(n0)], ['Average gross debt', '', ...avgGD.map(n0)],
      [`Interest on borrowings (${AS._interestRate}% of average debt)`, n0(FC.bankLoans), ...intParts.map(p => n0(p[1]))],
      [`Guarantee commission, interest on advances and suppliers, other charges (${AS._interestNonDebtPct}% of revenue)`, n0(nonLoan), ...intParts.map(p => n0(p[0]))],
      { hl: true, cells: ['**Finance costs**', `**${n0(FY26.financeCosts)}**`, ...F.interest.map(v => `**${n0(v)}**`)] },
      ['If debt grows at half the pace of revenue: gross debt, year end', n0(GDM[0]), ...GDM.slice(1).map(n0)],
      ['EPS on that view (₹)', FY26.eps.toFixed(2), ...epsMgmtDebt.map(n1)],
    ], source: `Cemindia AR FY26 finance-cost note (FY26 split; the non-loan part was ${n1(nonLoan / FY26.revenue * 100)}% of revenue); GAM Research. Forecast totals are rounded to ₹5 cr` } },
    { exhibit: { type: 'table', title: 'What the share price needs (₹ per share)', head: ['If the market pays', 'Multiple', 'Sep-28E EPS needed for ₹' + n0(price), 'Against our ₹' + n1(epsSep.base)], wide: [0], rows: [
      ['The rule\'s multiple (own median since Apr-2021 × sector move)', `${MULT.base}x`, n1(need(MULT.base)), pc((need(MULT.base) / epsSep.base - 1) * 100)],
      ['The since-control multiple × the same peers\' move', `${ALT.control}x`, n1(need(ALT.control)), pc((need(ALT.control) / epsSep.base - 1) * 100)],
      ['The since-control multiple, no sector move', `${ALT.controlNoMove}x`, n1(need(ALT.controlNoMove)), pc((need(ALT.controlNoMove) / epsSep.base - 1) * 100)],
    ], source: 'GAM Research' } },
    { callout: `**No street estimates to compare.** We found no broker EPS for FY27-28E dated on or before 30-Sep-2026 (see data gaps), so we test our numbers against guidance. Our FY27E revenue is ₹${n0(F.sales[0])} cr against ₹12,576 cr implied by guidance; our margin on the company's basis is ${n1(coMargin(0))}%, the top of its range. If FY27 revenue did grow 25% at our margin, FY27E EPS would be about ₹${n1(F.eps[0] * 12576 / F.sales[0])} (simple scaling). On our numbers EPS grows ${Math.round(X.epsCagr)}% a year over FY26-29E from a base that included one-off gains, and {{F.eps.2|n1}} in FY29E is ${n1(F.eps[2] / FY26.eps)} times FY26. That is fast growth. The price already assumes more: at the since-control multiple it needs Sep-28E EPS of ₹${n1(need(ALT.control))}, ${Math.round((need(ALT.control) / epsSep.base - 1) * 100)}% above ours.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
