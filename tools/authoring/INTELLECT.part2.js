// INTELLECT report, part 2: what Intellect does, why the stock halved from its Jun-2025 high (the centre of the report), and
// the industry and peers. Revenue mix, deals, AI/Purple Fabric and margins are in part2b (re-exported).
const X = require('./INTELLECT.ctx');
const { n0, n1, pc1, D, C, Q1, FY26, FY25, PG, P, PEERS, shortName, price, GEO, ST_ } = X;
const raw = s => JSON.parse(X.fs.readFileSync(X.path.join(X.ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = raw('INTELLECT'), PX0 = S.charts.price.Price.filter(([d]) => d <= X.ASOF), PX = PX0.at(-1)[0] < X.ASOF ? [...PX0, [X.ASOF, X.price]] : PX0, pxAt = d => PX.filter(x => x[0] <= d).at(-1)[1];
const Q = S.tables.quarters, qEps = Q.rows['EPS in Rs'], ttm = last => { const i = Q.periods.indexOf(last); return qEps.slice(i - 3, i + 1).reduce((s, v) => s + v, 0); };
const D0 = '2025-06-13', P0 = pxAt(D0), E0 = ttm('Mar 2025'), E1 = ttm('Jun 2026') + FY26.exceptionalPostTax / X.SH26, PE0 = P0 / E0, PE1 = price / E1;
const fall = (price / P0 - 1) * 100, shareMult = Math.log(PE1 / PE0) / Math.log(price / P0) * 100;
const ev = D.stockEvents, geoY = GEO.years.length - 1, GK = ['Americas', 'Europe', 'Middle East and Africa', 'India and South Asia', 'Asia Pacific'];

const business = {
  id: 'business', nav: 'What Intellect does', kicker: 'Business', title: `What Intellect does: owns and sells banking and insurance software (₹${n0(FY26.revenueCo)} cr revenue in FY26), half of it from licences, subscriptions and maintenance, half from installing it`,
  blocks: [
    { p: `${C.profile.origin}. ${C.profile.what} The products, in the order they were built: **iGTB** (transaction banking for large corporate-facing banks: cash management, trade finance, liquidity), **iGCB** (core banking, lending and digital banking for retail banks and, since Mar-2025, about 150 Canadian credit unions taken over from Central 1), **wealth, capital markets and insurance** (incl. the Intellect SEEC insurance suite), all rebuilt on **eMACH.ai**, a modular cloud stack (${C.profile.platforms[0].what.split('powered by ')[1].split(' (')[0]}). The newest bet is **Purple Fabric**, an enterprise AI platform that banks and insurers use to build AI agents on their own data. Customers pay in four ways: a one-time **licence** (recognised when delivered, so lumpy), a **platform** fee (subscription or per-transaction, SaaS), annual **maintenance (AMC)**, and **implementation** (mostly fixed-price projects to install the product). In FY26 licence was ₹${ST_.fy26.license} cr, platform ₹${ST_.fy26.platform} cr, AMC ₹${ST_.fy26.amc} cr and implementation ₹${n0(ST_.fy26.revenue - ST_.fy26.license - ST_.fy26.platform - ST_.fy26.amc)} cr. No customer was over 10% of FY26 revenue; 80-85% of business comes from existing customers (Q1FY27 call).` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by stream (₹ crore)', unit: '₹ crore', x: ['Implementation', 'Platform (SaaS, transaction)', 'AMC (maintenance)', 'Licence'], series: [{ name: 'FY26', values: [Math.round(ST_.fy26.revenue - ST_.fy26.license - ST_.fy26.platform - ST_.fy26.amc), ST_.fy26.platform, ST_.fy26.amc, ST_.fy26.license], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; implementation = revenue less licence-linked' },
      { type: 'hbar', title: 'FY26 revenue by region (₹ crore)', unit: '₹ crore', x: GK, series: [{ name: 'FY26', values: GK.map(k => GEO[k][geoY]), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Intellect in numbers (company basis)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations (₹ cr)', n0(FY25.revenueCo), n0(FY26.revenueCo), n1(Q1.revenue)],
      ['Licence-linked revenue (licence + platform + AMC, ₹ cr)', n0(ST_.fy25.license + ST_.fy25.platform + ST_.fy25.amc), n0(ST_.fy26.license + ST_.fy26.platform + ST_.fy26.amc), n0(Q1.licenseLinked)],
      ['EBITDA, company definition incl. other income (₹ cr)', n0(FY25.ebitdaCo), n0(FY26.ebitdaCo), n1(Q1.ebitdaCo)],
      ['Net profit to shareholders (₹ cr)', n1(FY25.patAttrib), n1(FY26.patAttrib), n1(Q1.patAttrib)],
      ['Cash, deposits and investments (₹ cr)', n0(FY25.cashCo), n0(FY26.cashCo), n0(Q1.cashCo)],
      ['DSO (company, excl. amounts not yet due; days)', FY25.dso, FY26.dso, Q1.dso],
      ['Sales pipeline (₹ cr)', '—', n0(FY26.pipeline), n0(Q1.pipeline)],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26' } },
  ],
};

const history = {
  id: 'history', nav: 'Why the stock fell', kicker: 'The fall', title: `Why the stock fell ${n0(Math.abs(fall))}% from its Jun-2025 high: not earnings (they rose), but the price paid for them`,
  blocks: [
    { p: `Intellect's weekly close peaked at ₹${n0(P0)} on 13-Jun-2025 and was ₹${n1(price)} on 30-Sep-2026 (${pc1(fall)}). **(1) It was priced for a breakout.** In May-2025 a licence-heavy Q4FY25 (28% margin) sent the stock up 27% in a week, to ~${n0(PE0)}x trailing earnings. **(2) The margin did not stay.** Q1FY26 and Q2FY26 came back to 20%; revenue grew 16% and 36% YoY with Central 1, but profit much less. **(3) Q3FY26 (6-Feb-2026) broke the story:** margin 14% after ₹10-15 cr a quarter of extra spending on Purple Fabric, sales and delivery capacity, PAT ₹28 cr after the Labour Codes charge, and it landed in the same week as a global sell-off in software shares on fears that AI tools would replace software vendors. The stock fell from ₹885 to ₹679 in two weeks and to ₹630 by late March. **(4) FY26 results (8-May) gave a one-week bounce** to ₹807. **(5) Q1FY27 (31-Jul)** showed revenue +21% but PAT +8% as costs rose again; Choice cut its multiple, foreign investors had trimmed their stake from 26.6% (Dec-25) to 23.5% (Jun-26), and the stock drifted to ₹${n0(price)} with no further company news.` },
    { exhibit: { type: 'line', title: `Share price: ₹${n0(P0)} (Jun-2025 high) → ₹${n0(price)} (30-Sep-2026)`, unit: '₹ per share, weekly close', x: PX.filter(([d]) => d >= '2024-01-01').map(x => x[0]), series: [{ name: 'Intellect', values: PX.filter(([d]) => d >= '2024-01-01').map(x => x[1]), fmt: 'num', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly prices; NSE close 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'The path, dated', head: ['Date', 'Price (₹)', 'What happened', 'Source'], wide: [2], rows: ev.map(e => [X.shortDate(e.date), n0(e.px), e.event, e.src]), source: 'Company filings and calls; broker notes; Screener.in weekly closes' } },
    { exhibit: { type: 'table', title: 'Earnings or multiple? Decomposing the fall from 13-Jun-2025 to 30-Sep-2026', head: ['', '13-Jun-2025', '30-Sep-2026', 'Change'], rows: [
      ['Share price (₹)', n0(P0), n1(price), pc1(fall)],
      ['Trailing four-quarter EPS (₹; latest before exceptional)', `${n1(E0)} (Q1-Q4FY25)`, `${n1(E1)} (Q2FY26-Q1FY27)`, pc1((E1 / E0 - 1) * 100)],
      ['Trailing P/E (x)', n1(PE0), n1(PE1), pc1((PE1 / PE0 - 1) * 100)],
      { hl: true, cells: ['**Share of the fall (log terms)**', '', '', `**multiple ${n0(shareMult)}%, earnings ${n0(100 - shareMult)}%**`] },
    ], source: 'Screener.in quarterly EPS and weekly prices; Q3FY26 Labour Codes charge added back; GAM Research' } },
    { callout: `**Our read:** all of the fall is the multiple; trailing earnings per share actually rose ${n0((E1 / E0 - 1) * 100)}%. In mid-2025 investors paid ~${n0(PE0)}x for a promised step-up in margins and profit (management's "₹1,000 cr PBT" aim). Two investment-heavy quarters and an AI scare later, they pay ~${n0(PE1)}x for profit that is still growing slowly. That is a fair correction of an over-optimistic price, not a sign the business broke. What would re-rate it is profit, not more revenue.` },
  ],
};

const peerRow = s => { const p = P[s], g = PG[s]; return [shortName(s), n0(p.mcapCr), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n1(p.pe), n1(p.evEbitda), `${p.roe}%`]; };
const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: banks are replacing old core systems in pieces, and AI is the new budget line; Intellect is a small player against giants',
  blocks: [
    { p: 'Banks run on core systems that are often 20-40 years old. Replacing them in one go is risky, so most now modernise in pieces: a new payments or lending module first, then the next. This suits vendors with modular, cloud-ready products, which is what eMACH.ai is built for, and it shows in Intellect\'s pipeline (₹13,012 cr at Jun-2026, +15% YoY) and its 101 "destiny deals" (each over ₹20 cr) under pursuit. The competition is large: Oracle\'s own Flexcube (sold by Oracle Financial Services), Temenos, Infosys Finacle, TCS BaNCS and Nucleus in lending, plus cloud-native start-ups. Deals take 12-24 months to close and longer to implement, and banks delay them when markets are uncertain. The newer budget line is AI: banks want agents that read documents, check compliance and answer customers. Purple Fabric is Intellect\'s bid for that budget, but it competes with the hyperscalers and every large IT firm.' },
    { exhibit: { type: 'table', title: `Listed peers at the ${X.ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1FY27 OPM', 'P/E (trailing)', 'EV/EBITDA', 'ROE'], rows: PEERS.map(s => (s === 'INTELLECT' ? { hl: true, cells: peerRow(s).map(c => `**${c}**`) } : peerRow(s))), source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Screener.in quarterly and annual results (OPM on Screener basis). Oracle Financial Services\' Q1FY27 growth includes a large one-off licence. Revenue growth in rupees.' } },
    { callout: `**Where Intellect stands:** it grows faster than Oracle Financial Services (OFSS) and Newgen but earns far less: OFSS, which sells Flexcube to many of the same banks, makes a ${P.OFSS.ebitdaMargin}% EBITDA margin and a ${P.OFSS.roe}% ROE against Intellect's ${P.INTELLECT.ebitdaMargin}% and ${P.INTELLECT.roe}%. Intellect is still spending to build and sell new products; OFSS mostly maintains a mature one. At ${n1(P.INTELLECT.pe)}x trailing earnings Intellect trades at a discount to OFSS (${n1(P.OFSS.pe)}x) and a premium to Newgen (${n1(P.NEWGEN.pe)}x).` },
  ],
};

module.exports = { business, history, industry, ...require('./INTELLECT.part2b') };
