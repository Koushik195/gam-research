// Godrej Properties report, part B-2: the story in charts, what the company does, history.
const X = require('./GODREJPROP.ctx');
const { C, D, SG, A, F, V, SC, AS, n0, n1, n2, price, sh, b, NAV, part, HPB, HPB_NEU, sPb, sNeu, byFy, MULT, pbNowFwd, medTp, LIVE, bvSep28, N } = X;
const H = C.history6y, f26 = C.fy26, q1 = C.q1fy27, G = C.guidance, S = C.snapshot, P = q1.portfolio, gain = f26.otherIncomeSplit.fairValueGainOnAcquiringControl;
const ps = v => v / sh, r2 = v => Math.round(v * 100) / 100, wf = [part(NAV, 'book'), part(NAV, 'sold'), part(NAV, 'launched'), part(NAV, 'pipeline')].map(ps); wf.push(NAV.navPs);
const reg = H.byRegionFy26, regT = Object.values(reg).reduce((a, c) => a + c, 0), CA = C.corporateActions;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Homes sold have risen five-fold in five years', unit: 'Booking value (₹ crore)', x: [...H.years, 'FY27 guidance'], series: [{ name: 'Booking value', values: [...H.bookingValue, G.fy27.bookingValue], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (p.14); FY27 is management guidance. All projects, including joint ventures' },
      { type: 'column', title: 'But reported profit has come mostly from other income', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Other income', values: A.otherIncome.slice(-6), fmt: 'num' }, { name: 'Profit before tax', values: A.pbt.slice(-6), fmt: 'num' }], labels: 'all', source: `Screener.in (consolidated). FY26 other income includes ₹${n0(gain[0])} cr of gains on taking control of joint ventures (FY25: ₹${n0(gain[1])} cr)` },
    ] },
    { pair: [
      { type: 'column', title: 'Debt is rising again despite the ₹6,000 cr share sale', unit: 'Net debt (₹ crore)', x: ['Mar-25', 'Jun-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: SG.quarterly.filter(x => x.netDebt != null).map(x => x.netDebt), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (company definition)' },
      { type: 'column', title: 'We expect profit to dip in FY27 and double in FY28 as homes are handed over', unit: 'Net profit (₹ crore)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'Net profit', values: [...A.pat.slice(-4), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated, owners\' share); GAM estimates from FY27E' },
    ] },
    { pair: [
      { type: 'line', title: `The market has paid a median ${n2(HPB_NEU.med)} times next year's book on today's capital base; it pays ${n2(pbNowFwd)} times now`, unit: 'Share price ÷ next fiscal year\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'As traded', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }, { name: 'Adjusted for the December 2024 share issue', values: sNeu.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB_NEU.med), text: `Adjusted median ${n2(HPB_NEU.med)}x`, color: '#cf8f1f' }], source: 'Screener.in prices and book values; GAM estimates for FY27E-FY28E book. Since 1-Apr-2021. See Valuation for the adjustment' },
      { type: 'column', title: 'The multiple by year, as traded and adjusted', unit: 'Median forward P/B in each fiscal year (x)', x: byFy.map(r => r[0] === 'FY27' ? 'FY27 to date' : r[0]), series: [{ name: 'As traded', values: byFy.map(r => r2(r[1])), fmt: 'x' }, { name: 'Adjusted for the share issue', values: byFy.map(r => r2(r[5])), fmt: 'x' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our NAV cross-check: ₹${n0(NAV.navPs)} a share, below the share price`, unit: '₹ per share (base case)', x: ['Book equity', 'Homes sold, profit not yet booked', 'Launched, unsold', 'Not yet launched', 'NAV'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research: profit after tax not yet booked, discounted at 12%, no premium. See Valuation' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM NAV (no premium)', 'Share price', 'GAM bear', 'Street median', 'GAM base', 'GAM bull'], series: [{ name: '₹/share', values: [Math.round(NAV.navPs), price, SC.bear.tp, medTp, V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: `GAM Research; street median of ${LIVE.length} targets dated 4-5 August 2026` },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest seller of new homes by value, building in five big cities under the Godrej name',
  blocks: [
    { p: `Godrej Properties builds and sells homes. In FY26 buyers booked homes worth ₹${n0(H.bookingValue[5])} cr with it, covering ${H.volumeMsf[5]} million square feet; the company says that made it the largest residential developer in India by booking value, area sold and cash collected for the second year running. It is part of the Godrej Industries group, whose holding company owns ${n2(D.ownership.namedMar26[0][1])}%. It has ${S.projects} projects with about ${S.developableMsf} million square feet of developable area.` },
    { exhibit: { type: 'table', title: 'Where the homes were sold in FY26', head: ['Region', 'Booking value (₹ crore)', 'Share', 'FY21 (₹ crore)'], rows: [
      ...Object.entries(reg).map(([k, v]) => [k === 'MMR' ? 'Mumbai region (MMR)' : k === 'NCR' ? 'Delhi region (NCR)' : k, n0(v), `${n0(v / regT * 100)}%`, H.byRegionFy21[k] == null ? 'not shown' : n0(H.byRegionFy21[k])]),
      { hl: true, cells: ['**Total**', `**${n0(regT)}**`, '100%', `**${n0(H.bookingValue[0])}**`] },
    ], source: 'Q4FY26 presentation (p.14). Hyderabad is not shown separately for FY21. In Q1FY27 Bengaluru alone was ₹3,798 cr of ₹8,651 cr' } },
    { p: `**No single city dominates.** That is the main difference from Lodha (mostly Mumbai), DLF (mostly Gurugram) or Prestige (mostly the south). Four regions each sold more than ₹3,500 cr in FY26. The spread lowers the risk from any one market and gives the company more places to launch; it also means competing with a strong local leader in every city.` },
    { h: 'From partner to owner' },
    { p: `For most of its life Godrej Properties was known as "asset-light": landowners brought the land, Godrej brought the name and the building skill, and the two shared the sales. That kept debt low but gave away half the profit. In FY21 the company's own share of booking value was ${H.economicInterestPct[0]}%. It then changed course: it began to buy land outright and to buy partners out of older joint ventures. In FY26 its share was ${H.economicInterestPct[5]}% (${H.economicInterestPct[4]}% in FY25). The booking value that belongs to the company itself rose from ₹${n0(H.bookingValueGplShare[0])} cr to ₹${n0(H.bookingValueGplShare[5])} cr, nine times in five years, against five times for the headline number.` },
    { pair: [
      { type: 'column', title: 'The company now keeps most of what it sells', unit: 'Company\'s economic interest in booking value (%)', x: H.years, series: [{ name: 'Economic interest', values: H.economicInterestPct, fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation (p.14)' },
      { type: 'column', title: 'Price per square foot has doubled, mostly through costlier projects', unit: 'Average price, group housing (₹ per sq ft)', x: H.years, series: [{ name: 'Average price', values: H.aspGroupHousing, fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (p.14)' },
    ] },
    { p: `**The cost of that change** is the theme of this report. Owning projects takes capital: inventories went from ₹${n0(A.inventories[b - 5])} cr in March 2021 to ₹${n0(q1.balance.inventories)} cr in June 2026, paid for by customers' advances, ₹6,000 cr of new shares and debt. The reward should be much higher profit when these homes are handed over. That profit is not yet in the accounts.` },
    { h: 'How the money is made' },
    { p: 'A buyer books a home, usually before it is built, and pays in stages over three to four years. The company books no revenue until it hands the home over. So one home shows up three times: as booking value (when the buyer signs), as collections (as cash arrives) and as revenue (at handover). Selling costs are charged when the home is sold; interest on the land is added to the cost of the project and charged at handover.' },
    { exhibit: { type: 'table', title: 'What is already in the pipeline', head: ['Item', 'Amount', 'What it means'], wide: [2], rows: [
      ['Sales value of homes sold, not yet booked as revenue (31-Mar-2026)', `₹${n0(f26.unrecognisedRevenue)} cr`, `About fifteen times FY26 revenue. A year earlier: ₹${n0(f26.unrecognisedRevenueFy25)} cr. The accounts say ₹${f26.unrecognisedNext1to2y} cr of it will be booked within one to two years`],
      ['Still to collect on homes sold in current projects (30-Jun-2026)', `₹${n0(P.bookingValueToDate - P.collectedToDate)} cr`, `Booking value to date ₹${n0(P.bookingValueToDate)} cr less ₹${n0(P.collectedToDate)} cr collected; includes partners' shares`],
      ['Launched and not yet sold', `${n1(N.launchedUnsoldMsf)} msf`, `${n1(P.launchedMsf)} million square feet launched, ${n1(P.soldMsf)} million sold`],
      ['Not yet launched', `${n1(N.notLaunchedMsf)} msf`, `Of ${n1(P.totalSaleableMsf)} million square feet of residential saleable area in the portfolio`],
      { hl: true, cells: ['**Projects added in FY26 alone**', `**₹${n0(f26.businessDev.expectedBookingValue)} cr**`, `${f26.businessDev.projects} projects, ${n1(f26.businessDev.msf)} million square feet; guidance was ₹${n0(f26.businessDev.guidance)} cr`] },
    ], source: 'Annual report FY26 (note 46); Q1FY27 presentation (pp.28-31); Q4FY26 presentation' } },
    { p: `**Smaller lines.** The company earns fees (₹${n0(f26.revSplit.dmFees[0])} cr in FY26) for developing land that others own, including Godrej & Boyce's land at Vikhroli in Mumbai. It owns a hotel business (₹${n0(f26.revSplit.hospitality[0])} cr of revenue) and minority stakes in leased offices: ${fxc(G.commercial)}` },
    { callout: `**So what:** the business is large, spread across cities and growing. What an investor has to judge is not demand for Godrej homes but the conversion: how much of ₹${n0(f26.unrecognisedRevenue)} cr of sold homes turns into profit, and when.` },
  ],
};
function fxc(s) { return X.fx(s).replace(/^Five/, 'five').replace(/GPL\'s/g, 'the company\'s').replace(/msf/g, 'million sq ft').replace(/ \(q4ppt p\.21\)$/, '.'); }

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'Sixteen years listed: three share sales before 2021, a fourth in 2024, and a first dividend in a decade',
  blocks: [
    { p: `Godrej Properties listed on ${CA[0].when === '2010-01-04' ? '4 January 2010' : CA[0].when}. For its first decade it grew by partnering with landowners and reported small, uneven profits: net profit was ₹${n0(A.pat[0])} cr in FY15 and ₹${n0(A.pat[5])} cr in FY20. Between FY19 and FY21 it sold new shares three times (reserves rose from ₹1,102 cr to ₹8,181 cr) and began buying land in its own name. The six years since are the result.` },
    { exhibit: { type: 'table', title: 'Six years in numbers (₹ crore unless stated)', head: ['', ...H.years], rows: [
      ['Booking value', ...H.bookingValue.map(n0)], ['Area sold (million sq ft)', ...H.volumeMsf.map(n1)], ['Company\'s economic interest', ...H.economicInterestPct.map(v => `${v}%`)], ['Revenue in the accounts', ...A.sales.slice(-6).map(n0)],
      ['Other income', ...A.otherIncome.slice(-6).map(n0)], ['Cash flow from operations (audited)', ...A.cfo.slice(-6).map(n0)], ['Inventories', ...A.inventories.slice(-6).map(n0)], ['Net worth', ...A.netWorth.slice(-6).map(n0)],
      { hl: true, cells: ['**Net profit to owners**', ...A.pat.slice(-6).map(v => `**${n0(v)}**`)] },
    ], source: 'Q4FY26 presentation (p.14); Screener.in (consolidated)' } },
    { bullets: [
      '**January 2010:** listed on NSE and BSE.',
      '**FY19-FY21:** three rounds of new shares. We have not re-checked the size and price of each from the filings and give only the totals shown in the balance sheet.',
      `**FY22-FY24:** booking value nearly tripled, from ₹${n0(H.bookingValue[1])} cr to ₹${n0(H.bookingValue[3])} cr, as the company's own share of what it sold rose from 51% to 85%.`,
      '**October 2024:** after the Godrej family settlement, Godrej & Boyce stopped being a related party and is now shown as a public shareholder (3.54% at March 2026).',
      `**December 2024:** sold 2.31 crore new shares to institutions for ₹6,000 cr, at about ₹2,595 a share. The shares were 8.3% of those then in issue. The price was about seven times book value per share; the stock closed at ₹${n0(price)} on 30 September 2026, ${n0((1 - price / 2595) * 100)}% below it.`,
      `**FY26:** added projects worth ₹${n0(f26.businessDev.expectedBookingValue)} cr, twice the guided amount. The promoters bought 5.0% of the company in the market for ₹2,674 cr, the most the takeover rules allow in a year without an open offer.`,
      '**August 2026:** paid ₹10 a share, the first dividend since 2015.',
      '**Later in 2026:** Pirojsha Godrej, the executive chairperson, is to become chairperson of the Godrej Industries group as well (his letter in the FY26 annual report).',
    ] },
    { callout: `**What the record shows:** management has done what it said on sales every year since FY21. It has not yet shown that those sales become cash profit. Booking value of ₹${n0(H.bookingValue.reduce((a, c) => a + c, 0))} cr over six years has produced ₹${n0(A.pat.slice(-6).reduce((a, c) => a + c, 0))} cr of reported net profit, much of it other income, and ₹${n0(-A.cfo.slice(-6).reduce((a, c) => a + c, 0))} cr of cash used in operations.` },
  ],
};
module.exports = { narrative, business, history };
