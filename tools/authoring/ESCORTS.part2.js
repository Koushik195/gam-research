// Escorts Kubota report, part 2: what the company does, history and corporate actions, the industry, tailwind test.
const X = require('./ESCORTS.ctx');
const { C, D, A26, A25, n0, n1, eh } = X;
const IN = D.industry;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'Two businesses: tractors (85% of revenue) and construction equipment (15%), now under Kubota',
  blocks: [
    { p: `Escorts Kubota makes tractors under three brands (Farmtrac, the higher-horsepower and 4WD line; Powertrac, the value line; and Kubota, brought in when Kubota's two Indian joint ventures were merged into the company from Apr-2023), sells engines, spares, implements and Kubota agri solutions (harvesters, rice transplanters), and makes construction equipment (pick-and-carry cranes, where it leads, backhoe loaders, mini-excavators, compactors). In FY26 it sold ${n0(A26.tractors)} tractors (${n0(A26.domestic)} in India, ${n0(A26.exports)} exported) and ${n0(A26.ce)} construction machines. The railway-equipment division (brakes, couplers, ~₹913 cr of revenue in FY25) was sold to Sona Comstar on 1-Jun-2025 for ₹1,600 cr. Plants are in Faridabad (Haryana); a greenfield plant is planned at YEIDA (Uttar Pradesh). A captive tractor-finance company (EKFL) started lending in 2024-25.` },
    { exhibit: { type: 'table', title: 'The two segments (FY26, standalone)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'EBIT margin', 'What drives it'], wide: [4], rows: [
      ['Agri Machinery: tractors', n0(A26.agriRev * 0.81), '69%', '12.6% (whole segment)', `${n0(A26.tractors)} tractors; realisation ~₹${n1(X.real26 / 1e5)} lakh; >40HP 66% of volume`],
      ['Agri Machinery: non-tractor', n0(A26.agriRev * 0.19), '16%', '(in the segment)', 'Spares and service, engines, implements, Kubota agri solutions, component exports (~₹160-170 cr)'],
      ['Construction Equipment', n0(A26.ceRev), '15%', `${A26.ceEbitPct}% (FY25 ${A25.ceEbitPct}%)`, `${n0(A26.ce)} machines; pick-and-carry crane share ${A26.pncShare}%`],
      { hl: true, cells: ['**Total (standalone)**', '**11,473**', '100%', '', 'Consolidated ₹11,540 cr incl. subsidiaries'] },
    ], source: 'Q4FY26 presentation pp.21-25 (non-tractor:tractor revenue 19:81 applied to Agri Machinery revenue)' } },
    { callout: '**So what:** this is a single-cycle business. Tractors drive ~85% of revenue and almost all profit; construction equipment is low-margin (5-13% EBIT by quarter) and has its own cycle. The railway business, the one counter-cyclical, high-margin leg (PBT ₹189 cr on ₹913 cr revenue in FY25), has been sold.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the Nanda family to Kubota: five corporate actions that changed the share count and the numbers',
  blocks: [
    { p: 'Escorts was founded in 1944 by the Nanda brothers and became one of India\'s first tractor makers. Since 2020 Kubota has moved from a 10% investor to the controlling shareholder. Each step changed the per-share numbers, which matters for reading the history: until FY24 about 2.14 crore shares (16% of those issued) were held by the company\'s own welfare trust, and Screener counts them in its EPS while the company does not.' },
    { exhibit: { type: 'table', title: 'Corporate actions and their effect on the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['Mar-2020', 'Kubota buys ~10% via a preferential issue; Escorts takes 40% of Kubota Agricultural Machinery India', 'Share count up; cash in'],
      ['18-Feb-2022', 'Kubota\'s second preferential allotment: 93.6 lakh shares at ₹2,000 (₹1,872.7 cr), then an open offer; Kubota becomes joint promoter; renamed Escorts Kubota', '₹1,855 cr net cash in, ₹545 cr used by Mar-2026 (AR FY26)'],
      ['Nov-2022', 'Sale of the Tadano Escorts crane JV stake', '₹53 cr loss (FY23 exceptional)'],
      ['FY24', 'Capital reduction cancels the 2.14 cr welfare-trust shares', 'Issued shares 13.19 cr → 11.05 cr; Kubota to ~54%; no change to EPS on the company\'s basis'],
      ['Apr-2023 (approved Aug-2024)', 'Escorts Kubota India and Kubota Agricultural Machinery India merged in; 13.8 lakh shares issued to Kubota', 'FY24 restated: +~18,500 Kubota-brand tractors, revenue ₹8,850 cr → ₹9,804 cr'],
      ['1-Jun-2025', 'Railway Equipment Division sold to Sona Comstar (₹1,600 cr); Faridabad land and building sold to Sona (₹110 cr)', 'Railway shown as discontinued from FY25; FY26 gains ₹1,004 cr + ₹65 cr after tax'],
      ['24-Mar-2026', '~154 acres allotted at YEIDA (UP) for a greenfield plant', 'Capex ₹850-900 cr in FY27; ~₹2,000 cr in total'],
    ], source: 'AR FY22-FY26; Q4FY26 presentation p.28' } },
    { callout: `**For valuation:** we measure the stock's past P/E on the company's EPS before one-offs (e.g. FY23 ₹${n1(eh('FY23').exEps)} vs Screener's ₹48.3), because the price never gave the welfare trust's shares a claim on profit. On Screener's EPS the history looks ~20% more expensive in FY21-FY23.` },
  ],
};

const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'Indian tractors: a record 11.6 lakh in FY26, a deficient monsoon in 2026',
  blocks: [
    { p: `India is the world's largest tractor market by units. Domestic sales grew ${IN.tractorsFY26.growthPct}% to a record ~11.6 lakh in FY26, helped by good rains in 2025, higher support prices, government procurement and a GST cut on tractors in Sep-2025 (Sep-Mar FY26 +31%). Q1FY27 was another record (${n0(IN.q1fy27.domestic)}, +${IN.q1fy27.growthPct}%), led by the south (+33%). The market is concentrated: Mahindra & Mahindra (Mahindra and Swaraj) holds ~${IN.shares.mmFY26}%, followed by Sonalika, TAFE, Escorts Kubota (${IN.shares.escortsFY26}% in FY26) and John Deere. Exports (~1.06 lakh in FY26) are dominated by >40HP tractors where Escorts is small. Demand is a chain: rainfall → crops → farm incomes and credit → tractor purchases. The 2026 monsoon ended at ${IN.monsoon2026.pctLpa}% of the long-period average (south ${IN.monsoon2026.south}%), the fourth-lowest since 2001 (IMD, 30-Sep-2026).` },
    { exhibit: { type: 'table', title: 'Industry and Escorts volumes', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'Apr-Aug 2026'], rows: [
      ['Domestic industry', '9.40 lakh', '11.60 lakh (+23.5%)', '2.86 lakh', '3.39 lakh (+18.6%)', 'n.a.'],
      ['Escorts domestic', n0(A25.domestic), `${n0(A26.domestic)} (+14.9%)`, '28,848', '35,457 (+22.9%)', '53,174 (+22.6%)'],
      ['Escorts share', '11.8%', '10.9%', '10.1%', '10.5%', ''],
      ['Escorts exports', n0(A25.exports), `${n0(A26.exports)} (+33.8%)`, '1,733', '1,405 (−18.9%)', '2,491 (−11.6%)'],
    ], source: 'Q4FY26 presentation pp.20-21; Q1FY27 presentation p.15; tractorgyan (1-Sep-2026)' } },
    { callout: '**So what:** the cycle was at a peak in FY26 and the first half of FY27. The industry fell in FY24 (a weak 2023 monsoon) and a 13% shortfall in 2026 rain points to a slower rabi season; management\'s FY27 guide is only mid-single-digit growth, which implies a decline in Sep-Mar after +19% in Q1.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the farm tailwind reach Escorts? Partly: it grew slower than the industry in FY26',
  blocks: [
    { verdicts: [
      ['Mechanisation (labour scarcity, rising wages)', 'Yes', 'A long structural runway for tractors of all sizes', 'Supports mid-single-digit industry growth over a cycle'],
      ['FY26 boom (rain, GST cut)', 'Partly', 'Industry +23.5%, Escorts domestic +14.9%: growth came from the south and west where Escorts is weak (~6% share in the south)', 'Share fell 0.9pt; the boom helped Escorts less than peers'],
      ['Southern push (Shaurya, Digitrac 4WD, Kubota MU)', 'Starting', 'South share +0.5-0.6pt in Q1FY27; 4WD gap in 35-50HP being filled', 'Q1FY27 share +0.4pt overall'],
      ['Captive finance (EKFL)', 'Starting', '10-12% penetration where offered (~250 dealers); 40-50% of dealers by FY27', 'Helps share in weak markets'],
      ['Exports via Kubota', 'Not yet', 'Exports 5% of volume, −11.6% Apr-Aug 2026; North America from FY28', 'A FY28-29 option, not in near-term earnings'],
      ['Infrastructure (construction equipment)', 'Yes, small', 'Served industry +23% in Q1FY27; management +12-15% for FY27', 'CE is 15% of revenue at 5-13% EBIT'],
    ], head: ['Tailwind', 'Reaches Escorts?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q4FY26 and Q1FY27 presentations and call (3-Aug-2026)' },
  ],
};

module.exports = { business, history, industry, tailwind };
