// AFCONS report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./AFCONS.ctx');
const { C, D, A, F, AS, n0, n1, pc, SQ, QL, b, Q1, FY26, BL, YRS, blSum, ND, avgND, intParts, ARI, sd, shares, M } = X;
const G = Q1.guidance, ON = FY26.otherIncomeNote, CC = FY26.creditCosts, O = D.ownership, GV = C.governance;
const Q4 = C.q4fy26;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest results', title: 'Q1FY27: revenue −21%, profit −78%; a record order quarter and no guidance',
  blocks: [
    { p: `Results came on 7-Aug-2026. Revenue was ₹${n0(Q1.revenue)} cr (₹${n0(Q1.revenuePrev)} cr a year earlier), operating profit ₹${n0(Q1.screenerOp)} cr (${Q1.screenerOpm}% of revenue), profit before tax ₹${n0(Q1.pbt)} cr (₹${n0(Q1.pbtPrev)} cr) and net profit ₹${n0(Q1.pat)} cr (₹${n0(Q1.patPrev)} cr). Management blamed weather on marine jobs, slow land handover, labour shortages, pending clearances and tight client liquidity, and said margins on individual projects were intact: low revenue simply did not cover fixed costs. This followed Q4FY26, when Afcons lost ₹89 cr after about ₹260-265 cr of one-time costs and provisions.` },
    { pair: [
      { type: 'column', title: 'Company EBITDA: ₹445 cr (Q1FY26), ₹170 cr (Q4), ₹263 cr (Q1FY27)', unit: '₹ crore (company definition, includes other income)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.coEbitda), fmt: 'num' }], labels: 'all', source: 'Afcons investor presentations' },
      { type: 'column', title: 'Net profit by quarter: a loss in Q4FY26, ₹30 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Afcons investor presentations' },
    ] },
    { exhibit: { type: 'table', title: 'What management said on 10-Aug-2026, and what we assume', head: ['Subject', 'Management', 'GAM'], wide: [1, 2], rows: [
      ['Orders', G.orders, 'Not a model input. The order book already supports our revenue to FY29E'],
      ['Revenue and margin', G.revenue, `FY27E revenue ${pc(F.salesGrowth[0])}; H2 +10% on a weak base. Margin {{F.ebitdaMargin.0|pct}}`],
      ['Debt', G.debt, `Net debt incl. leases ₹${n0(ND[1])} cr at Mar-2027: we hold working capital at FY26's share of revenue`],
      ['Capex', G.capex, `₹${n0(AS.capex[0])} cr / ₹${n0(AS.capex[1])} cr / ₹${n0(AS.capex[2])} cr`],
      ['Other income', G.otherIncome, `₹${n0(AS.otherIncome[0])} cr in FY27E, ₹${n0(AS.otherIncome[1])} cr after`],
      ['Finance costs', G.interest, `₹{{F.interest.0|num}} cr / ₹{{F.interest.1|num}} cr / ₹{{F.interest.2|num}} cr: lower advance interest, more debt`],
      ['Tax', G.tax, `${AS.taxRate[0]}% / ${AS.taxRate[1]}% / ${AS.taxRate[2]}%`],
    ], source: 'Q1FY27 earnings call transcript (call held 10-Aug-2026); GAM Research' } },
    { callout: `**How much to trust the outlook.** In May the CFO said working capital would return to about 120 days once stuck payments arrived "before June"; in August he said there was "no material movement" and that working capital had risen. FY26 began with order guidance of ₹20,000 cr and ended at ₹${n0(C.orderBook.inflow.FY26)} cr. Against that, the Q1FY27 order wins were real and larger than promised. We give management credit for the orders and none yet for cash.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: other income is as large as profit, and ₹1,259 cr of it is still in court',
  blocks: [
    { p: `Three features make Afcons's profit softer than the headline. **First, other income.** It was ₹${n0(FY26.otherIncome)} cr in FY26 against profit before tax of ₹${n0(FY26.pbt)} cr, and ₹${n0(FY26.otherIncomePrev)} cr against ₹${n0(FY26.pbtPrev)} cr in FY25. Management calls it part of the business and counts it in EBITDA. Much of it is not cash earned in the year: foreign-exchange gains, interest accrued on arbitration awards, provisions written back. **Second, estimates.** Revenue is booked by stage of completion; ₹${n0(FY26.balance.contractAssets)} cr of work done is not yet billed or certified, and includes claims for cost overruns still under discussion. **Third, arbitration.** ₹${n0(FY26.arbitration.netReceivable)} cr is carried for awards won and then challenged by customers in court; the joint auditors (${C.management.auditors.replace(/ \(.*/, '')}) give an unmodified opinion with an emphasis of matter on these amounts.` },
    { exhibit: { type: 'table', title: 'Other income, line by line (₹ crore)', head: ['', 'FY25', 'FY26', 'GAM FY28E', 'Nature'], wide: [4], rows: [
      ['Net foreign-exchange gain', n0(ON.forexGainPrev), n0(ON.forexGain), '90', 'Depends on currency moves; cannot be forecast'],
      ['Interest on arbitration awards', n0(ON.interestOnArbitrationAwardsPrev), n0(ON.interestOnArbitrationAwards), '40', 'Accrued on awards under challenge; cash only when cases end'],
      ['Other interest (deposits etc.)', n0(ON.otherInterestPrev), n0(ON.otherInterest), '60', 'Cash'],
      ['Provisions and creditors written back', n0(ON.provisionsWrittenBackPrev + ON.creditorsWrittenBackPrev + ON.projectedLossWrittenBackPrev), n0(ON.provisionsWrittenBack + ON.creditorsWrittenBack + ON.projectedLossWrittenBack), '50', 'Reversal of earlier charges; not cash'],
      ['Insurance claims and miscellaneous', n0(ON.insuranceClaimsPrev + ON.miscPrev), n0(ON.insuranceClaims + ON.misc), '60', 'Mixed'],
      { hl: true, cells: ['**Total other income**', `**${n0(FY26.otherIncomePrev)}**`, `**${n0(FY26.otherIncome)}**`, `**${n0(AS.otherIncome[1])}**`, 'Management guided to about ₹400 cr for FY27; we use ₹' + n0(AS.otherIncome[0]) + ' cr'] },
      ['Other income ÷ profit before tax', `${Math.round(FY26.otherIncomePrev / FY26.pbtPrev * 100)}%`, `${Math.round(FY26.otherIncome / FY26.pbt * 100)}%`, `${Math.round(AS.otherIncome[1] / F.pbt[1] * 100)}%`, ''],
    ], source: 'AR FY26 note 23; GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Credit costs inside other expenses (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Provision for doubtful debtors', n0(CC.provisionDoubtfulDebtorsPrev), n0(CC.provisionDoubtfulDebtors)], ['Expected credit loss on contract assets and receivables', n0(CC.eclPrev), n0(CC.ecl)],
      ['Bad debts and unbilled revenue written off, net of provision used', n0(CC.badDebtsWrittenOffPrev - 18.52), n0(CC.badDebtsWrittenOff + CC.adjustedAgainstProvision)],
      ['Onerous contracts and impairment of financial assets', n0(CC.onerousPrev + CC.impairmentPrev), '0'],
      { hl: true, cells: ['**Total**', `**${n0(CC.eclPrev + CC.badDebtsWrittenOffPrev - 18.52 + CC.onerousPrev + CC.impairmentPrev)}**`, `**${n0(CC.provisionDoubtfulDebtors + CC.ecl + CC.badDebtsWrittenOff + CC.adjustedAgainstProvision)}**`] },
      ['As % of revenue', `${n1((CC.eclPrev + CC.badDebtsWrittenOffPrev - 18.52 + CC.onerousPrev + CC.impairmentPrev) / FY26.revenuePrev * 100)}%`, `${n1((CC.provisionDoubtfulDebtors + CC.ecl + CC.badDebtsWrittenOff + CC.adjustedAgainstProvision) / FY26.revenue * 100)}%`],
    ], source: 'AR FY26 note 28' } },
    { callout: `**Accounting flag: AMBER.** Nothing here is hidden: the notes disclose it and the audit opinion is clean. But profit depends on items that are judgement or accrual (other income, claims, arbitration awards), credit costs were 1.8% of revenue in FY25 and 2.8% in FY26, and operating cash has been negative for two. The company's "EBITDA margin" of ${FY26.companyEbitdaMargin}% flatters: on the statutory lines the operating margin is ${n1(A.ebitdaMargin[b])}%, and after bank guarantee commission (a cost of doing the business) about ${n1(A.ebitdaMargin[b] - FY26.financeNote.bankGuaranteeCommission / FY26.revenue * 100)}%. One positive: Afcons books no margin on a new project until it is about 10% complete, which is conservative.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At 30-Jun-2026 the Shapoorji Pallonji group held ${O.categoriesPct.promoter}% through five companies; foreign investors ${O.categoriesPct.fii}% (18% just after the IPO); domestic institutions ${O.categoriesPct.dii}%, of which mutual funds ${O.mutualFunds}%; the public ${O.categoriesPct.public}%. There were ${n0(O.shareholders)} shareholders, down from 282,920 at Dec-2024.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders above 1% at 30-Jun-2026', head: ['Holder', '% of shares'], rows: O.named.map(([h, v]) => [h, v.toFixed(2)]), source: 'BSE shareholding pattern for the quarter ended June 2026, as carried on Trendlyne; AR FY26 note 12' } },
  { callout: `**Pledged promoter shares.** The shareholding pattern for the quarter ended June 2026, as carried on Trendlyne, shows 184,500,996 of the promoter group's 184,506,596 shares (all but 5,600) as pledged or otherwise encumbered; the same source showed about 60% for March 2026. We have not read the terms of the pledges or who the lenders are, and we make no claim about the group's finances. What matters for a minority shareholder is narrower: half of Afcons's shares are security for loans, so a default or a forced sale by a lender would bring a large block to market, and the promoter's need for cash is a reason to watch dividends, related-party dealings and any further stake sale closely.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional managers, an unqualified audit with an emphasis of matter, a promoter stake shown as pledged',
  blocks: [
    { verdicts: [
      ['Board and control', 'Adequate', `Chairman: ${C.management.chairman}. ${C.management.board}`, 'Promoter-chaired; the promoter group holds 50.17%'],
      ['Management', 'Good', `${C.management.executiveChairman}; ${C.management.md}; CFO ${C.management.cfo}`, 'Career engineers run the company; ESOP 2025 granted at ₹321, above today\'s price'],
      ['Audit and accounts', 'Adequate', `${C.management.auditors} Unmodified opinion with an emphasis of matter on arbitration receivables and the Chenab claims`, 'Estimate-heavy accounts (see earnings quality)'],
      ['Promoter pledge', 'Weak', 'Jun-2026 shareholding pattern shows the promoter holding as pledged or otherwise encumbered (about 60% in Mar-2026); terms not read', 'Overhang; a governance point to monitor, not an allegation'],
      ['Related parties', 'Not assessed', GV.relatedParties.replace(' Amounts not extracted: see gaps in deep.json.', ''), 'We could not extract the amounts; treat as unverified'],
      ['Capital allocation', 'Weak', `IPO money (₹1,250 cr) absorbed by working capital; ₹1,069 cr of capex in FY26 as revenue fell; ROE ${FY26.ratios.roe}%; dividend ₹${FY26.dps.toFixed(2)} (29% payout) paid while borrowing`, 'Growth capital has not earned a return yet'],
      ['Guidance record', 'Weak', 'FY26 order guidance ₹20,000 cr, actual ₹4,125 cr; FY26 revenue guidance cut, then missed; no FY27 revenue or margin guidance', 'We forecast below management\'s direction'],
      ['Disclosure', 'Adequate', 'Quarterly order book by vertical, geography and client; no revenue or margin by vertical; net debt and working-capital days not given in rupees for Jun-2026', 'Cannot see which verticals earn the margin'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; shareholding pattern (Trendlyne); ICICI Securities via Business Today for the FY26 guidance; GAM Research' },
    { callout: '**Governance flag: AMBER.** Operating management is experienced and the accounts are audited by two firms without qualification. The flag is for the promoter group\'s pledged holding, an unassessed related-party note and a year of missed guidance.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts: flat FY27, then 14% growth; EPS ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue by geography (the only split Afcons publishes), one operating margin on the statutory lines, depreciation at ${AS.depRateOnGrossBlock}% of gross fixed assets, other income built line by line, and finance costs built from four parts. ${AS._revenueWhy.replace(/Rs/g, '₹')}` },
    { exhibit: { type: 'table', title: 'Revenue build by geography (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...[['india', 'India'], ['overseas', 'Outside India']].map(([k, nm]) => [nm, n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'AR FY26 (FY26); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'Operating profit', ref: 'fin.ebitda', hl: true }, { name: 'Operating margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Finance costs, part by part (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net debt incl. leases, year end', n0(ND[0]), n0(ND[1]), n0(ND[2]), n0(ND[3])],
      [`Interest on loans (${AS._interestParts.loanRate}% of average gross debt)`, n0(FY26.financeNote.bankLoans), ...intParts.map(p => n0(p.loans))],
      ['Interest on client advances', n0(FY26.financeNote.clientAdvances), ...intParts.map(p => n0(p.advances))],
      [`Bank guarantee commission (${AS._interestParts.bgPctOfRevenue}% of revenue)`, n0(FY26.financeNote.bankGuaranteeCommission), ...intParts.map(p => n0(p.bg))],
      ['Leases and other', n0(FY26.financeNote.leases + FY26.financeNote.others + FY26.financeNote.otherBorrowingCosts), ...intParts.map(p => n0(p.other))],
      { hl: true, cells: ['**Finance costs (statutory)**', `**${n0(FY26.financeCosts)}**`, ...F.interest.map(v => `**${n0(v)}**`)] },
      ['Finance costs ÷ operating profit', `${Math.round(FY26.financeCosts / A.ebitda[b] * 100)}%`, ...F.interest.map((v, i) => `${Math.round(v / F.ebitda[i] * 100)}%`)],
    ], source: 'AR FY26 note 26; GAM Research (model net debt plus ₹886 cr of cash held = gross debt)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM revenue (₹ cr)**', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'] }, [`Arihant (${sd(ARI.date)}) revenue`, n0(ARI.rev.FY27E), n0(ARI.rev.FY28E), n0(ARI.rev.FY29E)],
      { hl: true, cells: ['**GAM EPS (₹)**', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'] }, [`Arihant (${sd(ARI.date)}) EPS`, n1(ARI.eps.FY27E), n1(ARI.eps.FY28E), n1(ARI.eps.FY29E)],
      ['Elara (20-May-26) EPS implied by ₹282 at 25x', '–', '11.3', '–'], ['Nuvama (20-May-26) EPS implied by ₹398 at 25x (Q4FY28E basis)', '–', '15.9', '–'],
    ], source: 'Arihant Capital note of 11-Aug-2026; Business Today, 20-May-2026 (targets and multiples; implied EPS is our arithmetic)' } },
    { callout: `**Where we stand against the street.** Only Arihant has published full estimates since Q1FY27, and we are above it: FY28E EPS ₹${n1(F.eps[1])} against ₹${n1(ARI.eps.FY28E)}. The gap is margin (we assume {{F.ebitdaMargin.1|pct}}, Arihant about 9.6%; Afcons made 10.4-10.8% in each of FY23-26, and 12.6% in the first nine months of FY26). We are close to the EPS implied by Elara's May target and well below Nuvama's, both set before the Q1 miss. Our FY27E EPS of ₹${n1(F.eps[0])} assumes H2 profit of about ₹${n0(F.pat[0] - 30 - 45)} cr after ₹30 cr in Q1 and about ₹45 cr assumed for Q2; if H2 disappoints as FY26's did, FY27E falls towards Arihant's ₹${n1(ARI.eps.FY27E)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
