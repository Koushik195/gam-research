// CYIENT report, part 2: what the company does (four segments, three DET units, clients, geography), history, the ER&D
// industry and peers. DET units, DLM, semiconductors, deals, people and margins are in part2b (re-exported here).
const X = require('./CYIENT.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, DET, PG, P, shortName, mcap, price, ERD, C, R } = X;
const sh = k => (FY26.segRevenue[k] / FY26.revenue * 100).toFixed(0);
const erdRows = ERD.map(s => { const g = PG[s], p = P[s]; return [s === 'CYIENT' ? '**Cyient**' : shortName(s), n0(g.salesFy26), pc1(g.fy26), pc1(g.cagr3), pc1(g.q1yoy), `${g.opm}%`, n0(s === 'CYIENT' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Cyient does: engineering services for planes, trains, networks and plants, plus a listed electronics maker and a young chip business',
  blocks: [
    { p: `Cyient reports four segments. **DET** (Digital, Engineering & Technology; ${sh('DET')}% of FY26 revenue, ₹${n0(FY26.segRevenue.DET)} cr, US$${DET.fy26.usdM} mn) sells engineering services from India: designing aircraft structures and avionics, rail signalling, planning and maintaining telecom networks, digitising utility grids, and engineering for mines, oil and gas and power plants. **DLM** (${sh('DLM')}%) is Cyient DLM, a listed contract manufacturer of electronics for aerospace, defence, medical and industrial clients, 52.12% owned. **Semiconductors** (${sh('Semis')}%; ₹${n0(FY26.segRevenue.Semis)} cr) designs custom chips (ASICs) for clients and, since Apr-2026, sells its own power chips through Kinetic Technologies. **Others** is a small aerospace tooling unit and Cyient Solutions & Systems (51%, defence).` },
    { exhibit: { type: 'table', title: 'DET\'s three business units (US$ mn; constant-currency growth)', head: ['Unit', 'What is in it', 'FY26', 'FY26 growth', 'Q1FY27', 'Q1FY27 YoY'], wide: [1], rows: [
      ['Transportation & Mobility', 'Aerospace (engine and airframe design, avionics), rail (signalling, rolling stock), automotive', n1(DET.buUsdM.FY26['T&M']), pc1(DET.buYoyCcPct.FY26['T&M']), n1(DET.buUsdM.Q1FY27['T&M']), pc1(DET.buYoyCcPct.Q1FY27['T&M'])],
      ['Networks & Infrastructure', 'Telecom network planning and engineering (incl. Celfinet), utilities (grid digitisation, geospatial)', n1(DET.buUsdM.FY26['N&I']), pc1(DET.buYoyCcPct.FY26['N&I']), n1(DET.buUsdM.Q1FY27['N&I']), 'n.d.'],
      ['Strategic Units', 'Mining & minerals (incl. Grit), energy (incl. Citec: plants, oil & gas), healthcare & life sciences', n1(DET.buUsdM.FY26.SU), pc1(DET.buYoyCcPct.FY26.SU), n1(DET.buUsdM.Q1FY27.SU), pc1(DET.buYoyCcPct.Q1FY27.SU)],
    ], source: 'Q4FY26 and Q1FY27 presentations (BU revenue excludes DET\'s management fees to Cyient Semiconductors). n.d. = not disclosed.' } },
    { pair: [
      { type: 'hbar', title: `Where DET revenue comes from, Q1FY27: Americas ${Q1.det.geoPct.Americas}%`, unit: 'Share of DET revenue (%)', x: ['Americas', 'Europe, Middle East, Africa', 'Asia Pacific (incl. India)'], series: [{ name: 'Q1FY27', values: [Q1.det.geoPct.Americas, Q1.det.geoPct.EMEA, Q1.det.geoPct.APAC], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'line', title: `Client concentration rising: top-10 ${X.qq('Q4FY25').top10Pct}% (Q4FY25) to ${Q1.det.top10Pct}% (Q1FY27)`, unit: 'Share of DET revenue (%)', x: X.SQ.filter(q => q.top5Pct).map(q => q.q), series: [{ name: 'Top 5', values: X.SQ.filter(q => q.top5Pct).map(q => q.top5Pct), fmt: 'pct' }, { name: 'Top 10', values: X.SQ.filter(q => q.top5Pct).map(q => q.top10Pct), fmt: 'pct' }], labels: 'all', min: 20, max: 55, source: 'Company presentations' },
    ] },
    { callout: `**Why this matters for the valuation:** one client paid ₹1,092 cr in FY26, 15% of group revenue (AR FY26 segment note; not named). The DET units serve capital-spending industries (aircraft programmes, rail, mining, energy, telecom), so revenue follows clients' project budgets and moves in steps; that is why the street pays less for Cyient than for software-heavy ER&D peers.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from a mapping and CAD outsourcer (Infotech) to a three-business group, with a costly wrong turn in 2024-25',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1991', 'Founded in Hyderabad by Dr B.V.R. Mohan Reddy as Infotech Enterprises (digital mapping and CAD services)', 'The founder family still runs it: Krishna Bodanapu (son) is Executive Vice Chairman & MD'],
      ['2014', 'Renamed Cyient', 'Shift to engineering services across aerospace, rail, telecom, utilities'],
      ['FY15-FY21', `Revenue ₹2,736 cr → ₹4,132 cr; EBITDA margin 12-15%`, 'Forward P/E mostly 8-21x'],
      ['FY23', 'Acquired Celfinet (telecom), Grit (mining consulting) and Citec (plant engineering); revenue +33%', 'Goodwill ~₹1,670 cr by Mar-2024; the energy (Citec) unit is now the weakest'],
      ['Jul-2023', 'Cyient DLM listed (IPO at ₹265)', 'A listed stake inside Cyient; DLM later traded at 60-90x earnings'],
      ['FY24', 'Peak year: revenue ₹7,147 cr, EBITDA margin 18%, EPS ₹61.6', 'Stock peaked near ₹2,400 in Dec-2023'],
      ['Jul-2024 to Jan-2025', 'FY25 guidance cut twice (high single digit → flat → −2.7%); CEO Karthikeyan Natarajan resigned (Jan-2025); stock fell ~20% in a day', 'The start of the de-rating'],
      ['Aug-2024', 'Sold 14.5% of Cyient DLM for ₹874 cr', 'Stake 52.17%; cash for the chip business'],
      ['Feb-2025', 'Sukamal Banerjee (ex-Xoriant) appointed CEO; semiconductors carved out as a segment from Apr-2025', 'New leadership team, CFO and COO changes in 2026'],
      ['FY26', 'Revenue −4.3% cc; EPS ₹38.8 reported (₹48.4 before one-offs incl. ₹71 cr spent on a failed acquisition)', 'Margins at a ten-year low'],
      ['Apr-Sep 2026', 'Kinetic (74%, US$85 mn) closed; ₹720 cr buyback; TAO Digital bought (EV up to US$218 mn, closed 4-Sep-2026)', 'Net cash turned to net debt; EPS growth now depends on integration'],
      ['30-Sep-2026', `Close ₹${n0(price)}`, `~54% below the ₹2,388 weekly close of 22-Dec-2023; ~${Math.round(price / X.epsSep28)}x our Sep-28E EPS`],
    ].map(r => r.map(rup)), source: 'AR FY26; company presentations and calls; Business Today (Jul-2024, Jan-2025, Aug-2026); Screener.in prices' } },
    { callout: '**What the history says:** Cyient has grown mostly by acquisition and by riding client capex cycles. The FY24 peak priced Cyient as a growth ER&D company; the FY25-26 misses priced it as a cyclical one. The 2026 deals (chips, a US software-engineering firm) are a third attempt to change what it is.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: Indian ER&D grew fast until 2024; Cyient has been the slowest of the listed five for three years',
  blocks: [
    { p: 'Engineering research and development (ER&D) services is the part of IT services that works on clients\' products and plants rather than their back offices. Indian ER&D firms (L&T Technology Services, Tata Elxsi, KPIT, Tata Technologies, Cyient) grew 15-30% a year in FY22-24 as carmakers, aircraft makers and telecom firms outsourced design work. Since 2025, client budgets have tightened (European autos, telecom capex, energy), US tariffs and the West Asia war have added uncertainty, and AI tools are starting to change how engineering hours are priced.' },
    { exhibit: { type: 'table', title: 'Listed ER&D peers (30-Sep-2026 close)', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', '3-yr CAGR', 'Q1FY27 YoY', 'Q1 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: erdRows, source: 'Screener.in (consolidated), asof-peers at the NSE close on 30-Sep-2026. Cyient market value on 10.47 cr post-buyback shares; its trailing P/E is on FY26-Q1FY27 profit after one-offs. Cyient Q1 growth includes Kinetic.' } },
    { callout: `**Where Cyient sits:** it has the lowest margin of the five (Q1FY27 ${PG.CYIENT.opm}% on Screener's basis, with DLM and semiconductors inside) and the slowest organic growth, but the lowest valuation on forward earnings. Its trailing P/E (${n1(P.CYIENT.pe)}x) looks high only because FY26 profit was depressed by one-offs.` },
  ],
};

module.exports = { business, history, industry, ...require('./CYIENT.part2b') };
