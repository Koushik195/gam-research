// J&K Bank report, part 2: what the bank does, history and corporate actions (incl. the 2019 board overhaul as worded in
// the FY20 annual report), industry, tailwind test.
const X = require('./J&KBANK.ctx');
const { C, SG, n0, n1, pc, pc1, Q1, AK, SET, LARGE, MIDPVT, own } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const reg = (label, a, d, cs, br, what) => [label, n0(QN[a]), pc((QN[a] / QO[a] - 1) * 100), n0(QN[d]), pc((QN[d] / QO[d] - 1) * 100), cs, br, what];
const H = C.history;

const business = {
  id: 'business', nav: 'What J&K Bank does', kicker: 'Company', title: 'The government\'s bank in Jammu, Kashmir and Ladakh, now lending to corporates across India',
  blocks: [
    { p: `Jammu & Kashmir Bank (founded in Srinagar in 1938) has ${n0(Q1.branches)} branches and ${n0(Q1.employees)} staff (Jun-2026). It is classified as an old private-sector bank, but the Union Territory administrations of J&K and Ladakh own 59.4% and it is their banker and convenes the UT Level Bankers' Committee. At home (872 branches) it is a retail and small-business bank: 56% of its J&K loans are to individuals, 25% to small firms, 15% to farmers and only 4% to corporates, funded by deposits with a 48% CASA ratio. Outside J&K (136 branches) it is a different bank: 73% of loans are corporate and only 12% of deposits are CASA.` },
    { exhibit: { type: 'table', title: 'Two banks in one: J&K and Ladakh vs the rest of India (Jun-2026)', head: ['Region', 'Gross advances (₹ cr)', 'YoY', 'Deposits (₹ cr)', 'YoY', 'CASA', 'Branches', 'Loan mix'], wide: [7], rows: [
      reg('J&K and Ladakh', 'advJkl', 'depJkl', '48.1%', '872', 'Retail 56%, MSME 25%, agri 15%, corporate 4%'),
      reg('Rest of India', 'advRoi', 'depRoi', '12.2%', '136', 'Corporate 73%, retail 15%, MSME 7%, agri 5%'),
      { hl: true, cells: ['**Bank**', `**${n0(QN.grossAdv)}**`, `**${pc((QN.grossAdv / QO.grossAdv - 1) * 100)}**`, `**${n0(QN.deposits)}**`, `**${pc((QN.deposits / QO.deposits - 1) * 100)}**`, '**42.1%**', '**1,008**', 'Retail 39%, corporate 34%, MSME 17%, agri 10%'] },
    ], source: 'Earnings Update Jun-2026 p5, p8-9 (standalone). Note: the company\'s own regional growth figures are +10.0% (J&K) and +62.6% (rest of India), on a slightly different base.' } },
    { pair: [
      { type: 'column', title: 'Corporate share of loans: 24% to 34% in one year', unit: 'Share of gross advances (%), bank', x: ['Jun-2025', 'Jun-2026'], series: [{ name: 'Retail', values: [Q1.mixBankPrior.retail, Q1.mixBank.retail], fmt: 'pct' }, { name: 'Corporate', values: [Q1.mixBankPrior.corporate, Q1.mixBank.corporate], fmt: 'pct' }, { name: 'MSME', values: [Q1.mixBankPrior.msme, Q1.mixBank.msme], fmt: 'pct' }, { name: 'Agri', values: [Q1.mixBankPrior.agri, Q1.mixBank.agri], fmt: 'pct' }], labels: 'all', source: 'Earnings Update Jun-2026 p8' },
      { type: 'column', title: 'Deposits up 17% YoY; CASA ratio down', unit: 'Deposits at quarter-end (₹ \'000 crore)', x: C.quarterlyKpis.map(q => q.q), series: [{ name: 'Deposits', values: C.quarterlyKpis.map(q => Math.round(q.deposits / 100) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Earnings Updates Jun-2025 to Jun-2026' },
    ] },
    { callout: '**Why this matters:** the J&K franchise gives the bank cheap deposits and a high-yield retail book, but it is one region, where the bank\'s loans grew ~10% in the year to Jun-2026 and corporate loans are only 4% of the book. Growth beyond ~10% a year has to come from outside, where the bank competes on price for corporate loans and pays up for term deposits. That is what Q1FY27 showed.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Two losses, a board overhaul in 2019, five share issues and a five-year recovery',
  blocks: [
    { p: 'J&K Bank had two losses in four years (FY17 and FY20; FY19 was a small profit). In June 2019 its chairman was replaced and the board reconstituted; the annual report records the changes without giving a reason, and we report them in its words below. The government then recapitalised the bank twice (₹500 cr in FY20 and ₹500 cr in Sep-2021), employees bought shares twice (ESPS 2021 and 2023) and the bank raised two QIPs (2022, 2023). The share count rose from ~56 cr before FY20 to 110 cr.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Source'], wide: [1], rows: H.map(h => [h.when, h.event, `${h.src}${h.page ? ' ' + h.page : ''}`]), source: 'Annual reports FY20-FY26, earnings updates, stock-exchange filings (dates as given)' } },
    { callout: '**The 2019 overhaul, as the bank reported it:** "Mr. Parvez Ahmad ceased to be Director and subsequently Chairman and CEO of the Bank with effect from June 08, 2019." R. K. Chhibber became interim Chairman & MD from 10-Jun-2019 and Chairman & MD under section 10BB of the Banking Regulation Act from 10-Oct-2019; the RBI appointed Anil Kumar Misra as an additional director for two years (3-Jul-2019); four directors "ceased to be the Directors ... as they were not re-appointed" at the 81st AGM (AR FY20 p17). The secretarial auditor said the bank had "involuntarily become non-compliant" with board-composition rules (p18). The annual report gives no reason; press reports at the time linked the change to an anti-corruption investigation (The Hindu, 8-Jun-2019, headline only; we could not read the article). No finding against the bank or its officers is in our sources.' },
    { pair: [
      { type: 'line', title: 'Advances growth: ~-3% to 6% in FY20-FY22, 11-18% since', unit: 'Growth in net advances (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Advances growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'Company; GAM estimates' },
      { type: 'line', title: 'Gross NPA: 8.7% in FY22, 2.5% in FY26', unit: 'Gross and net NPA (% of advances), March', x: C.annualKpis.map(r => r.fy), series: [{ name: 'Gross NPA', values: C.annualKpis.map(r => r.gnpa), fmt: 'pct' }, { name: 'Net NPA', values: C.annualKpis.map(r => r.nnpa), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Earnings Updates Mar-2023 to Mar-2026' },
    ] },
  ],
};

const IP = X.D.industry.points;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: rate cuts squeeze yields before deposit costs, and ECL arrives in April 2027',
  blocks: [
    { p: `Three industry forces matter for J&K Bank. First, rate cuts: loan yields fell faster than deposit costs; the bank quotes RBI data that nearly two-thirds of bank credit now carries a rate below 9%, against ~44% a year earlier. Its own yield on advances fell from 9.35% to 8.56% in a year while its cost of deposits fell only 9bp. Second, deposit competition: term deposits rose from 58% to 61% of banks' deposits between FY19 and FY26, and equities and mutual funds took 46% of household financial savings in FY25 against 27% in FY20 (bank's figures). Third, the RBI's final Expected Credit Loss directions (27-Apr-2026) apply from 1-Apr-2027: banks will provide for expected losses on performing loans, with a one-time transition charge.` },
    { p: `Valuations have split. At ${X.ASOF_TXT} the ten usable PSU banks traded a median ${pc1(SET.move)} against their since-2021 trailing P/B medians, the large four private banks ${pc1(LARGE.move)}, and the mid-size private banks (Federal, AU, City Union, Karur Vysya) ${pc1(MIDPVT.move)}. J&K Bank itself was ${pc1(own.moveTrail)} above its own trailing median (${X.n2(own.pbNow)}x vs ${X.n2(own.medTrail)}x).` },
    { callout: '**Old private or PSU?** J&K Bank calls itself, and is classified as, an old private-sector bank. But it is government-controlled, carries the government\'s accounts and trades at 0.8-1.0x book like the PSU banks, not at the ~2x of Federal, Karur Vysya or City Union. We therefore value it with the PSU-bank set (the house set in SBIN.ctx.js) and show the mid-size private set as a sensitivity. This is our reading of how the market prices it; we found no broker that states a peer group.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach J&K Bank? Credit demand yes, at a lower margin',
  blocks: [
    { verdicts: [
      ['Credit demand', 'Reaches J&K Bank, outside J&K', 'Advances +26.6% YoY in Q1FY27; rest of India +62.6%, J&K +10%.', 'Growth is not the constraint; margin is.'],
      ['Falling policy rates', 'Hurts J&K Bank', 'Yield on advances 9.35% to 8.56% in a year; cost of deposits −9bp; NIM 3.72% to 3.28%.', 'Margin pressure until term deposits reprice.'],
      ['Government spending in J&K and Ladakh', 'Reaches J&K Bank', 'Government\'s banker; 83% of deposits from J&K and Ladakh; CASA 48% there.', 'Cheap funding stays, but grows ~10% a year.'],
      ['Asset quality cycle at its best', 'Already in the numbers', 'GNPA 8.67% (FY22) to 2.37% (Jun-26); provisions ~zero in FY24-FY26.', 'Little room left for write-backs; ECL adds cost.'],
      ['PSU-bank re-rating', 'Already in the price', `PSU set ${pc1(SET.move)} vs its medians; J&K ${pc1(own.moveTrail)} vs its own.`, 'J&K has re-rated more than its set.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Earnings Update Jun-2026; Q1FY27 call; SBIN.psuset.js; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
