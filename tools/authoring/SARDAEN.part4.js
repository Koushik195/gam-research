// Sarda Energy & Minerals report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SARDAEN.ctx');
const { C, D, F, SG, n0, n1, ebSep, MULT, ST, A26, A, b } = X;
const Q = C.q1fy27, CALL = Q.call, O = Q.oneOff, OI = C.otherIncome, RP = C.relatedParty, T = C.treasury;
const sq = q => SG.quarterly.find(r => r.q === q);
const H = ST[0];
const und = Q.ebitdaCompany - O.ebitdaEffect;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: a record ₹${n0(Q.pat)} cr of profit, of which ₹${n0(O.netProfit)} cr was one-time; underlying EBITDA fell ~12%`,
  blocks: [
    { p: `Revenue was ₹${n0(Q.revenue)} cr (−1.5% YoY) and EBITDA on the company's basis ₹${n0(Q.ebitdaCompany)} cr (+9.4%); profit ₹${n0(Q.pat)} cr, ₹${n0(Q.patOwners)} cr after minorities (EPS ₹13.00). The quarter included ₹${n0(O.revenue)} cr of revenue and ₹${O.interest} cr of interest for July 2021 to July 2025 after the regulator approved the final project cost of the Sikkim hydro plant, less a ₹${n0(O.arbitrationProvision)} cr provision for an arbitration award: +₹${n0(O.netProfit)} cr on profit, about ₹${n0(O.ebitdaEffect)} cr on EBITDA by the CFO's rule of thumb. Without it EBITDA was ~₹${n0(und)} cr against ₹${n0(Q.q1fy26.ebitdaCompany)} cr a year earlier. Why lower: IPP units sold fell 4% and realisations were below Q1FY26's unusually good level; billet and wire-rod output fell by two-thirds while a 30 MW captive unit was replaced; ferro-alloy output fell 18% on two shutdowns; the Sikkim plant lost 13 days to a collapsed transmission tower. The group ended the quarter net debt-free with over ₹2,500 cr of liquidity.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(Q.q1fy26.revenue), n0(Q.q4fy26.revenue), n0(Q.revenue)],
      ['EBITDA, company basis (incl. other income)', n0(Q.q1fy26.ebitdaCompany), n0(Q.q4fy26.ebitdaCompany), n0(Q.ebitdaCompany)],
      ['EBITDA, Screener basis', n0(sq('Q1FY26').screenerEbitda), n0(sq('Q4FY26').screenerEbitda), n0(sq('Q1FY27').screenerEbitda)],
      ['Power segment EBIT', n0(sq('Q1FY26').powerEbit), n0(sq('Q4FY26').powerEbit), n0(sq('Q1FY27').powerEbit)],
      ['Steel segment EBIT', n0(sq('Q1FY26').steelEbit), n0(sq('Q4FY26').steelEbit), n0(sq('Q1FY27').steelEbit)],
      ['Ferro-alloy segment EBIT', n0(sq('Q1FY26').ferroEbit), n0(sq('Q4FY26').ferroEbit), n0(sq('Q1FY27').ferroEbit)],
      ['Net profit to owners', n0(Q.q1fy26.patOwners), n0(Q.q4fy26.patOwners), n0(Q.patOwners)],
      ['IPP units sold (MU)', '1,067', '872', '1,021'],
      ['Wire rod produced (kt)', '41.9', '37.1', '13.1'],
    ], source: 'Q1FY27 results and operating data (1-Aug-2026); presentation (3-Aug-2026). Q1FY27 includes the Sikkim arrears.' } },
    { exhibit: { type: 'table', title: 'What management said on 3-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Power', CALL.power], ['Hydro', CALL.hydro], ['Steel and ferro alloys', CALL.metals], ['Growth projects', CALL.growth], ['Guidance', CALL.guidance], ['Balance sheet', CALL.balance],
    ], source: 'Q1FY27 earnings call transcript (filed 10-Aug-2026); Q4FY26 call (25-May-2026)' } },
    { callout: `**What we assume for the rest of FY27:** Q2-Q4 EBITDA (Screener basis) of ~₹${n0(F.ebitda[0] - sq('Q1FY27').screenerEbitda)} cr against ₹${n0(sq('Q2FY26').screenerEbitda + sq('Q3FY26').screenerEbitda + sq('Q4FY26').screenerEbitda)} cr in the same quarters of FY26: no long unit shutdown at the IPP, 200 MW on a PPA, better July prices, a full hydro season and steel back to normal. FY27E EBITDA ₹${n0(F.ebitda[0])} cr including ~₹129 cr of arrears. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; read EBITDA without other income, profit without arrears, and tax as if it were paid',
  blocks: [
    { p: `Singhi & Co give an unmodified opinion on the FY26 accounts. Four adjustments matter. (1) **The company's EBITDA includes other income**: ₹2,025 cr in FY26 against ₹${n0(A.ebitda[b])} cr on Screener's basis, which we use. (2) **Other income is partly market gains**: of ₹${n0(OI.FY26.total)} cr in FY26, interest was ₹${n0(OI.FY26.interest)} cr and gains on investments ₹${n0(OI.FY26.gainOnSale + OI.FY26.fairValueGain)} cr (₹${n0(OI.FY25.gainOnSale + OI.FY25.fairValueGain)} cr in FY25); ₹${n0(T.quotedEquities)} cr of treasury sits in listed shares. (3) **Tax is charged but not paid**: ₹386 cr of tax in the FY26 P&L, of which ₹368 cr deferred, because SKS Power's losses shelter profit. Cash profit is higher than reported profit for now; the company does not say for how long. (4) **One-offs**: the FY25 capital reserve of ₹1,732 cr on the SKS purchase went straight to equity, not through profit (correct, and it lifts book value by ₹49 a share); Q1FY27 carries ₹${n0(O.netProfit)} cr of hydro arrears. Segment results also include other income, so they add up to more than operating profit.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Sum of segment EBITDA (segment results + segment depreciation)', n0(A26.segEbitda), 'AR FY26 note 34'],
      ['Less: other income in segment results, net of unallocated items', `−${n0(A26.bridge)}`, 'Our bridge line; ~0.9x other income'],
      { hl: true, cells: ['**EBITDA, Screener basis**', `**${n0(A.ebitda[b])}**`, 'Our EBITDA line (revenue less operating costs)'] },
      ['Company EBITDA (incl. other income ₹237 cr)', '2,025', 'Q4FY26 presentation'],
      ['Share of associates (mainly Indonesian coal)', n0(OI.assoc.FY26), 'After tax; in our other income'],
      ['Net profit / to owners', '1,109 / 1,106', 'Minorities ₹3.6 cr'],
      ['EPS (₹)', '31.38', '35.24 cr shares'],
    ], source: 'AR FY26 consolidated accounts and notes 26, 34, 38; Screener.in; GAM' } },
    { callout: '**Our approach:** we value EBITDA before other income, count cash and investments at book in net cash (not the loans to related parties), charge full tax in forecasts and the DCF, and carry no one-offs after Q1FY27. Net profit is after minorities (a patch replaces Screener\'s pre-minority row; the Excel model reads the raw row, which changes history by ₹2-4 cr a year and nothing in the forecasts).' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Sarda family's promoter group owns ${CT.promoters}% (Jun-2026), unchanged for two years, mainly through Chhatisgarh Investments Ltd (39.04%). Foreign investors hold ${CT.fii}%, Indian institutions ${CT.dii}% and the public ${CT.public}% (~${n0(CT.shareholders)} holders). The free float is ~27% and institutional ownership ~7%: few large investors have underwritten this valuation, and only one broker publishes a target.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Public and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: capable, conservative operators; the loans to the promoter holding company are the blemish',
  blocks: [
    { p: `${D.governance.board} ${D.governance.relatedParty}` },
    { verdicts: [
      ['Execution and capital allocation', 'Good', 'SKS Power bought at ₹1,784 cr and integrated; net debt repaid in two years; Rehar hydro commissioned; coal mine at its permitted limit.', 'Earns the benefit of the doubt on building projects; the test is the price paid for the next 600 MW.'],
      ['Related-party loans', 'Weak', `₹${n0(RP.loansGivenFY26)} cr lent to promoter-group companies during FY26 and ₹${n0(RP.loansBackFY26)} cr repaid; ₹${n0(RP.outstandingMar26)} cr outstanding (₹${n0(RP.toPromoterHoldco)} cr to Chhatisgarh Investments Ltd, which owns 39% of Sarda); unsecured; interest ₹${n1(RP.interestFY26)} cr.`, 'Shareholders\' cash funds the promoters\' holding company. We leave these loans out of net cash.'],
      ['Treasury', 'Watch', D.governance.treasury, 'Equity-market risk inside an industrial balance sheet.'],
      ['Audit and accounts', 'Good', 'Unmodified opinion; purchase accounting for SKS reviewed as a key audit matter in FY25.', 'Readable, with the adjustments above.'],
      ['Disclosure', 'Moderate', 'Quarterly volumes and segment results; no IPP tariff, PLF history, PPA terms or hydro P&L; no profit guidance; expansion cost not given.', 'The main asset has to be modelled from arithmetic.'],
      ['Pay and dividends', 'Moderate', `${D.governance.pay} Dividend ₹2 a share for FY26 (6% of profit).`, 'Yield 0.4%; cash is kept for projects.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (notes 7, 11(a), 37; corporate-governance report); AR FY25; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E (with the one-off), ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: 'We forecast the three reported segments on segment revenue (including inter-segment sales) and segment EBITDA margin, then deduct one bridge line (other income counted inside segment results) to reach EBITDA on Screener\'s basis. Capex ₹650 cr in FY27E, then ₹1,500 cr and ₹2,700 cr as the second 600 MW starts (our assumption inside the company\'s "₹10,000+ cr to FY30"; its cost is not disclosed). Depreciation 4.3% of gross block (the engine depreciates capex when spent, so FY29E depreciation is overstated by ₹80-90 cr); other income ₹328 / 305 / 295 cr including ₹55 cr of associates\' profit; finance cost ₹225 / 210 / 210 cr; tax and minorities 27% / 25.9% / 25.9%; payout 7%. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Segment build (₹ crore)', head: ['', 'FY26', ...F.years], rows: [
      ['Power: segment revenue', n0(A26.powerGross), ...F.seg.power.driver.map(n0)], ['Power: EBITDA', n0(A26.powerEbitda), ...F.seg.power.adjEbitda.map(n0)],
      ['Steel: segment revenue', n0(A26.steelGross), ...F.seg.steel.driver.map(n0)], ['Steel: EBITDA', n0(A26.steelEbitda), ...F.seg.steel.adjEbitda.map(n0)],
      ['Ferro alloys: segment revenue', n0(A26.ferroGross), ...F.seg.ferro.driver.map(n0)], ['Ferro alloys: EBITDA', n0(A26.ferroEbitda), ...F.seg.ferro.adjEbitda.map(n0)],
      ['Less: bridge (other income in segments)', `−${n0(A26.bridge)}`, ...F.unalloc.map(v => `−${n0(-v)}`)],
      { hl: true, cells: ['**EBITDA, Screener basis**', `**${n0(A.ebitda[b])}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
    ], source: 'AR FY26 segment note; GAM Research estimates. Segment revenue includes inter-segment sales.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', `HDFC Securities (12-Apr-2026)`], rows: [
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(H.ebitda.FY27E)],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(H.ebitda.FY28E)],
      ['FY27E EPS (₹)', n1(F.eps[0]), n1(H.eps.FY27E)],
      ['FY28E EPS (₹)', n1(F.eps[1]), n1(H.eps.FY28E)],
      ['FY28E capex (₹ cr)', n0(F.capex[1]), n0(H.capex.FY28E)],
      ['Multiple on FY28E / Sep-28E EBITDA', `${MULT.base}x`, '11x (bull 12x)'],
    ], source: 'HDFC Securities note (written before the Q4FY26 and Q1FY27 results; its FY26E EBITDA of ₹1,640 cr compares with ₹1,787 cr reported); GAM Research' } },
    { callout: `**Where we differ:** not on earnings. Our FY28E EBITDA (₹${n0(F.ebitda[1])} cr) is within 3% of the one published estimate and our Sep-28E figure is ₹${n0(ebSep)} cr. We differ on what to pay for it (${MULT.base}x from the stock's own history against 11x) and on capex, where the broker's numbers have no second power plant.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
