// Timken India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TIMKEN.ctx');
const { C, D, A, n0, n1, b } = X;
const F26 = C.fy26, EM = F26.endMarkets, EM25 = F26.endMarketsFY25, ONE = C.fy25OneOffs, RP = C.relatedParty;
const sh = v => Math.round(v / F26.revenueSA * 100), g = k => `${EM[k] >= EM25[k] ? '+' : ''}${n1((EM[k] / EM25[k] - 1) * 100)}%`;
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Heavy-duty roller bearings for rail, trucks, process plants and the Timken group; no ball bearings',
  blocks: [
    { p: `Timken India makes and sells anti-friction bearings and related products under one reported segment. It makes **tapered roller bearings** (its parent's invention, used in truck axles, tractors, gearboxes and rail wheels) and **rail bearings** at Jamshedpur, **spherical and cylindrical roller bearings** (for steel mills, cement, mining, wind gearboxes) at its new Bharuch plant, and buys in the rest of the Timken range from group plants to resell. It also repairs large bearings (Raipur) and, through Timken GGB (bought in Dec-2025), sells plain and polymer bearings. About 65% of FY26 revenue was made in India and 35% imported (CMD, Q4FY26 call). It does not make ball bearings for cars, two-wheelers or appliances, which are about two-thirds of India's bearing market.` },
    { exhibit: { type: 'table', title: 'Revenue by end-market, FY26 (₹ crore, standalone)', head: ['End-market', 'What it is', 'FY26', 'Share', 'FY25', 'Growth'], wide: [1], rows: [
      ['Rail', 'Wagon, locomotive and coach bearings for Indian Railways and wagon builders', n0(EM.rail), sh(EM.rail) + '%', n0(EM25.rail), g('rail')],
      ['Mobile & others', 'Heavy trucks, tractors, off-highway (backhoes, excavators)', n0(EM.mobile), sh(EM.mobile) + '%', n0(EM25.mobile), g('mobile')],
      ['Distribution', 'Industrial and automotive aftermarket through distributors', n0(EM.distribution), sh(EM.distribution) + '%', n0(EM25.distribution), g('distribution')],
      ['Process industries', 'Steel, cement, mining, wind gearboxes, other heavy plant OEMs', n0(EM.process), sh(EM.process) + '%', n0(EM25.process), g('process')],
      ['Exports (intercompany)', 'Sales to Timken group companies, mainly the US', n0(EM.exports), sh(EM.exports) + '%', n0(EM25.exports), g('exports')],
      ['Export incentives', '', n1(EM.incentives), '1%', n1(EM25.incentives), ''],
      { hl: true, cells: ['**Standalone revenue**', '', `**${n0(F26.revenueSA)}**`, '100%', n0(F26.revenueSAFY25), `+${n1((F26.revenueSA / F26.revenueSAFY25 - 1) * 100)}%`] },
      ['Timken GGB and consolidation', 'Plain bearings (subsidiary from Dec-2025, pooled from FY25)', n1(F26.revenueCons - F26.revenueSA), '', n1(F26.revenueConsFY25 - F26.revenueSAFY25), ''],
      { hl: true, cells: ['**Consolidated revenue**', '', `**${n0(F26.revenueCons)}**`, '', n0(F26.revenueConsFY25), `+${n1((F26.revenueCons / F26.revenueConsFY25 - 1) * 100)}%`] },
    ], source: 'Q4FY25 and Q4FY26 call transcripts (end-markets); AR FY26 (standalone and consolidated revenue). FY25 exports include ₹27.5 cr of APA revenue.' } },
    { callout: `**So what:** no end-market is more than a quarter of revenue, which smooths the cycle. But the mix also explains the margin: rail and process carry engineered products; the mobile OEMs negotiate hard, and the exports (${sh(EM.exports)}%) are sold to the parent at transfer prices it sets.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From Tata Timken to a 51% Timken subsidiary, with ABC Bearings and GGB folded in',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || 'Screener.in']), source: 'Company filings and call transcripts as cited' } },
    { p: `**Impact on the numbers.** (1) The 2018 ABC Bearings merger added the Bharuch plant and raised the share count to 7.52 cr; there have been no share changes since. (2) Timken GGB was bought from a group company, so the accounts were restated as if Timken had always owned it from 01-Apr-2024: FY25 onward is consolidated (₹${n1(F26.revenueConsFY25 - F26.revenueSAFY25)} cr of FY25 revenue, ₹${n1(F26.revenueCons - F26.revenueSA)} cr in FY26), earlier years are standalone. Screener marks those years "(S)", which broke the house forward-P/E tool (see Valuation). (3) FY25 EPS includes ₹${n1(ONE.epsImpact)} a share of one-offs: ₹${n1(ONE.bapaRevenue)} cr of revenue from the bilateral Advance Pricing Agreement on FY20-24 exports and a ₹${n1(ONE.taxReversal)} cr tax-provision reversal (AR FY25). (4) FY25's ₹36 dividend (₹271 cr paid in FY26) was a one-off; the regular dividend is ₹2.5.` },
    { callout: '**Why it matters for valuation:** core FY25 EPS was ~₹53.8, not ₹61.5, so earnings have been flat for three years, not down in FY26. We use core EPS for the historical multiple, which raises it (the market paid the same price for less recurring profit).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Bearings in India: a ball-bearing market with a growing industrial tail, dominated by MNC subsidiaries',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: `${D.industry.competition} ${D.industry.risks}` },
    { callout: '**Our read:** the industrial share of India\'s bearing demand should grow as steel, cement, mining, wind and rail capacity is built, which favours Timken\'s heavy roller bearings over the ball-bearing makers. But the large listed rivals (SKF, Schaeffler) are also localising, and imports cap pricing at the low end.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Timken?', title: 'Partly: process, trucks and exports yes; rail not lately; profit not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Timken', 'Verdict'], wide: [1], rows: [
      ['Industrial capex (steel, cement, mining, wind)', `Process revenue +${n1((EM.process / EM25.process - 1) * 100)}% in FY26 and +31% in Q1FY27 (metals projects, wind gearboxes)`, '**Yes**'],
      ['Rail modernisation (wagons, Vande Bharat, freight corridors)', `Rail +17% in FY25 but +${n1((EM.rail / EM25.rail - 1) * 100)}% in FY26 and +2% in Q1FY27; 'government buying is slow' (CMD); new line from Dec-2026`, '**Not lately**'],
      ['Truck, tractor and off-highway cycle', `Mobile +${n1((EM.mobile / EM25.mobile - 1) * 100)}% in FY26, +18% in Q1FY27; tractors +11% in FY26 (AR)`, '**Yes**'],
      ['China+1 / US tariffs on Chinese tapers', `Exports +${n1((EM.exports / EM25.exports - 1) * 100)}% in FY26, +22% in Q1FY27, US-led (CMD)`, '**Yes, at the parent\'s discretion**'],
      ['Import substitution (Make in India, BIS)', 'Bharuch SRB/CRB: ₹80 cr in FY26, ~₹50 cr in Q1FY27; BIS certificates for CRB/TRB rollers', '**Starting**'],
      ['Conversion into profit', `EBITDA margin ${n1(A.ebitdaMargin[b - 1])}% → ${n1(A.ebitdaMargin[b])}% in FY26; EPS flat FY24-26 before one-offs`, '**Not yet**'],
    ], source: 'Call transcripts FY25-Q1FY27; AR FY26; Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };
