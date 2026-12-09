// Persistent report, part 2: business, history, industry, the AI question (the central question) and tailwind test.
const X = require('./PERSISTENT.ctx2');
const { C, D, n0, n1, rup, SRC, SQ, A26, Q1, FY26, EX, SEGS, SN, PG, price, eps, epsSep28, impliedG, usdGrowth, F5A, fwdAdj, SG } = X;
const PEERG = ['PERSISTENT', 'TCS', 'INFY', 'HCLTECH', 'WIPRO', 'TECHM', 'LTM', 'COFORGE', 'MPHASIS', 'LTTS'];
const last = SQ.at(-1);

const business = {
  id: 'business', nav: 'What Persistent does', kicker: 'The business', title: 'A US$1.7 bn engineering-led IT firm: software companies, banks and healthcare, 80% in North America',
  blocks: [
    { p: `Persistent started in 1990 building software for software companies (outsourced product development) and still earns its premium there: product and platform engineering, data and AI, cloud migration, and enterprise platforms (Salesforce, ServiceNow, Snowflake, Databricks and others). It also owns or co-develops some software IP, notably around IBM products, whose licence revenue is mixed with third-party software resold inside services contracts (not disclosed separately). It reports three units: **Software, Hi-Tech & Emerging Industries ${n1(A26.sw)}% of FY26 revenue**, BFSI ${n1(A26.bfsi)}% and Healthcare & Life Sciences ${n1(A26.hls)}%. **North America is ${A26.na}% of revenue**, India ${A26.in}%, Europe ${A26.eu}% and the rest of the world ${A26.row}%. The largest client (a Hi-Tech company) was ${A26.top1}% of FY26 revenue (${SG.annual[1].top1}% in FY25), the top five ${A26.top5}% and the top ten ${A26.top10}%; ${n0(last.headcount)} people, 85% of the effort delivered from India.` },
    { pair: [
      { type: 'hbar', title: 'Software & Hi-Tech is the largest unit', unit: 'Share of FY26 revenue (%)', x: SEGS.map(k => SN[k]), series: [{ name: 'Share', values: SEGS.map(k => A26[k]), fmt: 'pct' }], labels: 'all', highlight: 'Software, Hi-Tech & Emerging', source: 'Q4FY26 fact sheet' },
      { type: 'hbar', title: 'Four-fifths of revenue from North America', unit: 'Share of FY26 revenue (%)', x: ['North America', 'India', 'Europe', 'Rest of world'], series: [{ name: 'Share', values: [A26.na, A26.in, A26.eu, A26.row], fmt: 'pct' }], labels: 'all', highlight: 'North America', source: 'Q4FY26 fact sheet' },
    ] },
    { exhibit: { type: 'table', title: 'Scale, clients and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Revenue', `₹${n0(FY26.revenueRsM / 10)} cr / US$${n0(FY26.usdRevM)} m in FY26 (+${FY26.usdGrowthPct}% USD, +${FY26.ccGrowthPct}% CC); Q1FY27 ₹${n0(Q1.revRsM / 10)} cr / US$${Q1.usdRevM} m (+${Q1.usdYoY}% YoY)`],
      ['Clients', `${last.clients1m} clients over US$1 m a year (TTM), 4 over US$75 m, 8 at US$20-50 m; top client ${A26.top1}% (FY26), top 10 ${last.top10}% (Q1FY27)`],
      ['People', `${n0(last.headcount)} employees; utilisation ${last.utilPct}% (incl. trainees); attrition ${last.attritionPct}% (TTM)`],
      ['Orders', `TCV US$${n0(last.tcvM)} m in Q1FY27 (record; new business US$${n0(last.newTcvM)} m), US$3,031 m over twelve months; ACV US$1,932 m TTM (+16.8%)`],
      ['AI and IP', 'SASVA (AI-led software engineering), GenAI Hub, iAURA; 139 patent filings; partners incl. NVIDIA, Microsoft, Google, Databricks, Snowflake, Anthropic, OpenAI; ~US$8-9 m a year capitalised on platforms'],
      ['IBM', '24-year relationship: engineering on IBM products, some owned IBM-acquired assets, a Sell-With-IBM motion; just under 10% of staff on the IBM portfolio (AR FY26)'],
      ['Pending deal', 'Nagarro SE (Munich; CY25 revenue EUR999 m, 18,000 staff): offer at EUR81 a share, minimum acceptance met 17-Sep-2026, closing expected Q4CY26/Q1CY27'],
    ].map(r => r.map(rup)), source: 'Q1FY27 and Q4FY26 fact sheets; Q1FY27 and Q4FY26 calls; AR FY26; Sep-2026 investor presentation' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From product-engineering boutique to a five-year growth run, and now a cross-border takeover',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1990', 'Founded in Pune by Dr Anand Deshpande to build software for software companies', 'Product-engineering DNA; still the largest unit'],
      ['Apr-2010', 'Listed on NSE and BSE', 'US$127 m revenue in FY10'],
      ['FY11-FY20', 'IP-led "Alliance" business built around IBM software products alongside services', 'USD growth slowed to 2-5% a year in FY18-20; EPS flat at ~₹18-22 (post-split basis)'],
      ['2020', 'Sandeep Kalra becomes CEO; push into large deals, BFSI and healthcare', 'USD growth 13% (FY21), 35% (FY22), 35% (FY23)'],
      ['FY22-FY23', 'Acquisitions: Capiot, Software Corporation International / SCI Fusion 360, Data Glove, MediaAgility, Starfish Associates, Arrka', '~₹1,050 cr spent; earn-outs later cut (₹146 cr credit FY25, ₹14 cr FY26)'],
      ['Mar-2024', 'Share split, ₹10 to ₹5 face value (2-for-1)', 'Per-share history restated; no effect on value'],
      ['Nov-2025', 'Labour Codes notified', '₹89 cr pre-tax exceptional charge in Q3FY26'],
      ['Jun-2026', 'US$650 m+, 6.5-year deal with an existing US technology client; Nagarro takeover offer (26-Jun)', 'Record TCV in Q1FY27; the largest acquisition by far'],
      ['Sep-2026', 'Nagarro minimum acceptance met (17-Sep); EGM called for an equity raise of up to US$450 m', 'Closing expected Q4CY26/Q1CY27'],
    ].map(r => r.map(rup)), source: 'AR FY26; fact sheets; Nagarro deal call (28-Jun-2026) and Sep-2026 investor presentation' } },
    { exhibit: { type: 'table', title: 'One-off items in reported profit (₹ crore, Screener exceptional line)', head: ['Year', 'Pre-tax', 'After tax', 'What'], wide: [3], rows: EX.rows.map(r => [r.fy, String(r.pre), String(r.post), rup(r.what || 'Earn-out remeasurements and small gains, inside other income')]), source: 'Screener schedules; AR FY26 notes 54 and 56' } },
    { callout: `**Per-share data:** Screener restates prices and EPS for the Mar-2024 split (FY23 EPS ₹60.2, half the old ₹10-basis figure; no break in the weekly price series), so all per-share figures here are on the ₹5 basis and one share count (15.775 cr in issue at 30-Sep-2026). Persistent's own EPS (₹${FY26.epsBasic} for FY26) uses weighted shares net of the ESOP trust's holding and runs ~1% above Screener's ₹118.2. Screener puts the FY26 Labour Codes charge and FX gains in "other income", and FX losses (Q1FY27: ₹105 cr) in expenses.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A slow market being repriced by AI; engineering-led mid-tier firms have taken share',
  blocks: [
    { p: 'IT services is a ~US$1.5 trillion global market growing ~4-5% a year in dollars. Since FY24 the mid-tier (Persistent, Coforge, LTM, Mphasis) has grown faster than TCS, Infosys and Wipro, winning vendor consolidations and large deals that matter more to a smaller base. Persistent\'s particular market, engineering for software and technology companies, is where generative and agentic AI is adopted first: clients are building AI products (more engineering work) and using AI to write and test code (fewer engineers per project). Both are happening at once.' },
    { exhibit: { type: 'table', title: 'Forces acting on IT services (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Persistent'], wide: [2], rows: [
      ['AI-led productivity in software engineering', 'Headwind to effort-based revenue', 'Hi-Tech clients adopt first; renewals priced for fewer people; SASVA is Persistent\'s answer'],
      ['AI product build-outs at technology clients', 'Tailwind', 'The US$650 m+ deal and data/AI platform work'],
      ['Vendor consolidation and large deals', 'Tailwind for share-gainers', 'TTM bookings US$3.0 bn; more US$100 m+ accounts'],
      ['US macro and tariffs; Middle East war', 'Uncertain', 'Persistent has almost no Middle East exposure; US discretionary spend matters more'],
      ['Global capability centres in India', 'Mixed', 'Some work in-sourced; India revenue partly GCC set-ups (Q1FY27 +22.5% QoQ)'],
      ['Rupee', 'Tailwind to EBIT', 'Hedged ~US$500 m at ₹93.3; the effective rate lags spot'],
    ].map(r => r.map(rup)), source: 'Company calls and fact sheets; GAM Research' } },
    { pair: [
      { type: 'hbar', title: 'Q1FY27: Persistent and Coforge grew fastest in rupees', unit: 'Revenue growth, Jun-2026 quarter, YoY (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'Growth', values: PEERG.map(s => Math.round(PG[s].q1yoy * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Persistent', source: 'Screener.in (consolidated revenue; Coforge includes acquisitions)' },
      { type: 'hbar', title: 'FY23-26: ~21% a year, three times the large caps', unit: 'Revenue growth, FY23-26, a year (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'CAGR', values: PEERG.map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Persistent', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

module.exports = { business, history, industry, ...require('./PERSISTENT.part2a') };
