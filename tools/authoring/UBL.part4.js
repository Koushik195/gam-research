// United Breweries report, part 4: moat, Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./UBL.ctx');
const { C, D, F, A, n0, n1, pc, Q1, FY26, FY25, ix } = X;
const ch = (a, c) => pc((c / a - 1) * 100), SCORE = ['', 'Weak', 'Below average', 'Average', 'Strong', 'Very strong'], OW = D.ownership;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: the strongest brand and the widest reach in Indian beer, but no pricing power and exposed costs: a narrow moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard (1 = weak, 5 = very strong)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(m => [m.k, `${m.score} (${SCORE[m.score]})`, m.v]), source: 'GAM Research from company results, calls, the Board\'s report FY26 and industry coverage' } },
    { callout: '**Verdict: narrow.** Kingfisher, national reach, returnable-bottle scale and Heineken\'s brands keep UBL the leader with around half the market, and rivals have not displaced it in decades. But a moat should show up in returns, and UBL\'s do not: ROE of 9-11% since FY22, EBITDA margin of 8-9.5%. States set prices and taxes, inputs follow crude and the rupee, and AB InBev and Carlsberg fight hard in premium and in open-market states. If there is a moat, it protects volume, not profit.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: volume +9% (sell-out +13%), net sales +7%, gross margin −155bp on war costs, PAT −9%; management expects double-digit volume in the next two quarters',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Volume (sell-in) / sell-out', '–', '–', `+${Q1.volumeGrowth}% / +${Q1.sellOutGrowth}% (industry +${Q1.industryGrowth}%); channel stock −${Q1.channelInventoryCut}%`],
      ['Net sales', n0(Q1.netSalesLy), n0(Q1.netSales), `${ch(Q1.netSalesLy, Q1.netSales)} (price/mix ${Q1.reportedPriceMix}% reported, +${Q1.underlyingPriceMix}% underlying; CBU drag ~${Q1.cbuDrag}%)`],
      ['Gross profit (margin)', `${n0(Q1.grossProfitLy)} (${Q1.grossMarginLy}%)`, `${n0(Q1.grossProfit)} (${Q1.grossMargin}%)`, `${ch(Q1.grossProfitLy, Q1.grossProfit)}; ~300bp war hit, half recovered`],
      ['Employee + other expenses', n0(Q1.employeeLy + Q1.otherExpLy), n0(Q1.employee + Q1.otherExp), ch(Q1.employeeLy + Q1.otherExpLy, Q1.employee + Q1.otherExp)],
      { hl: true, cells: ['**EBITDA excl. other income (margin)**', `**${n0(Q1.ebitdaExOiLy)} (${n1(Q1.ebitdaExOiLy / Q1.netSalesLy * 100)}%)**`, `**${n0(Q1.ebitdaExOi)} (${n1(Q1.ebitdaExOi / Q1.netSales * 100)}%)**`, `**${ch(Q1.ebitdaExOiLy, Q1.ebitdaExOi)}**`] },
      ['Other income', n0(Q1.otherIncomeLy), n0(Q1.otherIncome), 'No breakdown given (company EBITDA incl. it: ₹333 cr, +4%)'],
      ['Depreciation / finance cost', `${Q1.depLy} / ${Q1.financeLy}`, `${Q1.dep} / ${Q1.finance}`, `${ch(Q1.depLy, Q1.dep)} / ${ch(Q1.financeLy, Q1.finance)}: coolers, new lines; short-term debt`],
      ['Profit after tax', n0(Q1.patLy), n0(Q1.pat), ch(Q1.patLy, Q1.pat)],
      ['Premium volume / Heineken Silver', '–', '–', `+${Q1.premiumVolumeGrowth}% (+${Q1.premiumExInterventions}% ex deliberate cuts) / +${Q1.heinekenSilverGrowth}%`],
    ], source: 'Q1FY27 presentation and call (5-Aug-2026); consolidated results (NSE, 4-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Statement', 'When'], wide: [0], rows: [
      ['FY27: category high single digit; UBL double-digit revenue growth with share gains and premium momentum', 'Q1FY27 call (MD)'],
      ['"In the coming couple of quarters, we should be seeing a double-digit growth unless there are big roadblocks in the policy"', 'Q1FY27 call (MD)'],
      ['FY27 war-cost impact now ₹350-400 cr (was ₹400-500 cr); recovery programme delivered >₹50 cr in Q1', 'Q1FY27 call (CFO)'],
      ['Not committing that Q1\'s 41% gross margin is the bottom; aim to expand margins over the longer term', 'Q1FY27 call (CFO)'],
      ['Premium ~10-11% of revenue, aspiration ~20%; premium margin-accretive for the first time', 'Q1FY27 call'],
      ['Mid-term: double-digit net sales growth, mid-teens EBITDA margin (company definition), better ROIC, premium +20-25% a year', 'Capital Markets Day, 3-Sep-2026 (summaries)'],
    ], source: 'Q1FY27 call transcript; CMD coverage (Quartr, Sahi)' } },
    { callout: `**Why it matters:** volume momentum is the best in years and the cost shock is smaller than feared. But Q1 is the peak quarter and its margin fell 170bp; the rest of FY27 must absorb most of the ₹350-400 cr cost before pricing catches up. The stock fell from ~₹1,391 (5-Aug, MOSL) to ₹1,158 at 30-Sep, a 52-week low.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: modest one-offs, a clean audit with two emphases of matter (CCI, Bihar), but weak cash conversion: operating cash flow was 10-54% of EBITDA in FY24-26',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs in reported profit (₹ crore, pre-tax)', head: ['Item', 'FY23', 'FY24', 'FY25', 'FY26', 'Treatment'], wide: [5], rows: [
      ['Exceptional items', String(C.exceptionalHistory.FY23), '0', n1(C.exceptionalHistory.FY25), `+${n1(C.exceptionalHistory.FY26)}`, 'Excluded from our EPS history and forecasts'],
      ['  of which', 'n.a. (Screener)', '–', 'Severance pay', `Land gain +${n1(FY26.excLandGain)}; labour codes ${n1(FY26.excLabourCodes)}`, ''],
      ['Liabilities written back (other income)', '–', '–', '–', `+${n1(FY26.oiWriteBacks)}`, 'In EPS; not forecast'],
      ['Q1FY27 other income jump (₹51 cr vs ₹11 cr)', '', '', '', '', 'In FY27E as reported; not extrapolated'],
    ], source: 'Screener.in schedules; FY26 audited results notes 6-8 and cash-flow statement' } },
    { pair: [
      { type: 'column', title: 'Cash from operations vs EBITDA: conversion collapsed after FY22', unit: '₹ crore (consolidated)', x: 'A.labels', from: 'FY19', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'Receivables doubled from ₹1,255 cr (Mar-22) to ₹2,944 cr (Mar-26)', unit: '₹ crore at March (trade receivables, Screener)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Receivables', values: [1255, 1407, 2314, 2861, 2944], fmt: 'num' }], labels: 'all', source: 'Screener.in balance-sheet schedule' },
    ] },
    { callout: `**Accounting flag: AMBER.** The FY26 audit (B S R & Co. LLP) is unqualified, with emphases of matter on (1) the ₹751.83 cr CCI penalty (not provided; ₹${n0(FY26.cciDeposit)} cr deposited and carried as an asset whose recovery is uncertain) and (2) the Bihar land lease (₹${n1(FY26.ppeBihar)} cr of plant). One-offs are small (FY26 +₹55 cr pre-tax). The real issue is cash: operating cash flow of ₹70 cr (FY24), ₹214 cr (FY25) and ₹435 cr (FY26) against EBITDA of ₹696-841 cr, because receivables from state corporations and inventory keep rising. Contract-brewed sales are booked net, which flatters margin percentages slightly and depresses revenue per case.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**Heineken** holds ${OW.heinekenGroup}% (Scottish & Newcastle India 34.04%, Heineken International B.V. 24.27%, Heineken UK 3.21%; none pledged). The rest of the 70.83% promoter group is **Vijay Mallya** (8.08%, 98% pledged) and **Kamsco Industries** (1.24%, 70% pledged): 12.4% of promoter shares are pledged, all outside Heineken. Indian institutions hold ${OW.dii}% (mutual funds ${OW.mf}%: SBI Equity Hybrid 4.94%, ICICI Prudential Bluechip 4.74%, Nippon India Growth 3.46%, Kotak 1.16%), foreign funds ${OW.fii}% (6.7% a year earlier), retail and others ${OW.public}%. Shareholders: ${n0(OW.shareholders)}.` },
  ...base.blocks,
  { callout: '**What it means:** the free float is under 30% (~₹8,900 cr at the 30-Sep price) and concentrated in three Indian mutual-fund schemes, so the stock can move sharply on fund flows; foreign investors have been sellers. The pledged Mallya stake is an overhang only if lenders sell it.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a Heineken-run company with an independent chair and a clean recent record; the cartel case, the frozen Mallya shares and parent payments are the watch-points',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Board', 'GREEN', 'Independent chairman (Anand Kripalu, per MarketScreener); Heineken nominees; secretarial audit without qualifications (FY26)'],
      ['Management', 'GREEN', 'MD & CEO Vivek Gupta since 25-Sep-2023 (five-year term; ex-P&G, Udaan); CFO Jorn Kersten since 1-Aug-2024'],
      ['Competition law', 'RED', 'CCI cartel finding 2009-2018; ₹751.83 cr penalty upheld by the NCLAT, stayed by the Supreme Court; no provision'],
      ['Parent transactions', 'AMBER', 'Royalties to Heineken Brouwerijen and Amstel; related-party transactions "ordinary course and arm\'s length", none material (Board\'s report)'],
      ['Legacy (UB era)', 'AMBER', `Dividends on Mallya-held shares withheld under DRT orders (₹${n1(FY26.withheldDividend)} cr); Bihar lease dispute; 98% of Mallya's stake pledged`],
      ['Auditor', 'GREEN', 'B S R & Co. LLP, re-appointed at the 12-Aug-2026 AGM; unqualified opinion with emphases of matter'],
      ['Capital allocation', 'AMBER', '₹10 dividend every year even as short-term debt rose to ₹1,175 cr; shareholders asked to raise borrowing limits (AGM 2026)'],
    ], source: 'FY26 results notes 3-5 and auditor\'s report; Board\'s report FY26; AGM notice (20-Jul-2026); Business Standard (7-Sep-2023); MarketScreener' } },
    { callout: '**Bottom line:** governance is far better than in the Mallya era, and Heineken\'s control gives a clear owner. The cartel case is the one real red: it describes conduct over a decade by the company and its executives, and the penalty is unprovided. For valuation it is small (~₹22 a share if lost); for trust it matters.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
