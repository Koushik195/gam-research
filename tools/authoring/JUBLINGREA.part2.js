// Jubilant Ingrevia report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JUBLINGREA.ctx');
const { C, D, n0, n1, SA } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const fy26 = SA.find(a => a.fy === 'FY26');

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'Three businesses under one roof: a pyridine-and-CDMO franchise, a vitamin maker and an acetyls commodity arm',
  blocks: [
    { p: rup(C.business.what) },
    { p: `${rup(C.business.scale)} ${rup(C.business.positions)}` },
    { exhibit: { type: 'table', title: 'The three segments in FY26', head: ['Segment', 'What it sells', 'Revenue (₹ cr)', 'Segment EBITDA (₹ cr)', 'Margin', 'Economics'], wide: [1, 5], rows: [
      ['Specialty Chemicals', 'Pyridine, picolines and ~60 derivatives; diketene derivatives; cosmetic actives; CDMO (agro, pharma, semiconductor)', n0(fy26.scRev), n0(fy26.scOp), n1(fy26.scOp / fy26.scRev * 100) + '%', 'World #1 in pyridine by sales; base pyridine is a China-priced commodity, derivatives and CDMO are customer-specific'],
      ['Nutrition & Health Solutions', 'Vitamin B3 (niacin, niacinamide: feed, food, cosmetic grades), vitamin B4 (choline chloride, CBT), premixes', n0(fy26.nhsRev), n0(fy26.nhsOp), n1(fy26.nhsOp / fy26.nhsRev * 100) + '%', 'Backward-integrated into beta-picoline from its own pyridine plant; prices swing with feed demand and Chinese supply'],
      ['Chemical Intermediates', 'Acetic anhydride, ethyl acetate, acetaldehyde, bio-acetic acid', n0(fy26.ciRev), n0(fy26.ciOp), n1(fy26.ciOp / fy26.ciRev * 100) + '%', 'India\'s largest merchant acetic-anhydride seller (75%+); a spread business on acetic acid and ethanol'],
      { hl: true, cells: ['**Group**', '', `**${n0(fy26.rev)}**`, `**${n0(fy26.ebitdaOp)}** (operating)`, `**${n1(fy26.ebitdaOp / fy26.rev * 100)}%**`, 'Unallocated costs and other income reconcile segments to the group'] },
    ], source: 'Q4FY26 presentation (26-May-2026); Q1FY27 call; Screener.in' } },
    { p: rup(C.business.mix) },
    { callout: '**So what:** three-quarters of segment EBITDA now comes from Specialty Chemicals, and inside it the growth is in CDMO and derivatives. But nearly half of revenue (Nutrition and Intermediates) is still priced by global commodity markets, which is why group earnings halved in FY23-24 and why one quarter (Q1FY27) can jump 40% on an acetic-acid spike.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Five years as a listed company: a demerger, a boom, a bust and a strategy called Pinnacle',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, rup(t)]), source: 'AR FY21 (30-Aug-2021); Q4FY23, Q4FY24, Q4FY26 presentations; AR FY26; exchange filing reported 4-Oct-2024 (Indian Chemical News)' } },
    { callout: '**Impact on the numbers:** FY21 consolidated accounts carry only two months (Feb-Mar 2021) of the demerged business, so FY22 is the first comparable year, and the house window for the stock\'s own multiple starts in April 2021, two weeks after listing. There have been no share issues since the demerger (15,92,81,139 shares), no minorities and no large acquisitions (Remidex: ₹16 cr). The FY24 EPS of ₹11.5 is a trough year under the house rule and is left out of the own-multiple median.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Four markets, four cycles: Chinese pyridine, vitamin prices, acetic acid and CDMO outsourcing',
  blocks: [
    { exhibit: { type: 'table', title: 'What drives each market', head: ['Market', 'What matters'], wide: [1], rows: [
      ['Pyridine and picolines', rup(D.industry.pyridine)],
      ['Vitamins B3 and B4', rup(D.industry.nutrition)],
      ['Acetyls', rup(D.industry.acetyls)],
      ['CDMO (agro, pharma)', rup(D.industry.cdmo)],
    ], source: rup(D.industry.src) } },
    { p: 'Indian specialty chemicals de-rated hard from the 2021-22 boom. On 30-Sep-2026 the six usable listed peers (SRF, Navin Fluorine, PI Industries, Deepak Nitrite, Vinati Organics, Clean Science) traded at trailing P/Es 14-45% below their own five-year medians (median move ' + X.pc1(X.sector) + '). Margins across the sector remain below their pre-2022 levels; the Gulf conflict of 2026 lifted some petrochemical-linked prices, which helped acetyls but raised power, fuel and freight costs (Q1FY27 call).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach the company?', title: 'Tailwind test: CDMO and China+1 reach Jubilant; the commodity cycles cut both ways',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwinds and whether they reach Jubilant Ingrevia', head: ['Tailwind', 'Reaches the company?', 'Evidence'], wide: [2], rows: [
      ['Innovators moving supply out of China (agro, pharma CDMO)', 'Yes', 'US$300 mn+ agro-intermediate contract (Oct-2024), plant built in 14 months, supplies from Mar-2026; 25+ confirmed molecules (~₹1,500 cr peak), funnel 100+ (₹3,500 cr+)'],
      ['Agrochemical recovery', 'Partly', 'Management (Jul-2026): agro "stable", recovering "gradually"; the innovator deferred part of Q1 volume when raw materials spiked'],
      ['Pharma outsourcing and pyridine derivatives', 'Yes', 'Pharma ~34% of FY26 revenue; pharma CDMO pipeline 3x after US/EU roadshows; derivatives prices holding'],
      ['Cosmetics / human nutrition (niacinamide)', 'Yes', 'New 5,000 t cosmetic-grade plant at ~50% of envisaged volume, 70%+ by end-FY27; Remidex premixes'],
      ['Electronics / semiconductor chemicals', 'Not yet', '10+ customers, 15+ products in pipeline, a lab being built at Greater Noida; "long lead time to scale up"'],
      ['Chinese overcapacity easing', 'No', 'Base pyridine prices still under pressure (Q1FY27); China ~2.5-3 lakh t vs Jubilant ~50,000 t'],
      ['Higher acetic-acid prices (Gulf conflict)', 'Yes, temporarily', 'Chemical Intermediates EBITDA ₹57 cr in Q1FY27 vs ₹17 cr a year earlier; PL: "any reversal in prices could adversely impact segment margins"'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; Investor Day (6-Mar-2025); PL (24-Jul-2026)' } },
    { callout: '**Verdict:** the structural tailwind (CDMO and China+1) does reach Jubilant, but it is concentrated in one large agro contract and a pipeline whose value management estimates itself. The rest of the 2026 improvement is price, which is cyclical.' },
  ],
};

module.exports = { business, history, industry, tailwind };
