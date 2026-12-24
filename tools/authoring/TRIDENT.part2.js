// Trident report, part 2: what the company does, history and corporate actions, the industry and tariffs, and the
// tailwind test. Facts from company.json / deep.json / segments.json (sources dated on or before 30-Sep-2026).
const X = require('./TRIDENT.ctx');
const { C, D, SG, M, n0, n1, F, bld } = X;
const B = C.business, T = C.tariffs, FY = C.fy26, MX = B.mixCare;
const a = fy => SG.annual.find(r => r.fy === fy), A26 = a('FY26'), A25 = a('FY25');
const SRC_CO = 'Annual Report FY26; Q4FY26 and Q1FY27 presentations; CARE Ratings (7-Sep-2026); Crisil Ratings (25-Aug-2026)';
const pctOf = (v, t) => n1(v / t * 100) + '%';
const seg = (name, rev, ebit, rev25, ebit25) => [name, n0(rev), (rev / rev25 - 1 >= 0 ? '+' : '−') + n0(Math.abs(rev / rev25 - 1) * 100) + '%', n0(ebit), pctOf(ebit, rev), n0(ebit25), pctOf(ebit25, rev25)];
const closeOn = d => M.price.series.filter(r => r[0] <= d).slice(-1)[0][1];

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'A cotton-to-towel factory with a paper mill attached: 54% of sales are exported, 38% go to the US, and half the towel and sheet capacity is idle',
  blocks: [
    { p: `Trident buys cotton, spins it into yarn, and weaves and finishes terry towels and bed sheets at Barnala in Punjab and Budhni in Madhya Pradesh. About half the yarn it spins goes into its own towels and sheets; the rest is sold. It also makes writing and printing paper from wheat straw at Barnala, with sulphuric acid as a small chemical line. ${B.capacityAR} ${B.power}` },
    { p: `Three facts set the risk. First, exports were ${B.exports.fy26}% of sales in FY26 and the US alone about ${B.exports.usShareOfSalesFy26}% (CARE); Crisil puts the US at 65-70% of home-textile revenue. Second, the buyers are few and large: ${B.customers} Third, the plants are far from full: ${B.utilisation.note}` },
    { exhibit: { type: 'table', title: 'The four reported segments (₹ crore; segment revenue includes yarn sold to the company\'s own units)', head: ['Segment', 'FY26 revenue', 'Change', 'FY26 EBIT', 'EBIT margin', 'FY25 EBIT', 'FY25 margin'], rows: [
      seg('Yarn', A26.yarnRev, A26.yarnEbit, A25.yarnRev, A25.yarnEbit),
      seg('Towels (bath linen)', A26.towelRev, A26.towelEbit, A25.towelRev, A25.towelEbit),
      seg('Bed sheets (bed linen)', A26.bedRev, A26.bedEbit, A25.bedRev, A25.bedEbit),
      seg('Paper and chemicals', A26.paperRev, A26.paperEbit, A25.paperRev, A25.paperEbit),
      ['Less: inter-segment sales (yarn to own units)', '−' + n0(A26.inter), '', '', '', '', ''],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY.revenue)}**`, `**−${n1((1 - FY.revenue / FY.fy25.revenue) * 100)}%**`, `**${n0(A26.yarnEbit + A26.towelEbit + A26.bedEbit + A26.paperEbit)}**`, pctOf(A26.yarnEbit + A26.towelEbit + A26.bedEbit + A26.paperEbit, FY.revenue), `**${n0(A25.yarnEbit + A25.towelEbit + A25.bedEbit + A25.paperEbit)}**`, pctOf(A25.yarnEbit + A25.towelEbit + A25.bedEbit + A25.paperEbit, FY.fy25.revenue)] },
    ], source: 'Annual Report FY26, segment note 39 (converted from ₹ million). Segment EBIT is before unallocated costs, finance cost and tax. The FY25 yarn EBIT is read from a table printed sideways and may be off by about ₹1 cr. The total margin is on revenue from operations.' } },
    { exhibit: { type: 'table', title: 'Share of revenue by product (%)', head: ['Product', ...MX.years], rows: MX.rows.map(r => [r[0], ...r.slice(1).map(v => v + '%')]), source: 'CARE Ratings press release, 7-Sep-2026 (shares of external revenue; rows may not add to 100 because of rounding)' } },
    { p: `**How the money is made.** ${B.rawMaterial} ${B.incentives} ${B.hedging}` },
    { callout: `**So what:** this is a commodity processor with a retail customer list. Profit depends on the spread between cotton and yarn, on how full the towel and sheet plants run, on the US duty and on export incentives worth 8-9% of export revenue. Paper is the steadier business but only 15% of sales. In FY26 bed-sheet revenue fell ${n0((1 - A26.bedRev / A25.bedRev) * 100)}% and its EBIT halved; towels and yarn made up the difference, so group EBITDA fell only 3%.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: profit peaked in FY22 and has been flat for four years; the corporate action that matters is the ₹250 cr related-party investment of 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY21-FY22', 'Pandemic demand for home textiles and a wide cotton-yarn spread', `Revenue ₹${n0(a('FY21').sales)} cr → ₹${n0(a('FY22').sales)} cr; EBITDA ₹${n0(a('FY22').screenerEbitda)} cr (${a('FY22').screenerMargin}%); net profit ₹${n0(a('FY22').pat)} cr. Still the record`],
      ['Mar-2021 to Mar-2024', 'Shareholder count rose from 5.46 lakh to 21.18 lakh (Screener); the share price reached ₹64.80 on 14-Jan-2022', 'The valuation multiples of 2021-2024 were set in this period; see the valuation chapter'],
      ['FY23', 'Cotton prices hit records; US retailers cut stock', `EBITDA ₹${n0(a('FY23').screenerEbitda)} cr (${a('FY23').screenerMargin}%), 62% of the FY22 peak`],
      ['14-Sep-2023', 'Sold its entire 63.95% of Trident Global Corp (TGCL) for ₹36.55 cr', 'TGCL left the consolidated accounts'],
      ['FY23-FY24', 'Capex of ₹779 cr and ₹647 cr on capacity in yarn and home textiles', 'Net debt (Screener basis) rose to ₹1,546 cr at Mar-2024, then fell to ₹954 cr at Mar-2025'],
      ['28-Aug-2025', 'US duty on Indian goods raised to 50%', `Q3FY26 EBITDA ₹${n0(SG.quarterly.find(q => q.q === 'Q3FY26').screenerEbitda)} cr, margin 8.6%, the lowest of the period`],
      ['9-Sep-2025', 'Bought 30.42% of TGCL, a related party, for ₹250 cr through a fresh issue at ₹112 a share', '₹250 cr of cash out; TGCL is now an associate (share of profit ₹7.9 cr in FY26)'],
      ['Oct-2025', 'Founder Rajinder Gupta, Chairman Emeritus, elected to the Rajya Sabha', 'None on the accounts'],
      ['Feb-2026', 'US duty back to 10%', `Q4FY26 margin 13.9%; Q1FY27 ${SG.quarterly.slice(-1)[0].screenerMargin}%`],
      ['19-May-2026', 'FY26 results; interim dividend of ₹0.50 a share for FY27 declared; board approves up to ₹500 cr of non-convertible debentures; the CFO resigns (last day 29-May-2026)', `Dividend ₹${n0(FY.dividend.amount)} cr a year at this rate against FY26 profit of ₹${n0(FY.pat)} cr`],
      ['15-Jul and 24-Jul-2026', 'India-UK free trade agreement in force; US Section 301 duty of 10% on India', 'UK duty on Indian textiles removed; the US 10% now has no expiry date'],
      ['21-Jul and 31-Jul-2026', 'Q1FY27 results; a new wholly owned marketing subsidiary approved; AGM approves an employee stock option plan of 25.48 cr options (5% of capital)', 'Possible dilution of up to 5% over time; not in our share count'],
    ], source: `${SRC_CO}; Screener.in for prices, shareholder counts and annual figures; press summaries of exchange filings for the AGM (ScanX, 31-Jul-2026); The Tribune (17-Oct-2025).` } },
    { callout: `**What the history says about the numbers:** EBITDA has been between ₹${n0(a('FY26').screenerEbitda)} cr and ₹${n0(a('FY23').screenerEbitda)} cr in every year since FY22, at 57-62% of that peak. Revenue in FY26 (₹${n0(FY.revenue)} cr) was below FY22 (₹${n0(a('FY22').sales)} cr). The share price went from ₹${n1(closeOn('2022-01-14'))} in January 2022 to ₹${n1(X.price)}. Four flat years on a falling price is what our multiple has to be read against.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry and tariffs', kicker: 'Industry', title: 'The industry: India supplies 45% of America\'s cotton towels and 60% of its cotton sheets, so US trade policy and cotton set the cycle',
  blocks: [
    { p: `${D.industry.points[0].t} Within India the large exporters are Welspun Living, Trident, Indo Count and Himatsingka Seide. Buyers are a handful of large retailers and they set prices; makers compete on cost, reliability and scale. ${D.industry.points[2].t}` },
    { exhibit: { type: 'table', title: 'US duties on Indian goods: what happened, and where things stood on 30-Sep-2026', head: ['Period', 'Extra US duty on Indian goods', 'Source'], wide: [1], rows: [
      ['March to August 2025', '10%, then 25%', 'Welspun Living Q4FY26 call (15-May-2026)'],
      ['28-Aug-2025 to Feb-2026', '50%', 'Welspun Living Q4FY26 call'],
      ['Feb-2026 to 24-Jul-2026', '10%', 'Welspun Living Q4FY26 call; CARE'],
      { hl: true, cells: ['**From 24-Jul-2026 (standing on 30-Sep-2026)**', '**10% under Section 301; most other economies 12.5%**', 'Business Today (24-Jul-2026); CARE (7-Sep-2026)'] },
    ], source: 'As cited. Trident holds no earnings calls, so the timeline is taken from a peer\'s call, the press and CARE. Nothing after 30-Sep-2026 is used.' } },
    { p: `${T.uk} ${T.rosctl} ${D.industry.points[3].t} ${D.industry.points[4].t}` },
    { exhibit: { type: 'table', title: 'What drives Trident\'s margin', head: ['Driver', 'Where it stood on 30-Sep-2026', 'Direction for margins'], wide: [1], rows: [
      ['US duty on India vs rivals', '10% for India; most others 12.5%', 'Better than the 50% of late 2025; worse than nil before March 2025'],
      ['Cotton-yarn spread', 'Improved in Q1FY27; Crisil notes a "large inventory benefit in the yarn segment" in the quarter', 'Positive in Q1; an inventory gain does not repeat'],
      ['Utilisation', 'Bath linen 63%, bed linen 47% in FY26 (CARE); not disclosed for Q1FY27', 'The largest source of upside if orders return'],
      ['Export incentives', '8-9% of export revenue; RoSCTL extended only to 31-Dec-2026', 'A risk each time the scheme comes up for renewal'],
      ['Paper realisations', 'Paper EBIT margin 25.8% in FY25, 20.0% in FY26, 17.6% in Q1FY27', 'Negative: three steps down'],
      ['New markets', 'UK duty-free from 15-Jul-2026; EU agreement expected by CARE to help', 'Positive from FY28; orders take a product cycle'],
    ], source: SRC_CO } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the tariff relief is real, but Q1FY27 towel and sheet revenue did not grow; the profit came from yarn',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the tailwind reach Trident?', head: ['Tailwind', 'Does it reach the company?', 'Our read'], wide: [1], rows: [
      ['US duty cut from 50% to 10%', 'Partly. Q1FY27 towel revenue +1% and bed-sheet revenue −2% YoY; towel EBIT margin 5.3%', 'Welspun Living\'s home-textile sales rose 24-31% in the same quarter. The recovery had not reached Trident\'s order book by June'],
      ['"China plus one" sourcing', 'Already in the base: India has 45-60% of US imports in these products', 'More share has to come from Pakistan, at similar duty'],
      ['India-UK FTA', 'In force from 15-Jul-2026; the company does not disclose UK sales', 'Real but unquantified; an FY28 item'],
      ['Spare capacity', 'Yes: bed linen 47% and bath linen 63% utilised; no major capex planned (CARE)', 'Growth needs orders, not money. This is the real lever and the one we assume'],
      ['Cotton-yarn spread', 'Yes: yarn EBIT margin 15.3% in Q1FY27 against 6.1% in FY26', 'Partly an inventory gain (Crisil); we do not carry it forward'],
      ['Domestic brands through TGCL', 'Indirect: a 30.42% associate with ₹603 cr of income and ₹36 cr of profit in FY26', 'Small against a ₹250 cr outlay; see governance'],
    ], source: `${SRC_CO}; Welspun Living Q1FY27 presentation (13-Aug-2026) for its growth rates` } },
    { callout: `**Verdict:** the tailwinds exist and the company has the idle capacity to use them, but the June quarter shows them arriving in yarn prices, not in towel and sheet orders. We forecast revenue of ₹${n0(F.sales[0])} cr in FY27E (+${n1(F.salesGrowth[0])}%) and ₹${n0(F.sales[2])} cr by FY29E, with towels growing 8-9% a year and bed sheets 10-15% from a depressed base, and a margin of ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')}: above FY24-26, far below FY22's 21.7%.` },
  ],
};

module.exports = { business, history, industry, tailwind };
