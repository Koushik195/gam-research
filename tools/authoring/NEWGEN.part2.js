// NEWGEN report, part 2: what Newgen does, why the stock fell 72% from its Jan-2025 high (the centre of the report), and the
// industry and peers. Revenue streams, geography, the AI question and margins are in part2b (re-exported).
const X = require('./NEWGEN.ctx');
const { n0, n1, pc1, D, C, Q1, FY26, FY25, PG, P, PEERS, shortName, price, GEO, PROF, HIST, yr, trailPe, mcap } = X;
const raw = s => JSON.parse(X.fs.readFileSync(X.path.join(X.ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = raw('NEWGEN'), PX0 = S.charts.price.Price.filter(([d]) => d <= X.ASOF), PX = PX0.at(-1)[0] < X.ASOF ? [...PX0, [X.ASOF, X.price]] : PX0, pxAt = d => PX.filter(x => x[0] <= d).at(-1)[1];
const PEC = S.charts.pe['Price to Earning'].filter(([d]) => d <= X.ASOF), peAt = d => PEC.filter(x => x[0] <= d).at(-1)[1];
// Peak to as-of on one basis: Screener's trailing P/E (EPS before exceptional items) at both dates
const D0 = '2025-01-03', P0 = pxAt(D0), PE0 = peAt(D0), E0 = P0 / PE0, PE1 = trailPe, E1 = price / PE1;
const fall = (price / P0 - 1) * 100, shareMult = Math.log(PE1 / PE0) / Math.log(price / P0) * 100;
const ev = D.stockEvents, A26 = yr('FY26'), A25 = yr('FY25');
const GK = ['EMEA', 'India', 'USA', 'APAC'];

const business = {
  id: 'business', nav: 'What Newgen does', kicker: 'Business', title: `What Newgen does: sells its own software for document-heavy, approval-heavy work to banks, insurers and governments (₹${n0(FY26.revenueCr)} cr revenue in FY26), and earns 62% of it from recurring fees`,
  blocks: [
    { p: `Newgen was founded in New Delhi in ${PROF.founded} and listed in early 2018. It writes and owns a software platform, **NewgenONE**, with three parts: content management (storing, classifying and retrieving documents; the OmniDocs product), process automation (routing work through approvals; a low-code tool, meaning business processes are configured from ready blocks instead of being hand-coded) and customer communication (generating statements, letters and notices). On top of the platform it sells ready applications: loan origination, account opening, trade finance, insurance policy administration, government records and tender management. A bank uses it to take a loan application from the customer's documents through credit approval to the sanction letter. Banking and financial services gave ${A26.bankingPct}% of FY26 revenue, insurance and healthcare ${A26.insurancePct}%, government ${A26.govtPct}%. About ${PROF.activeCustomers} customers are active in ${PROF.countries} countries; none is more than 10% of revenue (AR FY26). The company has about ${n0(PROF.headcountQ1)} employees; 3,793 permanent employees were on the Indian parent's rolls at Mar-2026 (AR FY26).` },
    { p: `**How it is paid.** There are five revenue lines, and the mix between them is the whole story of the last two years. (1) **Products:** a one-time licence fee when a customer installs the software on its own servers (₹${n0(A26.productsCr)} cr in FY26). (2) **Implementation:** fixed-price project fees for installing and configuring it (₹${n0(A26.implCr)} cr with scanning services). (3) **ATS/AMC:** an annual fee, a percentage of the licence, for updates and technical support for as long as the software is used (₹${n0(A26.atsCr)} cr). (4) **Support:** fees for Newgen's people who run and change the system for the customer after go-live (₹${n0(A26.supportCr)} cr). (5) **SaaS:** subscription fees when the customer rents the software, on the cloud or on its own servers, instead of buying a licence (₹${n0(A26.saasCr)} cr). The company calls (3), (4) and (5) **annuity revenue**: ₹${n0(FY26.annuityCr)} cr, ${FY26.annuityPct}% of the total, up from ${FY26.annuityPctFy25}% in FY25. Customers in India and the Gulf mostly buy licences; customers in the US, UK and Australia mostly subscribe.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by stream (₹ crore)', unit: '₹ crore', x: ['Support', 'Implementation and scanning', 'ATS/AMC', 'Products (licences)', 'SaaS'], series: [{ name: 'FY26', values: [A26.supportCr, A26.implCr, A26.atsCr, A26.productsCr, A26.saasCr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 26' },
      { type: 'hbar', title: 'FY26 revenue by region (₹ crore)', unit: '₹ crore', x: GK, series: [{ name: 'FY26', values: GK.map(k => Math.round(GEO.fy26[k].rev)), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 43 (segment reporting)' },
    ] },
    { exhibit: { type: 'table', title: 'Newgen in numbers', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations (₹ cr)', n0(FY25.revenueCr), n0(FY26.revenueCr), n1(Q1.revenueCr)],
      ['Annuity revenue (ATS/AMC + support + SaaS, ₹ cr)', n0(A25.annuityCr), n0(A26.annuityCr), n0(Q1.annuityCr)],
      ['EBITDA before other income (₹ cr)', n0(FY25.ebitdaCr), n0(FY26.ebitdaCr), n1(Q1.ebitdaCr)],
      ['Net profit, reported (₹ cr)', n1(FY25.patCr), n1(FY26.patCr), n1(Q1.patCr)],
      ['Net profit before exceptional items (₹ cr)', n1(FY25.patCr), n1(FY26.patPreExcCr), n1(Q1.patCr)],
      ['Cash, deposits and investments (₹ cr)', n0(FY25.cashCo), n0(FY26.cashCo), 'n.d.'],
      ['Debtor days (company, on net debtors)', X.REC.debtorDays['Mar-25'], X.REC.debtorDays['Mar-26'], Q1.debtorDays],
      ['New customer logos', A25.newLogos, A26.newLogos, Q1.newLogos],
      ['Customers billing over ₹5 cr a year', A25.customersOver5Cr, A26.customersOver5Cr, 'n.d.'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26. n.d. = not disclosed for the quarter.' } },
  ],
};

const history = {
  id: 'history', nav: 'Why the stock fell', kicker: 'The fall', title: `Why the stock fell ${n0(Math.abs(fall))}% from its Jan-2025 high: earnings kept rising, but growth dropped from 28% to 6% and the price paid for it collapsed`,
  blocks: [
    { p: `Newgen's weekly close peaked at ₹${n0(P0)} on 3-Jan-2025 and was ₹${n1(price)} on 30-Sep-2026 (${pc1(fall)}). **(1) The re-rating.** From April 2023 to January 2025 the stock rose 7.5 times. Revenue was growing 25-28%, large licence deals from Indian public-sector banks and Gulf banks were landing every quarter, and the market began to price Newgen as a global software-product company, at ${n0(PE0)}x trailing earnings. A 1:1 bonus issue in January 2024 came in the middle of the run. **(2) Growth slowed.** Q3FY25 (January 2025) showed 18% growth and the stock fell 26% in a week. Q1FY26 grew 2%. In FY26 as a whole licence revenue fell 18%: management said large deals in India and Saudi Arabia were not closing because customers were "holding off on making decisions". **(3) Q3FY26 (20-Jan-2026)** brought 5% growth and a Labour Codes charge; brokers cut targets by 35-40% (ICICI Direct from ₹1,180 to ₹770) while software shares were under pressure on fears that AI tools would replace packaged software. **(4) Q4FY26** added a disruption in West Asia that delayed deal closures and collections; the stock touched ₹422 in March 2026. **(5) Since then:** Q1FY27 revenue grew 11% and a new CEO took over on 1-Aug-2026; the stock recovered to ₹567 by late August and fell back to ₹${n0(price)} in September.` },
    { exhibit: { type: 'line', title: `Share price: ₹${n0(pxAt('2023-03-31'))} (Mar-2023) → ₹${n0(P0)} (Jan-2025 high) → ₹${n0(price)} (30-Sep-2026)`, unit: '₹ per share, weekly close (adjusted for the 1:1 bonus)', x: PX.filter(([d]) => d >= '2022-04-01').map(x => x[0]), series: [{ name: 'Newgen', values: PX.filter(([d]) => d >= '2022-04-01').map(x => x[1]), fmt: 'num', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly prices; NSE close 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'The path, dated', head: ['Date', 'Price (₹)', 'What happened', 'Source'], wide: [2], rows: ev.map(e => [X.shortDate(e.date), n0(e.px), e.event, e.src]), source: 'Company filings and calls; broker listings; Screener.in weekly closes' } },
    { exhibit: { type: 'table', title: 'Earnings or multiple? Decomposing the fall from 3-Jan-2025 to 30-Sep-2026', head: ['', '3-Jan-2025', '30-Sep-2026', 'Change'], rows: [
      ['Share price (₹)', n0(P0), n1(price), pc1(fall)],
      ['Trailing P/E (x; Screener basis, EPS before exceptional items)', n1(PE0), n1(PE1), pc1((PE1 / PE0 - 1) * 100)],
      ['Trailing EPS implied (₹)', n1(E0), n1(E1), pc1((E1 / E0 - 1) * 100)],
      { hl: true, cells: ['**Share of the fall (log terms)**', '', '', `**multiple ${n0(shareMult)}%, earnings ${n0(100 - shareMult)}%**`] },
    ], source: 'Screener.in P/E series and weekly prices; asof-peers for the 30-Sep-2026 multiple; GAM Research' } },
    { callout: `**Our read:** more than all of the fall is the multiple; trailing earnings per share rose ${n0((E1 / E0 - 1) * 100)}% over the same period. At the peak investors paid ${n0(PE0)}x for 25%+ growth that turned out to be a licence boom in two markets. At ${n1(PE1)}x they pay a little more than a large IT services company for a product business growing about 10%. The old price was wrong; whether the new one is too low depends on whether double-digit growth comes back, and Q1FY27 is only one quarter of evidence.` },
  ],
};

const peerRow = s => { const p = P[s], g = PG[s]; return [shortName(s), n0(s === 'NEWGEN' ? mcap : p.mcapCr), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n1(p.pe), n1(p.evEbitda), `${p.roe}%`]; };
const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: a large, crowded market for automating paperwork; Newgen is a small specialist that wins in banks outside the US and is now trying to win inside it',
  blocks: [
    { p: `Newgen sells into two software markets that Gartner sizes, as quoted in the company's annual report: content services platforms (US$18.4bn in 2025, forecast US$25.8bn by 2030, about 7% a year) and business process automation (US$2.98bn in 2025, US$3.7bn by 2029, about 6% a year). Neither is a fast-growing market; Newgen grew faster than them for years, in our reading by winning banks in India, the Gulf, Africa and South-East Asia, and more recently US banks, insurers and health plans. Industry analysts rate it as credible but not dominant: Forrester names it a "Leader" in content platforms (Q1 2025) and a "Strong Performer" in digital process automation (Q3 2025); Gartner places it as a "Niche Player" in business orchestration and automation (October 2025). Buyers are regulated institutions that run formal tenders, so sales cycles are long and deal timing is lumpy: FY26 showed what happens when a few large tenders slip.` },
    { p: `**Seasonality.** The company calls its business seasonal, with proportionately higher revenue in the March quarter, when many customers sign and accept software; the June quarter is the smallest: Q4FY26 revenue was ₹${n0(X.qq('Q4FY26').revCr)} cr at a ${X.qq('Q4FY26').ebitdaPct}% EBITDA margin; Q1FY27 was ₹${n0(X.qq('Q1FY27').revCr)} cr at ${X.qq('Q1FY27').ebitdaPct}%. Costs are mostly salaries and do not move with revenue, so a quarter's margin says little; the year's margin is what counts. As annuity revenue grows the swing should narrow; management says it has narrowed less than expected because licences grew so fast in FY23-FY25.` },
    { exhibit: { type: 'table', title: `Listed peers at the ${X.ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1FY27 OPM', 'P/E (trailing)', 'EV/EBITDA', 'ROE'], rows: PEERS.map(s => (s === 'NEWGEN' ? { hl: true, cells: peerRow(s).map(c => `**${c}**`) } : peerRow(s))), source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Screener.in quarterly and annual results (OPM on Screener basis; Newgen\'s Q1 is its seasonally weakest quarter). Oracle Financial Services\' Q1FY27 growth includes a large one-off licence. Revenue growth in rupees.' } },
    { callout: `**Where Newgen stands:** it is the smallest company in the table and, in FY26, one of the slowest growing. Its full-year EBITDA margin (${P.NEWGEN.ebitdaMargin}%) is above every IT services name and Intellect (${P.INTELLECT.ebitdaMargin}%) but far below Oracle Financial Services (${P.OFSS.ebitdaMargin}%), which sells a mature product with little new selling cost. At ${n1(P.NEWGEN.pe)}x trailing earnings Newgen trades below Intellect (${n1(P.INTELLECT.pe)}x) and OFSS (${n1(P.OFSS.pe)}x) and above Infosys (${n1(P.INFY.pe)}x) and TCS (${n1(P.TCS.pe)}x). The whole sector has de-rated: the nine large IT names trade a median ${n1(Math.abs(X.REF.f5.pe))}% below their own five-year average multiples.` },
  ],
};

module.exports = { business, history, industry, ...require('./NEWGEN.part2b') };
