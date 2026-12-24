// City Union Bank report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CUB.ctx');
const { F, A, fin, fi, n0, n1, pc, Q1, AK, ak, SG, advCagr } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), Q0 = SG.quarterly.find(q => q.q === 'Q1FY26');
const share = k => QN[k] / QN.total * 100, yoy = k => (QN[k] / Q0[k] - 1) * 100;
const what = { msme: 'Working-capital and term loans to small manufacturers and traders, mostly secured on property', agri: 'Crop and allied loans, much of it agricultural jewel (gold) loans', goldNonAgri: 'Gold loans to individuals and businesses outside agriculture', retail: 'Housing, loans against property, vehicle and other retail loans', cre: 'Commercial real estate', nbfc: 'Loans to non-bank lenders', lbe: 'Non-MSME business enterprises', large: 'Large corporates and services', other: 'Overdrafts against deposits and other loans' };

const business = {
  id: 'business', nav: 'What CUB does', kicker: 'The business', title: 'A Kumbakonam bank that lends small, secured loans to MSMEs and against gold',
  blocks: [
    { p: `City Union Bank, founded in 1904 in Kumbakonam (Tamil Nadu), is India's oldest private-sector bank and has reported a profit in every year of its history. It lends mainly to small manufacturers and traders (MSMEs) and against gold, and funds itself with retail deposits. At Jun-2026 it had gross advances of ₹${n0(Q1.grossAdvances)} cr (net ₹${n0(Q1.netAdvances)} cr) and deposits of ₹${n0(Q1.deposits)} cr, through ~1,000 branches (the 1,000th opened on 27-Apr-2026), most of them in Tamil Nadu. It has no promoter and no subsidiaries.` },
    { exhibit: { type: 'table', title: 'The loan book at Jun-2026 (gross advances)', head: ['Sector', 'What it is', '₹ cr', 'Share', 'Growth YoY'], rows: [
      ...SG.keys.map(k => [SG.names[k], what[k], n0(QN[k]), `${n1(share(k))}%`, pc(yoy(k))]),
      { hl: true, cells: ['**Total**', '', n0(QN.total), '100%', pc((QN.total / Q0.total - 1) * 100)] },
    ], source: 'Q1FY27 presentation p22 (28-Jul-2026)' } },
    { p: `How it makes money: in FY26 CUB earned ₹6,870 cr of interest (on loans at a ~9.8% yield and on ₹19,000 cr of investments), paid ₹4,040 cr on deposits (cost of deposits 5.6% in Q4FY26) and borrowings, and added ₹1,039 cr of other income: fees (commission, exchange and brokerage) ₹585 cr, treasury ₹136 cr, and recoveries from written-off loans, insurance commission and charges for the rest. Operating costs were ₹1,854 cr (cost-to-income 47.9%) and provisions ₹343 cr, leaving ₹1,326 cr after tax: an ROA of 1.56%. Deposits are retail-heavy: term deposits below ₹3 cr are 49% of the total, savings 18%, current 8%.` },
    { callout: `**So what:** CUB is a "relationship" bank for Tamil Nadu's small businesses. Its loans are small (top-20 groups only ${Q1.top20Group}% of advances), collateralised and short (gold loans roll over within a year), which is why it has never had a loss year. The price of that safety is a modest yield (9.8%) and slow growth in most of the past decade.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: '122 years in six steps, and what each did to the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and their effect on the financials', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1904-1965', 'Incorporated in Kumbakonam (31-Oct-1904); scheduled bank from 22-Mar-1945; amalgamation of The City Forward Bank and The Union Bank with the bank (1957-65)', 'The franchise in the Cauvery delta: agriculture, traders and gold loans'],
      ['1998-2017', 'IPO and listing (1998); rights issues, a 1:10 bonus, a ₹350 cr QIP and an employee share scheme', 'Paid-up capital only ₹41 cr (FY11) to ₹74 cr (FY26): growth funded mostly by retained profit'],
      ['2011-2026', 'Dr N. Kamakodi MD & CEO for the 15-year maximum term', 'Advances 7x, profit 6x, book 10x; ROE 23% (FY11) to 12-13% as capital built up'],
      ['FY20-FY23', 'MSME stress, Covid and restructuring; RBI penalty (Feb-2024) cites NPA divergence', 'GNPA up to 5.1% (FY21); provisions 1.5-2.3% of advances; ROE 9-13%'],
      ['FY24-FY26', 'Clean-up and re-acceleration: recoveries above slippages, growth from gold, MSME and secured retail', 'GNPA 1.91% (FY26); loans +26% in FY26; profit +18%'],
      ['May-Jun 2026', 'R. Vijay Anandh MD & CEO (1-May); 1:3 bonus (record date 12-Jun; 24.77 cr shares allotted 15-Jun); ₹500 cr QIP enabling resolution (not used by 30-Sep)', 'Share count 74.3 cr → 99.1 cr; EPS and book per share restated (÷ 4/3); no cash raised'],
    ], source: 'Q4FY26 presentation p7-11 and call (27-Apr-2026); RBI press release (26-Feb-2024); PSU Connect (15-Jun-2026); Whalesbook (23-Jun-2026)' } },
    { p: `Over FY21-FY26 net advances grew ${n1(advCagr)}% a year, from ₹${n0(fin.aum[fi('FY21')])} cr to ₹${n0(fin.aum[fi('FY26')])} cr, almost all of it in the last two years. Equity per share grew faster than the loan book for most of that time because the bank grew slowly and kept nearly all its profit. The 2026 bonus changed nothing economically; every per-share figure in this report is bonus-adjusted.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: credit ~15-17%, deposits tight; MSME and gold lending are crowded',
  blocks: [
    { p: 'Indian banks entered FY27 with loan growth running ahead of deposit growth (private banks ~17% vs ~14% in mid-2026, as estimated in peers\' Q1FY27 materials), term-deposit rates "on the verge of rising due to high demand" (CUB MD, 28-Jul-2026) and the West Asia conflict adding uncertainty for exporters. Two rule changes matter for FY28: the RBI\'s move to expected-credit-loss (ECL) provisioning from 1-Apr-2027, and changes to the liquidity coverage ratio that give banks "elbow room" to run higher loan-to-deposit ratios (Dr Kamakodi, Apr-2026).' },
    { p: 'CUB\'s two markets are both crowded. MSME lending is where every bank is pushing (government credit-guarantee schemes such as ECLGS help; CUB expects ₹2,000-2,500 cr of ECLGS loans). Gold loans have drawn in large banks and gold-loan NBFCs as gold prices rose; CUB says it has not cut rates. Its competitors are the "old private banks" of the south (Karur Vysya, Tamilnad Mercantile, South Indian, Federal), the large private banks and the gold NBFCs.' },
    { callout: '**So what:** CUB is a share-taker only in its home state and only in secured products. That is how the market values it: on price to book, against mid-size private banks such as Federal Bank and Karur Vysya.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit tailwind reach CUB? Yes in gold, only partly in MSME, and deposits cost more',
  blocks: [
    { verdicts: [
      ['Gold-loan demand (higher gold prices)', 'Yes', `Non-agri gold loans +${n0(yoy('goldNonAgri'))}% YoY; gold ~${n0(Q1.goldShare)}% of advances at a ${n1(Q1.goldLtv)}% average LTV`, 'The fastest-growing book; capped at 31-32% by policy'],
      ['MSME credit (consumption, ECLGS, EU textile deal)', 'Partly', `MSME +${n0(yoy('msme'))}% YoY vs >20% for the system (analyst on the Q1 call); utilisation fell from 73% to 70%`, 'Growth lags the system in CUB\'s core book'],
      ['Asset-quality cycle', 'Yes (mostly used)', `GNPA ${Q1.gnpa}%, SMA ${Q1.smaTotal}%; recoveries above slippages`, 'Lower losses drove FY22-26 profit; little left to gain'],
      ['Deposits', 'Partly', `Deposits +${Q1.depositGrowth}% but CASA ratio ${Q1.casaRatio}% (32.6% in FY22); deposit costs may rise ~5bp`, 'Growth is funded, at a rising price'],
      ['Rates', 'Neutral', 'Yield on advances flat at 9.8%; NIM guided 3.65-3.70% (3.78% in Q1)', 'No margin tailwind'],
    ], head: ['Tailwind', 'Reaches CUB?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 presentation and call; Q4FY26 call; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
