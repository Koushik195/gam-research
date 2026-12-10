// HEXT report, part 2b: verticals and clients, deals and AI moves, people, moat scorecard. As of 30-Sep-2026.
const X = require('./HEXT.ctx');
const { C, SG, UB, VK, usd, usdGrowth, n0, n1, Q2, H1 } = X;
const VN = SG.verticalsNew, OLD = SG.annualUsd.verticalsOld, GEO = SG.annualUsd.geo;
const sh = k => VN.inrM.Q2CY26[VN.keys.indexOf(k)] / VN.inrM.Q2CY26.reduce((s, x) => s + x, 0) * 100;

const verticals = {
  id: 'verticals', nav: 'Verticals & clients', kicker: 'Segments', title: 'Seven verticals: healthcare and manufacturing growing fast, financial services and travel dragging',
  blocks: [
    { p: `Hexaware reorganised its verticals from Q1CY26 (High Tech & Professional Services split into Professional Services and a small Technology, Products & Platforms unit, with some clients moved). In Q2CY26 two verticals grew strongly in US dollars: Healthcare & Insurance (+${VN.usdYoYPctQ2CY26[1]}% YoY) and Manufacturing & Consumer (+${VN.usdYoYPctQ2CY26[2]}%), with Banking +${VN.usdYoYPctQ2CY26[4]}%. Financial Services, the largest, grew only ${VN.usdYoYPctQ2CY26[0]}%: a US government-sponsored mortgage enterprise (GSE) cut its vendors to three and Hexaware's work there fell ~40-45% over four quarters before stabilising in Q2. Travel & Transportation fell ${Math.abs(VN.usdYoYPctQ2CY26[5])}% (an airline client cut spending as fuel costs rose) and Professional Services ${Math.abs(VN.usdYoYPctQ2CY26[3])}%. Client concentration is moderate: the top 5 are ${Q2.top5Pct}% of revenue and the top 20 ${Q2.top20Pct}%, and the number of US$50 m+ clients rose from 3 to 4 in CY25.` },
    { exhibit: { type: 'table', title: 'Verticals: size, growth and what we model', head: ['Vertical', 'Q2CY26 share', 'Q2CY26 US$ YoY', 'H1CY26 US$ m', 'GAM H2 vs Q2 level', 'GAM CY27E / CY28E growth', 'GAM CY28E US$ m'], rows: [
      ...VK.map(k => [UB.names[k], `${n1(sh(k))}%`, `${VN.usdYoYPctQ2CY26[VN.keys.indexOf(k)] >= 0 ? '+' : ''}${VN.usdYoYPctQ2CY26[VN.keys.indexOf(k)]}%`, n1(UB.h1Cy26UsdM[k]), `${UB.h2VsQ2Pct[k] >= 0 ? '+' : ''}${UB.h2VsQ2Pct[k]}%`, `${UB.growthPct[k][1]}% / ${UB.growthPct[k][2]}%`, n0(usd[2][k])]),
      { hl: true, cells: ['**Total**', '**100%**', '**+6.1%**', `**${n1(H1.usdRevenueM)}**`, '**+2.3%**', `**${n1(usdGrowth[1])}% / ${n1(usdGrowth[2])}%**`, `**${n0(usd[2].tot)}**`] },
    ], source: 'Q2CY26 presentation (INR shares applied to reported US$ revenue); GAM estimates. CY26E US$ growth +' + n1(usdGrowth[0]) + '%.' } },
    { pair: [
      { type: 'hbar', title: 'CY25 by vertical (old names): Financial Services largest', unit: 'US$ m, CY25', x: OLD.names, series: [{ name: 'CY25', values: OLD.cy25, fmt: 'num' }], labels: 'all', source: 'Q4CY25 presentation' },
      { type: 'column', title: 'Geography: Americas three-quarters of revenue', unit: 'US$ m', x: GEO.names, series: [{ name: 'CY24', values: GEO.cy24, fmt: 'num' }, { name: 'CY25', values: GEO.cy25, fmt: 'num' }], labels: 'all', source: 'Q4CY25 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Client pyramid, Q2CY26 (TTM revenue)', head: ['US$75 m+', 'US$50 m+', 'US$20 m+', 'US$10 m+', 'US$5 m+', 'US$1 m+'], rows: [[Q2.clients['75m'], Q2.clients['50m'], Q2.clients['20m'], Q2.clients['10m'], Q2.clients['5m'], Q2.clients['1m']]], source: 'Q2CY26 presentation. Two accounts crossed US$100 m in CY25 (one in CY24); no client is 10% of revenue (AR CY25).' } },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals & AI moves', kicker: 'Deals', title: 'Deals and AI moves: plenty of consolidation wins, ramps that keep slipping',
  blocks: [
    { exhibit: { type: 'table', title: 'Recent deals, acquisitions and AI moves', head: ['When', 'What', 'Why it matters'], wide: [1, 2], rows: [
      ['Jul-2025', 'SMC Squared (US/India): builds and runs global capability centres for clients', 'A fee stream from the GCC trend that otherwise takes work away'],
      ['Nov-2025', 'CyberSolve (identity and access management, ~230 people)', 'Adds a security niche; part of the CY25 ₹1,334 cr deal spend with SMC'],
      ['Jan-2026', 'Zero License offer (RapidX module): replace SaaS products with AI-built software', 'A new, potentially large demand pool; still early'],
      ['Q1CY26', 'Wins: a speaker manufacturer\'s global ITO + BPO; a large bank\'s phase-two consolidation; a European bank\'s down-select to two vendors; an airline\'s legacy modernisation', 'Ramps from late Q2 and H2; the basis for "exit CY26 at double digits"'],
      ['Q2CY26', 'A client rebadging deal (structured as an acquisition for tax): +0.5 pt to CY26 growth; two "strategic AI partner" RFP wins (US$0.3-2 m)', 'Shows the type of growth now on offer: inorganic-like and small AI deals'],
      ['Q2CY26', 'Delays: two Middle East ramps (a telecom rebadge and a bank), one in North America, one in Europe', 'The reason for the guidance cut to 6-7% CC'],
      ['21-Aug-2026', 'AI Day (Chennai): Agentverse, 900+ agents in production, tokenomics pricing', 'Stock +7.7% intraday on 24-Aug; brokers raised targets'],
      ['2026', 'New centres in GIFT City (Gujarat) and Bogotá (Colombia); ERP cut-over completed', 'Costs now, delivery capacity later'],
    ], source: 'Q1CY26 and Q2CY26 calls, AR CY25, AI Day coverage (Business Today, 24-Aug-2026)' } },
  ],
};

const people = {
  id: 'people', nav: 'People', kicker: 'People', title: 'People: ~34,500 staff, low attrition, twelve straight quarters of IT hiring',
  blocks: [
    { p: `Headcount was ${n0(Q2.headcount)} at Jun-26 (${n0(C.profile.itEmployees)} in IT, ${n0(C.profile.bpsEmployees)} in BPS), up from 33,844 at Dec-25. IT headcount has risen for 12 straight quarters (Q2CY26: +~180); BPS fell in Q1CY26 and added ~530 people in Q2CY26 ahead of seasonal H2 volumes. IT voluntary attrition is ${Q2.itAttritionPct}%, among the lowest in the industry, and utilisation ${Q2.utilisationPct}% (incl. ~80 bp from no longer counting staff who work on platforms; 83-84% guided). Employee cost is ~59% of revenue. Revenue per employee is ~US$47,000 a year (Q2CY26 annualised), low for the sector because of the BPS mix.` },
    { exhibit: { type: 'table', title: 'People metrics', head: ['', 'Dec-25', 'Jun-26'], rows: [
      ['Total headcount', '33,844', n0(Q2.headcount)], ['IT voluntary attrition (TTM)', '11%', `${Q2.itAttritionPct}%`], ['Utilisation (IT)', '–', `${Q2.utilisationPct}%`], ['Women in workforce', '34.3%', '–'],
    ], source: 'Q2CY26 presentation; AR CY25' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Moat', title: 'Moat: a good operator in a crowded mid-tier; no structural edge we can prove',
  blocks: [
    { verdicts: [
      ['Client relationships', 'Moderate', `${Q2.clients['10m']} clients above US$10 m; consolidation wins at existing clients; but a top GSE client cut its work ~40-45%.`, 'Sticky, but not immune to down-selects.'],
      ['Delivery and automation platforms', 'Moderate-strong', 'Tensai, RapidX, Amaze, Agentverse; ten years of automation-first selling.', 'Helps win consolidations; peers are catching up fast.'],
      ['Cost position', 'Strong', 'Attrition ~11%, utilisation ~84-85%, asset-light.', 'Lets it bid low; margins still 13-14% EBIT, below Infosys/HCLTech.'],
      ['Scale', 'Moderate', 'US$1.5 bn of revenue, similar to Persistent and Coforge (~US$1.7-1.9 bn in FY26), against ~US$5 bn at LTM and US$10-30 bn at the top tier.', 'Big enough for consolidation short-lists; can be shut out of the largest deals.'],
      ['Pricing power', 'Weak', 'AI renewals at +50% volume for +10% revenue; per-outcome pricing still a pilot.', 'Deflation lands on the vendor first.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (Hexaware filings and calls; peer data to Sep-2026)' },
    { callout: '**Honest verdict:** Hexaware is a well-run, cost-efficient mid-tier vendor whose automation story is genuinely ahead of many peers. That earns it a place on consolidation short-lists, not pricing power. In our numbers its edge shows up as steady 6-8% dollar growth, not as the double-digit growth the AI narrative implies.' },
  ],
};

module.exports = { verticals, deals, people, moat };
