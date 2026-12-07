// RailTel report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./RAILTEL.ctx');
const { C, D, SA, A26, A25, n0, n1, pc } = X;
const I = D.industry, rup = s => String(s).replace(/Rs ?/g, '₹');
const share = (x, t) => n1(x / t * 100) + '%';

const business = {
  id: 'business', nav: 'What RailTel does', kicker: 'The business', title: 'A fibre landlord and a government contractor in one company',
  blocks: [
    { p: 'RailTel is a Navratna central public-sector enterprise under the Ministry of Railways, 72.84% owned by the Government of India. It was set up in 2000 to lay optical fibre along the railway tracks for train control and to sell the spare capacity. It reports two segments. **Telecom services**: leased lines and bandwidth to telecom operators, banks and government (NLD), internet (ISP, including the RailWire home-broadband franchise with ~6.2 lakh subscribers), tower and fibre infrastructure (IP-1), two Tier-III data centres and a MeitY-empanelled cloud, and digital services such as Aadhaar-based candidate authentication for exams. **Project work services**: turnkey IT, ICT, surveillance, signalling and Kavach projects for the Railways, state governments and other public bodies, mostly won in tenders and largely made up of bought-in hardware.' },
    { exhibit: { type: 'table', title: 'The two segments, FY26 (₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result (margin)', 'EBITDA (margin)', 'How it earns'], wide: [5], rows: [
      ['**Telecom services**', `**${n0(A26.telRev)}**`, share(A26.telRev, A26.segRev), `${n0(A26.telEbit)} (${n1(A26.telMargin)}%)`, `${n0(A26.telEbitda)} (${n1(A26.telEbitdaMargin)}%)`, 'Recurring bandwidth, VPN, broadband and hosting fees; data centre ₹202 cr (FY25: ₹127 cr); pure NLD/ISP/IP-1 ~₹1,200 cr'],
      ['**Project work services**', n0(A26.projRev), share(A26.projRev, A26.segRev), `${n0(A26.projEbit)} (${n1(A26.projMargin)}%)`, `${n0(A26.projEbitda)} (${n1(A26.projMargin)}%)`, 'Milestone billing on turnkey contracts; most of the value is hardware bought and passed through'],
      { hl: true, cells: ['**RailTel (revenue from operations)**', `**${n0(A26.sales)}**`, '', `PBT 470`, `EBITDA ${n0(A26.ebitda)} (${n1(A26.ebitda / A26.sales * 100)}%)`, `Segment EBITDA less ₹${n0(A26.unalloc)} cr of unallocated items`] },
    ], source: 'AR FY26 note 52 (segments); Screener.in (EBITDA, depreciation); Q4FY26 call (data centre). Telecom EBITDA = segment result + depreciation (all fixed assets are in telecom).' } },
    { exhibit: { type: 'table', title: 'Scale and reach', head: ['', 'Detail'], wide: [1], rows: [
      ['Network', '63,000+ route km of fibre along the tracks; 11,000+ points of presence, 6,117 of them at railway stations; Wi-Fi at 6,117 stations'],
      ['Broadband', 'RailWire: 5.84 lakh subscribers in Mar-2026 (59% rural), 6.23 lakh by Jul-2026, through local franchise partners'],
      ['Data centres', 'Tier-III sites at Gurugram and Secunderabad; edge sites at Gurugram and Mumbai; 10 MW Noida (5 MW by May-2027); capacity leased from Anant Raj and Adani for managed services'],
      ['Order book', `₹${n0(C.q1fy27.orderBook)} cr at 31-Jul-2026 (2.7x FY26 revenue): state governments 43%, Indian Railways 25%, government departments 17%, CPSEs 11% (Mar-2026 split)`],
      ['People', '928 employees at Mar-2026 (₹4.7 cr of income each)'],
    ], source: 'Investor presentation (27-Mar-2026); Q1FY27 call (31-Jul-2026); AR FY26' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a railway signalling network to a listed Navratna, with no new capital raised',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.when, rup(h.what), rup(h.impact)]), source: 'Investor presentation (27-Mar-2026); HDFC Securities IPO note (15-Feb-2021); AR FY26; Q1FY27 call' } },
    { callout: 'There have been no acquisitions, no equity issues and no buybacks since listing: the share count is the same 32.09 crore as at the IPO, which was entirely a government sale. The only corporate action of note was the amalgamation of its subsidiary RailTel Enterprises into the parent (AR FY26: no subsidiary remains), which is why Screener\'s consolidated page stops in 2023 and we use standalone accounts throughout.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Three markets: commodity bandwidth, government IT projects and sovereign data centres',
  blocks: [
    { bullets: [
      `**Railway spending is large and safety-led.** ${rup(I.railwayCapex)} ${rup(I.kavach)}`,
      `**Bandwidth is a price-taker's market.** ${rup(I.telecom)}`,
      `**Government IT is a tender market with thin margins.** ${rup(I.govtIT)}`,
      `**Data centres are growing, but scale wins.** ${rup(I.dataCentres)}`,
    ] },
    { callout: 'The sector tailwinds are real (railway capex, Kavach, state e-governance, data localisation), but they flow mostly into the part of RailTel that earns 4-5%. The part with the asset (the fibre corridor) faces falling bandwidth prices.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach RailTel? Into revenue, yes; into profit, only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Railway capex and Kavach', 'Yes', 'A little', 'Kavach orders ~₹1,000 cr (three orders, 30-35-month gestation, billing from FY27); "slightly better" margin than other projects. Railways are ~21-25% of the order book.'],
      ['State and central e-governance', 'Yes, strongly', 'Barely', `Project revenue ₹${n0(SA[0].projRev)} cr (FY21) to ₹${n0(A26.projRev)} cr (FY26); segment margin ${n1(SA[0].projMargin)}% to ${n1(A26.projMargin)}%. Largest FY26 orders: Maharashtra IGR ₹1,136 cr, Bihar school labs ₹822 cr.`],
      ['Data growth and fibre demand', 'Weakly', 'Weakly', 'Pure telecom revenue is flat (NLD ₹144 cr in Q1FY27 vs ₹151 cr); private players want fibre, but RailTel prefers a revenue-share model to more capex (Q1FY27 call).'],
      ['Sovereign cloud and data localisation', 'Yes, from a small base', 'Yes', `Data-centre revenue ₹127 cr to ₹202 cr in FY26 (+59%); target ~₹300 cr FY27 and ~₹500 cr FY28. Telecom EBITDA margin rose to ${n1(A26.telEbitdaMargin)}% in FY26.`],
    ], source: 'Company calls (May and Jul-2026); investor presentation (Mar-2026); segment notes' } },
    { callout: `**Verdict:** the tailwind reaches RailTel's revenue in full and its profit in part. In FY26 projects were ${share(A26.projRev, A26.segRev)} of revenue but ${share(A26.projEbitda, A26.telEbitda + A26.projEbitda)} of segment EBITDA. Profit growth depends on data centres and on keeping project margins at 4-5% while the work grows.` },
  ],
};

module.exports = { business, history, industry, tailwind };
