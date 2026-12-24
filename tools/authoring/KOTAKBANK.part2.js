// Kotak Mahindra Bank report, part 2: what the group does, history and corporate actions, industry, tailwind test.
const X = require('./KOTAKBANK.ctx');
const { C, AK, GP, Q1, n0, n1, pc } = X;
const LM = C.loanMixQ1FY27.rows, SK = C.subsKpis;
const gpr = name => GP.rows.find(r => r[0].startsWith(name));

const business = {
  id: 'business', nav: 'What the group does', kicker: 'The business', title: 'A universal bank with a full set of financial subsidiaries: the bank earns ~73% of profit, the rest is broking, funds, insurance and car loans',
  blocks: [
    { p: `Kotak Mahindra Bank Ltd was established in 1985 as a non-bank lender and in 2003 became the first NBFC in India to convert into a bank (AR FY26). At Jun-2026 the bank had ₹${n0(Q1.netAdvances)} cr of net advances (₹${n0(Q1.customerAssets)} cr of customer assets including credit substitutes), ₹${n0(Q1.deposits)} cr of deposits (CASA ratio ${Q1.casaRatio}%) and ${n0(Q1.branches)} branches. The founder, Uday Kotak, and his family own 25.9%.` },
    { p: 'The loan book is balanced: 39% retail (home loans and loans against property 29%; personal and business loans, cards and microfinance ~8%), 49% institutional (small and mid-sized businesses, SME, and corporates) and 12% vehicle, equipment and tractor finance (Q1FY27 presentation p.10; unsecured retail was 8.8% of net advances). The bank organises itself around four customer segments: affluent and high-net-worth customers (Private Banking and Solitaire), the mass market (including 811, its digital account), SMEs and corporates (Q1FY27 presentation).' },
    { pair: [
      { type: 'hbar', title: 'Loan book by segment, Jun-2026', unit: 'Standalone advances (₹ crore)', x: LM.map(r => r[0]), series: [{ name: 'Advances', values: LM.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
      { type: 'hbar', title: 'Growth: SME and institutional fast, cards shrinking', unit: 'Year-on-year growth, Jun-2026 (%)', x: LM.map(r => r[0]), series: [{ name: 'Growth', values: LM.map(r => r[2]), fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure: what each entity earned (₹ crore)', head: ['Entity', 'What it does', 'FY26 PAT', 'Q1FY27 PAT', 'Net worth Jun-26'], wide: [1], rows: [
      ['Kotak Mahindra Bank', 'Universal bank', ...gpr('Kotak Mahindra Bank').slice(1).map(n0)],
      ['Kotak Securities', `Broking (overall market share ${SK.securitiesMktShare}% in Q1)`, ...gpr('Kotak Securities').slice(1).map(n0)],
      ['Kotak AMC and Trustee', `Mutual funds (avg AUM ₹${n0(SK.amcQ1Aaum)} cr)`, ...gpr('Kotak AMC').slice(1).map(n0)],
      ['Kotak Mahindra Prime', 'Car loans', ...gpr('Kotak Mahindra Prime').slice(1).map(n0)],
      ['Kotak Mahindra Life', `Life insurance (VNB margin ${SK.lifeVNBMargin}% FY26)`, ...gpr('Kotak Mahindra Life').slice(1).map(n0)],
      ['Kotak Mahindra Capital', 'Investment banking (FY26 excl. the Infina gain)', ...gpr('Kotak Mahindra Capital').slice(1).map(n0)],
      ['Kotak Mahindra Investments', 'NBFC; lending moved into the bank from Apr-2026', ...gpr('Kotak Mahindra Investments').slice(1).map(n0)],
      ['Kotak Alternate Asset Managers', 'Private equity, credit and real-estate funds', ...gpr('Kotak Alternate').slice(1).map(n0)],
      ['Others (KIDF, BSS Sonata, international, associates incl. 30% of Zurich Kotak General), less inter-company', '–', n0(19103 - 14008 - 1642 - 1082 - 1008 - 628 - 350 - 428 - 292), n0(5480 - 4123 - 533 - 399 - 354 - 336 - 89 - 113 - 126), n0(188214 - 140924 - 12076 - 4913 - 11496 - 6801 - 3701 - 4355 - 1608)],
      ['**Consolidated**', '', '**19,103**', '**5,480**', '**1,88,214**'],
    ], source: 'Q4FY26 presentation p.4 (FY26, excl. the Infina gain); Q1FY27 presentation p.3-4' } },
    { callout: '**So what:** Kotak is two businesses in one share. A conservatively run, very well-capitalised bank, and a set of capital-market and insurance companies that are worth ~₹1.5 lakh crore on the street\'s numbers but are not listed. That is why the street, and we, value it as a sum of the parts.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History since 2024: an RBI restriction, a general-insurance sale, a share split and a CEO who is leaving',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['24-Apr-2024', 'RBI order restricting the onboarding of new customers through online and mobile banking and the issue of new credit cards', 'Slower 811 and card growth for ~10 months; the card book is still 1% smaller YoY at Jun-2026'],
      ['18-Jun-2024', '70% of Kotak General Insurance sold to Zurich for ₹4,095.82 cr; the bank keeps 30% (now an associate)', 'Gain ₹3,013 cr post-tax consolidated (₹2,730 cr standalone) in FY25; we exclude it from FY25 "core" profit'],
      ['12-Feb-2025', 'RBI letter removes the 2024 restrictions', 'Full digital and card business from FY26 (AR FY26 directors\' report)'],
      ['FY26', 'RBI cuts the repo rate by 100bp; 63% of the bank\'s loans are repo-linked', 'Bank NIM 4.96% → 4.60%; standalone profit +2% on a comparable basis'],
      ['11-Oct-2025', 'Sonata Finance merged into BSS Microfinance (appointed date 1-Apr-2025)', 'Microfinance consolidated in one subsidiary'],
      ['14-Jan-2026', 'Each ₹5 share split into five ₹1 shares', `Share count ~${n0(Q1.sharesCr)} cr; all per-share figures in this report are post-split`],
      ['24-Mar-2026', 'Kotak Mahindra Capital sells its stake in Infina Finance', '₹185 cr consolidated gain in FY26; excluded from core profit'],
      ['1-Apr-2026', 'Kotak Mahindra Investments stops new loans; lending done inside the bank (RBI 2025 directions)', 'Moves loans from a subsidiary to the bank over time'],
      ['18-Jul-2026', 'Agreement to buy Deutsche Bank\'s India retail, private banking and wealth businesses for ₹281 cr', '~₹29,000 cr advances, ~₹16,000 cr deposits, ~1.5 lakh customers; closing expected Sep-2027; not in our numbers'],
      ['31-Dec-2026', 'MD & CEO Ashok Vaswani\'s term ends; he will not seek re-appointment', 'Board has started the search; RBI approval needed'],
    ], source: 'AR FY25 p.24; AR FY26 (p.49-50, directors\' report p.223-229, consolidated notes); Q4FY26 and Q1FY27 presentations and calls' } },
    { pair: [
      { type: 'line', title: 'Book value per share compounding at ~15% a year', unit: 'Book value per share, consolidated (₹, post-split)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Profit: FY25 lifted by the Kotak General gain, FY26 flat', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in 2026: falling rates squeeze margins; Kotak grows a little slower than the system',
  blocks: [
    { p: 'In FY26 the RBI cut the policy repo rate by 100bp. Loans linked to the repo rate reprice at once, deposits only as they mature, so margins across the sector fell (AR FY26 p.226). Banks with more repo-linked loans were hit harder: 63% of Kotak\'s loans were repo-linked at Mar-2026. By Q1FY27 the worst was past: Kotak\'s NIM was 4.53%, close to Q4FY26\'s 4.67%, and its cost of funds rose by only 1bp in the quarter.' },
    { p: 'Growth: Kotak aims to grow advances at "1.5x to 2x nominal GDP growth" (AR FY26 letter). On the Q1FY27 call an analyst (IIFL Capital) put Kotak\'s loan and deposit growth about 350bp and 150bp below the system; management replied that it prefers "responsible and profitable growth", calibrated low-ROE and geopolitically exposed lending, and expects to beat system growth over time including acquisitions (Deutsche Bank India).' },
    { exhibit: { type: 'table', title: 'Kotak against the numbers that matter for a bank (standalone)', head: ['Metric', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Advances growth', pc((AK[2].advancesSa / AK[1].advancesSa - 1) * 100), pc((AK[3].advancesSa / AK[2].advancesSa - 1) * 100), pc((AK[4].advancesSa / AK[3].advancesSa - 1) * 100), `+${Q1.advYoY}%`],
      ['Deposit growth', pc((AK[2].deposits / AK[1].deposits - 1) * 100), pc((AK[3].deposits / AK[2].deposits - 1) * 100), pc((AK[4].deposits / AK[3].deposits - 1) * 100), `+${Q1.depYoY}%`],
      ['CASA ratio', `${AK[2].casa}%`, `${AK[3].casa}%`, `${AK[4].casa}%`, `${Q1.casaRatio}%`],
      ['NIM', `${AK[2].nimSa}%`, `${AK[3].nimSa}%`, `${AK[4].nimSa}%`, '4.53%'],
      ['Gross / net NPA', `${AK[2].gnpa}% / ${AK[2].nnpa}%`, `${AK[3].gnpa}% / ${AK[3].nnpa}%`, `${AK[4].gnpa}% / ${AK[4].nnpa}%`, '1.18% / 0.27%'],
      ['ROA', `${AK[2].roaSa}%`, `${AK[3].roaSa}% (incl. gain)`, `${AK[4].roaSa}%`, '2.14% (annualised)'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY25-FY26' } },
    { callout: '**So what:** the sector headwind of FY26 (rate cuts) is behind Kotak; NIM has stabilised at ~4.5%. The question is growth: a bank this well capitalised could grow faster, and the market wants to see it do so without lowering credit standards.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Kotak? Through the subsidiaries more than the bank',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Kotak?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 12-15% a year', 'Yes, a little below the system', `Net advances +${Q1.advYoY}% YoY in Q1FY27; SME +20%, corporate +15%, home loans +15%`],
      ['Financialisation of savings (mutual funds, SIPs, broking)', 'Yes, strongly', `AMC average AUM ₹${n0(SK.amcQ1Aaum)} cr, equity share ${SK.amcEquityShare}%, monthly SIP flows ₹${n0(SK.amcSipJun26)} cr; Kotak Securities ${SK.securitiesMktShare}% market share`],
      ['Insurance penetration', 'Yes', `Kotak Life VNB margin ${SK.lifeVNBMargin}% in FY26, VNB ₹${n0(SK.lifeVNBFY26)} cr; 30% of Zurich Kotak General`],
      ['Falling deposit costs after the 2025 rate cuts', 'Partly', 'Cost of funds 5.01% → 4.46% (Q1FY26 → Q1FY27); but CASA ratio fell back to 40.3%'],
      ['Benign credit cycle', 'Yes', 'Credit cost 46bp in Q1FY27 (93bp a year earlier); GNPA 1.18%'],
      ['Consolidation (foreign banks leaving retail)', 'Yes', 'Deutsche Bank India retail and wealth for ₹281 cr'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 presentation' } },
  ],
};

module.exports = { business, history, industry, tailwind };
