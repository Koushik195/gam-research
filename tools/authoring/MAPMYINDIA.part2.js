// MAPMYINDIA report, part 2: what the company does; history and corporate actions. As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { C, SG, n0, n1, Y26, Q1 } = X;
const SA = SG.annual, AEG = SG.aeg, SQ = SG.quarterly;
const SRCP = 'Company investor presentations (Q4FY26, 19-May-2026; Q1FY27, 4-Aug-2026)';

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'One map of India, sold many times: to car makers, companies and government',
  blocks: [
    { p: `C.E. Info Systems, known by its brands MapmyIndia and Mappls, has spent 30 years building a digital map of India: roads, addresses, places, and now 3D and lane-level detail. It does not earn money from the free Mappls consumer app (45 million+ downloads). It earns it by licensing the map and the software around it to businesses and government, and by selling tracking hardware with software subscriptions. The company describes itself as "a multi-product, multi-industry, multi-use case products, platforms, APIs and solutions company". In plain terms it sells four things.` },
    { exhibit: { type: 'table', title: 'What it sells and how it is paid', head: ['Product', 'What it is', 'Who pays', 'How it is priced'], wide: [1], rows: [
      ['**Maps and navigation (Map-led)**', 'The map as data or as an online service (2D/3D, standard and high-definition, India and some international); built-in navigation for cars and two-wheelers, including EV trip planning', 'Car and two-wheeler makers; app companies', 'Per vehicle; per API call; subscriptions'],
      ['**Location software (Map-led)**', 'Analytics, GIS and "digital twins", field-force and workflow tools, address verification for banks (Geo-Verify)', 'Banks, insurers, e-commerce and quick-commerce, logistics, manufacturers, telecom; government departments, defence, state utilities', 'Per user or per solution; projects for government'],
      ['**IoT hardware (IoT-led)**', 'GPS trackers, dash cameras, infotainment units, sensors', 'Fleets, car makers (factory-fit and aftermarket), fuel and LPG transporters, school buses', 'Device sale, or device on rent'],
      ['**IoT software (IoT-led)**', 'Fleet tracking, video telematics and logistics platforms that run on the devices (mainly Gtropy, ~96% owned)', 'The same fleet customers', 'Subscriptions (monthly to multi-year billing)'],
    ], source: SRCP + '; AR FY26' } },
    { pair: [
      { type: 'stacked', title: `Product view: Map-led ₹${n0(SA.mapLed[3])} cr, IoT-led ₹${n0(SA.iotLed[3])} cr in FY26`, unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Map-led', values: SA.mapLed.slice(2), fmt: 'num' }, { name: 'IoT-led', values: SA.iotLed.slice(2), fmt: 'num' }], labels: 'all', source: SRCP },
      { type: 'stacked', title: `Customer view, FY26: automotive ${n0(AEG.annual.automotive[1] / AEG.annual.total[1] * 100)}%, enterprise ${n0(AEG.annual.enterprise[1] / AEG.annual.total[1] * 100)}%, government ${n0(AEG.annual.government[1] / AEG.annual.total[1] * 100)}%`, unit: '₹ crore', x: AEG.annual.y, series: [{ name: 'Automotive', values: AEG.annual.automotive, fmt: 'num' }, { name: 'Enterprise', values: AEG.annual.enterprise, fmt: 'num' }, { name: 'Government', values: AEG.annual.government, fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (new Automotive / Enterprise / Government split, restated to FY25)' },
    ] },
    { p: `**Two ways to cut the business.** By product, Map-led was ${n0(SA.mapLed[3] / SA.revenue[3] * 100)}% of FY26 revenue and ${n0(SA.mapEbitda[3] / (SA.mapEbitda[3] + SA.iotEbitda[3]) * 100)}% of EBITDA; IoT-led was the rest. By customer, the company changed its disclosure in Q1FY27 from two groups (Automotive & Mobility; Consumer Tech & Enterprise) to three: Automotive (₹${n0(AEG.annual.automotive[1])} cr in FY26), Enterprise (₹${n0(AEG.annual.enterprise[1])} cr) and Government (₹${n0(AEG.annual.government[1])} cr). The new split is clearer. It also shows how lumpy the parts are: enterprise revenue was ₹${n1(AEG.enterprise[4])} cr in Q1FY26 and ₹${n1(AEG.enterprise[5])} cr the next quarter; government ₹${n1(AEG.government[5])} cr in Q2FY26 and ₹${n1(AEG.government[6])} cr in Q3.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue by customer group: every line is lumpy', unit: '₹ crore', x: AEG.q, series: [{ name: 'Automotive', values: AEG.automotive, fmt: 'num' }, { name: 'Enterprise', values: AEG.enterprise, fmt: 'num' }, { name: 'Government', values: AEG.government, fmt: 'num' }], labels: 'none', source: 'Q1FY27 investor presentation, slide 10' },
      { type: 'column', title: `Vehicles shipped with its software: ${n1(SA.vehiclesMn[0])} mn (FY23) to ${n1(SA.vehiclesMn[3])} mn (FY26)`, unit: 'Million new vehicles a year (cars, two-wheelers, commercial vehicles)', x: SA.y, series: [{ name: 'Vehicles', values: SA.vehiclesMn, fmt: 'n1' }], labels: 'all', source: 'Company; JM Financial (5-Aug-2026), exhibit 5' },
    ] },
    { exhibit: { type: 'table', title: 'Key operating numbers', head: ['', ...SA.y], rows: [
      ['Revenue (₹ cr)', ...SA.revenue.map(n1)],
      ['Open order book, year-end (₹ cr)', ...SA.openOrderBook.map(n0)],
      ['New orders in the year (₹ cr)', ...SA.newOrders.map(v => v == null ? 'n.a.' : n0(v))],
      ['  of which fixed price', ...SA.newOrdersFixed.map(v => v == null ? 'n.a.' : n0(v))],
      ['  of which volume projections', ...SA.newOrdersVolume.map(v => v == null ? 'n.a.' : n0(v))],
      ['Billing in the year (₹ cr)', ...SA.billing.map(v => v == null ? 'n.a.' : n0(v))],
      ['New vehicles with its software (mn)', ...SA.vehiclesMn.map(n1)],
      ['IoT devices sold and rented (lakh)', ...SA.iotDevicesLakh.map(n1)],
      ['Paying platform customers', ...SA.customers.map(v => n0(v) + '+')],
      ['Customers making up 80% of revenue', ...SA.customers80pct.map(String)],
      ['Customer retention', ...SA.retentionPct.map(v => v + '%')],
      ['Employees (incl. non-permanent)', ...SA.employees.map(n0)],
    ], source: SG.annual._src } },
    { callout: `**So what:** this is a small company (₹${n0(Y26.revenueCr)} cr of revenue, ${n0(C.profile.employees.mar26)} people) with a valuable asset and many small revenue streams. No customer group dominates and ${SA.customers80pct[3]} customers make up 80% of revenue, which limits the damage from any one loss. But the high-margin map business did not grow in FY26, and the growing part (IoT) sold fewer devices than two years ago (${n1(SA.iotDevicesLakh[3])} lakh vs ${n1(SA.iotDevicesLakh[1])} lakh).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Thirty years of building, a hot IPO in 2021, and a stumble in FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'Timeline', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'Company filings and presentations; AR FY26; press reports cited in the governance chapter' } },
    { exhibit: { type: 'table', title: 'Corporate actions and their effect on the numbers', head: ['Action', 'Detail', 'Effect on the financials'], wide: [1, 2], rows: [
      ['IPO, Dec-2021', `Offer for sale of ₹${n0(C.ipo.sizeCr)} cr at ₹${n0(C.ipo.issuePrice)} (subscribed ${n0(C.ipo.subscribedTimes)} times); opened at ₹${n0(C.ipo.openBse)} on 21-Dec-2021, ${C.ipo.premiumPct}% above the issue price`, 'No money came to the company. The first months of trading carried listing demand; we leave them out of the valuation history.'],
      ['Gtropy (IoT and telematics)', '75.98% bought first; a further 20.02% bought for ₹25.0 cr in FY26, taking the stake to ~96%', 'Brought most of the IoT-led line: lower margin, hardware in revenue. Minority interest is now negligible (−₹0.14 cr of profit in FY26).'],
      ['Indonesian joint venture (PT Terra Link, 40%), Dec-2024', 'Sells the map and IoT stack in South-East Asia; sales to it ₹12.7 cr in FY26 (₹23.7 cr in FY25)', 'Share of loss ₹6.6 cr in FY26 (₹2.8 cr in FY25); Screener counts it in expenses, so its EBITDA is below the company\'s.'],
      ['Strategic stakes', `₹${n1(Y26.cashCr.strategic)} cr at Mar-26 in start-ups (indoor navigation, autonomy software, geospatial); two more of ₹2 cr each in Jan-Feb 2026`, 'Counted by the company inside "cash and cash equivalents including financial instruments"; we do not treat them as cash.'],
      ['ESOPs', `Shares rose from ${n2c(C.profile.shares.mar25Cr)} cr to ${n2c(C.profile.shares.mar26Cr)} cr in FY26`, 'Dilution ~0.6% a year; ESOP cost ₹1.1 cr in FY26.'],
      ['Leadership', 'Rohan Verma: CEO to 31-Mar-2025; non-executive director and MD of the government subsidiary in FY26; Joint Managing Director from 1-Jul-2026', 'No direct effect on the numbers; see governance.'],
    ], source: 'AR FY26; company presentations; IPO press reports (Dec-2021)' } },
  ],
};
function n2c(v) { return (Math.round(v * 1000) / 1000).toFixed(3); }

module.exports = { business, history };
