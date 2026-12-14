// ZENSARTECH report, part 2: what the company does (service lines, verticals, geographies, RPG), history, the industry and
// mid-cap peers. Verticals, clients and deals, AI, people and margins are in part2b (re-exported here).
const X = require('./ZENSARTECH.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, PG, P, shortName, mcap, price, SN, SEGS, RPG, HIST } = X;
const peerRows = ['ZENSARTECH', ...X.PEERS].map(s => { const g = PG[s], p = P[s], f = x => (x == null ? 'n.a.' : x); return [s === 'ZENSARTECH' ? '**Zensar**' : shortName(s), g.salesFy26 ? n0(g.salesFy26) : 'n.a. (Dec year)', g.fy26 == null ? 'n.a.' : pc1(g.fy26), g.cagr3 == null ? 'n.a.' : pc1(g.cagr3), g.q1yoy == null ? 'n.a.' : pc1(g.q1yoy), `${f(g.opm)}%`, n0(s === 'ZENSARTECH' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });
const what = { bfs: 'Banks, insurers (incl. Guidewire core-insurance work) and fintechs in the US, UK and South Africa; the $210m mega deal sits here', mcs: 'Manufacturers, retailers and consumer brands (US department stores, an African fashion retailer, a book distributor); hit by weak consumer spending in Europe', tmt: 'Hi-tech, media and telecom clients; the largest client, a US technology company, has been taking work in-house for two years', hls: 'Pharma, biopharma and healthcare clients (incl. BridgeView Life Sciences, bought in 2024); lost work at one or two clients to vendor consolidation' };

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Zensar does: application, data and cloud services for mid-sized US, UK and South African companies, now half of it for banks and insurers',
  blocks: [
    { p: `Zensar is a mid-sized Indian IT services firm: FY26 revenue $${FY26.usdRevM}m (₹${n0(FY26.revenueCr)} cr), ${n0(Q1.headcount)} employees at Jun-2026 and ${Q1.clients1m} clients billing over $1m a year. It reports two service lines: **Digital & Application Services** (${X.SG.mix.q1fy27ServiceLinesPct.das}% of Q1FY27 revenue: application development and maintenance 27.9%, enterprise SaaS such as Salesforce and Guidewire 12.1%, products and platforms incl. customer-experience and marketing work 26.6%, data engineering and analytics 10.8%) and **Digital Foundation / Cloud & Infrastructure Services** (22.6%). It sells by industry through four verticals and by region through three markets. It belongs to **RPG Enterprises**, Harsh Vardhan Goenka's group (CEAT tyres, KEC International, RPG Life Sciences), which owns ${RPG.promoterPctJun26}% through Swallow Associates, Summit Securities, Instant Holdings and others; Mr Goenka chairs the board and his son Anant Goenka is vice-chairman.` },
    { exhibit: { type: 'table', title: 'Four verticals (share of USD revenue; USD and constant-currency growth)', head: ['Vertical', 'What is in it', 'FY25 share', 'FY26 share', 'FY26 USD growth', 'Q1FY27 share', 'Q1FY27 YoY (CC)'], wide: [1], rows: SEGS.map(k => [SN[k], what[k], `${FY25.verticalSharePct[k]}%`, `${FY26.verticalSharePct[k]}%`, pc1(FY26.verticalUsdGrowthPct[k]), `${Q1.verticalSharePct[k]}%`, pc1(Q1.verticalCcYoy[k])]), source: 'Q4FY26 and Q1FY27 presentations; FY25 shares derived from FY26 levels and FY26 USD growth by vertical' } },
    { pair: [
      { type: 'hbar', title: 'Where revenue is billed, FY26: Americas ₹3,780 cr, Europe ₹1,220 cr, rest of world (mainly South Africa) ₹687 cr', unit: 'FY26 revenue (₹ crore)', x: ['Americas', 'Europe', 'Rest of world'], series: [{ name: 'FY26', values: [FY26.geoRevCr.americas, FY26.geoRevCr.europe, FY26.geoRevCr.row].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 geography note' },
      { type: 'column', title: 'BFS went from 40% to 49% of revenue in six quarters; TMT from 21% to 16%', unit: 'Share of revenue (%)', x: X.SQ.map(q => q.q), series: [{ name: 'BFS', values: X.SQ.map(q => q.bfsPct), fmt: 'pct' }, { name: 'TMT', values: X.SQ.map(q => q.tmtPct), fmt: 'pct' }], labels: 'ends', min: 0, max: 55, source: 'Company presentations' },
    ] },
    { callout: '**Why this matters for the valuation:** Zensar is small ($644m) next to the Tier-1 firms that now bid for the same mid-sized deals, and its book is concentrated in discretionary work (applications, customer experience, testing) that AI tools shrink first. The one big recent win, a $210m deal over 5.5 years, makes BFS half the company and one client among its largest. That buys two years of growth; it does not fix the other three verticals.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: an RPG company that bought growth, lost its margin, fixed it under a new CEO and is still looking for growth',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1963', 'Incorporated in Pune (CIN L72200PN1963PLC012621); part of the RPG group', 'RPG has held ~49% for years'],
      ['FY15-FY20', 'Revenue ₹2,656 cr → ₹4,182 cr, helped by acquisitions (among them Foolproof in the UK and Keystone Logic in Mexico, both still subsidiaries in AR FY26); EBITDA margin 12-15%', 'Growth bought at thin margins'],
      ['FY21', 'Revenue −9.6% (the COVID year); EBITDA margin 18.1% on lower costs', 'First sign that cost discipline could lift margins'],
      ['FY22-FY23', 'Revenue +12% and +14%, but wage inflation, high attrition and costly subcontractors cut the FY23 EBITDA margin to 11.4%', 'Profit ₹417 cr (FY22) to ₹328 cr (FY23)'],
      ['8-Dec-2022 / 23-Jan-2023', 'Board names Manish Tandon (ex-Infosys) CEO & MD from 23-Jan-2023 for five years; Anant Goenka hands back interim charge', 'The reset starts'],
      ['FY24', 'EBITDA margin 17.8%, profit doubles to ₹665 cr; USD revenue −2.0%', 'Margin fixed, growth not'],
      ['Jul-2024', 'Buys BridgeView Life Sciences ($21.5m incl. earn-out)', 'Small add-on in HLS'],
      ['FY25-FY26', 'USD revenue +5.4% and +3.1%; TMT shrinks as the top client in-sources; Q3FY26 EBITDA margin peaks at 17.5%', 'Near the bottom of the mid-cap growth table'],
      ['12-Feb-2026', '$210m, 5.5-year AI-led deal with a large financial company, the largest in its history', 'Stock +4% to ~₹600 the next day'],
      ['24-Apr-2026', 'FY26: $643.7m (+3.1%), EBITDA 16.1%, dividend ₹15; "competitive intensity up tremendously"', '~−11% that week'],
      ['29/30-Jul-2026', 'Q1FY27: +1.1% QoQ CC on the deal ramp; EBITDA margin 14.6%; bookings $149m, lowest in three years', 'Brokers cut targets to ₹418-610'],
      ['30-Sep-2026', `Close ₹${price}, a 52-week low of ₹425 was hit on 11-Sep`, `−40% in 2026; ~${Math.round(price / X.epsSep28)}x our Sep-28E EPS`],
    ].map(r => r.map(rup)), source: 'AR FY26; company presentations, calls and press releases (Jan-2023 to Jul-2026); Screener.in weekly prices; Trendlyne (52-week low)' } },
    { callout: '**What the history says:** each phase fixed the previous one\'s problem and created the next. Acquisitions bought growth but diluted margins; the FY24 reset restored margins but cut growth (subcontractors and low-margin work were let go). The mega deal is the first sign of growth since, and it costs margin in FY27.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & mid-cap peers', kicker: 'Industry', title: 'Industry: mid-cap IT kept growing faster than Tier-1 firms, but Zensar has been among the slowest of its peers for three years',
  blocks: [
    { p: `Indian mid-cap IT firms took share from the Tier-1s for most of FY22-FY26: Coforge (${pc1(PG.COFORGE.cagr3)} a year in rupees, FY23-26, incl. acquisitions) and Persistent (${pc1(PG.PERSISTENT.cagr3)}) on large deals and strong management, LTTS (${pc1(PG.LTTS.cagr3)}) on engineering. Zensar grew ${pc1(PG.ZENSARTECH.cagr3)} a year, with Mphasis (${pc1(PG.MPHASIS.cagr3)}) and Birlasoft (${pc1(PG.BSOFT.cagr3)}) among the laggards. Its Q1FY27 EBITDA margin (${PG.ZENSARTECH.opm}% on Screener) is near the bottom of the group (only Cyient, ${PG.CYIENT.opm}%, is lower), and its trailing P/E is the lowest (${n1(P.ZENSARTECH.pe)}x, with Birlasoft at ${n1(P.BSOFT.pe)}x). Zensar is not in our nine-name IT valuation set (PLAYBOOK 7c), so its sector factor is the full set's median; a mid-cap-only factor is a sensitivity.` },
    { exhibit: { type: 'table', title: 'Mid-cap Indian IT services firms at the 30-Sep-2026 close', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', 'FY23-26 a year', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: peerRows, source: `Screener.in (rupee basis; growth includes acquisitions; Hexaware reports on a December year); trailing multiples at the NSE close on 30-Sep-2026 (asof-peers). Zensar market value on 22.7494 cr shares at ₹${price}.` } },
    { h: 'Themes that matter for Zensar' },
    { bullets: [
      '**AI deflation:** application development, testing and maintenance, Zensar\'s core, are the services AI tools shrink first. Its CFO said in April that clients are moving budget from app development and testing into AI, pressuring renewals and prices; the CEO sees no material deflation yet because few contracts are long annuities.',
      '**Tier-1s moving down-market:** "competitive intensity has gone up tremendously" (Q4FY26 call); Tier-1 firms now bid for deals of every size. Management argues their processes do not suit small clients; the bookings say otherwise so far.',
      '**Vendor consolidation:** clients cutting the number of IT vendors cost Zensar work at one or two HLS clients in FY27; it also created the mega deal.',
      '**Weak rupee:** the rupee averaged 88.3 to the dollar in FY26 and closed at 95.81 on 30-Sep-2026; this adds ~8 points to FY27 rupee growth and some margin, but clients ask for part of it back.',
      '**Europe and South Africa:** a fifth and an eighth of revenue; management is "less bullish" on Europe, while Africa is doing well.',
      '**Sector de-rating:** BOB Capital called Indian IT a possible "value trap" in Feb-2026; the nine-name set trades 31% below its five-year median P/E, and Zensar 48% below its own.',
    ].map(rup) },
  ],
};

module.exports = { business, history, industry, ...require('./ZENSARTECH.part2b') };
