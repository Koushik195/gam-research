// Data Patterns report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./DATAPATTNS.ctx');
const { C, D, A, ROOT, n0, n1, pc, rup, b, BL, LINES, LNAME } = X;
const P = C.profile, MIX = P.revenueMixFy26, CA = C.corporateActions, F26 = C.fy26, Q1 = C.q1fy27;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['DATAPATTNS', 'BEL', 'HAL', 'BDL', 'SOLARINDS', 'MIDHANI', 'MAZDOCK', 'GRSE'];

const business = {
  id: 'business', nav: 'What Data Patterns does', kicker: 'The business', title: 'A design house that builds the electronics inside India\'s radars, missiles and jets',
  blocks: [
    { p: `Data Patterns (Chennai; incorporated in 1998) is a vertically integrated defence and aerospace electronics company. It designs and builds **radars** (air-defence and space-surveillance radars, precision-approach radars for airfields, fire-control radars, weather radars for IMD), **electronic-warfare** systems (radar-warning receivers, ELINT/COMINT receivers, airborne jammer pods), **avionics** (mission and display computers for the LCA and other aircraft), **fire-control and checkout systems for BrahMos**, communication equipment, satellite sub-systems and the **automatic test equipment** used to qualify all of these. Its customers are DRDO laboratories, the Ministry of Defence, the defence PSUs (BEL, HAL, BDL), BrahMos Aerospace, ISRO and a few export customers. It earns money in three ways: **development** contracts (designing a new system for DRDO or the forces: ${C.profile.revenueTypeFy26.development}% of FY26 revenue), **production** of qualified systems (${C.profile.revenueTypeFy26.production}%) and **services** such as maintenance contracts (${C.profile.revenueTypeFy26.service}%).` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from, FY26', head: ['Product line', '₹ crore', 'Share', 'What it is'], wide: [3], rows: [
      ...LINES.map(k => [k === 'radar' ? `**${LNAME[k]}**` : LNAME[k], n0(BL.FY26[k]), `${n1(BL.FY26[k] / A.sales[b] * 100)}%`, { radar: 'Air-defence and space-surveillance radars, precision-approach radars (nine delivered, one exported), IMD weather radars, sub-systems for DRDO radars', avionics: 'LCA and other aircraft computers and displays; HAL and DRDO orders', ew: 'Radar-warning receivers, ELINT/COMINT, Su-30 jammer pod (in qualification)', others: `BrahMos fire-control systems (${MIX.fcs}%), maintenance contracts (${MIX.amc}%), ATE (${MIX.ate}%), naval (${MIX.naval}%), services and others (${MIX.servicesOthers}%)` }[k]]),
      { hl: true, cells: ['**Total**', `**${n0(A.sales[b])}**`, '**100%**', 'One reported segment ("electronic products for defence and aerospace")'] },
    ], source: 'Q1FY27 investor presentation (FY26 revenue split); AR FY26' } },
    { pair: [
      { type: 'hbar', title: 'Radars and avionics are two-thirds of revenue', unit: 'FY26 revenue by product line (₹ crore)', x: LINES.map(k => LNAME[k]), series: [{ name: 'Revenue', values: LINES.map(k => BL.FY26[k]), fmt: 'num' }], labels: 'all', highlight: 'Radars', source: 'Q1FY27 investor presentation' },
      { type: 'stacked', title: 'Development work is 30-40% of revenue', unit: 'Revenue by contract type (%)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Production', values: [P.revenueTypeFy25.production, P.revenueTypeFy26.production, P.revenueTypeQ1fy27.production], fmt: 'pct0' }, { name: 'Development', values: [P.revenueTypeFy25.development, P.revenueTypeFy26.development, P.revenueTypeQ1fy27.development], fmt: 'pct0' }, { name: 'Service', values: [P.revenueTypeFy25.service, P.revenueTypeFy26.service, P.revenueTypeQ1fy27.service], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 investor presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['People', rup(P.employeesNote)],
      ['Facilities', 'Design, manufacturing, environmental test and EMI-EMC lab in Chennai; floor area doubled after the IPO; a new building, clean rooms and integration bays under way (₹150-200 cr capex over two years)'],
      ['Product development', `₹135 cr+ invested in new products (radar, EW, communication, satellites) from the QIP; ₹${F26.qipUnspent} cr of QIP money still earmarked at Mar-2026; development costs partly capitalised (₹${n0(F26.intangiblesMar26 + F26.intangiblesUnderDevMar26)} cr of intangibles at Mar-26)`],
      ['Subsidiaries', 'None at Mar-2026; ST Advanced Composites (100%, ₹10 cr, composite radomes) acquired in Q1FY27'],
      ['Exports', rup(C.programmes.exports)],
    ], source: 'AR FY26; Q1FY27 investor presentation and call' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Chennai electronics design shop to a listed defence systems house',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1998', 'Incorporated in Chennai; led since by founder S. Rangarajan (CMD); the company cites "three decades" of defence electronics work', 'Long DRDO and ISRO development history; revenue ~₹50 cr until FY18'],
      ['2000s-2010s', 'Moves from boards and sub-systems to complete radars and EW systems; BrahMos fire-control systems; a nano-satellite in 2017', 'Builds the IP base behind today\'s margins'],
      ['Before the IPO', `${n0(38245275 / 1e5)} lakh bonus shares of ₹2 issued (AR FY26)`, 'Per-share history on today\'s share base'],
      ['24-Dec-2021', `IPO at ₹${CA.ipo.price}: ₹${CA.ipo.fresh} cr fresh issue + ₹${CA.ipo.ofs} cr offer for sale, ${CA.ipo.subscription}x subscribed; closed day one at ₹750.50`, 'Borrowings fell from ₹37 cr (Mar-21) to ₹9 cr (Mar-22); promoter stake 45.6% at Mar-2022'],
      ['13-Mar-2023', `QIP: ${n1(CA.qip.shares * 100)} lakh shares at ₹${CA.qip.price} (₹${CA.qip.amount} cr)`, `Shares from ${CA.qip.sharesBefore} cr to ${CA.qip.sharesAfter} cr (+7.9%); promoters 42.41% since; ₹168 cr to working capital, ₹167 cr to product development`],
      ['FY24-26', 'Revenue +15%, +36%, +31%; a large strategic radar contract taken "at a lower margin" to build capability (Q2FY26 margin 22%); IMD weather-radar development and service order (₹288 cr)', 'FY26 order inflow ₹1,121 cr (+216%); services now 37% of the order book'],
      ['Jul-2026', 'Acquires ST Advanced Composites (₹10 cr) for radomes and RF structures', 'Small; aims to add 1.3-2x value per programme (ICICI Direct)'],
    ], source: 'AR FY26; IPO and QIP records (Chittorgarh, Business Standard); company presentations and calls' } },
    { callout: '**Corporate actions and per-share data:** one equity raise since listing (the Mar-2023 QIP, +7.9% shares); no split or buyback. Screener\'s annual EPS uses the weighted share count, so FY23 EPS already reflects the QIP for its last two weeks, and our forward-P/E series needs no adjustment; our EV series uses 5.19 cr shares before the QIP and 5.60 cr after. The founder family holds 42.41%; its stake has changed only through the QIP dilution since Mar-2022.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian defence electronics: more money, more indigenous buying, slow and lumpy contracts',
  blocks: [
    { p: rup(D.industry.budgetText) },
    { p: 'For a sub-system and system designer like Data Patterns, the budget matters less than the path of each programme: a DRDO development contract (paid for engineering), trials and qualification, then production orders placed by the MoD or through a prime (BEL, HAL, BDL, BrahMos). Each step can take years, and the production prize goes to whoever is qualified; DRDO often runs two development partners in parallel. That is why Data Patterns\' order book swings and why its management speaks of a ~₹40,000 cr "addressable market" while holding ₹928 cr of firm orders. Competition is rising: BEL (also a customer), Astra Microwave, L&T, Tata Advanced Systems, Adani Defence and many start-ups bid for radars, EW and counter-drone systems.' },
    { exhibit: { type: 'table', title: 'Forces acting on Data Patterns\' markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Data Patterns'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: Data Patterns +17%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Data Patterns', source: 'Screener.in quarterly results' },
      { type: 'hbar', title: 'FY26 EBITDA margin: Data Patterns the highest of the group', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Data Patterns', source: 'Screener.in (FY26 annual)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Data Patterns captures the indigenisation tailwind, but with a delay of years',
  blocks: [
    { verdicts: [
      ['Defence capital spending and indigenisation', 'Yes, slowly', `FY26 inflow ₹${n0(F26.ordersWon)} cr (+216%); firm book ₹${n0(Q1.orderBookEnd)} cr at Jun-26; ₹${n0(Q1.negotiated)} cr negotiated.`, 'The tailwind reaches it through DRDO and the primes, on their timetable.'],
      ['Air defence and space surveillance', 'Yes, from FY28', 'Delivered air-defence/space-surveillance radars; management expects repeat contracts "running in a few thousands of crores" in 1.5-2 years.', 'The biggest upside, not yet in the book.'],
      ['EW and airborne self-protection', 'Not yet', 'Su-30 jammer pod in qualification; flight trials from Dec-2026; contracts expected over two years.', 'Development spend now, revenue later.'],
      ['BrahMos volumes and exports', 'Partly', 'Fire-control, checkout and ATE orders in FY26-Q1FY27; seeker production order expected in FY27.', 'Repeat production at good margins once qualified.'],
      ['Counter-drone', 'Early', 'First orders in Q1FY27; MoD trialling 10-20 systems per vendor.', '"Several hundred crores" of contracts hoped for this year (CMD); not in guidance.'],
      ['Exports', 'Small', `Export order book ₹${Q1.exportOrderBook} cr at Jun-26; FY26 foreign-exchange inflows ₹107 cr.`, 'Promising (UK, Europe) but not a driver yet.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company calls and presentations (May and Jul-2026); AR FY26; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
