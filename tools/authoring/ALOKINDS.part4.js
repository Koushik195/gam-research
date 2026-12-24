// Alok Industries report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts.
const X = require('./ALOKINDS.ctx');
const { C, D, F, A, M, n0, n1, n2, QS, Q1, Q1Y, D0, salesSep, ebSep, price } = X;
const Q = C.q1fy27, AU = C.audit, GV = C.governance, OH = D.ownership;
const nA = A.labels.length, yrsAll = [...A.labels.slice(-3), ...F.years];
const hist = k => A[k].slice(-3), row = (name, k, f = n0, hl) => { const cells = [name, ...hist(k).map(f), ...F[k].map(f)]; return hl ? { hl: true, cells: cells.map((c, i) => (i ? c : `**${c}**`)) } : cells; };
const burn = F.years.map((y, i) => F.ebitda[i] + F.otherIncome[i] - (F.interest[i] - 320) - F.capex[i]); // cash before working capital and loan repayments; ₹320 cr of preference dividend is accrued, not paid

const quarter = {
  id: 'quarter', nav: 'Q1FY27 results', kicker: 'Latest quarter', title: `Q1FY27: revenue +6.5%, EBITDA ₹${Q1.ebitda} cr (5.8%), and still a loss of ₹138 cr`,
  blocks: [
    { p: `Results for the June 2026 quarter were published on 16-Jul-2026. Consolidated revenue was ₹${n2(Q.revenue)} cr (+${Q.revenueYoY}% on ₹${n2(Q.revenueQ1fy26)} cr). Operating profit before other income was ₹${n2(Q.operatingProfit)} cr, a ${Q.opm}% margin against ${Q.opmQ1fy26}% a year earlier and close to zero in the three quarters in between. Employee cost fell to ₹${n2(Q.employeeCost)} cr from ₹${n2(Q.employeeCostQ1fy26)} cr. Finance cost was ₹${n2(Q.interest)} cr, 15% of revenue. With an exceptional gain of ₹${Q.exceptionalGain} cr the net loss was ₹${n2(-Q.pat)} cr (₹${n2(-Q.patQ1fy26)} cr a year earlier). Standalone revenue was ₹${n2(Q.standaloneRevenue)} cr and the standalone loss ₹${n2(-Q.standalonePat)} cr.` },
    { exhibit: { type: 'table', title: 'Last nine quarters (₹ crore, consolidated)', head: ['', ...QS.map(q => q.q)], rows: [
      { hl: true, cells: ['**Revenue**', ...QS.map(q => n0(q.sales))] },
      ['EBITDA', ...QS.map(q => n0(q.ebitda))],
      ['EBITDA margin', ...QS.map(q => n1(q.ebitda / q.sales * 100) + '%')],
    ], source: 'Screener.in (consolidated; operating profit before other income)' } },
    { p: `**Why the margin rose, and what we do not know.** The company gave no explanation: it holds no results call and publishes no presentation. A press summary attributes the gain to "better cost management and improved capacity utilisation" (MarketsMojo, 16-Jul-2026). The facts we can see are lower employee cost (−₹13 cr), 6.5% more revenue on a largely fixed cost base, and a US tariff of 18% for the whole quarter against 50% from August 2025 to early February 2026. We cannot tell how much is lasting. Our FY27E margin of ${n1(F.ebitdaMargin[0])}% assumes the remaining nine months average about 4.1%, between Q1 and the 0-2% of FY26.` },
    { callout: `**So what:** a ₹${Q1.ebitda} cr quarter annualises to ~₹230 cr of EBITDA. That would be the best since FY22, and it would still cover less than the ₹270 cr of bank interest paid each year, before capex, loan repayments or the ₹320 cr preference dividend that accrues unpaid.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the accounts are unqualified, but the loss is understated by the interest-free debt',
  blocks: [
    { p: `**Auditor and opinion.** ${AU.auditor} gave an unmodified opinion on the FY26 accounts. It did not include a "material uncertainty related to going concern" paragraph. It did include an Emphasis of Matter: the assigned debt is carried at cost on the strength of the resolution plan and a legal opinion, "overriding the Indian Accounting Standards which would require the Company to recognize the assigned debt at its fair value and accordingly the imputed interest cost over the period of loan. Our opinion is not modified in respect of this matter."` },
    { p: `**Management's going-concern note** (consolidated note 32) reads: "The Group has incurred a loss of ₹775.01 crore for the year ended March 31, 2026 and has accumulated losses of ₹24,993.39 crore as on that date, its current liabilities exceeds its current assets by ₹909.88 crore and it has earned EBITDA of ₹103 crore ... The market condition is improving and considering the cash flow projection of the Group, the financial statements have been prepared on a going concern basis." The basis is, in practice, Reliance's continued support.` },
    { exhibit: { type: 'table', title: 'What to adjust for when reading the accounts', head: ['Item', 'Amount', 'Effect'], wide: [2], rows: [
      ['Assigned debt at cost, no interest', `₹${n0(D0.assignedTotal)} cr`, 'No interest is charged. At 8% it would be ~₹1,390 cr a year, more than a third of revenue. Our inference: reported losses are far below the economic cost of the capital used.'],
      ['Preference dividend inside finance cost', `₹${n0(C.fy26.prefDividendInFinanceCost)} cr in FY26`, 'Booked as finance cost under Ind AS but not paid; ₹804 cr had accrued by March 2026 and sits in other liabilities, outside "borrowings".'],
      ['EBITDA definitions', '₹28 cr vs ₹103 cr (FY26)', 'Screener\'s operating profit excludes other income and exceptional items; the company\'s "EBITDA" in note 32 includes them. We use the lower, cleaner figure.'],
      ['Exceptional gains in other income', '₹93 cr FY25, ₹65 cr FY26, ₹17 cr Q1FY27', 'Insurance receipts and gains on property and asset sales; not recurring. Our FY28-29E other income is ₹25 cr.'],
      ['Impairment', '₹7,971 cr provided in earlier years', 'Key audit matter: the carrying value of plant (₹4,518 cr) rests on a discounted cash flow that the company updates each year.'],
      ['Working capital release', '₹362 cr in FY26 (standalone)', 'Operating cash flow of ₹408 cr was almost all a one-time reduction in working capital, not profit.'],
      ['Old trade receivables', '₹11,624 cr derecognised', 'Fully provided before the rescue; any recovery goes to the old financial creditors, not to Alok.'],
    ], source: 'AR FY26 (29-Jun-2026): auditor\'s reports, MD&A, consolidated notes 31-34; Screener.in. The 8% illustration is ours.' } },
    { callout: '**Verdict (AMBER):** nothing here is hidden, and the auditor flags the main departure from the standards. But a reader who looks only at the reported loss of ₹744 cr misses that the largest liability is free for now and that the cash position was helped by one-offs in each of the last three years.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At 30-Jun-2026 the promoter group held 75.00%: **Reliance Industries ${OH.ril}%** and **JM Financial ARC ${OH.jmfarc}%** (as trustee of JMFARC-March 2018-Trust; shown in the promoter group as a "person acting in concert" with Reliance). Foreign investors held ${OH.fii}%, domestic institutions ${OH.dii}% (mutual funds 0.08% at March 2026), and ${n0(OH.shareholders)} mostly small shareholders the rest. **After the quarter:** it was reported on 4-Sep-2026, from the exchange disclosure, that JM Financial ARC sold about 15.25 cr shares (3.07%) in the open market between 27-Aug and 3-Sep-2026, taking its holding to 31.92%; Reliance stayed at 40.01%. We could not retrieve the filing itself, and our source gives no prices or buyers. The share price fell from ₹11.57 on 21-Aug to ₹7.83 on 4-Sep. On 28-Aug the exchanges asked the company about the jump in volume; it replied that "there is no information which has not been announced to the stock exchanges".` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['Reliance Industries Limited', OH.ril + '%'], ['JM Financial ARC (trustee, JMFARC-March 2018-Trust)', OH.jmfarc + '% (31.92% after sales to 3-Sep-2026)'], ['Foreign investors', OH.fii + '%'], ['Domestic institutions', OH.dii + '%'], ['Public and others', OH.public + '%']], source: D.ownership.src } },
  { callout: '**So what:** JM Financial ARC still owned about 158 cr shares after these sales, 1.3 times the whole public float of June 2026. We do not know whether it will sell more; if it does, supply is large against a float held mostly by small investors. Almost no institution owns the stock.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an independent chairman and a strong parent, but no CEO, no calls and built-in conflicts',
  blocks: [
    { p: `${GV.board} ${GV.kmp}` },
    { verdicts: [
      ['Controlling shareholders as lenders and customers', 'Watch', 'Reliance and JM Financial ARC hold ₹21,936 cr of claims on the company; Reliance buys 31% of its output. Related-party dealings are disclosed and described as arm\'s length in the audited accounts.', 'Their interests as creditors rank ahead of minority shareholders\'.'],
      ['Board', 'Adequate', 'Three independent directors of seven, including the chairman; four nominee directors; no executive director.', 'Formally independent; control sits with the nominees.'],
      ['Management depth', 'Weak', 'No CEO since 31-Jan-2026; a three-member Managing Committee runs the company; three CFOs since October 2023.', 'Turnover at the top during a turnaround.'],
      ['Disclosure', 'Weak', 'No earnings calls, no investor presentations, no guidance; division sales only once a year; no explanation of quarterly margin swings.', 'Hard to forecast; hard to verify.'],
      ['Audit and accounts', 'Adequate', 'Unmodified opinion; Emphasis of Matter on the assigned debt at cost; impairment as key audit matter.', 'Read the notes on debt.'],
      ['Co-promoter selling', 'Watch', 'JM Financial ARC sold about 3.07% in the market in a week (reported 4-Sep-2026); the company made no comment beyond its reply to the exchanges.', 'An overhang with no stated plan.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (29-Jun-2026); CARE Ratings (9-Jan-2026); Business Today (28-Aug-2026); news summary of 4-Sep-2026' },
    { callout: '**Verdict (AMBER):** we found no allegation of wrongdoing and no regulatory action. The concern is structural: the people who control the company are also its main creditors and its largest customer, and they tell outside shareholders very little.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E; a loss of ₹610-650 cr every year`,
  blocks: [
    { p: `Revenue comes from the division build (${F.salesGrowth.map(v => (v >= 0 ? '+' : '') + n1(v) + '%').join(' / ')}); the EBITDA margin is ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} (Screener basis); capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation 1.45% of gross block; finance cost ₹${F.interest.map(n0).join(' / ')} cr including ~₹320 cr a year of unpaid preference dividend; no tax. We assume the assigned debt stays interest-free through FY29E although the holiday ends on 14-Sep-2028: any interest after that date would be a direct addition to the loss. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'table', title: 'P&L and cash summary (₹ crore)', head: ['', ...yrsAll], rows: [
      row('Revenue', 'sales', n0, true), row('EBITDA', 'ebitda', n0, true), row('EBITDA margin (%)', 'ebitdaMargin', n1), row('Depreciation', 'dep'), row('Other income (incl. exceptional items)', 'otherIncome'),
      row('Finance cost (incl. preference dividend)', 'interest'), row('Net profit', 'pat', n0, true), row('EPS (₹)', 'eps', n2), row('Capex', 'capex'),
      ['Net debt at year-end (borrowings − cash)', ...A.borrowings.slice(-3).map((b, i) => n0(b - A.cash.slice(-3)[i])), ...F.treasury.map(t => n0(-t))],
    ], source: 'Screener.in (actuals); GAM Research estimates. Net debt excludes the ₹904 cr of dividend and interest unpaid at March 2026.' } },
    { exhibit: { type: 'table', title: 'Cash the business needs each year (₹ crore, our estimates)', head: ['', ...F.years], rows: [
      ['EBITDA + other income', ...F.years.map((y, i) => n0(F.ebitda[i] + F.otherIncome[i]))],
      ['Less: finance cost paid in cash (finance cost less ~₹320 cr of accrued preference dividend)', ...F.years.map((y, i) => n0(-(F.interest[i] - 320)))],
      ['Less: capex', ...F.capex.map(v => n0(-v))],
      { hl: true, cells: ['**Cash shortfall before loan repayments**', ...burn.map(v => `**${n0(v)}**`)] },
      ['Bank term-loan repayments due (₹1,048 cr within three years of March 2026)', '~227', '~410', '~410'],
    ], source: 'GAM Research; AR FY26 note 16 (repayment schedule: ₹227 cr current maturities; ₹1,048 cr within three years). FY28-29E: our even split of the remaining ₹821 cr.' } },
    { p: '**Against the street.** There is no street: we found no broker estimates or targets (see the next chapter). Our numbers therefore cannot be compared with a consensus.' },
    { callout: `**Where the forecast is weakest:** the margin. One quarter at 5.8% follows four years between −2.4% and 0.9%. If margins stay at ~2% our FY28E EBITDA falls from ₹${n0(F.ebitda[1])} cr to ~₹${n0(F.sales[1] * 0.02)} cr; if Q1 holds for the full year it is closer to ₹${n0(F.sales[1] * 0.058)} cr. Neither changes the conclusion that the business cannot service ₹27,000 cr of claims.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
