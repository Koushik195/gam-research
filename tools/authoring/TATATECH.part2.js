// TATATECH report, part 2: what the company does (Services vs Technology Solutions), history, the ER&D industry and peers.
// Segments, clients and deals, AI/SDV and people are in part2b (re-exported here).
const X = require('./TATATECH.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, A26, A25, PG, P, shortName, mcap, price, IPO, ES, RP } = X;
const erd = ['TATATECH', 'TATAELXSI', 'KPITTECH', 'CYIENT', 'LTTS'];
const erdRows = erd.map(s => { const g = PG[s], p = P[s]; return [s === 'TATATECH' ? '**Tata Technologies**' : shortName(s), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n0(s === 'TATATECH' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Tata Technologies does: engineers cars, aircraft parts and machines for other companies, and resells the software they design them with',
  blocks: [
    { p: `Tata Technologies sells engineering time and outcomes in two segments. **Services** (${(A26.servicesCr / A26.revenueCr * 100).toFixed(0)}% of FY26 revenue, ₹${n0(A26.servicesCr)} cr) is engineering research and development (ER&D) for product makers: designing a car's body, chassis and interiors, its electric powertrain, its electronics and the embedded software that runs it (the "software-defined vehicle"), plus manufacturing engineering and the digital systems (product-lifecycle management, PLM) that tie design to the factory. About ${Q1.autoShareOfServicesPct}% of Services is automotive; the rest is aerospace (aircraft structures and interiors; US$${Q1.aeroUsdM} m a quarter) and industrial heavy machinery (construction, farm and off-highway equipment; ~US$${Q1.ihmUsdM} m a quarter). **Technology Solutions** (${(A26.tsCr / A26.revenueCr * 100).toFixed(0)}%, ₹${n0(A26.tsCr)} cr) has two parts: reselling and implementing design and PLM software from Siemens, Dassault Systèmes and PTC, and education, mainly programs with state governments to upgrade industrial training institutes plus its iGETIT online-learning platform. Technology Solutions earns a lower, lumpier margin (${FY26.tsSegMarginPct}% segment margin in FY26 vs ${FY26.servicesSegMarginPct}% for Services).` },
    { exhibit: { type: 'table', title: 'Two segments (FY25, FY26 and Q1FY27)', head: ['Segment', 'What is in it', 'FY25 (₹ cr)', 'FY26 (₹ cr)', 'FY26 growth', 'Segment margin FY25 → FY26', 'Q1FY27 (US$ m, CC YoY)'], wide: [1], rows: [
      ['Services', 'ER&D for auto OEMs and Tier-1s (incl. Tata Motors, JLR, ES-Tec\'s VW-group work), aerospace, industrial heavy machinery', n0(A25.servicesCr), n0(A26.servicesCr), pc1((A26.servicesCr / A25.servicesCr - 1) * 100), `${FY25.servicesSegMarginPct}% → ${FY26.servicesSegMarginPct}%`, `${Q1.servicesUsdM} (+${Q1.servicesCcYoyPct}%)`],
      ['Technology Solutions', 'Resale and implementation of Siemens, Dassault and PTC software; education (state-government training programs, iGETIT)', n0(A25.tsCr), n0(A26.tsCr), pc1((A26.tsCr / A25.tsCr - 1) * 100), `${FY25.tsSegMarginPct}% → ${FY26.tsSegMarginPct}%`, `${Q1.tsUsdM} (+${Q1.tsCcYoyPct}%)`],
    ], source: 'AR FY26 segment note; FY25 quarterly presentations; Q1FY27 transcript' } },
    { pair: [
      { type: 'hbar', title: 'Anchor vs the rest: JLR alone ~24% of FY26 revenue', unit: 'FY26 revenue (₹ crore)', x: ['JLR', 'Tata Motors PV (parent)', 'Tata Motors CV', 'Other Tata companies', 'Non-Tata clients'], series: [{ name: 'FY26', values: [RP.fy26.jlrCr, RP.fy26.parentCr, RP.fy26.tmlCvCr, RP.fy26.otherGroupCr + RP.fy26.otherFellowCr, FY26.revenueCr - RP.fy26.totalCr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 related-party note' },
      { type: 'column', title: 'Client buckets, FY26 (last twelve months revenue)', unit: 'Number of clients', x: ['US$50 m+', 'US$10-50 m', 'US$5-10 m', 'US$1-5 m'], series: [{ name: 'Clients', values: [FY26.customers.over50m, FY26.customers.m10to50, FY26.customers.m5to10, FY26.customers.m1to5], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
    ] },
    { callout: '**Why this matters for the valuation:** ER&D work follows clients\' product cycles. Tata Technologies\' biggest clients are its own parent and sister company, so its growth tracks Tata Motors\' and JLR\'s engineering budgets more than the market. That is a stable base in good years and a single point of failure in bad ones (FY25-26).' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from Tata Motors\' in-house engineering unit to a listed ER&D firm; the stock has halved since its first day',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1994', 'Set up as Tata Motors\' engineering-services company', 'The anchor relationship that still drives ~45% of revenue'],
      ['FY22-FY24', 'Boom years: EV and vehicle programs for Tata Motors, JLR and VinFast; education and software resale rebound', 'Revenue ₹3,530 cr → ₹5,117 cr; EBITDA margin ~18%'],
      ['Oct-2023', 'TPG Rise Climate buys a stake from Tata Motors before the IPO (valuing the company at ~US$2 bn, Reuters)', 'Sets the private-market price'],
      [`22-24 Nov 2023`, `IPO at ₹${IPO.price} (band ₹${IPO.band}), ₹${n0(IPO.sizeCr)} cr, all offer for sale (Tata Motors, Alpha TC/TPG, Tata Capital Growth Fund I); ~${IPO.subscriptionX}x subscribed`, 'No new money for the company; the first Tata IPO in nearly 20 years'],
      ['30-Nov-2023', `Lists at ₹${n0(IPO.listingOpen)} (+${IPO.listingPremiumPct}%)`, `Opened at 60-75x forward earnings; the ₹${n0(price)} close on 30-Sep-2026 is ~41% below the first-day open`],
      ['FY25', 'The VinFast program ends; Tata Motors and JLR spend less', 'USD revenue roughly flat (rupee revenue +1.0%); the stock falls from ~₹1,100 to ~₹650'],
      ['Apr-Jun 2025', 'TPG Rise Climate sells ~6% in two block deals', 'Overhang removed; retail still holds a third'],
      ['Sep-2025', 'Cyber attack shuts JLR\'s plants; Tata Technologies cannot bill most of the JLR work for nearly a month', 'Q3FY26 EBITDA margin 14.1%'],
      ['1-Oct-2025', 'Tata Motors demerger: the passenger-vehicle company (TMPV) becomes the parent holding 53.35%', 'Same group control'],
      [`${X.shortDate(ES.completed)}`, `Completes ES-Tec (Wolfsburg; 300+ engineers; up to €${ES.valuationEurM} m) with a US$60 m loan`, 'First sizeable acquisition; access to VW-group programs'],
      ['May-2026', 'FY27 guidance: double-digit organic growth, exit FY27 above 18% EBITDA', 'Q1FY27 +25% YoY CC; the 18% was not repeated in July'],
    ], source: 'Company filings and AR FY26; IPO coverage (Business Standard, Chittorgarh, Angel One, Nov-2023); Reuters via Yahoo (Oct-2023); Business Standard and Business Today (TPG block deals, 2025); Q3FY26-Q1FY27 calls' } },
    { callout: '**What the history says:** the IPO price was set in a frenzy (69x subscribed, +140% on day one) and the company has since grown into a fraction of that valuation. Earnings since FY23 have depended on a handful of programs; FY27 is the first year in which growth comes from new non-Tata clients and an acquisition at the same time.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & ER&D peers', kicker: 'Industry', title: 'Industry: Indian ER&D firms had a weak FY26; Tata Technologies grew fastest in Q1FY27, but from the lowest base and with the most concentrated client list',
  blocks: [
    { p: `Four other listed Indian firms do mainly ER&D work: Tata Elxsi (design and embedded software, auto and media), KPIT (auto software), Cyient (engineering and network services) and L&T Technology Services (LTTS, the largest; in our IT valuation set). FY26 was weak for most of them as European auto budgets were cut and clients delayed programs; rupee revenue growth ranged from ${pc1(Math.min(...erd.map(s => PG[s].fy26)))} to ${pc1(Math.max(...erd.map(s => PG[s].fy26)))}. In Q1FY27 Tata Technologies grew fastest in rupees (${pc1(PG.TATATECH.q1yoy)} YoY, about a quarter of it ES-Tec) against a weak base. Its EBITDA margin (${PG.TATATECH.opm}%) sits between KPIT and Tata Elxsi. On valuation it is not cheap: its trailing P/E is ${n1(P.TATATECH.pe)}x against ${n1(P.KPITTECH.pe)}-${n1(P.CYIENT.pe)}x for the other ER&D names, partly because FY26 earnings were depressed by one-offs. Tata Technologies is not in our nine-name IT peer set (PLAYBOOK 7c), so its sector factor is the full set's; the ER&D names are a sensitivity.` },
    { exhibit: { type: 'table', title: 'Listed Indian ER&D firms at the 30-Sep-2026 close', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: erdRows, source: `Screener.in (consolidated, rupee basis; growth includes acquisitions: ES-Tec for Tata Technologies, Intelliswift for LTTS); trailing multiples at the NSE close on 30-Sep-2026 (asof-peers). Tata Technologies market value on 40.605 cr shares at ₹${n0(price)}.` } },
    { h: 'Themes that matter for Tata Technologies' },
    { bullets: [
      '**Software-defined vehicles (SDV):** carmakers are moving R&D spend from mechanical design to electronics and software. Tata Technologies\' embedded and software work grew 8.5% QoQ in Q1FY27, but Goldman Sachs argues its mix is still weighted to body and mechanical engineering, which grows slower and earns less.',
      '**EV slowdown and new-energy start-ups:** the VinFast and NIO programs showed how fast start-up clients can disappear; management now targets traditional OEMs and Tier-1s (Tenneco, a Japanese OEM, an off-highway OEM).',
      '**European auto stress:** German OEMs are restructuring, which hurts ES-Tec\'s near-term work but pushes more engineering to low-cost locations such as India.',
      '**Aerospace:** demand for engineering capacity is strong; Tata Technologies\' aerospace revenue grew 38% YoY in Q1FY27 and the target is ~US$100 m in two to three years, from ~US$40 m a year now.',
      '**Tariffs and JLR:** JLR sells heavily into the US; its engineering budget is the largest single swing factor for Tata Technologies.',
    ].map(rup) },
  ],
};

module.exports = { business, history, industry, ...require('./TATATECH.part2b') };
