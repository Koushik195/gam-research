// GAIL report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./GAIL.ctx');
const { C, D, F, Q1, n0, n1, medTp, ebSep, sep } = X;
const QS = C.q1fy27.standalone, QC = C.q1fy27.consolidated, CALL = C.q1fy27.call, qm = X.M.quarterly, qi = qm.labels.length - 1;
const qv = (k, lab) => qm[k][qm.labels.indexOf(lab)];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: record profit from an oil spike, which management itself calls largely one-off',
  blocks: [
    { p: `In the Jun-2026 quarter Brent averaged ~US$96-97. Standalone EBITDA jumped to ₹${n0(QS.ebitda)} cr (₹${n0(qv('ebitda', 'Q4FY26'))} cr in Q4FY26) and net profit to ₹${n0(QS.pat)} cr (EPS ₹${QS.eps}). Of the EBITDA, gas marketing made ₹3,766 cr (EBIT ₹3,481 cr, 77% of its full-year guidance) and LPG & LHC ₹802 cr (4.7x Q4); transmission was steady at ₹2,142 cr. Volumes were weak: marketing 93.8 mmscmd (Qatar force majeure, seven other cargoes lost, eight spot cargoes bought), petchem sales 37 kt (Pata shut until mid-May). Consolidated PAT to owners ₹${n0(QC.patOwners)} cr. Capex ₹6,176 cr. The share fell ~5% on the next trading day: the market did not pay for the beat.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue (₹ cr)', n0(qv('sales', 'Q1FY26')), n0(qv('sales', 'Q4FY26')), n0(qm.sales[qi])],
      ['EBITDA (₹ cr)', n0(qv('ebitda', 'Q1FY26')), n0(qv('ebitda', 'Q4FY26')), n0(qm.ebitda[qi])],
      ['Net profit (₹ cr)', n0(qv('pat', 'Q1FY26')), n0(qv('pat', 'Q4FY26')), n0(qm.pat[qi])],
      ['Transmission volume (mmscmd)', '120.6', '119.0', '122.4'],
      ['Marketing volume (mmscmd)', '105.5', '101.9', '93.8'],
      ['Marketing segment EBIT (₹ cr)', '1,072', '−151', '3,481'],
      ['LPG & LHC EBITDA (₹ cr)', '234', '169', '802'],
      ['Petrochemicals EBITDA (₹ cr)', '−127', '−391', '−11'],
    ], source: 'Screener.in (standalone); Motilal Oswal and Emkay Q1FY27 notes (2-Aug-2026); Q1FY27 call (31-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 31-Jul-2026 (known by 30-Sep)', head: ['#', 'What was said'], wide: [1], rows: CALL.map((c, i) => [String(i + 1), c]), source: 'GAIL Q1FY27 earnings call transcript (31-Jul-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but one-offs, index timing and a depreciation change move profit by thousands of crores',
  blocks: [
    { p: `The accounts are unqualified (C&AG-appointed auditors), but read four items before trusting a year's profit: (1) **one-offs**: FY25 includes a ₹2,440 cr LNG-supplier settlement (exceptional; Screener puts it in other income); FY26 carried a net +₹373 cr of items (a ₹675 cr provision for doubtful marketing dues, ₹291 cr entry-tax reversal, ₹133 cr tariff settlement and others); (2) **index timing**: the 9-month vs 3-month Brent lag in marketing creates gains when crude rises and losses when it falls, so FY27's Q1 will partly reverse; (3) **depreciation**: in Q4FY26 GAIL lengthened pipeline life from 30 to 40 years, cutting depreciation by ₹664 cr in that quarter and to ~₹3,200-3,300 cr a year from ₹3,600 cr in FY25; (4) **write-backs**: ₹535 cr of provisions written back sat in FY26 other income.` },
    { exhibit: { type: 'table', title: 'Reported to underlying (standalone, ₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Reported net profit', '11,312', '6,968', 'Screener / AR'],
      ['Less: LNG-supplier settlement after tax', '−1,826', '–', '₹2,440 cr × (1 − 25.17%)'],
      ['Less: other one-offs after tax (net)', '–', '−279', '₹373 cr net positive per the Q4 presentation'],
      { hl: true, cells: ['**Underlying net profit**', '**9,486**', '**6,689**', 'EPS ₹14.4 / ₹10.2'] },
    ], source: 'AR FY26 note 68; Q4FY26 presentation (one-off table); GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items and no write-backs; other income is built from interest, dividends and ₹300 cr a year of grants and miscellaneous income; the P/E history we use takes out the FY25 settlement.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India owns 51.52% (AR, Mar-2026; Screener's promoter category ${OH.promoter}% at Jun-2026). State companies ONGC (4.97%) and Indian Oil (2.48%) and LIC (7.69%) take state-linked ownership to ~67%. Foreign investors hold ${OH.fii}% and Indian institutions ${OH.dii}% (Jun-2026). The government did not sell in FY26; it can sell only ~0.5% before reaching 51%, so an offer for sale is not a real overhang; ONGC and IOC could sell their cross-holdings.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Foreign portfolio investors (Jun-26)', OH.fii + '%'], ['Domestic institutions (Jun-26)', OH.dii + '%'], ['Retail and others (Jun-26)', OH.public + '%']], source: 'AR FY26 top-10 shareholders (31-Mar-2026); BSE shareholding pattern via Screener.in (Jun-2026)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a new CMD, no independent directors, and an owner that directs capital',
  blocks: [
    { p: `${C.management.cmd}; CFO ${C.management.cfo}. ${C.management.independentDirectors}` },
    { verdicts: [
      ['Board independence', 'Weak', 'No independent directors since 27-Mar-2026; appointments are the Ministry\'s', 'Audit and nomination committees cannot be properly constituted'],
      ['Audit and accounts', 'Moderate', 'Unqualified; one-offs and index timing well disclosed in presentations', 'Readable, if you read the footnotes'],
      ['Minority alignment', 'Weak-moderate', 'State directs investments (Talcher coal gasification, urea plants, OPaL, BCPL); dividends reliable', 'Dividends yes; capital decisions not ours'],
      ['Regulation', 'Watch', 'PNGRB sets the tariff and gas allocation is administered; unbundling dropped (2026)', 'Earnings partly set by the regulator'],
      ['Disclosure', 'Good', 'Quarterly calls, segment data, one-off tables, guidance on volumes and marketing PBT', 'Better than most PSUs'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 call' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E, below the street`,
  blocks: [
    { p: 'We forecast the six segments separately: transmission on volume × tariff; the other five on revenue and EBITDA margin (marketing and LPG/LHC tied to our crude path: Brent US$90.5 in FY27E, ~US$70 after). Corporate costs ₹2,250-2,350 cr; capex ₹9,500 / 9,000 / 8,000 cr; depreciation ~₹3,400-4,100 cr; other income ₹2,450-2,550 cr (interest, dividends, grants); finance cost ₹1,250-1,700 cr (PDH-PP\'s loan is expensed from FY28); tax ~22.5-23% (dividends received are deductible); payout 45%. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026, standalone)', head: ['', 'GAM', 'MOSL (2-Aug)', 'Emkay (24-Sep)', 'PL (1-Aug)', 'Geojit (19-Aug)'], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', '14.3', '16.9', '16.1', '14.6*'],
      ['FY28E EPS (₹)', '{{F.eps.1|n1}}', '15.8', '16.2', '15.3', '15.4*'],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '14,240', '17,148', '–', '15,085'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', '15,560', '16,504', '–', '16,235'],
    ], source: 'Broker notes as cited in the street table (Emkay FY28E EBITDA from its 2-Aug note); *Geojit adj. PAT ÷ 657.5 cr shares. GAM Research.' } },
    { callout: `**Where we differ:** our FY28E EBITDA (₹${n0(F.ebitda[1])} cr) is 7-13% below MOSL, Emkay and Geojit and our EPS ~10-15% below. The gap is marketing and LPG after crude normalises (we use FY26-like margins, Emkay ~₹6,500 cr for marketing) and depreciation (we include PDH-PP and the new pipelines). Our Sep-28E EBITDA is ₹${n0(ebSep)} cr.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
