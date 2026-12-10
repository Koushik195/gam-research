// Mphasis report, part 2: business, history, industry. The central question and tailwind test are in part2a.
const X = require('./MPHASIS.ctx2');
const { n0, n1, rup, SQ, A26, A25, Q1, FY26, EX, VERT, VN, PG, qq } = X;
const PEERG = ['MPHASIS', 'TCS', 'INFY', 'HCLTECH', 'WIPRO', 'TECHM', 'LTM', 'PERSISTENT', 'COFORGE', 'LTTS'];
const last = qq('Q1FY27'), sh = k => A26[k + 'Usd'] / A26.usdRevM * 100;

const business = {
  id: 'business', nav: 'What Mphasis does', kicker: 'The business', title: 'A US$1.8 bn IT-services firm for US banks and insurers: two-thirds of revenue from financial services, 84% from the Americas',
  blocks: [
    { p: `Mphasis builds, modernises and runs software and back-office processes for large US enterprises. **Application services are ${A26.servicePct.apps}% of FY26 revenue**, business process services ${A26.servicePct.bps}% (incl. US mortgage services through Digital Risk) and infrastructure services ${A26.servicePct.infra}%. By industry, **Banking & Financial Services is ${n1(sh('bfs'))}%** and Insurance ${n1(sh('ins'))}%: together two-thirds of the company. Technology, Media & Telecom is ${n1(sh('tmt'))}%, Logistics & Transportation has shrunk to ${n1(sh('log'))}% and Others (healthcare, retail) ${n1(sh('oth'))}%. The **Americas are ${A26.geoPct.americas}%** of revenue, EMEA ${A26.geoPct.emea}%, India ${A26.geoPct.india}%. Revenue is concentrated: **the top client was ${Q1.topClientPct}% of Q1FY27 revenue and the top ten ${last.top10Pct}%** (PL, BOBCAPS); one client group was over 10% of revenue in both FY25 and FY26 (AR FY26). The "Direct" business (clients served directly) is ${FY26.directShare}% of revenue; the old channel through HP/DXC, once the core of Mphasis, is now ~2%. ${n0(Q1.headcount)} people at Jun-2026; 60% of revenue is earned onsite (largely the US), and 44% of FY26 revenue was fixed price (~32% in FY25: fixed-price revenue grew 56%) as large deals shift to outcome-based pricing.` },
    { pair: [
      { type: 'hbar', title: 'Banking and insurance are two-thirds of revenue', unit: 'Share of FY26 revenue (%, US$, all channels)', x: VERT.map(k => VN[k]), series: [{ name: 'Share', values: VERT.map(k => Math.round(sh(k) * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Banking & Financial Services', source: 'Q4FY26 investor presentation (FY26 vertical revenue, US$ m)' },
      { type: 'hbar', title: 'Five-sixths of revenue from the Americas', unit: 'Share of FY26 revenue (%)', x: ['Americas', 'EMEA', 'India', 'Rest of world'], series: [{ name: 'Share', values: [A26.geoPct.americas, A26.geoPct.emea, A26.geoPct.india, A26.geoPct.row], fmt: 'pct' }], labels: 'all', highlight: 'Americas', source: 'AR FY26 (geographic revenue note)' },
    ] },
    { exhibit: { type: 'table', title: 'Scale, clients and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Revenue', `₹${n0(FY26.revenueRsM / 10)} cr / US$${n0(FY26.usdRevM)} m in FY26 (+${FY26.usdGrowthPct}% USD, +${FY26.ccGrowthPct}% CC; Direct +${FY26.directCcPct}% CC); Q1FY27 ₹${n0(Q1.revRsM / 10)} cr / US$${Q1.usdRevM} m (+${Q1.usdYoY}% YoY USD, +${Q1.ccYoY}% CC)`],
      ['Clients', `Top client ${Q1.topClientPct}%, clients 2-5 ${Q1.top2to5Pct}%, 6-10 ${Q1.top6to10Pct}% of Q1FY27 revenue (PL); in FY26 Mphasis added clients in the US$20 m+ (4), US$50 m+ (2), US$75 m+ (1) and US$100 m+ (1) bands`],
      ['People', `${n0(Q1.headcount)} at Jun-2026 (+${Q1.headcountAdd} in the quarter); utilisation and attrition no longer disclosed (last utilisation 83% incl. trainees, Q3FY26)`],
      ['Orders', `Net new TCV US$${n0(FY26.tcvUsdM)} m in FY26 (+68%, ${FY26.tcvAiPct}% AI-led); US$${Q1.tcvUsdM} m in Q1FY27, the fifth quarter in a row above US$400 m; pipeline a record, +${Q1.pipelineYoY}% YoY`],
      ['AI and platforms', 'Mphasis.ai unit (FY24), NeoCrux and NeoZeta for AI-led modernisation and software delivery (FY25), NeoIP platform (FY26), Continuum AI via TAP (Apr-2026), TRIA platform (Jun-2026); ~70% of the pipeline is "AI-led"'],
      ['Mortgage', 'Digital Risk (US mortgage processing and risk services) sits in BFS/business process services; revenue not disclosed separately; "Mortgage incl. Digital Risk" was the largest goodwill unit at Mar-25 (₹1,040 cr)'],
      ['Owner', `BCP Topco IX (Blackstone funds and co-investors) ${X.BX.stake['Jun-26']}%, down from 55.45% at Mar-24`],
    ].map(r => r.map(rup)), source: 'Q1FY27 results, deck and call; Q4FY26 deck and call; AR FY26; PL and BOBCAPS Q1FY27 notes (client shares)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From HP\'s captive channel to a Blackstone-owned direct business, and now a slow Blackstone exit',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Jun-2000', 'Mphasis formed by the merger of Mphasis Corp (US) and BFL Software (Bengaluru)', 'Mid-sized Indian IT exporter'],
      ['2006-2008', 'EDS takes control (Jun-2006); HP buys EDS (Aug-2008)', 'For a decade much of revenue came through HP/EDS; this "DXC channel" is now ~2%'],
      ['Sep-2016', 'Blackstone buys HP\'s controlling stake (deal of up to US$1.1 bn)', 'Pivot to the Direct business, BFS and insurance'],
      ['Jan-2017', 'Nitin Rakesh becomes CEO', 'Direct-led growth; market value ~US$1.7 bn then, ~US$7.4 bn at Apr-2026 (AR FY26)'],
      ['Apr-2021', 'Holding moves to BCP Topco IX (Blackstone with ADIA, UC Investments and others; up to US$2.8 bn)', 'Owner at ~56%; start of our five-year valuation window'],
      ['FY22', 'Blink UX acquired (~₹522 cr); ₹27 special dividend', 'Design capability; dividend payout 100% that year (Screener)'],
      ['FY24', 'Revenue −3.8% (US$1,609 m); Mphasis.ai unit launched', 'The weak year in the window; EPS ₹82.3 vs ₹86.9'],
      ['Jun-2024', 'Blackstone sells 15.1% at ₹2,363 (₹6,736 cr)', 'Promoter stake 55.5% → 40.4%; secondary sale, no new shares'],
      ['FY25-FY26', 'Customer-contract purchases: EDZ, tsQs, Locate (US$8.5-27 m each); NeoIP launched', 'Revenue bought at ~1-1.2x with staff transferred; customer intangibles amortised over ~4 years'],
      ['Nov-2025', 'Blackstone sells 9.46% (floor ~₹2,570); Labour Codes notified', 'Stake → 30.6%; ₹35.5 cr pre-tax exceptional charge in Q3FY26'],
      ['Apr-Jul 2026', 'TAP (Continuum AI) and OKIN bought; TRIA platform launched; Red Oak contract signed (up to US$28 m)', 'TAP earn-out ~35 bp of EBIT for ~2 years; Red Oak in Q2FY27 revenue'],
      ['Oct-2026', 'Nitin Rakesh\'s new five-year term begins (approved at the 23-Jul-2026 AGM)', 'Continuity of the strategy'],
    ].map(r => r.map(rup)), source: 'AR FY26 (corporate history, notes 6, 15, 32); Q1FY27 results notes; Business Standard (Jun-2024 and Apr-2016); Free Press Journal / Moneyworks4me (Nov-2025)' } },
    { exhibit: { type: 'table', title: 'One-off items in reported profit (₹ crore, Screener exceptional line)', head: ['Year', 'Pre-tax', 'What'], wide: [2], rows: EX.rows.map(r => [r.fy, String(r.pre), rup(r.what)]), source: 'Screener schedules; FY26 results (exceptional item Rs35.5 cr; profit before exceptional items Rs1,889 cr)' } },
    { callout: `**Per-share data:** Mphasis has a ₹10 face value and no splits or bonuses in the window, so Screener's EPS history needs no restating. Blackstone's sales were secondary (no new shares), so the per-share base is unbroken. Screener's FY26 EPS (₹${n1(X.EPS26)}) is on issued shares; the company's ₹${FY26.epsBasic} uses weighted shares; ₹${n1(X.EPS26ADJ)} is our Screener-basis EPS before the Labour Codes charge. Screener puts the exceptional item and FX revaluation gains in "other income"; hedge results are inside revenue.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A slow market being repriced by AI; Mphasis grew with the mid-tier in FY26 after lagging in FY24',
  blocks: [
    { p: 'Indian IT services sell to a mature, slow-growing global market. Since FY24 the mid-tier (Persistent, Coforge, LTM, Mphasis) has grown faster than TCS, Infosys and Wipro by winning vendor consolidations and large deals that matter more to a smaller base. Mphasis\'s own market is narrower: US banks, mortgage lenders and insurers. Its revenue fell in FY24 as these clients cut discretionary projects; since FY25 they have been spending again on modernising old core systems, data and AI. AI cuts both ways: it creates modernisation work (Mphasis\'s pitch) and shrinks the effort needed for maintenance and testing, which Mphasis also sells.' },
    { exhibit: { type: 'table', title: 'Forces acting on IT services (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Mphasis'], wide: [2], rows: [
      ['AI-led productivity (coding, testing, maintenance)', 'Headwind to effort-based revenue', 'Management says part of the gain is passed to clients and part reinvested; "not pure deflation"'],
      ['AI-led modernisation of legacy estates', 'Tailwind', '~70% of the pipeline is AI-led; NeoZeta/NeoIP/TRIA are the tools'],
      ['Vendor consolidation at large banks', 'Tailwind for share-gainers', 'BFS pipeline +100% YoY; contract purchases from tail vendors (Red Oak)'],
      ['US mortgage cycle', 'Depends on rates', 'Digital Risk volumes rise and fall with mortgage activity'],
      ['Global capability centres', 'Mixed', 'Some work in-sourced; Aokah stake and ROW +6% QoQ in Q1FY27 from GCC work'],
      ['Rupee', 'Tailwind to EBIT, lagged by hedges', 'Hedge losses ₹130.5 cr in FY26 and ₹83.3 cr in Q1FY27 inside revenue'],
    ].map(r => r.map(rup)), source: 'Company calls and filings; GAM Research' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: Mphasis +17.5% YoY in rupees, mid-pack', unit: 'Revenue growth, Jun-2026 quarter, YoY (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'Growth', values: PEERG.map(s => Math.round(PG[s].q1yoy * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Mphasis', source: 'Screener.in (consolidated revenue; Coforge includes Encora)' },
      { type: 'hbar', title: 'FY23-26: ~5% a year, behind most peers', unit: 'Revenue growth, FY23-26, a year (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'CAGR', values: PEERG.map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Mphasis', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

module.exports = { business, history, industry, ...require('./MPHASIS.part2a') };
