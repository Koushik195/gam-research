// Brigade Enterprises report, part B-4: competitive position (moat scorecard) and earnings quality.
const X = require('./BRIGADE.ctx');
const { C, D, SG, A, n0, n1, n2, b, PB5 } = X;
const f26 = C.fy26, q1 = C.q1fy27, S = C.snapshot, SA = SG.annual, MC = C.mgmtCashFlow, LB = q1.landBank, G = C.guidance;
const yrs = A.labels.slice(b - 5), last6 = k => A[k].slice(b - 5), cum = k => last6(k).reduce((s, v) => s + v, 0);
const taxContingent = C.contingent.incomeTax + C.contingent.gst + C.contingent.salesTax + C.contingent.serviceTax;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a trusted name in one city, and returns that do not yet show a moat',
  blocks: [
    { p: 'Building homes has few natural barriers: anyone with land and a loan can try. What separates builders in India is whether buyers trust them to finish, whether lenders give them cheap money, and whether landowners bring them projects. Brigade has all three in Bengaluru, built over forty years. The harder question is whether that produces returns above the ordinary. So far it has not.' },
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and buyer trust', `${S.delivered} delivered since 1986. Homes sold at ₹${n0(q1.realisation)} a sq ft in Q1FY27 with no new launch. We have no independent measure of the premium the name earns`, 'GREEN'],
      ['Cost of money', `Rated ${S.rating}; average cost of debt ${q1.costOfDebtPct}%; net debt ${n2(q1.netDebtToEquity)} times equity`, 'GREEN'],
      ['Partners and landowners', `${S.partners}. Landowners brought projects worth ₹15,000 cr of sales in FY26. Much of the land is in joint development, so the landowner takes a share: Brigade's share of its land bank is ${n0(LB.shareMsf / LB.totalMsf * 100)}%`, 'GREEN'],
      ['Mixed portfolio', `Rent and hotels gave ${n0((SA[3].leaseEbitda + SA[3].hospEbitda) / (SA[3].reEbitda + SA[3].leaseEbitda + SA[3].hospEbitda) * 100)}% of segment EBITDA in FY26. That steadies profit when home sales are slow, as now`, 'GREEN'],
      ['Geographic spread', `Bengaluru was ${q1.resiByCity.Bengaluru}% of home sales in Q1FY27 and ${n0(LB.byCity.Bengaluru[2] / LB.shareMsf * 100)}% of the land bank. Chennai and Hyderabad are growing; nothing in Mumbai or the north`, 'AMBER'],
      ['Execution on launches', `8.3 mn sq ft launched in FY26 against a plan of 12; FY27 plan cut from ${G.fy27LaunchCutFrom} to ${G.fy27RestMsf} mn sq ft after one quarter; one Chennai project stopped by a regulator`, 'RED'],
      ['Returns on equity', `${last6('roe').map(n1).join('%, ')}% in ${yrs[0]}-${yrs[5]}. Best year 14.8%. A developer with a real moat and little debt should earn more`, 'AMBER'],
    ], source: 'Annual report FY26; Q4FY26 and Q1FY27 presentations and calls; GAM Research' } },
    { pair: [
      { type: 'column', title: 'Return on equity has not reached 15%', unit: 'Profit for owners ÷ average equity (%)', x: yrs, series: [{ name: 'Return on equity', values: last6('roe').map(v => +v.toFixed(1)), fmt: 'pct' }], labels: 'all', source: 'Screener; annual reports; GAM Research' },
      { type: 'column', title: 'Homes sell for more each year, but fewer are sold', unit: 'Area sold (mn sq ft)', x: SA.map(x => x.fy), series: [{ name: 'Area sold', values: SA.map(x => x.areaSoldMsf), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: `**Why returns are ordinary.** Three reasons. Brigade books revenue from a home only when the home is handed over, so today's profit reflects prices and sales of three to four years ago. Rental buildings are ${n0((f26.investmentProperty + f26.investmentPropertyUnderDev) / A.totalAssets[b] * 100)}% of assets: the finished ones earn steady but modest returns on cost, and ₹${n0(f26.investmentPropertyUnderDev)} cr is in buildings under construction that earn nothing yet. And two equity raisings in two years added ₹${n0(1500 + 584)} cr to equity before the money was put to work.` },
    { p: `**Against peers.** Brigade is the smallest by market value of the five large listed developers we are covering, and the most concentrated in one city. Brigade's price is ${n1(X.OWNPB.pb)} times book against a peer median near ${n1(X.medI(PB5.rows.map(r => r.pb)))} times.` },
    { callout: '**Our verdict: a narrow moat.** A trusted regional name with cheap money and good partners, not a business that can earn high returns whatever the cycle. We do not pay a premium for the moat in our valuation; we value the shares on the company\'s own history.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: conservative revenue, but cash flow that needs reading with care',
  blocks: [
    { p: 'For a developer, reported profit and cash are far apart by design. We test four things: how revenue is booked, where the cash went, what is unusual in profit, and what sits outside the balance sheet.' },
    { h: '1. Revenue is booked late, which is the cautious way' },
    { p: `Brigade recognises revenue from a home when it is completed and handed to the buyer, not as it is built. Money received before that sits as a liability: ₹${n0(f26.contractLiabilities)} cr of customer money at March 2026. Homes sold but not yet booked as revenue stood at ₹${n0(f26.remainingPerformanceObligation)} cr (₹${n0(f26.rpoFy25)} cr a year earlier), about ${n1(f26.remainingPerformanceObligation / SA[3].reRev)} years of real estate revenue. The tax office taxes this income earlier than the accounts book it: the company carries a deferred tax asset of ₹325 cr for that difference, up ₹171 cr in FY26.` },
    { h: '2. Cash: the audited figure and the management figure tell different stories' },
    { exhibit: { type: 'table', title: 'Where the cash went', unit: '₹ crore', head: ['', ...MC.years], rows: [
      ['Collections from customers', ...MC.collections.map(n0)], ['Construction', ...MC.construction.map(n0)], ['Paid to landowners', ...MC.landownerPayments.map(n0)], ['Overheads and marketing', ...MC.overheads.map(n0)], ['Taxes and levies', ...MC.statutory.map(n0)],
      { hl: true, cells: ['**Operating cash flow, management basis**', ...MC.operatingCashFlow.map(v => `**${n0(v)}**`)] },
      ['Land and joint-venture payments', ...MC.landAndJv.map(n0)], ['Spending on rental buildings and hotels', ...MC.capexProjects.map(n0)], ['Interest', ...MC.financeCosts.map(n0)], ['Equity raised', ...MC.equityRaised.map(n0)],
      ['Audited cash from operations', n0(f26.cfoAuditedFy25), n0(f26.cfoAudited), 'n.a.'],
    ], source: `${MC.src}. Audited figure from the annual report (Screener)` } },
    { p: `Management's operating cash flow was ₹${n0(MC.operatingCashFlow[1])} cr in FY26. The audited statement shows −₹${n0(-f26.cfoAudited)} cr. The gap is land: the accounts treat land for future homes as stock, so buying it reduces operating cash flow, and Brigade spent ₹${n0(-MC.landAndJv[1])} cr on land and joint ventures in FY26, double the year before. Stock on the balance sheet rose from ₹${n0(f26.inventoriesFy25)} cr to ₹${n0(f26.inventories)} cr. Neither figure is wrong. Over six years audited operating cash flow totals ₹${n0(cum('cfo'))} cr against profit for owners of ₹${n0(cum('pat'))} cr, so profit has been backed by cash over time; FY26 was a year of heavy buying.` },
    { h: '3. Items that flatter or depress profit' },
    { exhibit: { type: 'table', title: 'What to adjust for', head: ['Item', 'Amount', 'Our treatment'], wide: [2], rows: [
      ['Low tax charge in FY26', `Tax was ₹${n0(f26.tax)} cr, ${n0(f26.tax / f26.pbt * 100)}% of pre-tax profit: current tax of ₹${n0(f26.currentTax)} cr less a deferred tax credit of ₹${n0(-f26.deferredTaxCredit)} cr`, 'We forecast 24-25%. The low FY26 rate should not be carried forward'],
      ['Profit of outside shareholders', `₹${n0(f26.minorities)} cr in FY26 (a credit of ₹${n0(-f26.minoritiesFy25)} cr in FY25): GIC's 49% of two office companies and, from July 2025, 26% of the hotel company`, 'We use profit for owners everywhere and forecast ₹75-105 cr a year for outside shareholders'],
      ['Interest added to asset cost', 'About ₹79 cr on buildings under construction and ₹47 cr on housing stock in FY26, against ₹409 cr charged to profit', 'Normal for a developer. It will reach the profit statement as depreciation and cost of sales later'],
      ['One-off items', `FY26: −₹${n1(-f26.exceptional)} cr (new labour code). Q1FY27: +₹${n1(q1.exceptionalAfterTax)} cr after tax`, 'Left out of what we treat as recurring'],
      ['Gain on the hotel company\'s listing', '₹584 cr, taken straight to equity in FY26, not through profit', 'Correct accounting. It lifted book value by ₹18 a share without any earnings; see the valuation section'],
      ['Other income', `₹${n0(f26.otherIncome)} cr in FY26, mostly interest on cash of ₹${n0(f26.cashAndBank)} cr`, 'We forecast it lower as cash is spent on rental buildings'],
    ], source: 'Annual report FY26 (notes 27-29, 35); Q1FY27 results' } },
    { h: '4. Outside the balance sheet' },
    { p: `Disputed tax demands not provided for total ₹${n0(taxContingent)} cr and guarantees ₹${n0(C.contingent.guarantees)} cr: small against equity of ₹${n0(f26.ownersEquity)} cr. Separately, ${C.contingent.bhvlPropertyTax.replace(/Rs/g, '₹').replace(/^BHVL/, 'the hotel company')}. Land still to be paid for is ₹${n0(LB.payable)} cr. Loans from related parties were ₹528 cr at March 2026 (₹318 cr a year earlier); the related parties listed include the entities of the partner in the office companies. The auditor is ${f26.auditor}. Its opinion on the FY26 accounts is not modified; it draws attention to two matters without qualifying: ₹8.6 cr of refundable deposits under litigation, and the hotel company's property tax dispute.` },
    { callout: '**So what: we flag accounting AMBER.** The revenue policy is cautious and profit has turned into cash over six years. The amber is for how much reading the figures need: two cash-flow measures that differ by ₹1,500 cr, a 20% tax rate that will not last, and a book value lifted by a gain that never passed through profit.' },
  ],
};
module.exports = { moat, quality };
