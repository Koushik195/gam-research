// LIC Housing Finance report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./LICHSGFIN.ctx');
const { C, D, SG, F, n0, n1, Q1, PREF, kp } = X;
const IN = D.industry, fy = SG.annual.find(r => r.fy === 'FY26'), q1 = SG.quarterly.find(r => r.q === 'Q1FY27');
const sh = (v, t) => `${(v / t * 100).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What LICHFL does: borrows wholesale, lends long to salaried home buyers',
  blocks: [
    { p: `LIC Housing Finance (LICHFL) was set up by Life Insurance Corporation of India in 1989 and listed in 1994. It is India's largest housing-finance company (HFC) by loans: ₹${n0(Q1.loanBook)} cr at Jun-2026. ${Q1.mixIhl}% of the book is individual home loans, ${Q1.mixNhi}% loans against property and other non-housing loans to individuals (LAP), ${Q1.mixNhcOthers}% commercial loans such as lease-rental discounting, and ${Q1.mixProject}% loans to developers. ${Q1.salaried}% of borrowers by number are salaried, the incremental loan-to-value is ${Q1.ltvIncremental}%, the average new loan is ~₹${Q1.ticketSizeLakh} lakh, and ${Q1.floatingShare}% of loans carry a floating rate. Loans come through home-loan agents (LIC's agents), direct sales agents, its own associates and staff, from ${Q1.areaOffices} area offices run by ~${n0(Q1.employees)} employees.` },
    { p: `It earns the gap between what it charges (portfolio yield ${Q1.yield}% in Q1FY27) and what it pays for money (cost of funds ${Q1.costOfFunds}%): a spread of ${Q1.spread}%. Unlike a bank it has no current or savings deposits, so it borrows wholesale: bonds (NCDs) 46%, bank loans 37%, refinance from the National Housing Bank 8%, public deposits and others 9%. Costs are tiny (operating expenses ~0.45% of loans) and so, on home loans, are losses. That is the whole model: a thin spread on a very large, very safe book, levered ~7-8 times.` },
    { exhibit: { type: 'table', title: 'Loan book and disbursements by product', head: ['Product', 'Book Mar-26 (₹ cr)', 'Share', 'Book Jun-26 (₹ cr)', 'Share', 'Disbursed FY26 (₹ cr)', 'Disbursed Q1FY27 (₹ cr)'], rows: [
      ['Individual home loans', n0(fy.ihl), sh(fy.ihl, fy.total), n0(q1.ihl), sh(q1.ihl, q1.total), n0(fy.disb.ihl), n0(q1.disb.ihl)],
      ['Non-housing individual (LAP)', n0(fy.nhi), sh(fy.nhi, fy.total), n0(q1.nhi), sh(q1.nhi, q1.total), n0(fy.disb.nhi), n0(q1.disb.nhi)],
      ['Non-housing commercial (LRD etc.)', n0(fy.nhc), sh(fy.nhc, fy.total), n0(q1.nhc), sh(q1.nhc, q1.total), n0(fy.disb.nhc), n0(q1.disb.nhc)],
      ['Project (developer) loans', n0(fy.pf), sh(fy.pf, fy.total), n0(q1.pf), sh(q1.pf, q1.total), n0(fy.disb.pf), n0(q1.disb.pf)],
      ['**Total**', `**${n0(fy.total)}**`, '100%', `**${n0(q1.total)}**`, '100%', `**${n0(fy.disb.total)}**`, `**${n0(q1.disb.total)}**`],
    ], source: 'Q4FY26 and Q1FY27 investor updates (mix × book, LAP as the balance; project loans and disbursements exact)' } },
    { callout: '**So what:** LICHFL sells the same product as SBI, HDFC Bank and ICICI Bank (a prime, salaried home loan) without their cheap deposits. It can win on service, reach through LIC agents and speed, not on price. Its higher-margin products (LAP, developer loans) are 14% of the book and caused most of its past losses.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 37 years, one equity raise in a decade (from LIC), and a developer-loan hangover',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1989 / 1994', 'Set up by LIC; IPO in 1994', 'LIC the promoter throughout'],
      ['FY19-FY23', 'Defaults in the developer (project) book; Covid moratorium and restructuring', 'Stage 3 peaked at 4.64% (FY22); impairment ₹1,318-1,988 cr a year in FY21-24'],
      ['Sep-2021 (FY22)', `Preferential allotment of ${PREF.sharesCr} crore shares to LIC at ₹${PREF.price} (₹${n0(PREF.amountCr)} cr); Preferential Issue Committee met 8-Sep-2021`, `Shares ${PREF.sharesBefore} → ${PREF.sharesAfter} crore (+9%); LIC ${PREF.promoterBefore}% → ${PREF.promoterAfter}%; issued above book (FY21 book ~₹408 a share) so book per share rose; FY22 EPS fell 23% on more shares and higher provisions`],
      ['FY23-24', 'Lending rates raised faster than borrowing costs in the rate cycle; new loan system (LOS/LMS) live in 2023-24', 'NIM 2.44% → 3.09% (our basis); FY24 profit +65%'],
      ['Aug-2023', 'T Adhikari (LIC) becomes MD & CEO', 'Growth and diversification push (LAP, developer loans, affordable)'],
      ['Apr-2024', 'RBI penalty of ₹49.70 lakh (directions on para 80.1 (part) and 85.6)', 'Immaterial; paid'],
      ['FY25-26', 'RBI repo cuts; banks reprice repo-linked home loans at once; ~₹34,000 cr of balance-transfers out in Q2-Q4 FY26', 'Book +7.3% (FY25), +4.2% (FY26); NIM 2.73% → 2.68%'],
      ['Q1FY27', 'Written-off recoveries moved from other income to impairment (auditors\' request); ₹180 cr NPA sold to NARCL for ₹140 cr', 'Impairment −₹164 cr (write-back); fee income lower'],
    ], source: 'Annual Reports FY2021-22, FY2023-24, FY2025-26; Q1FY27 investor update and call' } },
    { callout: `**The 2021 issue in the valuation:** the allotment to LIC is the only share issue in our window (Apr-2021 on). It was at ₹${PREF.price}, above book and above the market price, so we restate the five pre-allotment points of the forward P/B history on a share-issue-neutral basis (market value plus the proceeds, over the post-issue book). It makes no difference at 0.05x: both medians are ${X.HPB.med.toFixed(2)}x.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: home loans grow ~10-12% a year, and banks win most of it',
  blocks: [
    { p: `India's housing-loan book was ₹${IN.housingLoans.mar26} lakh cr at Mar-2026, up ${IN.housingLoans.growth}% in a year (CRIF HighMark). By the National Housing Bank's count, individual home loans were ₹36.1 lakh cr at Mar-2025 (+11.8%): public-sector banks held ${IN.ihlShareMar25.psb}%, private banks ${IN.ihlShareMar25.pvb}% and HFCs ${IN.ihlShareMar25.hfc}%. Disbursements were flat (+0.2%) in FY25; private banks cut theirs 15% after the HDFC merger, public banks grew 12%. HFCs are strongest in small tickets: 45% of their home loans are under ₹25 lakh, against 28% for public banks and 23% for private banks.` },
    { exhibit: { type: 'table', title: 'Individual home loans by lender group (₹ crore)', head: IN.ihlByLender.head, rows: IN.ihlByLender.rows.map(r => [r[0], n0(r[1]), n0(r[2]), `${r[3]}%`, n0(r[4]), n0(r[5]), `${r[6]}%`]), source: 'NHB data, quoted in LICHFL Annual Report 2025-26 MD&A' } },
    { p: 'The structural problem for a prime HFC is funding. Banks fund home loans with deposits and, since 2019, price them off the repo rate; when the RBI cut rates in 2025, bank home-loan rates fell at once while LICHFL\'s bond-funded cost moved slowly, and borrowers switched ("balance transfer"). HFCs that grow fast today (Bajaj Housing, Aadhar, Aavas, Home First, Aptus) either have a parent\'s funding and technology (Bajaj) or lend to self-employed and lower-income borrowers banks do not serve. LICHFL does neither at scale yet; its affordable-housing vertical is still awaiting board approval.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the housing tailwind is real; LICHFL is not catching it',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach LICHFL?', head: ['Test', 'Sector', 'LICHFL', 'Verdict'], wide: [1, 2], rows: [
      ['Loan growth', `Housing loans +${IN.housingLoans.growth}% (FY26)`, `Loan book +4.2% (FY26), +4.0% (Q1FY27 YoY)`, 'No: losing share'],
      ['Disbursement growth', 'Industry flat in FY25 (NHB)', `+3.9% FY26; +14.5% Q1FY27`, 'Improving from a low base'],
      ['Margin', 'Banks reprice to repo; HFC margins under pressure', 'NIM 2.73% → 2.68% → 2.58%', 'No'],
      ['Asset quality', 'Benign for prime home loans', 'Stage 3 2.14%; home loans 1.09%', 'Yes'],
      ['Mix shift to higher yield', 'LAP, affordable growing faster', 'LAP 10.3% → 11.3% of book in a year; affordable not launched', 'Partly'],
    ], source: 'CRIF HighMark and NHB via AR FY2025-26; Q4FY26 and Q1FY27 investor updates' } },
    { callout: `**Verdict:** home-loan demand is growing ~10%, and LICHFL grows at half that. Its share of all housing loans fell from ~6.4% to ~6.1% in a year on our arithmetic (individual home loans ₹2.62 lakh cr of ₹40.6 lakh cr, then ₹2.71 lakh cr of ₹44.4 lakh cr). Management's plan (LAP and developer loans, co-lending, an affordable vertical, retention desks) addresses the symptoms; none of it changes the funding gap with banks.` },
  ],
};

module.exports = { business, history, industry, tailwind };
