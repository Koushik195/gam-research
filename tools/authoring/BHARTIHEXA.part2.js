// Bharti Hexacom report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./BHARTIHEXA.ctx');
const { C, D, n0, n1, yr, Q1, QS, A26 } = X;
const QN = QS.map(q => q.q);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Airtel in two circles: Rajasthan and the North-East, 29.9 m customers, sold under the Airtel brand on Airtel\'s systems',
  blocks: [
    { p: `Bharti Hexacom holds the telecom licences and spectrum for two of India's 22 licensed circles: Rajasthan, and the North-East (Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland and Tripura; Assam is a separate circle). It was incorporated in 1995 as Hexacom India; Bharti Airtel took a majority in 2004 and owns 70% today. Customers see only "Airtel": the brand, the app, the plans, the 5G network design, procurement, IT and customer care are the group's, and Hexacom pays for them through related-party contracts (up to ₹4,200 cr a year with Airtel and ₹2,000 cr with Indus Towers approved at the 2026 AGM; brand royalty up to ₹70 cr for FY27). What Hexacom owns is the circle business: ${n1(Q1.mobileSubsM)} m mobile customers, ${n0(Q1.homesSubsK)}k home broadband customers, 26,889 towers' worth of radio sites (most towers rented), 2,090 MHz of spectrum and ₹2,694 cr of government instalments on it.` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from (FY26)', head: ['Part', 'What it is', 'Revenue', 'EBITDA margin (company basis)'], wide: [1], rows: [
      ['Mobile services', 'Prepaid and postpaid voice and data, 2G/4G/5G; in-roaming from other operators; enterprise mobility', `₹${n0(A26.mobileRev)} cr (96%)`, `${A26.mobileMargin}% (Q1FY27 ${Q1.mobileMargin}%)`],
      ['Homes, office & other', 'Fibre-to-the-home and fixed-wireless (FWA) broadband, IPTV, fixed-line, small office connectivity, in 121 cities', `₹${n0(A26.homesRev)} cr (4%)`, `${A26.homesMargin}% (Q1FY27 ${Q1.homesMargin}%)`],
      ['Inter-segment', 'Eliminations', `₹${n0(A26.elimRev)} cr`, '–'],
      { hl: true, cells: ['**Total**', '', `**₹${n0(A26.totalRev)} cr**`, `Screener basis ${n1(A26.screenerEbitda / A26.totalRev * 100)}%`] },
    ], source: 'Company quarterly reports (Q4FY26, Q1FY27); Screener.in' } },
    { pair: [
      { type: 'column', title: 'Smartphone data customers: 74% → 80% of the base', unit: '% of mobile customers', x: QN, series: [{ name: 'Smartphone share', values: QS.map(q => q.smartphonePct), fmt: 'pct' }], labels: 'ends', min: 60, max: 85, source: 'Company quarterly reports' },
      { type: 'column', title: 'Data use per customer: 25.7 GB → 36.2 GB a month', unit: 'GB per customer per month', x: QN, series: [{ name: 'GB/month', values: QS.map(q => q.dataGbPerUser), fmt: 'n1' }], labels: 'all', source: 'Company quarterly reports' },
    ] },
    { callout: '**So what:** Hexacom is not an independent challenger; it is the listed slice of Airtel\'s machine in two circles. Its economics follow Airtel\'s pricing decisions and the industry\'s, its costs are partly set by contracts with its parent and with Indus Towers, and its strategy (5G, fibre, FWA, convergence) is the group\'s. What an investor buys is focus on two circles with lower data and broadband penetration than India, and none of Airtel\'s Africa, data-centre or enterprise exposure.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 1995 circle licensee, Airtel-controlled since 2004, listed in 2024 when the government sold half its stake',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1995 / 2004', 'Incorporated as Hexacom India; Bharti Airtel acquires a majority and renames it Bharti Hexacom', 'Run as part of Airtel since then; TCIL (Government of India) kept 30%'],
      ['FY19-FY21', 'Price war and large exceptional charges (Screener other income −₹2,158 cr in FY20)', 'Net losses of ₹722 / 2,716 / 1,034 cr; net worth fell from ₹5,768 cr to ₹1,986 cr'],
      ['Oct-2021', 'Telecom reform package: moratorium on spectrum and AGR dues', 'AGR dues moved into deferred payment liabilities; first instalment ₹338 cr paid on 31-Mar-2026'],
      ['FY22-FY24', '4G build-out, 2021/2022 spectrum auctions, 5G roll-out (FY24 capex ₹2,024 cr)', 'Net debt incl. leases ₹7,800-8,100 cr; EBITDA margin 34% → 47%'],
      ['Apr-2024', 'IPO: TCIL sells 7.5 cr shares (15%) at ₹570 (₹4,275 cr); listed 12-Apr-2024', 'No money to the company; Airtel 70%, TCIL 15%, public 15%'],
      ['2024', '2024 spectrum auction; Jul-2024 industry tariff increases', 'Net debt up to ₹8,479 cr at Sep-24; ARPU ₹205 → ₹241 in two quarters'],
      ['FY25', 'Net exceptional gain ₹213 cr (waiver of interest on AGR-linked licence fee, less levies)', 'PAT ₹1,494 cr incl. the gain'],
      ['FY26', 'Bank debt (₹875 cr of CP and term loans) repaid; dividend raised to ₹18', 'Net debt excl. leases ₹2,030 cr (0.44x EBITDAaL); Q1FY27 ₹960 cr'],
      ['Aug-2026', 'Airtel withdraws its ₹299 entry prepaid plan (₹349 becomes the entry 28-day plan)', 'Lifts ARPU from Q2FY27; may cost some low-end customers'],
    ], source: 'Company quarterly reports; AR FY26 (notes 15, 28); Business Standard (IPO, 26-Mar-2024); Light Reading (20-Aug-2026)' } },
    { callout: '**Pattern:** the history that matters is regulatory and pricing history, not corporate deals. The government is both a creditor (₹2,694 cr of DPL) and, through TCIL, a 15% shareholder that has been trying to sell since 2024.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian mobile: three private operators and BSNL; pricing has been disciplined but the next tariff round has not come',
  blocks: [
    { p: `${D.industry.structure} In the June-2026 quarter ARPU was ₹264 at Airtel, ₹215.8 at Jio and ₹177 at Vi; Hexacom's ₹259 is close to Airtel's. ${D.industry.pricing}` },
    { p: `${D.industry.circles} In Rajasthan Hexacom's revenue share went from 41.0% (FY24) to 43.4% (FY26); in the North-East from 54.0% to 57.9% (TRAI AGR data, as quoted in AR FY26).` },
    { exhibit: { type: 'table', title: 'What moves the industry and how it reaches Hexacom', head: ['Driver', 'State at 30-Sep-2026', 'Effect on Hexacom'], wide: [1, 2], rows: [
      ['Tariffs', 'Last industry round Jul-2024; Airtel cut its entry plan in Aug-2026; Jio protects Prime users to Sep-2027', 'Each 10% on ARPU is ~₹900 cr of revenue a year at a very high incremental margin'],
      ['Vodafone Idea', 'Loss-making; government dues relief and equity conversion', 'A weak Vi feeds share gains; a recapitalised, aggressive Vi would not'],
      ['Jio IPO', 'Being prepared', 'Jio may prefer higher ARPU before listing, or keep entry prices low to hold share'],
      ['5G and FWA', '5G in both circles; FWA devices dearer in 2026 (memory chips)', 'Homes growth slowed in Q1FY27 (75k adds)'],
      ['Spectrum', 'TRAI auction recommendations out; no auction date', 'A purchase would add DPL; Hexacom has no immediate expiries disclosed'],
      ['Energy', 'Diesel prices up in 2026', 'Energy ₹205 cr in Q1FY27 (−10.5% YoY on solar); the diesel effect is still to come'],
    ], source: 'Q1FY27 call (5-Aug-2026); Light Reading (20-Aug-2026); AR FY26 MD&A; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the telecom tailwind reach Hexacom? Yes, fully: it is priced by Airtel and its circles are the least penetrated',
  blocks: [
    { verdicts: [
      ['Tariff repair', 'Yes', 'Hexacom ARPU tracks Airtel\'s (₹259 vs ₹264 in Q1FY27); Airtel sets the plans.', 'Gets every hike in full.'],
      ['Smartphone upgrades', 'Yes', '80% of customers on smartphones vs 72% at Mar-24; Rajasthan and the North-East lag the national average.', 'Longer runway than Airtel\'s metro circles.'],
      ['Data growth', 'Yes, not paid for', 'Usage +23% YoY to 36.2 GB a month, but unlimited plans mean usage is not billed.', 'Needs price architecture repair to monetise.'],
      ['Home broadband', 'Partly', '0.92 m homes; fibre in 121 cities, FWA elsewhere; 15-17 of India\'s 400 key broadband cities are in its circles.', 'Real growth, small base, cash negative after capex.'],
      ['Enterprise, data centres', 'No', 'These sit with the parent (Q1FY27 call).', 'Hexacom is a consumer telco only.'],
    ], head: ['Tailwind', 'Reaches Hexacom?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company quarterly reports; Q1FY27 call; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
