// Jaiprakash Power Ventures report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts.
const X = require('./JPPOWER.ctx');
const { C, D, F, n0, n1, n2, shares, REC, SAND, SANDD, CCCP, compSh } = X;
const Q = C.q1fy27, G = C.governance, CT = C.contingent, OH = D.ownership, CAT = OH.categories;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27', kicker: 'Latest quarter', title: 'Q1FY27: EBITDA ₹759 cr (+26%) on dear merchant power; a ₹194 cr mine write-off and a tax credit',
  blocks: [
    { p: `In the June 2026 quarter revenue was ₹${n0(Q.revenue)} cr (+${n0((Q.revenue / Q.revenuePrior - 1) * 100)}% YoY) and EBITDA ₹${n0(Q.ebitda)} cr (43% margin, vs ₹601 cr a year earlier), helped by high exchange prices after the Middle East disruption and the seasonal hydro peak. Profit before exceptional items was ₹${n0(Q.pbtPreExc)} cr. The company then booked a ₹${n2(-Q.exceptional)} cr exceptional provision for the two coal mines it is surrendering, and a net tax credit (${Q.taxNote}). Reported profit was ₹${n0(Q.pat)} cr (Q1FY26 ₹${n0(Q.patPrior)} cr). The company gives no plant-wise data or guidance and holds no earnings call.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', '1,583', '1,386', n0(Q.revenue), '+12%'],
      ['EBITDA (before other income)', '601', '121', n0(Q.ebitda), '+26%'],
      ['Other income', '48', '84', n1(Q.otherIncome), ''],
      ['Finance cost / depreciation', '97 / 117', '87 / 117', `${n0(Q.finance)} / ${n0(Q.dep)}`, ''],
      ['Exceptional item (coal mines)', '–', '–', n1(Q.exceptional), ''],
      ['Profit before tax', '435', '2', n1(Q.pbt), ''],
      ['Tax (credit)', '157', '15', n1(Q.tax), 'New-regime remeasurement'],
      { hl: true, cells: ['**Net profit**', '278', '−13', `**${n1(Q.pat)}**`, '+69%'] },
    ], source: 'Q1FY27 results (20-Jul-2026); Screener.in for earlier quarters' } },
    { callout: '**What we take from it:** Q1 is the best quarter of the year (hydro peak, summer demand) and this one had a price shock on top. We do not annualise it: our FY27E EBITDA of {{F.ebitda.0|num}} cr assumes ~₹1,000 cr for Q2-Q4, between FY25 and FY26.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a qualified audit, ₹14,000 cr+ of disputed claims, and a CCCP claim outside the share count',
  blocks: [
    { p: `${CT.auditor} The qualifications cover the JAL corporate guarantee (since settled with NARCL for ₹511 cr), the lenders' recompense claim and MAT credit; the auditors also drew attention to the sand-mining notices, UPPCL's withholding and entry tax. None of these is provided for. Separately, the company's EPS (₹0.49 for FY26) counts 225.7 cr shares for the CCCPs; ours (₹{{A.eps.11|n2}}) uses the 685.35 cr shares in issue and deducts the CCCPs as a ₹3,806 cr claim in the valuation.` },
    { exhibit: { type: 'table', title: 'Claims not provided for (₹ crore)', head: ['Claim', '₹ crore', 'Per share (₹)', 'Status and wording'], wide: [3], rows: [
      ['Lenders\' recompense (ICICI Bank lead)', n0(REC), n1(REC / shares), CT.recompense.wording],
      ['AP sand-mining notices (demand notices / total incl. show-cause estimates)', `${n0(SANDD)} / ${n0(SAND)}`, `${n1(SANDD / shares)} / ${n1(SAND / shares)}`, CT.sandDmg.wording],
      ['JAL corporate guarantee (US$150 m)', n0(CT.corporateGuarantee.amount), n1(CT.corporateGuarantee.amount / shares), CT.corporateGuarantee.wording],
      ['UPPCL claim on Vishnuprayag', n0(CT.uppcl.amount), n1(CT.uppcl.amount / shares), CT.uppcl.wording],
      ['Entry tax (Nigrie)', n0(CT.entryTax.amount), n1(CT.entryTax.amount / shares), CT.entryTax.wording],
      ['Memo: CCCPs (in equity)', n0(CCCP), n1(CCCP / shares), C.corporate.cccp],
    ], source: 'AR FY26 auditors\' reports and notes 19, 43, 45, 46, 49, 57; Q1FY27 results notes 3-7; press summaries of the 27-Feb-2026 and 19-Sep-2026 disclosures' } },
    { callout: `**Our approach:** we follow the accounts (no provision) in the base, deduct the ₹511 cr NARCL settlement because it was agreed before ${X.ASOF_TXT}, and show what the recompense claim and the sand notices would do to the value. The market value is ~₹${n0(X.mcap)} cr (685.35 cr shares × ₹15.13; the cover's figure uses Screener's market value, ₹25 cr lower); the recompense claim alone is ₹${n0(REC)} cr. That is why we call the accounting flag RED.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.history} ${C.shareholding.note}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter: Adani Power (from JAL, Q1FY27)', CAT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CAT.fii.toFixed(2) + '%'], ['Indian institutions (incl. lenders from the 2019 conversion)', CAT.dii.toFixed(2) + '%'], ['Public and others', CAT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
    ['Memo: CCCP holders (lenders), if converted at ₹16.86', `${n1(225.7135 / compSh * 100)}% of the enlarged equity`],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in; AR FY26 note 63' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a chairman in custody, a qualified audit, a new owner yet to take charge',
  blocks: [
    { p: `${D.governance.board} ${G.chairman} ${G.fines}` },
    { verdicts: [
      ['Board and promoter', 'Poor', 'Chairman in judicial custody (ED case on group companies); ₹4 cr commission proposed to him for FY26', 'Old-promoter influence until Adani Power takes charge'],
      ['Audit', 'Poor', 'Qualified opinion on FY26 accounts and internal controls (material weaknesses in reconciliations and fuel accounting)', 'Reported numbers need a margin of safety'],
      ['Contingent claims', 'Poor', `Recompense ₹${n0(REC)} cr disputed; sand notices ₹${n0(SAND)} cr; FIRs filed by AP's DMG (allegations, stayed by the AP High Court)`, 'Outcomes could exceed the market value'],
      ['Related parties', 'Watch', G.related, 'The JAL link is closing; new links to the Adani group start'],
      ['Disclosure', 'Weak', 'No presentation, no call, no plant-wise quarterly data', 'Hard to track'],
      ['New owner', 'Watch', 'Adani Power nominees on the board from May-2026', 'Could raise standards; 24% is influence, not control'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, secretarial audit, auditors\' reports, AGM notice); Q1FY27 results notes' },
    { callout: '**Overall: RED.** Every allegation above is as the notices or filings word it; none is established by an order. But an investor has to price a qualified audit, a chairman in custody and claims larger than the company\'s market value.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E, ₹${n2(F.eps[1])} in FY28E, ₹${n2(F.eps[2])} in FY29E; no consensus exists`,
  blocks: [
    { p: `One fleet build: units sold × revenue per kWh, and units × EBITDA per kWh (FY27E ₹1.25, FY28-29E ₹1.17). Capex ₹${F.capex.map(n0).join(' / ')} cr (maintenance only); depreciation at 2.6% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${F.interest.map(n0).join(' / ')} cr as loans are repaid; tax 25.2% (new regime); no dividend. No one-offs: the ₹194 cr mine provision and the ₹511 cr NARCL payment are outside our P&L. No broker publishes estimates, so there is no street comparison.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported incl. exceptional items in other income); GAM estimates (FY27-29E)' } },
    { callout: `**What would change them:** each 10 paise of EBITDA per unit is ~₹142 cr of EBITDA and ~₹0.16 of EPS. FY24-level prices (₹1.65/kWh) would add ~₹680 cr a year; FY26-level (₹0.97) would take away ~₹280 cr.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
