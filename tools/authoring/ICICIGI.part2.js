// ICICI Lombard report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ICICIGI.ctx');
const { C, K, Q1, SG, n0, n1, shortDate } = X;
const P = C.profile, QA = SG.quarterly.find(q => q.q === 'Q1FY26'), QB = SG.quarterly.find(q => q.q === 'Q1FY27');
const g = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 1000) / 10).toFixed(1)}%`;
const DECK = 'Company investor presentations Q4FY26 (15-Apr-2026) and Q1FY27 (15-Jul-2026); MOSL and Emkay Q1FY27 notes';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest private general insurer: motor, health and commercial cover, sold mostly through brokers, banks and agents',
  blocks: [
    { p: `ICICI Lombard insures cars and two-wheelers, people's health, factories, cargo and projects, and (less and less) crops. In Q1FY27 health, travel and personal accident brought ₹${n0(QB.health)} cr of gross direct premium (39%), motor ₹${n0(QB.motor)} cr (33%) and property and casualty ₹${n0(QB.pnc)} cr (28%: fire ₹${n0(QB.fire)} cr, engineering, marine cargo, liability) (q1deck p.7-9). It wrote ₹${n0(K.FY26.gdpi)} cr of direct premium in FY26, ${P.shareFY26}% of the industry's ₹${n0(P.industryGdpiFY26)} cr (GAM arithmetic from q1deck p.21), with ${n1(P.motorShareQ1FY27)}% of motor and ${n1(P.groupHealthShareQ1FY27)}% of group health in Q1FY27. Distribution is spread: brokers, the direct channel, corporate agents (banks, including ICICI Bank) and ${n0(P.agents)} individual agents and point-of-sale persons; ${P.branches} branches and ${n0(P.employees)} employees.` },
    { p: 'How it makes money: (1) **underwriting**: premium earned less claims, commissions and running costs, measured by the combined ratio (below 100% is a profit). ICICI Lombard\'s was 103.4% in FY26 and 107.2% in Q1FY27, so underwriting lost money; (2) **investment income** on the float and its own capital: ₹4,825 cr in FY26. Profit before tax of ₹3,659 cr in FY26 was investment income less an underwriting loss of ₹1,108 cr. The 10-year averages tell the story: combined ratio 102.9% vs the industry\'s 115.3%, ROE 19.1% vs 4.0% (q4deck p.15).' },
    { pair: [
      { type: 'hbar', title: 'Where the premium comes from (Q1FY27)', unit: 'GDPI (₹ crore)', x: ['Health, travel and PA', 'Motor', 'Fire', 'Engineering', 'Marine cargo', 'Liability', 'Other P&C'], series: [{ name: 'GDPI', values: [QB.health, QB.motor, QB.fire, QB.engineering, QB.marineCargo, QB.liability, QB.pnc - QB.fire - QB.engineering - QB.marineCargo - QB.liability], fmt: 'num' }], labels: 'all', highlight: 'Health, travel and PA', source: 'Q1FY27 deck p.7-9' },
      { type: 'column', title: 'Loss ratio by line', unit: 'Claims ÷ net earned premium (%)', x: ['Motor OD', 'Motor TP', 'Health', 'Fire', 'Total'], series: [{ name: 'FY26', values: [68.7, 63.8, 78.4, 52.6, 71.1], fmt: 'pct' }, { name: 'Q1FY27', values: [QB.lossMotorOd, QB.lossMotorTp, QB.lossHealth, QB.lossFire, QB.lossTotal], fmt: 'pct' }], labels: 'none', source: 'Q1FY27 deck p.25' },
    ] },
    { callout: '**What makes it different.** Breadth and discipline: no line is more than about a third of premium, reserves have run off favourably for most accident years (q1deck p.27), and the company walks away from business it thinks is underpriced (fire in Q1FY27). The cost is growth: GDPI grew 7.0% in FY26 against the industry\'s 9.2%, and 7.5% in Q1FY27 against 10.9%.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Twenty-five years: an ICICI-Fairfax joint venture, the first listed private general insurer, the Bharti AXA merger, and a GST dispute',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [2], rows: [
      ['FY2001', 'Incorporated; starts writing general insurance', 'Grew at 73% a year to FY08 on a small base, then 12.8% a year to FY26 vs the industry\'s 14.5% (q1deck p.21)'],
      ['Sep-2017', 'Listed on NSE and BSE: the first listed private general insurer', 'Price history and the house window start here'],
      ['8-Sep-2021', 'Bharti AXA General\'s non-life business demerged into ICICI Lombard (2 shares for every 115; 3.58 crore shares issued)', 'FY22 GWP +32.6%; equity capital ₹455 cr → ₹491 cr; ICICI Bank\'s stake fell from 51.87% to 48.08% (AXA; Business Standard, 9-Sep-2021)'],
      ['FY22', 'COVID Delta wave', 'Combined ratio 108.8%, profit −14% to ₹1,271 cr'],
      ['1-Oct-2024', 'IRDAI 1/n rule: long-term policies recognised one year at a time', 'Lowers reported growth of long-term health and motor premium (q4deck p.15)'],
      ['Sep-2023 to Jan-2026', 'GST on co-insurance and reinsurance commission: DGGI notice (₹1,728.9 cr), order, Bombay HC remand (Jul-2025), fresh order with ₹172.89 cr penalty (29-Sep-2025), HC ad-interim stay (Jan-2026)', 'Industry-wide issue; not provided for (governance chapter)'],
      ['22-Sep-2025', 'GST cut on vehicles; GST exemption on individual health policies', 'Motor and retail health growth pick up (retail health +69.5% in Q1FY27)'],
      ['11-Jun-2026', 'Supreme Court ruling on compensation for homemaker victims of motor accidents', '₹165 cr motor TP reserve in Q1FY27 (2.8 points of combined ratio)'],
      ['15-Jul-2026', 'Q1FY27 results: profit −46%', 'Stock −11-15% on 16-Jul; MOSL and Nuvama downgrade'],
    ], source: 'Company decks; AXA press release (8-Sep-2021); Business Standard (9-Sep-2021); exchange filings and press as cited in research/company.json and governance.json' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `Indian general insurance: ₹3.4 lakh cr of premium growing ~9-11%, but losing money on underwriting; motor and health grow, fire is in a price war`,
  blocks: [
    { p: `Industry gross direct premium was ₹${n0(P.industryGdpiFY26)} cr in FY26 (+9.2%) and ₹${n0(P.industryGdpiQ1FY27)} cr in Q1FY27 (+10.9%) (q1deck p.21; q4deck p.3). India is under-insured: non-life premium was about 1% of GDP in 2024, roughly a quarter of the global average (Swiss Re sigma, cited in q1deck p.22). There are ~35 general and health insurers; the public-sector four, the standalone health insurers (Star Health, Niva Bupa, Care) and private multi-line insurers (Bajaj General, HDFC Ergo, Tata AIG, SBI General, Go Digit) compete for the same pools. The industry as a whole loses money on underwriting: its 10-year average combined ratio is 115.3% (q4deck p.15).` },
    { p: 'Three lines set the industry\'s economics. **Motor** (own damage priced freely; third party priced by the regulator, with claims set by courts): growth returned after the Sep-2025 GST cut on vehicles (industry motor +13.9% in Q1FY27), but OD pricing is competitive and the TP tariff has not been raised for years. **Health** is the fastest-growing line (retail health +31.6% for the industry in Q1FY27 after GST was removed), with claims inflation the constant risk. **Commercial lines** are in a price war: industry fire premium fell 27.8% in Q1FY27 after aggressive April renewals (MOSL 15-Jul-2026). IRDAI\'s expenses-of-management rules cap commissions and costs; revised rules were proposed but not final at 30-Sep-2026.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach ICICI Lombard? In motor and retail health, yes; in commercial lines the tide runs the other way',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches ICICI Lombard', 'Our read'], wide: [1, 2], rows: [
      ['GST cut on vehicles (Sep-2025)', `Motor GDPI ${g(QB.motor, QA.motor)} in Q1FY27 (industry +13.9%); two-wheeler ${g(QB.twoWheeler, QA.twoWheeler)}, commercial vehicles ${g(QB.cv, QA.cv)}; new-vehicle units +33.6% vs industry +14.9%`, 'Yes on volume; pricing in OD stays competitive'],
      ['GST removed on retail health (Sep-2025)', `Individual health GDPI ${g(QB.healthIndividual, QA.healthIndividual)}; retail health +69.5% vs industry +31.6%; share 3.5% → 4.5%`, 'Yes: the fastest-growing part of the book, from a small base'],
      ['Under-penetration', 'Non-life premium ~1% of GDP; 22.1 million app downloads', 'Slow and steady; not a near-term driver'],
      ['Courts and the TP tariff', '₹165 cr reserve after the Supreme Court ruling; no tariff hike', 'Against: costs rise by court order, prices by regulator\'s decision'],
      ['Commercial pricing', `Fire GDPI ${g(QB.fire, QA.fire)} (industry −27.8%); two large fire losses`, 'Against, until pricing turns'],
    ], source: `${DECK}; GAM Research` } },
  ],
};

module.exports = { business, history, industry, tailwind };
