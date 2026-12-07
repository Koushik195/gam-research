// Bharti Hexacom report, part 3: mobile (customers × ARPU), homes (fibre + FWA), competitive-advantage scorecard.
const X = require('./BHARTIHEXA.ctx');
const { F, SA, QS, Q1, bld, n0, n1, yr, MB, HB } = X;
const QN = QS.map(q => q.q);
const A26 = yr('FY26');

const mobile = {
  id: 'mobile', nav: 'Mobile: customers × ARPU', kicker: 'Segment: mobile', title: `Mobile (96% of revenue): ${n1(Q1.mobileSubsM)} m customers at ₹${Q1.arpu}; our FY27-29E revenue ₹${bld.map(r => n0(r.mob)).join(' / ')} cr rests on one more tariff round`,
  blocks: [
    { p: `Mobile revenue was ₹${n0(A26.mobileRev)} cr in FY26 (+8.3%) and ₹${n0(Q1.mobileRev)} cr in Q1FY27 (+9.3% YoY). It is almost exactly customers × ARPU × 12 plus ~₹500-600 cr of other mobile revenue (in-roaming, enterprise mobility): FY26 average customers of 28.26 m × ARPU of ₹250.5 × 12 = ₹8,495 cr. Customer growth is slow (28.1 m at Mar-25, 29.0 m at Jun-26) and seasonal (a net loss of 110k in Q2FY26, +210k in Q1FY27); churn was 2.0-2.6% a month. ARPU did the work: ₹205 in Q1FY25, ₹241 two quarters after the Jul-2024 tariff round, then ₹246-259 from mix (smartphones, postpaid, larger packs). The segment margin rose from 48.0% (Q1FY25) to 55.3% (Q1FY27) because network, energy and tower costs grew far slower than revenue.` },
    { exhibit: { type: 'table', title: 'Our mobile build', head: ['', 'FY26', ...F.years], rows: [
      ['Average customers (m)', '28.26', ...bld.map(r => n1(r.subs))],
      ['ARPU (₹/month, average)', '250.5', ...bld.map(r => n0(r.arpu))],
      ['ARPU growth', '+9%', ...bld.map((r, i) => X.pc((r.arpu / (i ? bld[i - 1].arpu : 250.5) - 1) * 100))],
      ['Other mobile revenue (₹ cr)', '~516', ...bld.map(r => n0(r.other))],
      { hl: true, cells: ['**Mobile revenue (₹ cr)**', `**${n0(A26.mobileRev)}**`, ...bld.map(r => `**${n0(r.mob)}**`)] },
      ['EBITDA margin (company basis)', `${A26.mobileMargin}%`, ...F.years.map((_, i) => n1(F.seg.mobile.adjEbitda[i] / F.seg.mobile.revenue[i] * 100) + '%')],
      ['Mobile EBITDA (₹ cr)', n0(A26.mobileEbitda), ...F.seg.mobile.adjEbitda.map(n0)],
    ], source: 'FY26 from the company quarterly reports; FY27-29E GAM. MOSL (5-Aug-2026): consumer ARPU ₹270 / 301 / 322, mobility revenue ₹9,950 / 11,270 / 12,410 cr.' } },
    { p: MB._arpuWhy },
    { pair: [
      { type: 'column', title: 'Monthly churn: 1.8-3.2%; up to 2.3% in Q1FY27', unit: '% of customers a month', x: QN, series: [{ name: 'Churn', values: QS.map(q => q.churnPct), fmt: 'n1' }], labels: 'all', source: 'Company quarterly reports' },
      { type: 'column', title: 'Mobile revenue by quarter: +29% in two years', unit: '₹ crore', x: QN, series: [{ name: 'Mobile revenue', values: QS.map(q => Math.round(q.mobileRev)), fmt: 'num' }], labels: 'ends', source: 'Company quarterly reports' },
    ] },
    { callout: '**What would make us wrong:** if no tariff round comes before FY28, ARPU grows only from mix (~4-5% a year, Airtel management\'s own estimate). Our bear case uses that: mobile revenue growth ~4 points lower each year and a 2.5-point lower margin. If a 15% hike comes in Q3FY27 (MOSL), FY28E EBITDA is ~5% above ours.' },
  ],
};

const homes = {
  id: 'homes', nav: 'Homes broadband', kicker: 'Segment: homes', title: `Homes: 0.92 m customers (+83% YoY) and a 40% margin, but only 5% of revenue and still cash-negative after capex`,
  blocks: [
    { p: `Homes, office and other services earned ₹${n0(A26.homesRev)} cr in FY26 (+51%) and ₹${n0(Q1.homesRev)} cr in Q1FY27 (+61%). Customers rose from 321k (Jun-24) to 918k (Jun-26) as fibre reached 121 cities and fixed wireless (FWA, broadband over 5G to a home router) covered the rest. ARPU has slipped from ₹514 to ₹482 as cheaper FWA and entry fibre plans grew. Segment EBITDA margin rose to 39.7% in Q1FY27, but segment capex (₹160 cr in the quarter, ₹504 cr in FY26) is three times its EBITDA, so the business consumed ₹110 cr of cash in Q1FY27 alone. In Q1FY27 net adds halved to 75k: management tightened acquisition quality and FWA routers became dearer as memory-chip prices rose; it said the opportunity is unchanged.` },
    { pair: [
      { type: 'column', title: 'Homes revenue by quarter', unit: '₹ crore', x: QN, series: [{ name: 'Homes revenue', values: QS.map(q => q.homesRev), fmt: 'n1' }], labels: 'all', source: 'Company quarterly reports' },
      { type: 'line', title: 'Homes ARPU drifts down as FWA grows', unit: '₹ per customer per month', x: QN, series: [{ name: 'Homes ARPU', values: QS.map(q => q.homesArpu), fmt: 'num' }], labels: 'ends', min: 400, max: 550, source: 'Company quarterly reports' },
    ] },
    { exhibit: { type: 'table', title: 'Our homes build', head: ['', 'FY26', ...F.years], rows: [
      ['Average customers (000)', '~660', ...bld.map(r => n0(r.hSubs))],
      ['ARPU (₹/month)', '~484', ...bld.map(r => n0(r.hArpu))],
      { hl: true, cells: ['**Revenue (₹ cr)**', `**${n0(A26.homesRev)}**`, ...bld.map(r => `**${n0(r.hom)}**`)] },
      ['EBITDA margin', `${A26.homesMargin}%`, ...F.years.map((_, i) => n1(F.seg.homes.adjEbitda[i] / F.seg.homes.revenue[i] * 100) + '%')],
    ], source: `GAM Research. ${HB._why}` } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real but borrowed. The scale, brand and network are Airtel\'s; Hexacom\'s own edge is its position in the North-East',
  blocks: [
    { verdicts: [
      ['Spectrum and licences', 'Strong', '2,090 MHz in two circles; only three private holders; auctions are lumpy and expensive.', 'High barrier to new entry.'],
      ['Network', 'Strong', '26,889 towers, 96,012 broadband base stations, 96.5% population coverage; terrain in the North-East favours whoever built first.', 'Hard to copy quickly.'],
      ['Brand and distribution', 'Strong (Airtel\'s)', 'Airtel brand under royalty; same plans and app as Airtel.', 'Borrowed, not owned.'],
      ['Pricing power', 'Industry-level', 'ARPU moves with industry rounds; Hexacom cannot price alone.', 'No company-specific pricing edge.'],
      ['Market position', 'Strong in NE, contested in Rajasthan', 'Revenue share 57.9% NE, 43.4% Rajasthan; Rajasthan "far more competitively heated".', 'Gains have slowed in FY26 (NE flat).'],
      ['Cost position', 'Good', 'Group procurement, solar sites, network sharing with Airtel.', 'Margin close to Airtel India\'s wireless business but still below it (55.3% vs 60.8%, MOSL).'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company quarterly reports; AR FY26; Q1FY27 call; MOSL (5-Aug-2026)' },
    { callout: '**Verdict:** a wide moat at the industry level (three operators, scarce spectrum) and a good position inside it, but nothing Hexacom owns that its parent does not control. Minority investors get Airtel-quality economics in two circles, on Airtel\'s terms.' },
  ],
};

module.exports = { mobile, homes, moat };
