// Reliance Power report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts (no street estimates).
const X = require('./RPOWER.ctx');
const { C, D, F, n0, n1, n2, shares, QS } = X;
const Q = C.q1fy27, GV = C.governance, OH = D.ownership, CT = OH.categories, Y = C.fy26;
const dt = s => s.length === 10 ? s.split('-').reverse().join('-') : s;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27', kicker: 'Latest quarter', title: `Q1FY27: profit ₹${n1(Q.pat)} cr (+45%) on lower interest; EBITDA margin down to ${Q.opmPct}% on fuel`,
  blocks: [
    { p: `In the Jun-2026 quarter (results approved ${dt(Q.boardMeeting)}) revenue was ₹${n2(Q.revenue)} cr (+3.75% YoY), EBITDA before other income ₹${n0(Q.ebitdaScreener)} cr (Screener; ${Q.opmPct}% margin against 30% a year earlier, as fuel cost rose 10.3%), other income ₹${n2(Q.otherIncome)} cr, finance cost ₹${n2(Q.financeCost)} cr (−9.2%), profit before tax ₹${n0(Q.pbt)} cr and net profit ₹${n2(Q.pat)} cr against ₹${n2(Q.patQ1FY26)} cr (EPS ₹${Q.eps}). The improvement came from lower interest and higher other income, not from the plants. ${Q.call}.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', '1,886', '1,887', n0(Q.revenue), '+3.7%'],
      ['EBITDA (before other income)', '565', '576', n0(Q.ebitdaScreener), '−0.5%'],
      ['EBITDA margin', '30%', '31%', `${Q.opmPct}%`, '−1.3 pts'],
      ['Other income (incl. exceptional)', '140', '−323', n0(Q.otherIncome), ''],
      ['Finance cost', '426', '474', n0(Q.financeCost), '−9%'],
      ['Depreciation', '207', '205', '207', ''],
      ['Profit before tax', '72', '−426', n0(Q.pbt), ''],
      ['Net profit', '45', '−494', n1(Q.pat), '+45%'],
    ], source: 'Screener.in quarterly results (consolidated); Free Press Journal 7-Aug-2026; Cofacto 7-Aug-2026. Q4FY26 includes the ₹382 cr CSP impairment.' } },
    { callout: `**What we take from it:** a normal quarter. Annualised, Q1 is ~₹${n0(Q.ebitdaScreener * 4)} cr of EBITDA and ~₹${n0(Q.pat * 4)} cr of profit; our FY27E (₹${n0(F.ebitda[0])} cr, ₹${n0(F.pat[0])} cr) assumes the fuel squeeze persists and other income falls back from Q1's ₹147 cr.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a qualified opinion, going-concern doubts and an exceptional item every year',
  blocks: [
    { p: `**Audit.** The FY26 consolidated accounts carry a **qualified opinion** (Pathak H.D. & Associates): the auditors of Dhursar Solar (DSPPL) could not obtain enough evidence on the valuation of its plant (₹325 cr carrying value) and on ₹272.64 cr owed by Reliance Infrastructure (the promoter company) for which no expected-credit-loss assessment was made. There is a **material uncertainty on going concern** for the group (defaults at RSTEPL and SMPL) and for the parent (US Exim's guarantee demand and IBC application), plus emphasis-of-matter paragraphs on the ED proceedings and SEBI's forensic audit. **Exceptional items** decide the sign of profit: +₹3,230 cr in FY25 (VIPL), −₹382 cr in FY26 (CSP impairment). **Write-offs**: ₹98.97 cr of balances impaired or written off in FY26, ₹296.31 cr in FY25. **Tax**: ₹${n0(Y.tax)} cr in FY26 on ₹237 cr of profit before exceptional items, because Sasan and Rosa pay tax and the loss-makers cannot offset it.` },
    { exhibit: { type: 'table', title: 'From reported to recurring (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Net loss (reported)', n0(Y.pat), 'AR FY26'],
      ['Add back: CSP impairment (exceptional)', n0(-Y.exceptional), 'Note 33; no tax credit taken'],
      ['Add back: balances written off / impaired', '99', 'Note 32 (inside expenses)'],
      { hl: true, cells: ['**Profit before one-offs (approx.)**', `**${n0(Y.pat - Y.exceptional + 99)}**`, `**EPS ~₹${n2((Y.pat - Y.exceptional + 99) / shares)}**`] },
      ['Memo: other income FY26', n0(Y.otherIncome), `Incl. late-payment surcharge ₹${n0(Y.otherIncomeItems.delayedReceipts)} cr, deposits ₹${n0(Y.otherIncomeItems.fdInterest)} cr, insurance ₹${n0(Y.otherIncomeItems.insurance)} cr`],
    ], source: 'AR FY26 consolidated P&L and notes 3.21, 32, 33; GAM' } },
    { callout: `**Our approach:** forecasts carry no exceptional items or write-offs, tax at ${X.AS.taxRate.join(' / ')}% of profit before tax (losses at the CSP plant and Samalkot are not offset), and other income built from its parts. That is the base case; history says something exceptional has hit the P&L almost every year, so our EPS (₹${F.eps.map(n2).join(' / ')}) is a ceiling more than a floor.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.note} About ${n1(OH.shareholders / 100000)} lakh shareholders. Reliance Infrastructure is itself an Anil Ambani group (ADAG) company. FII holding was ${CT.fii}% and Indian institutions ${CT.dii}% at Jun-2026.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter group (Reliance Infrastructure 24.90%)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions', CT.dii.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)], ['Shares outstanding (crore)', n2(OH.shares)],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in; Business Today 18-Aug-2026' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: RED. Enforcement agencies, a qualified audit and a disputed guarantee; all allegations, none resolved',
  blocks: [
    { p: 'We record each matter as the source worded it. They are allegations or open proceedings, not findings, unless an order is cited. The company says it and its subsidiaries were victims of a third-party fraud in the SECI bank-guarantee matter, that it has zero exposure to CLE Pvt Ltd (SEBI notice), and that the ED attachments do not affect operations.' },
    { exhibit: { type: 'table', title: 'Regulatory and legal matters (dated, sourced)', head: ['Date', 'Matter', 'Source'], wide: [1], rows: GV.map(g => [dt(g.date), g.what + (g.wording ? ` Source wording: "${g.wording}".` : ''), `${g.src} (${dt(g.published)})`]), source: 'As listed; full source links in the research file (company.json)' } },
    { verdicts: [
      ['Audit and accounts', 'Poor', 'Qualified consolidated opinion; going-concern material uncertainty (group and parent); promoter-company receivables not assessed for ECL.', 'Reported numbers carry more risk than usual.'],
      ['Enforcement proceedings', 'Poor', 'ED complaint and arrest of the then CFO (SECI guarantee); ED attachments confirmed; CBI RCFL chargesheet and RHFL-linked pre-cognizance notice name the company; SEBI forensic audit and two notices.', 'Outcome unknowable; headline, funding and possibly asset risk.'],
      ['Related parties', 'Poor', C.relatedParties, 'Money has flowed to and from promoter companies; recoveries are slow.'],
      ['Balance-sheet stewardship', 'Watch', 'Parent "standalone bank debt-free"; but two subsidiaries in default and a disputed US$185 mn guarantee; VIPL handed to lenders.', 'Debt has been cut, partly by giving assets away.'],
      ['Disclosure', 'Weak', 'No earnings call or presentation for Q1FY27; no plant-wise P&L.', 'Hard to track Sasan and Rosa separately.'],
      ['Shareholder returns', 'Weak', 'No dividend since FY17; equity raised repeatedly by preferential issues and warrants (34.32 cr warrants lapsed, money forfeited).', 'Dilution, not distribution.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: RED)', source: 'AR FY26; press sources in company.json' },
    { callout: '**Effect on the stock:** the price fell from ₹48.58 (week of the CFO\'s arrest, Oct-2025) to ₹19.69 on 30-Sep-2026 while Sasan and Rosa ran normally and quarterly EBITDA held at ₹560-620 cr. The market is pricing legal and funding risk, not operations. We cannot handicap the proceedings; we show what they could cost in the risk chapter.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA flat at ~₹${n0(F.ebitda[0])}-${n0(F.ebitda[2])} cr; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} as interest falls`,
  blocks: [
    { p: `One fleet build: generation × revenue per unit, and a margin. Capex ₹${F.capex.map(n0).join(' / ')} cr (maintenance only); depreciation at 1.55% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${F.interest.map(n0).join(' / ')} cr as Sasan and Rosa amortise; tax ${X.AS.taxRate.join(' / ')}%; no dividend. No street estimates exist to compare against (no broker covers the stock).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. exceptional to FY26)', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported); GAM estimates (FY27-29E)' } },
    { callout: '**What is not in the numbers:** any equity raise (authority for ₹6,000 cr), any capex or EBITDA from the solar-plus-storage awards, any payment under the Samalkot guarantee, any settlement gain or loss on the defaulted CSP and Samalkot loans, and any outcome of the enforcement cases. Each could move EPS more than a year of operations.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
