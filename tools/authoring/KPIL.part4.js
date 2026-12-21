// KPIL report, part 4: Q1FY27 and outlook, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./KPIL.ctx');
const { C, D, F, A, AS, n0, n1, pc, rup, SQ, b, BL, YRS, LINES, blSum, sd, Q1, FY26, ND, epsEx } = X;
const { NAME } = require('./KPIL.part2');
const G = Q1.guidance, OE = FY26.otherExpenses, B = FY26.balance, SAQ = Q1.standalone, SAY = FY26.standalone, GV = C.governance, M = C.management;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const oiAvg = Math.round((FY26.otherIncome) / 4), rp = GV.relatedParties;
const need9m = ((A.sales[b] * 1.15 - Q1.revenue) / (A.sales[b] - Q1.revenuePrev) - 1) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}%, margin ${n1(Q1.ebitdaMargin)}%, profit +${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}% with help from interest and other income`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(Q1.revenuePrev), n0(Q1.revenue), pc((Q1.revenue / Q1.revenuePrev - 1) * 100)],
      ['Revenue without road companies and Brazil', n0(Q1.revenueCorePrev), n0(Q1.revenueCore), pc((Q1.revenueCore / Q1.revenueCorePrev - 1) * 100)],
      ['EBITDA', n0(Q1.ebitdaPrev), n0(Q1.ebitda), pc((Q1.ebitda / Q1.ebitdaPrev - 1) * 100)],
      ['EBITDA margin', `${n1(Q1.ebitdaMarginPrev)}%`, `${n1(Q1.ebitdaMargin)}%`, `+${Math.round((Q1.ebitdaMargin - Q1.ebitdaMarginPrev) * 100)}bp`],
      ['Other income', n0(Q1.otherIncomePrev), n0(Q1.otherIncome), `+₹${n0(Q1.otherIncome - Q1.otherIncomePrev)} cr`],
      ['Finance costs', n0(Q1.interestPrev), n0(Q1.interest), pc((Q1.interest / Q1.interestPrev - 1) * 100)],
      ['Profit before tax', n0(Q1.pbtPrev), n0(Q1.pbt), pc((Q1.pbt / Q1.pbtPrev - 1) * 100)],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.patPrev)}**`, `**${n0(Q1.pat)}**`, `**${pc((Q1.pat / Q1.patPrev - 1) * 100)}**`] },
      ['Order book', '–', n0(Q1.orderBook), ''],
      ['Net debt', n0(Q1.netDebtPrev), n0(Q1.netDebt), pc((Q1.netDebt / Q1.netDebtPrev - 1) * 100)],
      ['Net working capital (days)', Q1.nwcDaysPrev, Q1.nwcDays, `${Q1.nwcDays - Q1.nwcDaysPrev} days`],
    ], source: 'KPIL Q1FY27 results and presentation (11-Aug-2026). Net profit before minorities; ₹310 cr to shareholders' } },
    { bullets: [
      `**What drove it.** Of the ₹${n0(Q1.pbt - Q1.pbtPrev)} cr rise in profit before tax, ₹${n0(Q1.otherIncome - Q1.otherIncomePrev)} cr came from other income, ₹${n0(Q1.interestPrev - Q1.interest)} cr from lower finance costs and ₹${n0(Q1.ebitda - Q1.ebitdaPrev)} cr from EBITDA. The company did not explain other income of ₹${n0(Q1.otherIncome)} cr (FY26 averaged about ₹${oiAvg} cr a quarter before exceptional items); we treat the excess as non-recurring. Lower interest is real: net debt was ₹${n0(Q1.netDebt)} cr against ₹${n0(Q1.netDebtPrev)} cr a year earlier.`,
      `**Guidance.** Revenue: ${rup(G.revenueGrowth)}. Margin: ${rup(G.margin)}. Orders: ${rup(G.orderIntake)}. Capex: ${rup(G.capex)}. Working capital: ${rup(G.nwc)}.`,
      `**The arithmetic of 15%.** On reported revenue, 15% growth for the year needs about +${Math.round(need9m)}% in the remaining nine months after +${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}% in the first quarter. Management's "annualised" wording and its like-for-like figure (+${Math.round((Q1.revenueCore / Q1.revenueCorePrev - 1) * 100)}% without the road companies and Brazil) suggest the target is being read on a narrower base.`,
      `**Standalone.** The parent company (the Indian EPC business and its branches) had revenue of ₹${n0(SAQ.revenue)} cr (${pc((SAQ.revenue / SAQ.revenuePrev - 1) * 100)}), EBITDA margin ${n1(SAQ.ebitdaMargin)}% and net profit ₹${n0(SAQ.pat)} cr (${pc((SAQ.pat / SAQ.patPrev - 1) * 100)}). Most brokers forecast this entity, not the group.`,
      `**Other points from the call.** ${rup(Q1.kepl)}. ${rup(Q1.lmgIpo)}. Water: about ₹${n0(Q1.waterCollectedYtd)} cr collected in the year to date against about ₹${n0(Q1.waterDues)} cr outstanding.`,
    ] },
    { exhibit: { type: 'table', title: 'What management says and what we assume', head: ['Item', 'Management (Aug-2026)', 'GAM FY27E', 'Why we differ'], wide: [3], rows: [
      ['Revenue growth', 'At least 15%, "annualised"', '{{F.salesGrowth.0|pct}}', `Q1 was +${Math.round((Q1.revenue / Q1.revenuePrev - 1) * 100)}% reported; the order book has been flat for 15 months; Brazil and the sold road asset leave the base`],
      ['EBITDA margin', 'PBT margin up by more than 75bp', '{{F.ebitdaMargin.0|pct}}', `Q1 at ${n1(Q1.ebitdaMargin)}%; FY26 was ${n1(FY26.ebitdaMargin)}%. Our PBT margin is ${n1(F.pbt[0] / F.sales[0] * 100)}% against ${n1(FY26.pbtBeforeExceptional / FY26.revenue * 100)}% in FY26 before exceptional items: more than guided, because interest has fallen faster`],
      ['Finance costs', 'Near the Q1 share of sales', `₹${n0(F.interest[0])} cr`, `${n1(F.interest[0] / F.sales[0] * 100)}% of revenue (Q1: ${n1(Q1.interest / Q1.revenue * 100)}%; FY26: ${n1(FY26.financeCosts / FY26.revenue * 100)}%); debt rises through the year from the March low`],
      ['Tax rate', '28-30% consolidated (May-2026 call)', `${AS.taxRate[0]}%`, `Q1 was ${Q1.taxRate}% and FY26 ${FY26.taxRate}%; overseas losses that raised the rate have stopped with Brazil`],
      ['Capex', 'About ₹800 cr', `₹${n0(AS.capex[0])} cr`, `₹${Q1.capexQ1} cr spent in Q1 alone`],
    ], source: 'Q1FY27 call (11-Aug-2026); Q4FY26 call (15-May-2026); GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash backs the profit; the caveats are estimates, one-offs and two sets of books',
  blocks: [
    { bullets: [
      `**Cash conversion is good.** Cash from operations was ₹${n0(A.cfo[b - 2])} cr, ₹${n0(A.cfo[b - 1])} cr and ₹${n0(A.cfo[b])} cr in FY24-26 against net profit of ₹${n0(A.pat[b - 2])} cr, ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr (Screener; before interest paid). Net debt fell by ₹${n0(FY26.netDebtPrev - FY26.netDebt)} cr in FY26, helped by the Vindhyachal sale.`,
      `**Revenue rests on estimates.** Kalpataru recognises revenue over time on estimated cost to complete; ₹${n0(B.contractAssets)} cr of contract assets is ${n1(B.contractAssets / A.netWorth[b])} times net worth and grew ${Math.round((B.contractAssets / B.contractAssetsPrev - 1) * 100)}% in FY26 against revenue growth of ${Math.round((FY26.revenue / FY26.revenuePrev - 1) * 100)}%. ${rup(M.auditor)}. We have not seen a modified opinion.`,
      `**Credit-loss charges rose.** The allowance for expected credit losses charged in FY26 was ₹${n0(OE.allowanceEcl)} cr (₹${n0(OE.allowanceEclPrev)} cr in FY25), and the stock of allowance on receivables ₹${n0(OE.eclOnReceivables)} cr. These are inside EBITDA. With about ₹${n0(Q1.waterDues)} cr of water dues unpaid, we expect them to continue.`,
      `**FY26 profit includes one-offs in both directions.** ${rup(FY26.exceptionalNote)}: a net gain of ₹${n1(FY26.exceptional)} cr before tax. Reported EPS was ₹${FY26.eps.toFixed(2)}; before exceptional items it was about ₹${n1(epsEx[2026])} on Screener's after-tax figure. We value the stock on reported EPS, as its multiple history is built on reported EPS, and show the other basis as a sensitivity.`,
      `**Two definitions of EBITDA.** Kalpataru puts bank commission and charges (₹${n0(FY26.bankCharges)} cr in FY26) in other expenses; Screener's annual table moves them to interest, showing FY26 EBITDA of ₹2,432 cr (9.0%) and interest of ₹693 cr. We use the company's lines throughout (EBITDA ₹${n0(FY26.ebitda)} cr, ${n1(FY26.ebitdaMargin)}%; finance costs ₹${n0(FY26.financeCosts)} cr).`,
      `**Two sets of books.** Standalone FY26 net profit was ₹${n0(SAY.pat)} cr (EPS ₹${SAY.eps}) after a ₹515.04 cr provision on Fasttel and a ₹${SAY.vEplDividend} cr one-off dividend from Vindhyachal; consolidated was ₹${n0(FY26.patOwners)} cr. Brokers adjust standalone differently (PL ₹58.6 a share, Emkay ₹65.7). We use consolidated, which has absorbed the Brazil losses year by year.`,
    ] },
    { callout: `**Accounting flag: AMBER.** Nothing we read suggests misstatement, and cash flow supports the profit. The amber is for the size of estimate-based assets (receivables and contract assets ${n1((B.tradeReceivables + B.contractAssets) / A.netWorth[b])} times net worth), rising credit-loss charges, ₹${n0(Q1.waterDues)} cr of slow water dues, and an unexplained ₹${n0(Q1.otherIncome)} cr of other income in Q1FY27.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Munot family and its companies own ${n1(OH.categoriesPct.promoter)}% (June 2026). Domestic institutions hold ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFunds}%), foreign investors ${OH.categoriesPct.fii}% and the public ${OH.categoriesPct.public}%, across ${n1(OH.shareholders / 1e5)} lakh shareholders. ${rup(OH.trend)} ${rup(GV.promoterHolding.note)}` },
  ...base.blocks,
  { callout: `**Pledge.** The annual report says: "${GV.pledge.wording}" (corporate governance report, shareholding as on 31-Mar-2026). PL's 12-Aug-2026 note shows 24.73%. On the 15-May-2026 call the managing director said the pledge "will continue to come down ... We have never said that it would be zero". We have not read who the lenders are or on what terms. A fall in the share price can force more shares to be pledged or sold: a risk to the stock, not to the business.` },
  { exhibit: { type: 'table', title: 'The share price in our valuation window', head: ['Date', 'Event and weekly close'], wide: [1], rows: D.stockEvents.map(r => r.map(rup)), source: 'Screener.in weekly closes; NSE close on 30-Sep-2026; company filings' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional management, a clean audit; promoter-group balances and a pledge keep the flag at amber',
  blocks: [
    { verdicts: [
      ['Board and control', 'Adequate', rup(`${M.board}. ${M.chairman}.`), 'Promoters hold a third of the shares and two board seats'],
      ['Management', 'Good', rup(`${M.ceo}. CFO: ${M.cfo}. ${M.others}.`), 'Run by professionals, well paid; delivery on debt and working capital in FY26 was strong'],
      ['Audit and accounts', 'Adequate', rup(M.auditor), 'Estimate-heavy revenue (see earnings quality)'],
      ['Related parties', 'Watch', `Balances with promoter-group property companies at 31-Mar-2026 (AR FY26, standalone note 40): security deposit given to Kalpataru Limited ₹${rp[0].fy26} cr (₹${rp[0].fy25} cr); trade and other receivables from Agile Real Estate and Kalpataru Urbanscape ₹${rp[1].fy26} cr (₹${rp[1].fy25} cr); advances to Kalpataru Properties ₹${rp[2].fy26} cr. ${rup(GV.statement)}`, `About ₹${n0(rp[0].fy26 + rp[1].fy26 + rp[2].fy26)} cr, ${n1((rp[0].fy26 + rp[1].fy26 + rp[2].fy26) / SAY.netWorth * 100)}% of standalone net worth, sits with promoter-group companies; the purpose of the deposit was not stated in the lines we read`],
      ['Promoter pledge', 'Watch', `${GV.pledge.pctOfPromoter}% of the promoter holding, ${GV.pledge.pctOfEquity}% of equity, pledged at 31-Mar-2026 (AR FY26)`, 'Motilal Oswal lists higher pledges as a key risk'],
      ['Capital allocation', 'Mixed', `${rup(GV.loansToSpvs)}. Fasttel provision ₹515.04 cr. QIP of ₹1,000 cr at ₹1,201 (Dec-2024); net debt fell from ₹2,591 cr (Mar-2024) to ₹1,953 cr (Mar-2025)`, 'The core is run tightly; ventures outside it lost money and are being exited'],
      ['Guidance record', 'Adequate', `FY26: revenue +${Math.round((FY26.revenue / FY26.revenuePrev - 1) * 100)}% and net debt halved; order intake ₹${n0(FY26.orderIntake)} cr. FY27 growth guidance now reads "on an annualised basis" after a +4% first quarter`, 'We forecast below guidance on revenue'],
      ['Disclosure', 'Good on volume, thin on profit', 'Quarterly revenue and orders by business, net debt and working-capital days; no margin by business', 'Cannot see where money is made'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, remuneration annexure, standalone note 40); Q1FY27 presentation and call; Q4FY26 call; GAM Research' },
    { p: `${rup(GV.relatedParties[0].note)} ${rup(GV.electoral)}.` },
    { callout: '**Governance flag: AMBER.** We found no regulatory action and no audit qualification. The amber is for three disclosed facts: a quarter of the promoters\' shares are pledged; about ₹460 cr of deposits, receivables and advances are with promoter-group property companies; and the promoter holding fell from 47% to 35% between March 2023 and June 2024 without a change in the share count (we have not read the disclosures for those transactions and do not characterise them).' },
  ],
};

const SE = X.withEps;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +10-11% a year; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue business by business from the order book and what each business did in FY26 and Q1FY27, then one company-level EBITDA margin on the company's basis (bank charges inside costs), depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income of ₹${n0(AS.otherIncome[0])} cr in FY27E (which keeps Q1's ₹${n0(Q1.otherIncome)} cr and a normal run-rate after) and ₹${n0(AS.otherIncome[1])} cr in FY28E, finance costs at about 1.2% of revenue (the company's guide), tax at ${AS.taxRate[0]}-${AS.taxRate[2]}% and an ${AS.payout[0] ?? AS.payout}% payout. The model is consolidated and has no minorities line (they were −₹9 cr in FY26). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet, which recalculates.` },
    { exhibit: { type: 'table', title: 'Revenue build by business (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'FY26-29E a year'], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k])), pc((Math.pow(BL.FY29E[k] / BL.FY26[k], 1 / 3) - 1) * 100)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${pc((Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100)}**`] },
    ], source: 'KPIL Q4FY26 presentation (FY26); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'From EBITDA to EPS (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['EBITDA', n0(A.ebitda[b]), ...F.ebitda.map(n0)], ['Depreciation', n0(A.dep[b]), ...F.dep.map(n0)], ['Other income (FY26 incl. ₹37 cr net exceptional gain)', n0(A.otherIncome[b]), ...F.otherIncome.map(n0)],
      ['Finance costs', n0(A.interest[b]), ...F.interest.map(n0)], ['Profit before tax', n0(A.pbt[b]), ...F.pbt.map(n0)],
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[b])}**`, ...F.pat.map(v => `**${n0(v)}**`)] }, ['Net debt incl. leases, year end', n0(ND[0]), n0(ND[1]), n0(ND[2]), n0(ND[3])],
    ], source: 'AR FY26; GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'Basis', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs broker'], rows: [
      { hl: true, cells: ['**GAM Research**', 'Consolidated', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}', ''] },
      ...SE.map(s => [`${s.broker} (${sd(s.date)})`, rup(s.basis), s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', pc((F.eps[1] / s.eps.FY28E - 1) * 100)]),
    ], source: 'ICICI Direct, Emkay, PL (all 12-Aug-2026). Standalone estimates exclude Linjemontage and other subsidiaries' } },
    { callout: `**Where we differ from the street.** For FY28E we are within 4% of all three published estimates. For FY27E we are about 11% above them (₹${n1(F.eps[0])} against ₹69-70). The reasons we can identify: Q1FY27 alone delivered ₹${Q1.eps} of EPS in what is normally the smallest quarter (Q1 was ${Math.round(q0.pat / A.pat[b] * 100)}% of FY26 profit); we tax at ${AS.taxRate[0]}% where ICICI Direct uses 30%; and the two standalone forecasts leave out Linjemontage (profit before tax of about ₹170 cr in FY26). If we are wrong it is most likely on tax or on second-half margins, and FY27E does not enter our target, which rests on FY28E and FY29E. Each 1pp of EBITDA margin is about ₹${n1(F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares)} of FY28E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
