// Karur Vysya Bank report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KARURVYSYA.ctx');
const { fin, fi, n0, n1, pc, Q1, SG, advCagr } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), Q0 = SG.quarterly.find(q => q.q === 'Q1FY26');
const share = k => QN[k] / QN.total * 100, yoy = k => (QN[k] / Q0[k] - 1) * 100;
const what = { commercial: 'Working-capital and term loans to MSMEs, traders and business-banking clients; 66% of the book in loans below ₹5 cr', retail: 'Loans against property, housing, non-agri gold, vehicle, BNPL and personal loans', agri: 'Crop and allied loans, ~92% of it backed by gold (agri jewel loans)', corporate: 'Large corporates; plus ₹1,289 cr of corporate bonds held as credit substitutes' };

const business = {
  id: 'business', nav: 'What KVB does', kicker: 'The business', title: 'A Karur bank that lends to small businesses, farmers against gold, and households',
  blocks: [
    { p: `Karur Vysya Bank began operations in Karur (Tamil Nadu) in 1916. It lends mainly to small businesses ("commercial"), to farmers and individuals against gold, and to households against property, and funds itself with retail deposits. At Jun-2026 it had gross advances of ₹${n0(Q1.grossAdvances)} cr (net ₹${n0(Q1.netAdvances)} cr) and deposits of ₹${n0(Q1.deposits)} cr through ${Q1.branches} branches, 55% of them in semi-urban and rural towns. It has no subsidiaries and no controlling shareholder (the founding families hold ~2%).` },
    { exhibit: { type: 'table', title: 'The loan book at Jun-2026 (gross advances)', head: ['Vertical', 'What it is', '₹ cr', 'Share', 'Growth YoY'], rows: [
      ...SG.keys.map(k => [SG.names[k], what[k], n0(QN[k]), `${n1(share(k))}%`, pc(yoy(k))]),
      { hl: true, cells: ['**Total**', '', n0(QN.total), '100%', pc((QN.total / Q0.total - 1) * 100)] },
    ], source: 'Q1FY27 presentation p15-18 (20-Jul-2026)' } },
    { p: 'How it makes money: in FY26 KVB earned ₹11,074 cr of interest (on loans at a ~9.9% yield and on ~₹29,000 cr of investments at ~6.7%), paid ₹6,136 cr on deposits (cost of deposits 5.56%) and borrowings, and added ₹2,084 cr of other income: ₹1,050 cr of fees and ₹1,034 cr of "others", mainly recoveries from loans it had written off, treasury gains and asset sales. Operating costs were ₹2,948 cr (cost-to-income 43% excluding one-offs) and provisions ₹755 cr, leaving ₹2,510 cr after tax: an ROA of 1.93% and ROE of 17.8% (company basis).' },
    { callout: `**So what:** KVB is a regional "RAM" bank (retail, agriculture, MSME make up ${n0(100 - share('corporate'))}% of loans), most of it secured on gold or property. Its returns today are among the best of the mid-size banks because margins are wide (NIM ${Q1.nimCo}% in Q1) and it is still collecting on loans written off in FY20-FY23. Neither is permanent.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: '110 years in six steps, and what each did to the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and their effect on the financials', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1916-1964', 'Operations began in Karur (1916); scheduled bank (1952); took over four smaller banks (1964)', 'The franchise in central Tamil Nadu: traders, textiles, farmers and gold loans'],
      ['2016-2018', 'Stock split (₹10 → ₹2 face value, FY17); bonus issue (2018)', 'Per-share figures restated; paid-up capital ₹122 cr → ₹160 cr (FY17-FY19)'],
      ['FY18-FY20', 'Bad-loan cycle: gross NPAs ₹4,450 cr at Mar-2019 (from ₹3,016 cr); provisions ~3% of advances a year', 'ROE 3-6%; profit ₹211-346 cr; dividend skipped in FY20'],
      ['FY21-FY24', 'Clean-up: technical write-offs of ₹879 cr (FY22) and ₹1,892 cr (FY23); "RAM" (retail, agriculture, MSME) focus; corporate ~14% of loans by 2026', 'GNPA 7.8% (FY21) → 1.4% (FY24); ROE 5% → 16%'],
      ['Aug-2025', '1:5 bonus issue (record date 26-Aug-2025)', 'Share count 80.5 cr → 96.6 cr; EPS and book per share restated (÷ 1.2)'],
      ['FY26-Q1FY27', 'Advances pass ₹1 lakh cr; record profits; ₹163 cr prudential provision for West Asia-exposed sectors; MD & CEO signals he will step down within ~2 years', 'ROA ~2%, ROE ~20%; GNPA 0.74%'],
    ], source: 'Q4FY26 presentation p35, p50; Q4FY23 presentation p25; Q4FY19 presentation p27; BSE bonus notice (25-Aug-2025); Q1FY27 call (24-Jul-2026)' } },
    { p: `Over FY21-FY26 net advances grew ${n1(advCagr)}% a year, from ₹${n0(fin.aum[fi('FY21')])} cr to ₹${n0(fin.aum[fi('FY26')])} cr, while profit grew 7x: the gap is the fall in loan losses and the recoveries from loans written off in FY20-FY23. The 2025 bonus changed nothing economically; every per-share figure in this report is bonus-adjusted.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: credit ~15%, deposits tight, rates falling; gold and MSME lending are crowded',
  blocks: [
    { p: 'Indian banks entered FY27 after 125bp of repo-rate cuts since Feb-2025 (KVB MD, Q1FY27 call), with loan growth running ahead of deposits and term-deposit rates starting to rise again. Two rule changes matter for FY28: the RBI\'s move to expected-credit-loss (ECL) provisioning from 1-Apr-2027, and the relaxed ceiling on FCNR(B) deposit rates that helps banks raise NRI deposits. The West Asia conflict is the main macro risk for KVB\'s textile, ceramics, chemicals and granite borrowers, for which it holds a ₹163 cr buffer.' },
    { p: 'KVB\'s markets are competitive. Gold loans have drawn in large banks and gold-loan NBFCs as gold prices rose; KVB says the tonnage pledged across the industry has fallen as each gram is worth more. MSME lending is where every bank is pushing, helped by the government\'s credit-guarantee scheme (ECLGS), which KVB uses sparingly (₹10 cr disbursed in Q1). Housing loans face price competition from public-sector banks. Its closest peers are the other "old private banks" of the south (City Union, Federal, South Indian, Tamilnad Mercantile).' },
    { callout: '**So what:** KVB takes share only in its home region and in secured products. The market values it on price to book against mid-size private banks such as Federal Bank and City Union, which have re-rated together in 2025-26.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit tailwind reach KVB? Yes in gold and property loans; rates and recoveries turn from help to drag',
  blocks: [
    { verdicts: [
      ['Gold-loan demand (higher gold prices)', 'Yes', `Gold loans ₹${n0(Q1.goldLoans)} cr, +${Q1.goldGrowth}% YoY, ~${Q1.goldShare}% of advances at ${n1(Q1.goldLtv)}% LTV`, 'Fast-growing and safe; held at ≤30% by policy'],
      ['MSME and business credit', 'Partly', `Commercial +${n0(yoy('commercial'))}% YoY, ECLGS used sparingly`, 'Steady, not the growth engine'],
      ['Property-backed retail', 'Yes', `Loans against property +${Q1.lapGrowth}% YoY to ₹${n0(Q1.lap)} cr; housing flat`, 'The fastest-growing product'],
      ['Asset-quality cycle', 'Yes (used up)', `GNPA ${Q1.gnpa}%, NNPA ${Q1.nnpa}%, SMA 30+ ${Q1.sma30}%`, 'Lower losses drove FY21-26 profit; little left to gain'],
      ['Rates', 'Turning against', `NIM ${Q1.nimCo}% vs a 3.7-3.8% FY27 guide; deposit costs to rise 5-10bp`, 'Margin tailwind of FY25-26 reverses'],
    ], head: ['Tailwind', 'Reaches KVB?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 presentation and call; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
