// HDFC AMC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HDFCAMC.ctx');
const { C, A, b, n0, n1, Q1, FY26, SA } = X;
const P = C.profile, R = C.regulation, rv = C.rivals.iciciPruAmc;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An asset manager paid a small slice of the money it manages, every day',
  blocks: [
    { p: `HDFC AMC is the investment manager of HDFC Mutual Fund. It is paid a fee on the assets in each scheme, charged daily inside the scheme's expense ratio; after distributor commissions and the scheme's other costs, HDFC AMC keeps about ${Q1.yieldBps} bps (0.47%) of average AUM a year as revenue. Revenue is therefore **average AUM × fee yield**, and both depend on the mix: equity funds earn ~${Q1.eqYield} bps (actively managed ~${Q1.activeEqYield} bps), debt ~${Q1.debtYield} bps and liquid funds ~${Q1.liquidYield} bps (Q1FY27). At Jun-2026 it managed ₹${n0(P.closingAumBn)} bn (closing), ${P.qaaumShare}% of the industry's quarterly average AUM, through ${P.offices} offices (${P.b30Offices} beyond the top 30 cities), ${P.partnersK}k+ distributors and ${n0(P.employees)} employees. Alternatives (PMS, AIFs, advisory) are ₹${P.altAumBn} bn and under 1% of revenue.` },
    { pair: [
      { type: 'hbar', title: 'QAAUM by asset class, Jun-2026', unit: '% of QAAUM', x: ['Equity-oriented', 'Debt', 'Liquid', 'Others (ETFs, arbitrage, FoFs)'], series: [{ name: 'HDFC MF', values: [65.7, 17.7, 9.1, 7.4], fmt: 'pct' }, { name: 'Industry', values: [56.6, 15.5, 9.5, 18.4], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.15 (AMFI)' },
      { type: 'hbar', title: 'Who brings the money (total AUM, Jun-2026)', unit: '% of AUM', x: ['Direct', 'Mutual fund distributors', 'National distributors', 'Other banks', 'HDFC Bank'], series: [{ name: 'Share', values: [44.5, 23.3, 22.6, 4.5, 5.1], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.19 (banks 9.6% incl. HDFC Bank 5.1%)' },
    ] },
    { callout: `**Why the mix matters.** Equity-oriented assets are ${P.eqMix}% of HDFC AMC's QAAUM against ${P.eqMixIndustry}% for the industry, and ${P.individualShare}% of its monthly AUM comes from individuals (${P.individualShareIndustry}% for the industry). Individuals stay longer and buy equity; institutions park money in liquid and debt funds at a few bps. That mix is why HDFC AMC earns more per rupee than most rivals, and why its revenue moves with the stock market.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From HDFC Ltd\'s fund house to HDFC Bank\'s, with a bonus issue on the way',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Business Today (16-Apr-2026); Business Standard (16-Jan-2026); Q1FY27 deck' } },
    { p: `**Effect on the numbers.** The 1:1 bonus in November 2025 doubled the share count to 42.84 cr (equity capital ₹107 cr to ₹214 cr); every per-share figure in this report, including the price history, is on the post-bonus basis. FY26 EPS ₹${n1(A.eps[b])}, dividend ₹${FY26.dps}. The GIFT City subsidiary (incorporated May-2022) is immaterial, so the consolidated and standalone accounts are almost the same.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `A ₹${P.industryQaaumTrn} lakh crore industry growing ~15% a year on SIPs, with fees under steady regulatory pressure`,
  blocks: [
    { p: `Industry quarterly average AUM was ₹${P.industryQaaumTrn} trillion in Q1FY27, up ${P.industryGrowth}% in a year (equity +${P.industryEqGrowth}%). Monthly SIP contributions reached ₹${n0(P.industrySipCr)} cr in June 2026, and ${P.industryInvestorsMn} mn unique investors hold mutual funds (deck, AMFI). Equity-oriented net inflows were ₹1.27 lakh crore in Q1FY27 against ₹0.91 lakh crore a year earlier, while debt funds lost ~₹76,000 cr as institutions redeemed (ICICI Direct, 16-Jul-2026). Fintech platforms now bring most new SIP registrations.` },
    { exhibit: { type: 'table', title: 'The 2026 rule changes (SEBI Mutual Funds Regulations, 2026)', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025, 7-Aug-2026); Business Standard (16-Jan-2026); Q1FY27 call (15-Jul-2026)' } },
    { callout: `**Competition.** The listed field changed in Dec-2025: ICICI Prudential AMC listed on ${X.shortDate(rv.listed)} at ₹${n0(rv.listOpen)} (issue ₹${n0(rv.issue)}) and became the most valuable listed capital-market stock (Business Standard, 19-Dec-2025). On 30-Sep-2026 it closed at ₹${n0(rv.close30Sep)}, +21% from its listing price, while HDFC AMC fell; Nippon Life India AMC, UTI AMC, Aditya Birla Sun Life AMC and Canara Robeco AMC are also listed. SBI Funds and Kotak AMC are not.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach HDFC AMC? Yes in flows and investors, less so in share of AUM',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what HDFC AMC captured (year to Jun-2026)', head: ['Measure', 'Industry', 'HDFC AMC', 'Verdict'], rows: [
      ['QAAUM growth', `+${P.industryGrowth}%`, '+13%', 'Behind (share 11.5% → 11.2%)'],
      ['Active equity QAAUM', `+${P.industryEqGrowth}% (all equity)`, '+16%', 'In line; share steady at 12.8%'],
      ['Debt QAAUM', 'Outflows ~₹76,000 cr in Q1', '−3%', 'Lost share to liquid funds and rivals'],
      ['Live individual accounts', '+15%', '+28%', 'Ahead'],
      ['Unique investors', '61.9 mn', `${P.uniqueInvestorsMn} mn (${P.penetration}% penetration, from 25%)`, 'Ahead'],
      ['SIP AUM', '–', `₹${n0(P.sipAumBn)} bn (+16%)`, 'Healthy; ticket size falling (₹2.8k)'],
    ], source: 'Q1FY27 deck pp.10-17; MOSL 15-Jul-2026; ICICI Direct 16-Jul-2026' } },
    { callout: '**Verdict: the tailwind reaches HDFC AMC in investors and flows, which build future AUM, but its share of today\'s AUM is drifting down** as passive funds (where it is small), institutional liquid money and a strong ICICI Prudential take a larger slice. Revenue grows with the industry, a little slower (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };
