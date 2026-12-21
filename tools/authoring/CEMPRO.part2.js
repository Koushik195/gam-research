// CEMPRO report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./CEMPRO.ctx');
const { C, D, A, ROOT, n0, n1, b, Q1, FY26, price } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const P = C.profile, B = FY26.balance, FC = FY26.financeCostLines, CC = C.changeOfControl, OBK = C.orderBook, I = D.industry;
const q1g = sym => { try { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; } catch (e) { return null; } };
const PG = ['CEMPRO', 'AFCONS', 'LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'];
const mix = k => OBK.jun26Mix.find(m => m[0].startsWith(k)), mix0 = k => OBK.mar26Mix.find(m => m[0].startsWith(k));
const nonLoan = FC.bankGuarantee + FC.clientAdvances + FC.msme + FC.supplierFinance + FC.others + FC.leases;

const business = {
  id: 'business', nav: 'What Cemindia does', kicker: 'The business', title: 'A heavy-civil contractor: ports, tunnels, metros and plants, built with its own machines',
  blocks: [
    { p: `Cemindia Projects designs and builds large civil structures for a fee: jetties, berths and breakwaters, underground and elevated metro lines, airport works, industrial plants and buildings, data centres, roads and bridges, water works, tunnels and deep foundations. ${rup(P.scale)} It works as an engineering, procurement and construction (EPC) contractor: the client awards a contract, usually after bids; Cemindia buys steel, cement and other materials (₹${n0(FY26.materials)} cr in FY26), employs sub-contractors and hires plant (sub-contracting and other direct costs ₹${n0(FY26.subcontract)} cr, of which sub-contracting ₹${n0(FY26.subcontractOnly)} cr and plant hire ₹${n0(FY26.plantHire)} cr) and pays its own staff (₹${n0(FY26.employee)} cr). FY26 revenue was ₹${n0(FY26.revenue)} cr. The accounts have one segment, and the company does not publish revenue or margin by type of work; only the order book is split.` },
    { p: `What sets it apart from a general contractor is the hard end of civil engineering and the equipment for it: ${rup(P.fleet.replace(' (Aug-2026 presentation).', ''))}. Its record: ${rup(P.track.charAt(0).toLowerCase() + P.track.slice(1))}` },
    { exhibit: { type: 'table', title: 'Order book by type of work (₹ crore)', head: ['Type of work', 'Jun-2026', 'Share', 'Mar-2026', 'What it is'], wide: [4], rows: [
      ['Maritime structures', n0(mix('Maritime')[1]), `${mix('Maritime')[2]}%`, n0(mix0('Maritime')[1]), 'Berths, jetties, breakwaters and container terminals, including the Vadhvan port work and terminals at Mundra and Dhamra'],
      ['Urban infrastructure, metro and airports', n0(mix('Urban')[1]), `${mix('Urban')[2]}%`, n0(mix0('Urban')[1]), 'Underground and elevated metro (Delhi, Pune and others), airport works'],
      ['Industrial structures and buildings', n0(mix('Industrial')[1]), `${mix('Industrial')[2]}%`, n0(mix0('Industrial')[1]), 'Civil works for plants (a SAIL steel plant, petrochemicals, renewable-energy sites) and buildings'],
      ['Data centres', n0(mix('Data')[1]), `${mix('Data')[2]}%`, n0(mix0('Data')[1]), 'Civil and structural works for data-centre campuses; a ₹2,337 cr order from an Adani group company in Q1FY27'],
      ['Water and wastewater', n0(mix('Water')[1]), `${mix('Water')[2]}%`, n0(mix0('Water')[1]), 'The Morsagar reservoir and feeder in Rajasthan (₹3,066 cr, a group project company in which Cemindia holds 27%)'],
      ['Highways, bridges and flyovers', n0(mix('Highways')[1]), `${mix('Highways')[2]}%`, n0(mix0('Highways')[1]), 'The Ganga Expressway package and a ₹3,098 cr road project at Munger, Bihar'],
      ['Foundations and specialist engineering', n0(mix('Foundations')[1]), `${mix('Foundations')[2]}%`, n0(mix0('Foundations')[1]), 'Piling, diaphragm walls and ground engineering'],
      ['Hydro, dams, tunnels and irrigation', n0(mix('Hydro')[1]), `${mix('Hydro')[2]}%`, n0(mix0('Hydro')[1]), 'Tunnels and dam works'],
      { hl: true, cells: ['**Total**', `**${n0(Q1.orderBook)}**`, '**100%**', `**${n0(OBK.history[4][1])}**`, `By client at June 2026: private ${Q1.clientMix.private}%, public-sector companies ${Q1.clientMix.psu}%, government ${Q1.clientMix.government}%; ${Q1.adaniSharePct}% from Adani group companies; ${100 - Q1.overseasPct}% in India`] },
    ], source: 'Cemindia Q4FY26 presentation (29-Apr-2026) and Q1FY27 presentation (29-Jul-2026); CARE Ratings (3-Sep-2026) for the group share' } },
    { exhibit: { type: 'table', title: 'How a contractor makes (or loses) money', head: ['Step', 'What happens', 'Where Cemindia stands'], wide: [1, 2], rows: [
      ['Win the order', 'Clients invite bids from qualified contractors; price is fixed with escalation clauses for materials in most contracts', `Orders ₹${n0(OBK.inflow.FY26)} cr in FY26 and ₹${n0(Q1.orderInflow)} cr in Q1FY27; about 90% of the book has price-escalation clauses (CARE); hit rate on bids about 15%`],
      ['Take an advance', 'Clients pay a mobilisation advance against a bank guarantee', `Advances about ₹${n0(B.mobilisationAdvances)} cr at March 2026, about ${B.advancesInterestBearingPct}% of them interest-bearing (management); contract liabilities ₹${n0(B.contractLiabilities)} cr`],
      ['Build and bill', 'Work done is revenue at once, on the estimated cost to complete; it becomes a bill when the client certifies it', `Contract assets (unbilled work) ₹${n0(B.contractAssets)} cr, ${Math.round(B.contractAssets / FY26.revenue * 100)}% of FY26 revenue`],
      ['Get paid', 'Clients pay certified bills and hold back retention money', `Trade receivables ₹${n0(B.tradeReceivables)} cr; ${Q1.receivableDays} days at June 2026 (company)`],
      ['Fund the gap', 'Suppliers, bank loans and guarantees bridge it', `Trade payables ₹${n0(B.tradePayables)} cr; borrowings ₹${n0(B.grossDebt)} cr; finance costs ₹${n0(FY26.financeCosts)} cr in FY26`],
    ], source: 'Cemindia AR FY26; Q1FY27 presentation and call (29-Jul-2026); CARE Ratings (3-Sep-2026); GAM Research' } },
    { callout: `**Half of finance costs is not interest on loans.** Of FY26's ₹${n0(FY26.financeCosts)} cr, ₹${n0(FC.bankLoans)} cr was interest on bank borrowings. The other ₹${n0(nonLoan)} cr (${n1(nonLoan / FY26.revenue * 100)}% of revenue) was bank-guarantee commission (₹${n0(FC.bankGuarantee)} cr), interest on client advances (₹${n0(FC.clientAdvances)} cr, down from ₹${n0(FC.clientAdvancesPrev)} cr), interest to small suppliers (₹${n0(FC.msme)} cr), supplier finance, leases and other charges. These move with the volume of work, which is how we forecast them.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Ninety-five years and five foreign parents; the sixth is an Adani group company, and also the largest client',
  blocks: [
    { p: rup(P.origin) },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2005', 'Italian-Thai Development (Thailand) buys Skanska\'s stake; the company becomes ITD Cementation India', 'A Thai contractor as 46.64% owner for twenty years; a royalty was paid to it (₹44.69 cr in FY25)'],
      ['2018-19', 'Year-end moved from December to March through one 15-month period (January 2018 to March 2019)', 'Our model starts in FY20 so that every year is twelve months; Screener labels the long period "Mar 2019 15m"'],
      ['FY21-24', 'Order book grows from ₹9,993 cr (Mar-2019) to ₹19,918 cr (Mar-2024)', `Revenue ₹${n0(A.sales[1])} cr (FY21) to ₹${n0(A.sales[4])} cr (FY24); EPS ₹${A.eps[1].toFixed(2)} to ₹${A.eps[4].toFixed(2)}`],
      ['25-Oct-2024', rup(CC.spa.what.split(';')[0]), 'The agreed price was a quarter below the market price of about ₹533; the stock was re-rated over the following year'],
      ['To May-2025', `Open offer for ${CC.openOffer.sizePct}% at ₹${CC.openOffer.price} a share; ${CC.openOffer.tenderedPct}% tendered`, 'Renew Exim DMCC holds 67.46% (11,58,92,883 shares); public float falls to about a third'],
      ['28-May-2025', 'Control passes; Malay Mahadevia becomes chairman; the Thai nominees leave the board; the managing director stays', `Adani group companies become related parties; revenue from them ₹${n0(FY26.related.revenueAdani)} cr in the rest of FY26; royalty to the old parent falls to ₹4.32 cr`],
      ['19-Aug-2025', 'Renamed Cemindia Projects Limited (NSE symbol CEMPRO, earlier ITDCEM)', 'No change to the share count or the accounts'],
      ['3-Nov-2025', 'Morsagar Bisalpur Water becomes an associate (27% stake, alongside the group)', 'The ₹3,066 cr construction order for the same project followed in Q1FY27'],
      ['Jul-2026', 'Board approves raising up to ₹5,000 cr by qualified institutions placement or other routes', `An enabling approval: about ${Math.round(5000 / X.mcap * 100)}% of the 30-Sep-2026 market value; nothing issued by that date`],
      ['3-Sep-2026', 'CARE upgrades the bank facilities to AA- (Stable) from A+', 'Rated limits raised to ₹10,064 cr from ₹6,903 cr: room for more bank guarantees'],
    ], source: 'Cemindia AR FY26 (board\'s report, related-party note); Business Today (26-Oct-2024) for the share purchase agreement; Q4FY26 and Q1FY27 calls; CARE Ratings (3-Sep-2026); Screener.in' } },
    { callout: `**Corporate actions and per-share data.** The company has had 17,17,87,584 shares of ₹1 each since 2018 and still had on 30-Sep-2026: no bonus, split, buyback or share issue falls inside our valuation window, so EPS and P/E history need no adjustment. The change of owner did not change the share count (the buyer bought existing shares). What did change is the basis of the multiple: before the deal the market valued a mid-sized contractor with a foreign parent; since the deal it values a contractor with a captive stream of work. We treat 28-May-2025 as a possible structural break and show the valuation both ways. The ₹5,000 cr approval, if used in full at the 30-Sep-2026 price, would add about ${n1(5000 / price)} cr shares (${Math.round(5000 / price / X.shares * 100)}%) and the same amount of cash; we do not include it in our forecasts because no terms were known at our date.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Plenty of infrastructure to build; the hard jobs have few bidders, the easy ones many',
  blocks: [
    { p: `India's public and private infrastructure spending is large and rising, and Cemindia's bid pipeline reflects it: management counted about ₹90,000 cr of bids and visible tenders in July 2026 (₹70,000 cr in April), about half of it from the Adani group. Competition differs by type of work. In marine construction the managing director said: "basically, it is three players ... you can consider five players in this segment". In our view underground metro and tunnelling are similar: they need machines and a record that few contractors have. Roads, water and buildings are open to dozens of contractors and are priced accordingly. The company's hit rate on bids has fallen from about 20% to about 15% as it bids for more.` },
    { exhibit: { type: 'table', title: 'Forces acting on Cemindia\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Cemindia'], wide: [2], rows: [
      ['Government capital spending', 'Supportive', rup(I.budget.replace(' (company presentation, Aug-2026, citing government data).', '.'))],
      ['Ports, metros, airports, data centres', 'Supportive', rup(I.segments)],
      ['Group capex', 'Supportive, and concentrated', 'The Adani group builds ports, airports, roads, power and data centres; it gave Cemindia about ₹10,000 cr of orders in FY26 and about ₹6,000 cr in Q1FY27 (CARE)'],
      ['Competition', 'Mixed', rup(I.competition)],
      ['Labour', 'Adverse', rup(I.labour)],
      ['Client payments', 'Mixed', `Private clients are ${Q1.clientMix.private}% of the book and are less exposed to state budgets; the largest private client is the owner's group, so collection depends on it`],
    ], source: rup(I.src) + '; CARE Ratings (3-Sep-2026)' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: Cemindia +6%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%); consolidated', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: X.shortName('CEMPRO'), source: 'Screener.in' },
      { type: 'hbar', title: 'FY26 EBITDA margin: Cemindia in the middle', unit: 'EBITDA margin before other income, FY26 (%); road builders include toll and annuity assets', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'CEMPRO' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: X.shortName('CEMPRO'), source: 'Screener.in (FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Cemindia is catching most of them, and most arrive through one client group',
  blocks: [
    { verdicts: [
      ['Port capacity (cargo capacity 1,561 to 2,771 mtpa, FY15-25)', 'Yes', `Maritime order book ₹${n0(mix('Maritime')[1])} cr, the largest line; 100+ marine projects built`, 'The company\'s strongest field; Vadhvan had not begun to produce revenue by July 2026'],
      ['Metro and urban transport (248 km to 1,013 km, FY14-25)', 'Yes', `Order book ₹${n0(mix('Urban')[1])} cr; a ₹1,024 cr Delhi underground order in Q1FY27; eight tunnel-boring machines, four of them newly ordered`, 'Needs capex up front; margins depend on ground risk'],
      ['Data centres (1,668 MW to about 8,120 MW by FY30E)', 'Yes, through the group', `Order book ₹${n0(mix('Data')[1])} cr at June 2026 against ₹${n0(mix0('Data')[1])} cr at March`, 'A new line for the company; almost all from one client'],
      ['Adani group capex', 'Yes: the main tailwind', `${Q1.adaniSharePct}% of the order book; about ₹6,000 cr of Q1FY27 orders; about half of the ₹90,000 cr pipeline`, 'Growth and concentration in the same number'],
      ['Roads and highways', 'Partly', `Order book ₹${n0(mix('Highways')[1])} cr; Ganga Expressway was the largest single job in FY26 (₹${n0(FY26.related.largest[0][1])} cr of revenue)`, 'Crowded field; Munger is the next large job'],
      ['Hydro and tunnels', 'Not yet', `Order book ₹${n0(mix('Hydro')[1])} cr`, 'Management names road and metro tunnels as a market of about ₹1 lakh cr; little is in the book'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Cemindia presentations (Jul and Aug 2026) and calls; AR FY26; CARE Ratings (3-Sep-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
