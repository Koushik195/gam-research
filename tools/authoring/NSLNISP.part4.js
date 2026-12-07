// NMDC Steel report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts.
const X = require('./NSLNISP.ctx');
const { C, D, F, A, b, n0, n1, bld, ebSep, MULT, q26, shares, VIEWS } = X;
const Q = C.q1fy27, FY = C.fy26, BS = C.balanceSheet.mar26;
const qs = q => X.QS.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: profit of ₹${n1(Q.pat)} cr, but EBITDA halved from Q4 to ₹${n0(Q.screenerEbitda)} cr and borrowings rose`,
  blocks: [
    { p: `NSL reported on 14-Aug-2026. Revenue was ₹${n0(Q.revenue)} cr (+8.8% YoY, −6% QoQ), EBITDA on Screener's basis ₹${n0(Q.screenerEbitda)} cr (₹${n0(qs('Q1FY26').screenerEbitda)} cr a year earlier, ₹${n0(qs('Q4FY26').screenerEbitda)} cr in Q4FY26), pre-tax profit ₹${n1(Q.pbt)} cr and net profit ₹${n1(Q.pat)} cr (EPS ₹${Q.eps}). Material cost was ₹${n0(Q.materials)} cr, 69% of revenue (59% in Q4). Other income doubled to ₹${n1(Q.otherIncome)} cr. The tax charge (₹${n1(Q.tax)} cr) is all deferred tax. Borrowings rose to ₹${n0(Q.balance.borrowings)} cr from ₹${n0(BS.borrowings)} cr at Mar-26 as working-capital loans went up (fund-based use ₹${n0(Q.balance.wcFundBased)} cr of a ₹2,600 cr limit); the term loan stood at ₹${n0(Q.balance.termLoan)} cr. The company published no volumes, held no call and gave no reasons. Steel prices rose in the quarter (SAIL's realisation was up ~₹5,000/t on Q4), so the likely causes are lower sales volume after Q4's stock release and the jump in imported coking coal (SAIL paid ₹21,300/t against ₹18,100).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(qs('Q1FY26').sales), n0(qs('Q4FY26').sales), n0(qs('Q1FY27').sales)],
      ['EBITDA (Screener basis)', n0(qs('Q1FY26').screenerEbitda), n0(qs('Q4FY26').screenerEbitda), n0(qs('Q1FY27').screenerEbitda)],
      ['EBITDA margin', `${qs('Q1FY26').ebitdaMargin}%`, `${qs('Q4FY26').ebitdaMargin}%`, `${qs('Q1FY27').ebitdaMargin}%`],
      ['Finance cost', '134', '96', n0(Q.financeCost)],
      ['Depreciation', '258', '249', n0(Q.dep)],
      ['Profit before tax', n0(Q.q1fy26.pbt), '486', n0(Q.pbt)],
      ['Net profit', n0(Q.q1fy26.pat), n0(Q.q4fy26.pat), n0(Q.pat)],
      ['HR coil sales (MT)', 'not disclosed', '0.72 (by difference)', 'not disclosed'],
    ], source: 'Q1FY27 results filed 14-Aug-2026 (via PSU Connect, Angel One, Kalkine); Screener.in; Ministry of Steel and AR FY26 for Q4 volume' } },
    { exhibit: { type: 'table', title: 'What others said about NSL (to 30-Sep-2026)', head: ['Who', 'Date', 'View', 'Detail'], wide: [3], rows: VIEWS.map(v => [v.who, v.date.split('-').reverse().join('-'), v.view, v.detail]), source: 'Crisil rating rationales; Business Today (2-Jun-2026) on broker notes about NMDC' } },
    { callout: `**What we assume for the rest of FY27:** HR coil prices rose to a multi-year high in Aug-Sep and coking coal eased, so we take ~₹473 cr of EBITDA a quarter for Q2-Q4 against Q1's ₹${n0(Q.screenerEbitda)} cr: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${bld[0].vol.toFixed(2)} MT of coil. Q2FY27 results are due by mid-November 2026; the first thing to check is whether the company starts disclosing volumes.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: interest-free dues to NMDC, provisional selling prices and no cash tax flatter a thin profit',
  blocks: [
    { p: `The FY26 audit opinion is unmodified, with two emphasis-of-matter paragraphs. Five things matter for an investor. (1) **No interest on overdue ore dues.** The supply agreement allows NMDC to charge it; NMDC has confirmed it will not; nothing is provided (note 2.32.11). At bank rates this would be ~₹${n0(q26.dues * 0.084)} cr a year against FY26 pre-tax profit of ₹${n0(FY.pbt)} cr. (2) **Provisional prices.** Coil sold through SAIL is booked at SAIL's provisional price; the final price is set later by a joint committee (note 2.8), so revenue can be trued up in later quarters. (3) **Deferred tax.** FY26 tax of ₹${n1(FY.tax)} cr and Q1FY27 tax are deferred tax; a ₹${n0(BS.deferredTaxAsset)} cr asset for past losses rests on future profits. (4) **Receivables.** The Government auditor (C&AG) noted that no expected-credit-loss allowance was made on ₹179 cr of receivables from SAIL, RINL and others. (5) **Contingent liabilities of ₹${n0(BS.contingentLiabilities)} cr**, of which ₹${n0(BS.contractorArbitration)} cr are contractors' claims in arbitration on the project, on top of ₹${n0(BS.capitalCreditors)} cr of capital creditors already booked.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (incl. other income)', n0(FY.ebitdaCompany), 'AR FY26 p.23'],
      ['Less: other income', `−${n0(FY.otherIncome)}`, 'Interest on deposits ₹62 cr and other'],
      { hl: true, cells: ['**EBITDA, Screener basis**', `**${n0(FY.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['Profit before tax', n1(FY.pbt), 'After depreciation ₹1,042 cr and finance cost ₹487 cr'],
      ['Memo: interest not charged on NMDC dues at 8.4%', `~${n0(q26.dues * 0.084)}`, 'Not in the accounts; our estimate'],
      ['Net profit / EPS', `${n1(FY.pat)} / ₹0.20`, '293.06 cr shares'],
      ['Cash from operations', n0(A.cfo[b]), 'Includes ₹853 cr more owed to NMDC for ore'],
    ], source: 'AR FY26 p.23, notes 2.19, 2.30.5, 2.32.11; Screener.in; GAM' } },
    { callout: '**Our approach:** we keep reported EBITDA, treat the dues to NMDC as debt in the valuation rather than charge a notional interest in the forecasts, and count the deferred tax asset once, at book, because the model charges full cash tax. If NMDC or a new owner charged interest on the dues, FY28E profit would fall by more than half.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India holds ${CT.promoters}%, unchanged since listing; the plan is to sell 50.79% to a strategic buyer and offer the other 10% to NMDC. LIC is the second-largest holder with 13.47% (Mar-2026), a legacy of its NMDC stake. Domestic institutions hold ${CT.dii}% in all and foreign investors ${CT.fii}% (Jun-2026; mostly index funds such as Vanguard). ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders hold the remaining ${CT.public}%, down from 8.1 lakh in Jun-2024. NMDC itself holds no shares.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter (Government), total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions incl. LIC (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 p.66 (31-Mar-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: NMDC\'s board runs the company, with no independent directors and no investor communication',
  blocks: [
    { p: `${D.governance.board} ${C.management.cmd}` },
    { verdicts: [
      ['Execution', 'Improving', 'Utilisation 50% (FY25) → 80% (FY26) → ~89% (Q4FY26); bonds repaid on time; Crisil upgrade to A.', 'The ramp-up is largely done; steadiness is unproven.'],
      ['Control and minority interests', 'Weak', 'The Government owns 60.79% and plans to sell control; NMDC, a separate listed company, runs NSL and is its largest creditor.', 'Minority holders depend on decisions taken for the Government and NMDC.'],
      ['Board', 'Weak', 'No independent directors at 31-Mar-2026; audit and nomination committees not properly constituted.', 'No independent check on related-party dealings.'],
      ['Related parties', 'Weak', D.governance.relatedParty, 'Ore price, coil sales and funding are all with related state companies.'],
      ['Audit and accounts', 'Watch', 'Unmodified opinion; two emphasis-of-matter paragraphs; C&AG comment on receivables.', 'Readable, but profit depends on interest-free dues.'],
      ['Disclosure', 'Weak', 'No presentation, no earnings call, no quarterly volumes or realisations, no guidance; no broker coverage.', 'Investors model blind between annual reports.'],
      ['Dividends', 'None', 'No dividend since listing.', 'Cash goes to bank debt and NMDC dues for years.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, auditors\' report); Crisil (20-Aug-2026)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E; nobody else publishes any`,
  blocks: [
    { p: `We forecast one business: coil volume × revenue per tonne and coil volume × EBITDA per tonne (Screener basis). Capex ₹350-400 cr a year (no major project; Crisil); depreciation at 4.35% of gross block (~₹970-1,000 cr); other income ₹110 cr then ₹85 cr; finance cost ₹500 / 450 / 400 cr as the term loan is repaid; tax 25.2% (deferred, not cash); no dividend. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Adjusted net debt, FY26-FY29E (₹ crore)', head: ['', 'Mar-26', ...F.years], rows: [
      ['Free cash flow', '–', ...F.fcf.map(v => n0(v))],
      { hl: true, cells: ['**Adjusted net debt (bank debt − cash + NMDC dues − deferred tax asset)**', `**${n0(q26.adj)}**`, ...F.treasury.map(t => `**${n0(-t)}**`)] },
      ['Adjusted net debt ÷ EBITDA (x)', n1(q26.adj / A.ebitda[b]), ...F.treasury.map((t, i) => n1(-t / F.ebitda[i]))],
    ], source: 'Screener.in, AR FY26; GAM estimates. The model cannot say which creditor is repaid; Crisil expects term-loan repayments of ~₹450 cr in FY27 and ~₹615 cr in FY28, the rest would go to NMDC.' } },
    { callout: `**No street to compare with.** No broker publishes estimates for NSL. The only outside marker is Crisil's expected interest cover of 3-4x, about ₹1,500-2,000 cr of EBITDA a year; our Sep-28E EBITDA is ₹${n0(ebSep)} cr. Our forecast is therefore a view on two things the company does not disclose: how much coil it can sell, and at what discount to the market price.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
