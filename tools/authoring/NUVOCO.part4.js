// Nuvoco report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./NUVOCO.ctx');
const { C, D, F, SG, n0, n1, bld, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);
const Q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +5%, EBITDA ₹${n0(QC.ebitdaScreener)} cr (+9%), a record ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne on price hikes`,
  blocks: [
    { p: `In the Jun-2026 quarter Nuvoco sold ${n1(sq('Q1FY27').salesMt)} MT of cement (+5% per the company; ~0.2 MT lost to rake and diesel shortages). Revenue rose 9% to ₹${n0(QC.revenue)} cr; EBITDA rose 9% to ₹${n0(QC.ebitdaScreener)} cr on Screener's basis (company ₹${n0(QC.ebitdaCompany)} cr, +7%), ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne (₹${n0(sq('Q1FY26').ebitdaPerT)} a year earlier), because realisations rose ~₹320/t QoQ while costs rose ~₹230/t. Profit was ₹${n0(QC.pat)} cr (EPS ₹${QC.eps}), the best first quarter since listing. Net debt was ₹${n0(QC.netDebtCompany)} cr (company basis), ₹600 cr lower than a year earlier but ₹150 cr above Mar-26.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...Q3], rows: [
      ['Cement volume (MT)', ...Q3.map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr)', ...Q3.map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...Q3.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA, company (₹ cr)', ...Q3.map(q => n0(sq(q).repEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...Q3.map(q => n0(sq(q).ebitdaPerT))],
      ['Net profit to owners (₹ cr)', ...Q3.map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated); company volumes and EBITDA from the Q1FY27 presentation (13-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 14-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['East', CALL.east], ['Vadraj', CALL.vadraj], ['Capex and debt', CALL.capex],
    ], source: 'Q1FY27 earnings call transcript (14-Jul-2026, filed 20-Jul-2026); Q1FY27 presentation (13-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1}. We take FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t): Q1 at ₹1,072, Q2 near ₹760, H2 near ₹880. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but the CCD cost bypasses the P&L and the auditor changed mid-term',
  blocks: [
    { p: 'The FY26 accounts carry an unqualified audit opinion. Five things to watch: (1) **the Vadraj CCDs**: classified as equity (minority interest ₹886 cr), so their 10.25-14.75% IRR (~₹105 cr a year, ~₹3 a share) never passes through profit; only the 0.10% cash coupon and the put-option fees to Nirma group companies do. Reported EPS therefore flatters the economic cost of the Vadraj funding, which we deduct in the valuation instead; (2) **exceptional items**: a ₹404 cr charge in FY23 and a ₹48 cr Labour Code charge in FY26, which Screener nets into other income; (3) **depreciation and amortisation** of ~₹900 cr a year from two acquisitions keep EPS small next to EBITDA (FY26 EBITDA ₹1,857 cr, profit ₹360 cr); (4) **the CCI penalty** of ₹490 cr is not provided, on the strength of the Lafarge-era indemnity, but the indemnifier disputes interest above the cap; (5) **auditor change**: M S K A & Associates resigned on 13-Jul-2026, a year before its term ended; Walker Chandiok & Co replaced it. The annual report gives no reason; we flag it and will read the FY27 audit report closely.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (consolidated)', '1,881', 'Q4FY26 presentation'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', `**${n0(X.A26.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['Segment result: cement / RMX and others', '997 / −24', 'AR FY26 note 48 (after depreciation)'],
      ['Exceptional item (Labour Codes)', '−48', 'AR FY26; Screener nets it into other income'],
      ['Profit after tax', '359.8', 'No minority share of profit (CCDs carry none)'],
      ['EPS (₹)', '10.06', '35.72 cr shares'],
    ], source: 'AR FY26 (consolidated statements, notes 48, 61); Q4FY26 presentation; Screener.in; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items. The CCDs sit in net debt at book (₹886 cr) and their accretion to Sep-2027 (~₹200 cr more) is deducted from equity value; our EPS, like the company\'s, excludes their IRR. Because EPS was near zero in FY22-25, the P/E history is mostly trough years under the house rule; we use P/E only as a cross-check from the 2024 break onward. We do not deduct contingent liabilities, but show the CCI penalty as a risk (₹490 cr ≈ ₹14 a share).' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Nirma group (the Patel family) owned ${CT.promoters}% at Jun-2026, mostly through Niyogi Enterprise (60.16% at Mar-26), with Chairman Hiren Patel holding 9.36% directly. Indian institutions held ${CT.dii}% and foreign investors ${CT.fii}%; retail and others ${CT.public}% across ${(CT.shareholders / 1e3).toFixed(0)},000 shareholders. Free float is only ~28%, so the stock is thinly traded and largely in Indian mutual funds' hands (SBI Flexicap 7.38%, HDFC Flexi Cap 5.84% at Mar-26). The group also backs the Vadraj CCDs through its put option: it is a committed owner, and a source of related-party dealings.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional management under a committed promoter; watch the auditor change and the CCD put',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution', 'Good', 'Surat restarted ahead of schedule; FY26 capex on guidance; Q1FY27 costs held through the West Asia shock.', 'Delivers on projects and costs.'],
      ['Capital allocation', 'Watch', 'Three acquisitions; ROCE 2-7% since FY22; no dividend since listing.', 'Growth has not yet earned its cost of capital.'],
      ['Balance sheet discipline', 'Moderate', 'Net debt cut from ~₹6,900 cr (Mar-21) to ~₹3,900 cr (Mar-25), back to ~₹4,800 cr + ₹886 cr CCDs after Vadraj; target 2-2.5x EBITDA.', 'Leverage is manageable with CRISIL AA, not low.'],
      ['Promoter and related parties', 'Moderate', D.governance.relatedParty, 'Support is real; so are the fees and the conflicts.'],
      ['Auditor', 'Watch', 'M S K A resigned on 13-Jul-2026 a year before term-end; no reason given in the annual report; Walker Chandiok appointed.', 'A yellow flag until explained.'],
      ['Disclosure', 'Good', 'Quarterly volumes, cost and fuel detail on calls; segment revenue; no segment EBITDA or Vadraj P&L.', 'Enough for a volume model.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; CRISIL (19-Aug-2026)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We build revenue from cement volume × revenue per tonne plus RMX and others, and EBITDA from cement volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (FY29E includes the start of the next expansion, not yet approved); depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}%; no dividend. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Free cash flow in forecast years includes the engine\'s working-capital release (see the valuation notes).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => ({ '@GAM_EB27': n0(bld[0].ebitda), '@GAM_EB28': n0(bld[1].ebitda), '@GAM_EPS27': n1(F.eps[0]), '@GAM_EPS28': n1(F.eps[1]), '@GAM_VOL27': n1(bld[0].vol), '@GAM_EPT27': n0(bld[0].ept), '@GAM_EPT28': n0(bld[1].ept), '@GAM_MULT': MULT.base + 'x Sep-28E' }[c] ?? c))), source: 'Broker notes as cited in the street table (own PDFs); GAM Research. Broker EBITDA per tonne on their own basis (company EBITDA ÷ volume).' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
