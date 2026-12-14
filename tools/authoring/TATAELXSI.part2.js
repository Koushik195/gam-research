// TATAELXSI report, part 2: what the company does (verticals, design, delivery), history, the ER&D industry and peers.
// Verticals, clients and deals, SDV and AI, and people are in part2b (re-exported here).
const X = require('./TATAELXSI.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, A26, PG, P, shortName, mcap, price, ERD, SN } = X;
const vk = ['transport', 'mc', 'hls'];
const erdRows = ERD.map(s => { const g = PG[s], p = P[s]; return [s === 'TATAELXSI' ? '**Tata Elxsi**' : shortName(s), n0(g.salesFy26), pc1(g.fy26), pc1(g.cagr3), pc1(g.q1yoy), `${g.opm}%`, n0(s === 'TATAELXSI' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });
const what = { transport: 'Software for car electronics, connected and software-defined vehicles, EV systems, testing and validation, vehicle design; also off-highway, rail and aerospace', mc: 'Streaming and set-top-box software (TEPlay), broadband and video devices, network automation for telecom operators (NEURON), digital design for media groups', hls: 'Medical-device engineering, regulatory compliance (EU MDR), verification and validation, AI for healthcare documentation' };

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Tata Elxsi does: designs products and writes the software inside cars, TV and telecom devices, and medical equipment',
  blocks: [
    { p: `Tata Elxsi sells engineering and design services from India. **Software Development & Services** (${(FY26.sdsCr / FY26.revenueCr * 100).toFixed(1)}% of FY26 revenue, ₹${n0(FY26.sdsCr)} cr) is almost the whole company; the small **System Integration & Support** segment (₹${n0(FY26.sisCr)} cr) resells and installs IT and visualisation systems, a legacy of its early years. Within services it reports three verticals: **Transportation** (${FY26.verticalSharePct.transport}% of FY26 services revenue), **Media & Communications** (${FY26.verticalSharePct.mc}%) and **Healthcare & Life Sciences** (${FY26.verticalSharePct.hls}%), plus small new areas (aerospace and defence, battery storage, industrial). The company used to describe the same work as Embedded Product Design (the engineering) and Industrial Design & Visualisation (the design studio, which does product, user-experience and brand design); design-led work now sits inside the verticals and grew ~25% in FY25 (Q4FY25 call). Delivery is ${A26.offshorePct}% offshore (India), ${A26.fixedPricePct}% of revenue is fixed price, and revenue is billed ${FY26.geoPct.europe}% in Europe, ${FY26.geoPct.americas}% in the Americas, ${FY26.geoPct.india}% in India and ${FY26.geoPct.row}% elsewhere.` },
    { exhibit: { type: 'table', title: 'Three verticals (share of services revenue; constant-currency growth)', head: ['Vertical', 'What is in it', 'FY25 share', 'FY26 share', 'FY25 growth', 'FY26 growth', 'Q1FY27 share', 'Q1FY27 YoY'], wide: [1], rows: vk.map(k => [SN[k], what[k], `${FY25.verticalSharePct[k]}%`, `${FY26.verticalSharePct[k]}%`, pc1(FY25.verticalCcGrowth[k]), pc1(FY26.verticalCcGrowth[k]), `${Q1.verticalSharePct[k]}%`, pc1(Q1.verticalCcYoy[k])]).concat([['Others (new areas)', 'Aerospace and defence, battery energy storage, industrial', `${FY25.verticalSharePct.others}%`, `${FY26.verticalSharePct.others}%`, pc1(FY25.verticalCcGrowth.others), pc1(FY26.verticalCcGrowth.others), `${Q1.verticalSharePct.others}%`, pc1(Q1.verticalCcYoy.others)]]), source: 'Q4FY25, Q4FY26 and Q1FY27 presentations; AR FY26 segment note' } },
    { pair: [
      { type: 'hbar', title: 'Where revenue is billed, FY26: Europe ₹1,427 cr, US ₹1,152 cr', unit: 'FY26 revenue (₹ crore)', x: ['Europe', 'United States', 'India', 'Rest of world'], series: [{ name: 'FY26', values: [FY26.geoCr.europe, FY26.geoCr.us, FY26.geoCr.india, FY26.geoCr.others].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 geography note' },
      { type: 'column', title: 'Fixed-price share rising: 51% (FY25) to 58% (Q1FY27)', unit: 'Fixed-price share of revenue (%)', x: ['FY25', 'Q1FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Fixed price', values: [51.0, 51.9, 54.4, 58.9, Q1.fixedPricePct], fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'Company presentations' },
    ] },
    { callout: '**Why this matters for the valuation:** ER&D (engineering research and development) work follows clients\' product budgets. Tata Elxsi is small (US$424 m of revenue) and concentrated in three industries that all cut spending at the same time in FY25-26. When budgets return it grows fast and margins rise sharply (FY22-23); when they shrink it has nowhere to hide.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from a Tata systems company to the market\'s favourite design-and-software stock, and back to ~21x earnings',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1989', 'Set up in Bengaluru as a Tata company; the name comes from Elxsi, a US computer maker, its original partner', 'The systems-integration legacy survives as the small SIS segment'],
      ['FY15-FY21', 'Revenue ₹849 cr → ₹1,826 cr (~13% a year); EBITDA margin 21-29%', 'Forward P/E mostly 14-26x'],
      ['FY22-FY23', 'Boom: revenue +35% and +27% as carmakers spent on EV and software-defined vehicles and media groups on streaming; EBITDA margin 31%', 'Share price ~₹2,650 (Mar-2021) to a ₹10,238 weekly peak (Aug-2022); forward P/E ~50-70x'],
      ['FY24', 'Growth slows to +13%; profit peaks at ₹792 cr', 'Margin starts to slip (29.5%)'],
      ['Apr-2025 (Q4FY25)', 'Revenue −5.3% QoQ in constant currency: JLR and other carmakers pause programs; a >US$100 m media consolidation deal and a €50 m SDV deal are won', 'The start of the de-rating'],
      ['Jul-2025 (Q1FY26)', 'Revenue −1.8% QoQ; US tariffs hit two medical-device clients; EBITDA margin 20.9%', 'Management promises margin recovery'],
      ['Sep-2025', 'Cyber attack shuts JLR\'s systems; projects due to start are pushed out', 'Transportation −0.5% CC in Q2FY26 instead of growth'],
      ['Nov-2025 (Q3FY26)', 'New Labour Codes: a one-off ₹95.7 cr provision; revenue +3.2% CC as JLR programs restart', 'FY26 EPS ₹100.88 reported, ₹112.14 before the charge'],
      ['Apr-2026', 'FY27 aim cut from double-digit to "high single digit" growth; aim of ~27% PBT margin in Q4FY27', 'Guidance credibility'],
      ['May-2026', 'CFO Gaurav Bajaj resigns; Nalin Rana appointed from 30-May-2026', 'New CFO for the recovery'],
      ['14/15-Jul-2026', 'Q1FY27: growth +6.5% YoY CC but EBIT margin −3.3 pts QoQ; the stock hits a 52-week low and six brokers cut targets to ₹3,000-3,500', 'Street turns Sell/Reduce'],
      ['30-Sep-2026', `Close ₹${n0(price)}`, `~70% below the Aug-2022 peak; ~${Math.round(price / X.epsSep28)}x our Sep-28E EPS`],
    ].map(r => r.map(rup)), source: 'AR FY26; company presentations and calls (Q4FY25-Q1FY27); Screener.in weekly prices; Business Today (15-Jul-2026)' } },
    { callout: '**What the history says:** Tata Elxsi\'s earnings and its multiple rose and fell together. The 2021-24 re-rating priced the boom as permanent; the 2025-26 de-rating has taken the multiple back to where it was before the boom. The question for the valuation is which history is "normal".' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & ER&D peers', kicker: 'Industry', title: 'Industry: Indian ER&D firms grew slowly in FY26; Tata Elxsi had the weakest three years but still the highest margin',
  blocks: [
    { p: `Four other listed Indian firms do mainly ER&D work: KPIT (car software), L&T Technology Services (LTTS, the largest, in our IT valuation set), Cyient (engineering and network services) and Tata Technologies (vehicle engineering for Tata Motors and JLR). Their clients' R&D budgets were cut in FY26, especially in European autos. Tata Elxsi's three-year revenue growth (${pc1(PG.TATAELXSI.cagr3)} a year, FY23-26) is the lowest of the five, but its Q1FY27 EBITDA margin (${PG.TATAELXSI.opm}%) is still the highest. On trailing P/E (${n1(P.TATAELXSI.pe)}x on FY26 earnings after the one-off charge) it is in the middle of the group. Tata Elxsi is not in our nine-name IT set (PLAYBOOK 7c), so its sector factor is the full set's median; the ER&D names are a sensitivity.` },
    { exhibit: { type: 'table', title: 'Listed Indian ER&D firms at the 30-Sep-2026 close', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', 'FY23-26 a year', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: erdRows, source: `Screener.in (rupee basis; growth includes acquisitions); trailing multiples at the NSE close on 30-Sep-2026 (asof-peers). Tata Elxsi market value on 6.2297 cr shares at ₹${n0(price)}.` } },
    { h: 'Themes that matter for Tata Elxsi' },
    { bullets: [
      `**Software-defined vehicles:** carmakers are moving R&D spend from hardware to software. Tata Elxsi has shifted to carmakers (OEMs, ${Q1.oemShareOfAutoPct}% of automotive revenue in Q1FY27) as Tier-1 suppliers' spending keeps shrinking (Q4FY26 call).`,
      '**European autos:** Europe is ~42% of revenue; German carmakers are cutting costs and Germany was weak again in Q1FY27 (call). US and Asian carmakers are where new deals are coming from (Japanese, US and Indian OEMs).',
      '**AI:** management sees no AI-led price cuts on renewals yet, but says clients\' AI spending is "curtailing R&D spend" (Q1FY27 call). ICICI Securities (15-Jul-2026) argues Tata Elxsi\'s portfolio is at high risk of automation.',
      '**Media consolidation:** mergers among broadcasters and telcos cut budgets in FY25-26 ("a bloodbath", Q2FY25 call) but also produce vendor-consolidation deals, which Tata Elxsi has been winning.',
      '**Medical devices:** large EU regulatory (MDR) programs ended, US tariffs hit two key clients in 2025 and new awards were delayed; the vertical shrank 15% in FY26 in constant currency.',
      '**US visas:** visa limits forced onsite delivery through subcontractors on US ramp-ups in Q1FY27, a cost that hits margins (call).',
    ].map(rup) },
  ],
};

module.exports = { business, history, industry, ...require('./TATAELXSI.part2b') };
