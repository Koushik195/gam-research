// IndusInd Bank report, part 2: what the bank does, history and the 2025 crisis, industry, tailwind test.
const X = require('./INDUSINDBK.ctx');
const { C, SG, GV, n0, n1, Q1 } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), Q4 = SG.quarterly.find(q => q.q === 'Q4FY26');
const MX = Q1.mix;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A vehicle financier and micro-lender inside a mid-size private bank',
  blocks: [
    { p: `IndusInd is the fifth-largest private bank in India (its own ranking), promoted by the Hinduja group (ICICI Securities, 3-Aug-2026). What sets it apart is the loan book: vehicle finance, where it calls itself 'market leader in most products' with 35+ years of vintage (Q1FY27 presentation p15) (₹${n0(MX.vehicle)} cr, 31% of advances: trucks, light commercial vehicles, cars, construction equipment, two-wheelers and tractors) and, through Bharat Financial Inclusion (BFIL), its wholly owned business-correspondent subsidiary (AR FY26 note 4.7), micro loans and other rural loans in ~1.6 lakh villages across 23 states (Q1FY27 presentation p16). The rest is consumer loans (cards, personal loans, home loans, LAP), SME loans and wholesale lending to large and mid-sized companies.` },
    { exhibit: { type: 'table', title: 'Net advances by business (₹ crore)', head: ['Business', 'Mar-26', 'Jun-26', 'Share Jun-26'], rows: [
      ...['vehicle', 'rural', 'consumer', 'sme', 'wholesale'].map(k => [SG.lines.find(l => l.key === k).name, n0(Q4[k]), n0(QN[k]), `${n1(QN[k] / QN.total * 100)}%`]),
      ['of which micro loans (in rural)', n0(Q4.microLoans), n0(QN.microLoans), `${n1(QN.microLoans / QN.total * 100)}%`],
      ['of which large corporates (in wholesale)', '46,587', n0(MX.largeCorporates), `${n1(MX.largeCorporates / QN.total * 100)}%`],
      { hl: true, cells: ['**Total net advances**', `**${n0(Q4.total)}**`, `**${n0(QN.total)}**`, '**100%**'] },
    ], source: 'Q4FY26 and Q1FY27 presentations p14, p16 (24-Apr-2026, 22-Jul-2026)' } },
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026: current accounts ₹${n0(Q1.ca)} cr and savings ₹${n0(Q1.sa)} cr (CASA 29.4%), the rest term deposits; retail deposits on the RBI liquidity definition were 49.5%. The bank has ${n0(Q1.branches)} branches, ${n0(Q1.bfilBranches)} BFIL branches and ${n0(Q1.atms)} ATMs, and serves ~${Q1.customersMn} million customers.` },
    { callout: '**So what:** IndusInd has always earned a fatter spread than most private banks because it lends to truckers, two-wheeler buyers and micro-borrowers and pays up for deposits. That model made a 15% ROE in good years and big losses when micro loans turned. The new management is shifting the mix toward wholesale, SME and secured retail and cutting costly deposits: safer, but lower-margin.' },
  ],
};

const history = {
  id: 'history', nav: 'History & the 2025 crisis', kicker: 'History', title: 'History: from a fast-growing challenger to the accounting crisis of 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: [
      ['FY21-FY22', 'Covid: provisions ₹7,943 cr (FY21) and ₹6,665 cr (FY22); profit fell to ₹2,930 cr in FY21, then recovered to ₹4,805 cr (Q4FY22 presentation).'],
      ['FY24', 'Peak: net profit ₹8,977 cr, advances +18% to ₹3.43 lakh cr, provisions ₹3,885 cr (Q4FY24 presentation).'],
      ['10-Mar-2025', `${GV.disclosure10Mar25.text} (Business Today, 15-Apr-2025)`],
      ['15-Apr-2025', `${GV.external15Apr25.text} (Business Today, 15-Apr-2025)`],
      ['28/29-Apr-2025', GV.exits.text + ' (AR FY26 PDF pp. 178, 349)'],
      ['21-May-2025', GV.q4fy25.text + ' (Q4FY25 presentation)'],
      ['FY25 accounts', 'All three discrepancies (derivatives ₹1,959.98 cr; manual entries ₹595 cr; MFI interest ₹673.82 cr and fees ₹172.58 cr) accounted for in FY25 (AR FY26 notes 4.7, 21.1).'],
      ['25-Aug-2025', 'Rajiv Anand took charge as MD & CEO (to 24-Aug-2028); the Committee of Executives was dissolved (AR FY26).'],
      ['30-Sep-2025', 'Removed from the Nifty 50 (NSE Indices, 22-Aug-2025).'],
      ['Q2FY26', 'Second loss quarter: ₹437 cr, on provisions of ₹2,631 cr (3.24% of average loans) (Q1FY27 presentation p25, p28).'],
      ['FY26', 'Discrepancies concluded as fraud against the bank and reported (AR FY26 note 21.1); net profit ₹889 cr; advances −8%; micro loans −46%.'],
      ['31-Jan-2026', 'Arijit Basu became non-executive part-time chairman (to 30-Jan-2029), succeeding Sunil Mehta (AR FY26).'],
      ['Q1FY27', 'Profit ₹1,037 cr (+72%); advances +3.3% QoQ; enabling resolution for up to ₹10,000 cr of equity at the AGM (27-Aug-2026).'],
    ], source: 'Company presentations Q4FY22-Q1FY27, Annual Report FY26 (5-Aug-2026), Business Today (15-Apr-2025), NSE Indices (22-Aug-2025)' } },
    { h: 'The derivatives discrepancy, in plain words' },
    { p: 'Banks hedge foreign-currency deposits and borrowings with derivatives. IndusInd did part of this through "internal trades" between its own desks. The annual report describes the result as "incorrect accounting of various derivative transactions referred to as internal trades resulting into notional income of ₹1,959.98 crores": profit and net worth had been overstated over several years. A later internal review found two more problems: manual entries of ₹595 cr that created "unsubstantiated" balances in other assets and other liabilities, and ₹673.82 cr of micro-loan interest and ₹172.58 cr of fees recorded incorrectly. The bank wrote all of it off in FY25 and in FY26 classified the three as fraud against the bank.' },
    { callout: `**So what:** the loans themselves were not the problem; the numbers were. That makes the damage more fixable than a bad-loan crisis (capital stayed above 16% CET1) but harder to price: investors paid ~1.5-1.7x book for earnings that were partly not there. ${GV.auditor.text} (AR FY26).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: mid-size private banks re-rated while IndusInd de-rated',
  blocks: [
    { p: 'Indian private banks compete for the same three things: low-cost deposits (CASA), good borrowers, and the market\'s trust. Over 2025-26 the mid-size banks in our set (Federal, AU Small Finance, City Union, Karur Vysya) re-rated by 30-50% against their own P/B medians, while the large four (HDFC, ICICI, Axis, Kotak) de-rated 15-37% (FEDERALBNK.bankset.js). Micro-lending went through an industry-wide stress round in FY25-FY26 (see our Bandhan Bank report); IndusInd cut its micro-loan book by 46% in FY26. From 1-Apr-2027 the RBI\'s expected-credit-loss rules replace incurred-loss provisioning; management estimates a one-time 1-1.5% of loans for IndusInd.' },
    { callout: '**Gap:** we do not have a dated system credit-growth figure in our sources; management guides to grow "in line with market". The engine has no system model, so the link from industry growth to IndusInd\'s advances is our judgement (12% FY27E, 14% after).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the sector tailwind reaches IndusInd only with a lag',
  blocks: [
    { verdicts: [
      ['Credit demand (vehicles, SME, corporates)', 'Partly', 'Wholesale +11% QoQ in Q1FY27; vehicle book flat QoQ, disbursements −4% YoY (two-wheeler recalibration, GST change).', 'Growth is coming from the lowest-margin book first.'],
      ['Micro-loan normalisation', 'Yes, from a smaller base', `Micro-loan slippages ₹${Q1.microSlippages} cr vs ₹${Q1.microSlippagesQ1FY26} cr a year earlier; 31-90 DPD ${Q1.micro31to90}%; ${Q1.cgfmuCover}% under the CGFMU guarantee.`, 'Credit cost falls; but micro loans are now 5% of the book, so the yield benefit is small.'],
      ['Falling deposit rates', 'Yes', 'Cost of deposits 6.44% → 5.95% in a year; cost of savings 4.72%.', 'Offset by repricing loans and the wholesale mix; normalised NIM 3.35%.'],
      ['Re-rating of mid-size banks', 'No', 'The set moved +37% vs its own medians; IndusInd −35%.', 'The re-rating needs ROE and trust first.'],
    ], head: ['Tailwind', 'Reaches IndusInd?', 'Evidence', 'So what'], title: 'Does the sector tailwind reach IndusInd?', source: 'Q1FY27 presentation and call (22-Jul-2026); FEDERALBNK.bankset.js; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
