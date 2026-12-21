// Lodha Developers report, part B-2: the story in charts, what the company does, history.
const X = require('./LODHA.ctx');
const { C, D, SG, A, F, V, SC, AS, n0, n1, n2, price, sh, b, NAV, part, HPB, sPb, byFy, MULT, PB5, pbNowFwd, medTp, bvSep28 } = X;
const H = C.history6y, f26 = C.fy26, q1 = C.q1fy27, G = C.guidance, S = C.snapshot, cr = v => v * 100, R = f26.revSplit, sup = q1.supply, mk = q1.byMarketPreSalesBn;
const seg = k => AS.segments.find(s => s.key === k), run = s => s.growth.reduce((a, g) => [...a, a[a.length - 1] * (1 + g / 100)], [s.base]).map(Math.round);
const landRev = [Math.round(R.landAndDevRights[1]), ...run(seg('land'))], ps = v => v / sh;
const wf = [part(NAV, 'book'), part(NAV, 'sold') + part(NAV, 'launched'), part(NAV, 'pipeline'), part(NAV, 'dcSell') + part(NAV, 'dcBal'), part(NAV, 'palava')].map(ps); wf.push(NAV.navPs);
const r2 = v => Math.round(v * 100) / 100;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Homes sold have more than tripled in five years', unit: 'Pre-sales (₹ crore)', x: [...H.years, 'FY27 guidance'], series: [{ name: 'Pre-sales', values: [...H.preSalesBn.map(cr), cr(G.fy27PreSalesBn)], fmt: 'num' }], labels: 'all', source: 'Annual report FY26; FY27 is management guidance (Q4FY26 presentation)' },
      { type: 'column', title: 'And the debt that nearly sank the company is mostly gone', unit: 'Net debt (₹ crore)', x: [...H.years, 'Jun-26'], series: [{ name: 'Net debt', values: [...H.netDebtBn.map(cr), cr(q1.netDebtBn)], fmt: 'num' }], labels: 'all', source: 'Annual report FY26; Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit has followed, and we expect it to keep rising', unit: 'Net profit (₹ crore)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'Net profit', values: [...A.pat.slice(-4), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates from FY27E' },
      { type: 'column', title: 'Land sales are the new swing factor in profit', unit: 'Revenue from land and development rights (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Land sales', values: landRev, fmt: 'num' }], labels: 'all', source: 'Annual report FY26 (revenue note); GAM estimates. Management expects ₹2,000-3,000 cr a year' },
    ] },
    { pair: [
      { type: 'line', title: `The market has paid a median ${n2(HPB.med)} times next year's book; it pays ${n2(pbNowFwd)} times now`, unit: 'Share price ÷ next fiscal year\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }], source: 'Screener.in prices and book values; GAM estimates for FY27E-FY28E book. Since 1-Aug-2021' },
      { type: 'column', title: 'The multiple has been through a full cycle', unit: 'Median forward P/B in each fiscal year (x)', x: byFy.map(r => r[0] === 'FY27' ? 'FY27 to date' : r[0]), series: [{ name: 'Median forward P/B', values: byFy.map(r => r2(r[1])), fmt: 'x' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our NAV cross-check: ₹${n0(NAV.navPs)} a share, of which book is ₹${n0(wf[0])}`, unit: '₹ per share (base case)', x: ['Book equity', 'Sold and launched homes', 'Pipeline', 'Data-centre land', 'Other Palava land', 'NAV'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research: profit not yet booked, after tax, discounted at 12%. See Valuation' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM bear', 'GAM NAV (no premium)', 'Share price', 'GAM base', 'Street median', 'GAM bull'], series: [{ name: '₹/share', values: [SC.bear.tp, Math.round(NAV.navPs), price, V.tp, medTp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; street median of three targets dated 27-28 July 2026' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One of India\'s largest home builders, with most of its business in and around Mumbai',
  blocks: [
    { p: `Lodha Developers builds and sells homes. It was called Macrotech Developers until June 2025. In FY26 it sold homes and land worth ₹${n0(cr(H.preSalesBn[5]))} cr (the industry calls this "pre-sales"), handed over ${n0(f26.handoverUnits)} homes and reported revenue of ₹${n0(f26.revenue)} cr. It works from about ${S.operatingLocations} locations in the Mumbai Metropolitan Region (MMR), Pune and Bengaluru, and plans its first launch near Delhi (NCR) in FY27. It builds its own projects: management says it is the only large developer that acts as its own general contractor.` },
    { p: `Mumbai dominates. In Q1FY27, ₹${n0(cr(mk.MMR))} cr of the ₹${n0(cr(q1.preSalesBn))} cr of pre-sales came from MMR, ₹${n0(cr(mk.Pune))} cr from Pune and ₹${n0(cr(mk.Bengaluru))} cr from Bengaluru. Bengaluru, entered in FY23, was about ₹2,400 cr or 12% of FY26 pre-sales. Lodha's share of home sales by value in India's six largest cities is about ${S.marketSharePct}%, which shows how fragmented the industry is.` },
    { h: 'Three businesses, as management describes them' },
    { exhibit: { type: 'table', title: 'What Lodha owns', head: ['Business', 'What it is', 'Size', 'Where it shows in the accounts'], wide: [1, 3], rows: [
      ['**Homes ("DevCo")**', 'Builds and sells apartments, from mid-income to luxury, plus some offices and shops for sale', `Pre-sales ₹${n0(cr(H.preSalesBn[5]))} cr in FY26; projects with about ₹${n0(cr(S.unsoldGdvBn))} cr of unsold sales value`, `Property-development revenue of ₹${n0(R.propertyDevelopment[0])} cr (87% of FY26 revenue)`],
      ['**Land ("LandCo")**', `About ${n0(S.landAcresPalavaUpperThane)} acres at Palava and Upper Thane, north-east of Mumbai. Includes a ${S.dcParkAcres}-acre data-centre park`, `${S.dcAcresSold} acres of the park sold so far; ${S.dcAcresToSell} more to be sold over 3-4 years`, `Land and development-rights revenue of ₹${n0(R.landAndDevRights[0])} cr (9%)`],
      ['**Rental ("RentCo")**', 'Warehouses, shops and offices kept for rent; plans to build data-centre shells for lease', `Rent ₹${n0(cr(f26.mgmtCashFlowBn.rentCoIncome))} cr in FY26; target ₹${n0(cr(q1.rentCo.fy32RentalTargetBn))} cr by FY32. ₹${n0(cr(q1.rentCo.investedBn))} cr invested so far`, `Lease rentals of ₹${n0(R.leaseRentals[0])} cr; part of the business sits in joint ventures`],
    ], source: 'Q1FY27 investor presentation (pp.5, 31); annual report FY26 (revenue note)' } },
    { h: 'How the money is made' },
    { p: 'A buyer books a home, usually in a building not yet finished, and pays in stages as it is built. Lodha collects that cash, spends part of it on construction, and books revenue and profit later. On our reading of the numbers, revenue trails pre-sales by two to three years. So three figures describe one home: the pre-sale (when the buyer signs), collections (when cash arrives) and revenue (when the accounts recognise it). Pre-sales tell you where profit is heading; revenue tells you where it was.' },
    { exhibit: { type: 'table', title: 'What is already in the pipeline at 30 June 2026 (₹ crore)', head: ['Item', 'Amount', 'What it means'], wide: [2], rows: [
      ['Still to collect on homes already sold', n0(cr(sup.residualCollectionsSoldBn)), 'Cash owed by buyers as construction proceeds'],
      ['Finished homes not yet sold', n0(cr(sup.completedUnsoldBn)), 'Ready stock'],
      ['Unsold homes in projects under construction', n0(cr(sup.ongoingUnsoldBn)), 'Launched, being built'],
      ['Sales value not yet booked as revenue (31-Mar-2026)', n0(D.navInputs.rpoMar26), 'Homes sold whose revenue is still to come: more than one year of revenue'],
      { hl: true, cells: ['**Unsold sales value of all projects, launched or not**', `**about ${n0(cr(S.unsoldGdvBn))}**`, 'About ten times FY26 pre-sales. Excludes the land held in LandCo'] },
    ], source: 'Q1FY27 investor presentation (p.17); annual report FY26 (remaining performance obligations)' } },
    { p: `**Why this matters for valuation.** The accounts carry land and half-built homes at cost: ₹${n0(cr(q1.balance.inventoriesBn))} cr of inventories. They do not show what those homes will sell for, and land bought years ago sits at the old price. Book value therefore understates what the company owns, and the stock has always traded at several times book. Brokers handle this by estimating a net asset value (NAV). We explain in Valuation why we use the stock's own price-to-book history instead and keep NAV as a check.` },
    { callout: `**So what:** this is a large, well-run home builder with projects in hand worth about ten times its FY26 sales, and an unusual extra: land near Mumbai that data-centre operators want. The homes business sets the floor for profit; the land decides how much there is on top.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From 3.5 times geared at listing to AA-rated in five years',
  blocks: [
    { p: `Lodha listed on 19 April 2021 as Macrotech Developers. It then owed ₹${n0(cr(H.netDebtBn[0]))} cr net, ${H.netDebtToEquity[0]} times its equity, and earned almost nothing after interest. The five years since have followed one plan: sell more homes each year, take on new projects with little cash up front, often through joint development (where the landowner is paid from sales), and use the cash to pay down debt.` },
    { exhibit: { type: 'table', title: 'Six years in numbers (₹ crore)', head: ['', ...H.years], rows: [
      ['Pre-sales', ...H.preSalesBn.map(v => n0(cr(v)))], ['Collections', ...H.collectionsBn.map(v => n0(cr(v)))], ['Net debt', ...H.netDebtBn.map(v => n0(cr(v)))], ['Net debt ÷ equity (x)', ...H.netDebtToEquity.map(n2)],
      ['Adjusted EBITDA margin (company measure)', ...H.adjEbitdaMarginPct.map(v => `${n1(v)}%`)], ['New projects signed (sales value)', ...H.businessDevGdvBn.map(v => (v == null ? 'n.a.' : n0(cr(v))))],
      { hl: true, cells: ['**Net profit as reported**', ...A.pat.slice(-6).map(v => `**${n0(v)}**`)] },
    ], source: 'Annual report FY26 (six-year charts); Q1FY27 presentation; Emkay Global (28-Jul-2026) for older years; Screener.in for net profit' } },
    { bullets: [
      '**April 2021:** listed on NSE and BSE. We have not re-checked the issue price and size from the prospectus and give no figures for them.',
      '**FY22-FY24:** net debt cut from ₹16,080 cr to ₹3,010 cr. Rating agencies have upgraded the company seven times since 2021; it is now rated AA (Stable).',
      '**FY23:** entered Bengaluru as a pilot. Three years later it is 12% of pre-sales. The same "pilot, then scale" approach is planned for NCR in FY27.',
      '**June 2025:** name changed from Macrotech Developers to Lodha Developers.',
      '**August 2025:** Rajendra Lodha, a whole-time director and promoter, resigned at the company\'s request after it found him "guilty of misconduct under the Company\'s Ethics Policy" (annual report wording). See Management and governance.',
      `**FY26:** signed ${f26.businessDev.projects} new projects with ₹${n0(cr(f26.businessDev.gdvBn))} cr of sales value, ${f26.businessDev.vsGuidance} its own guidance. Net debt rose for the second year, to ₹${n0(cr(H.netDebtBn[5]))} cr.`,
      `**June 2026:** sold data-centre land to Digital Edge India at about ₹${n0(q1.landSales.dcPricePerAcreMn / 10)} cr an acre, double the price of the previous deal a year earlier.`,
    ] },
    { callout: '**What the record shows:** management said in 2021 it would cut debt and grow sales together, and did both. That earns its current guidance (20% profit growth a year to FY31) a hearing. It does not make the guidance a forecast: part of the growth in FY27 rests on land sold at prices that doubled in a year.' },
  ],
};
module.exports = { narrative, business, history };
