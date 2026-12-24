// AU SFB report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AUBANK.ctx');
const { F, A, fin, fi, n0, n1, pc, Q1, AK, ak, SG, advCagr, SRC } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const share = k => QN[k] / QN.glp * 100;

const business = {
  id: 'business', nav: 'What AU does', kicker: 'The business', title: 'A Jaipur vehicle financier turned into India\'s largest small finance bank',
  blocks: [
    { p: `AU Small Finance Bank lends mainly to small businesses and self-employed families outside the big metros, and takes deposits from retail savers, companies and government bodies. At Jun-2026 it had a gross loan portfolio of ₹${n0(Q1.glp)} cr (net advances on the balance sheet ₹${n0(Q1.netAdvances)} cr) and deposits of ₹${n0(Q1.deposits)} cr, served through ${n0(Q1.touchpoints)} touchpoints in 21 states and 4 union territories. It started as a Rajasthan vehicle-finance NBFC (AU Financiers), became one of the first small finance banks in 2017 and is now asking the RBI for a full (universal) banking licence.` },
    { exhibit: { type: 'table', title: 'The loan book at Jun-2026 (gross loan portfolio, incl. assigned loans)', head: ['Business', 'What it is', '₹ cr', 'Share', 'Growth YoY', 'Yield', 'GNPA'], rows: [
      ['Retail secured', 'Wheels (car, CV, tractor, 2W) ₹48,600 cr; micro-business loans and affordable housing; gold loans ₹4,500 cr', n0(QN.retailSecured), `${n1(share('retailSecured'))}%`, '+22.5%', `${QN.yield.retailSecured}%`, `${QN.gnpa.retailSecured}%`],
      ['Commercial banking', 'Business banking, emerging-enterprise (EEFI), real-estate and renewable-energy loans', n0(QN.commercial), `${n1(share('commercial'))}%`, '+33.8%', `${QN.yield.commercial}%`, `${QN.gnpa.commercial}%`],
      ['Inclusive banking', 'Microfinance (96% CGFMU-guaranteed), farmer-producer and small-MFI loans', n0(QN.inclusive), `${n1(share('inclusive'))}%`, '+15.1%', `${QN.yield.inclusive}%`, `${QN.gnpa.inclusive}%`],
      ['Digital unsecured', 'Credit cards and personal loans', n0(QN.digitalUnsecured), `${n1(share('digitalUnsecured'))}%`, '+3.1%', `${QN.yield.digitalUnsecured}%`, `${QN.gnpa.digitalUnsecured}%`],
      ['Others', 'Overdrafts against deposits, inter-bank term lending, TReDS, run-down SME', n0(QN.others), `${n1(share('others'))}%`, '−10.0%', `${QN.yield.others}%`, `${QN.gnpa.others}%`],
      { hl: true, cells: ['**Total**', '', n0(QN.glp), '100%', '+22.6%', `${QN.yield.total}%`, `${QN.gnpa.total}%`] },
    ], source: 'Q1FY27 presentation p30 (25-Jul-2026); yields on gross advances' } },
    { p: `How it makes money: on ₹100 of average assets in FY26 AU earned ~₹5.4 of net interest income and ~₹1.8 of other income (₹1.6 of it fees), spent ₹4.2 on operations and ₹1.0 on loan losses, and kept ₹1.6 after tax (company ROA tree). Fees come from loan processing (₹1,299 cr in FY26), general banking and cross-sell of insurance and funds (₹871 cr), credit cards (₹263 cr) and transaction banking and forex (₹149 cr). On the funding side ${Q1.branchBankingShare}% of deposits come from branches, ${Q1.govtInterbankShare}% from government and inter-bank, ${Q1.figShare}% from financial institutions and ${Q1.commercialWholesaleShare}% from corporate clients; current and savings accounts (CASA) are ${Q1.casa}% of deposits.` },
    { callout: '**So what:** two-thirds of AU\'s book is secured retail lending to the self-employed, where AU has 25+ years of collection experience; it earns 14% on it. The higher-yield unsecured books (microfinance at 25%, cards) are small (7.4% of the book) but caused most of the FY25 losses. The bank\'s weak spot is the other side: deposits cost more than at established banks because AU is still a "small finance bank" in savers\' eyes.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Thirty years in five steps, and what each did to the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and their effect on the financials', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1996-2016', 'AU Financiers (Jaipur) grows as a vehicle and small-business NBFC; Warburg Pincus and others invest', 'ROE ~19-23% as an NBFC (FY15-16, Screener)'],
      ['Apr-2017', 'Starts operations as a small finance bank (Apr-2017) and lists on the exchanges', 'Deposits from zero to ₹7,923 cr in FY18; cost of building branches and IT pushes ROE to ~14% (FY18-19)'],
      ['FY20-FY21', 'Sells its stake in Aavas Financiers; ₹625 cr QIP (Mar-2021)', 'Gains in FY20-21 other income (₹651 cr in FY21): FY21 ROE of 22% is flattered'],
      ['Jun-2022 / FY23', '1:1 bonus (record date 10-Jun-2022); ₹2,000 cr Tier-I equity raised in FY23', 'Shares 31.5 cr → 63.0 cr, then 66.7 cr; ROE diluted to 15% in FY23'],
      ['1-Apr-2024', 'Fincare Small Finance Bank merged in (announced Oct-2023): ~₹10,500 cr deposits and a southern microfinance book', 'Equity capital ₹669 cr → ₹745 cr; advances +46% in FY25; loan losses 2.0% of advances in FY25 as microfinance stress hit'],
      ['Aug-2025 → Mar-2026', 'RBI in-principle approval to become a universal bank (first SFB); final application filed Mar-2026', 'No P&L effect yet; brokers see it as a funding-cost and re-rating catalyst'],
    ], source: 'Company presentations (Q4FY21-Q4FY26), Business Standard (8-Aug-2025), AU bonus disclosure (Jun-2022), Screener.in' } },
    { p: `Over FY21-FY26 net advances grew ${n1(advCagr)}% a year (incl. Fincare), from ₹${n0(fin.aum[fi('FY21')])} cr to ₹${n0(fin.aum[fi('FY26')])} cr, and deposits from ₹${n0(A.deposits[6])} cr to ₹${n0(A.deposits[11])} cr. Equity per share grew more slowly than the book because growth was partly paid for with new shares (FY21 QIP, FY23 raise, Fincare). The universal-bank transition is the next step: it would let AU drop the "small finance" label, which management says affects how savers and institutions price its deposits.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: loans growing ~17%, deposits ~14%, so funding is the constraint',
  blocks: [
    { p: 'Indian banks entered FY27 with credit growth running ahead of deposits: AU\'s Q1FY27 materials put private-sector bank loan growth at ~17% and deposit growth at ~14% (estimated, Jun-2026). Liquidity was "relatively tight with heightened competition for deposits and elevated interest rates" (CFO, 25-Jul-2026), the repo rate was 5.25% (MD, Apr-2026) and the West Asia conflict had raised uncertainty. For a bank growing at 20%+ this matters more than loan demand: every rupee of loan growth needs a rupee of deposits that larger banks with cheaper current and savings accounts are also chasing.' },
    { p: 'Small finance banks (SFBs) were licensed in 2015-16 to serve customers that larger banks reach poorly; they must lend 75% of their book to priority sectors and keep most loans small. Under the RBI\'s framework a profitable, well-capitalised SFB can apply to become a universal bank. AU is the largest SFB by deposits and the first to get in-principle approval (Aug-2025). Two regulatory changes matter for FY28: the move to expected-credit-loss (ECL) provisioning from 1-Apr-2027, and, if granted, AU\'s exit from SFB rules (priority-sector and loan-size limits).' },
    { callout: '**So what:** AU\'s competition is no longer other SFBs (Equitas, Ujjivan, Jana are a fraction of its size) but mid-size private banks (Federal, IDFC First, IndusInd, RBL, Bandhan) for both deposits and secured retail loans. That is also how the market values it: on price to book, against those banks.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit tailwind reach AU? Yes on loans; the deposit side decides the returns',
  blocks: [
    { verdicts: [
      ['Loan demand from the self-employed and small businesses', 'Yes', `Disbursements +${Q1.disbursementGrowth}% YoY in Q1FY27; GLP +${Q1.glpGrowth}% vs ~17% for private banks; wheels +${Q1.wheelsGrowth}%, commercial banking +${Q1.commercialGrowth}%`, 'AU grows ~1.4x the private-bank average'],
      ['New products (gold, cards, transaction banking)', 'Partly', `Gold loans +${Q1.goldGrowth}% to ₹4,500 cr (1,300+ branches); transaction banking and forex income +46%; cards still small`, 'Adds fee income; too small to move ROE yet'],
      ['Deposits', 'Partly', `Deposits +${Q1.depositGrowth}% vs ~14% for private banks, CASA +${Q1.casaGrowth}%, but CASA ratio ${Q1.casa}% vs 38% in FY23 and cost of funds above mid-size banks`, 'Growth is bought partly with price'],
      ['Falling rates', 'No (now reversing)', 'Cost of funds fell 60bp YoY to 6.48%, but management says it "may have bottomed" after raising deposit rates; 68% of loans are fixed-rate', 'Margins benefit less from cuts and are hurt less by hikes'],
      ['Universal-bank licence', 'Pending', 'In-principle approval Aug-2025; final application Mar-2026; awaiting approval at 30-Sep-2026', 'The single biggest optional upside to funding costs'],
    ], head: ['Tailwind', 'Reaches AU?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 presentation and call; Q4FY26 call; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
