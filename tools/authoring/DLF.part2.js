// DLF report, part B-2: the story in charts, what the company does, history.
const X = require('./DLF.ctx');
const { C, D, SG, A, F, V, SC, N, n0, n1, n2, fx, price, mcap, SH, b, sPb, HPB, HPB_RR, HPB_PRE, byFy, nowFwd, pbMult, medTp, bvSep28, lakhCr } = X;
const K = C.kpis, f26 = C.fy26, q1 = C.q1fy27, DC = C.dccdl, L = C.land, PJ = C.projects, PL = C.pipeline, R = C.rental, NB = N.now.by, G = C.guidance;
const ownOther = f26.otherIncome + f26.exceptional, navPs = N.now.navPs, gurMsf = L.rows.slice(0, 3).reduce((s, r) => s + r[1], 0);
const r2 = v => Math.round(v * 100) / 100;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Home sales nearly tripled by FY25, then stopped growing', unit: 'New sales bookings (₹ crore)', x: [...K.years, 'FY27 guidance'], series: [{ name: 'Bookings', values: [...K.salesBookings, G.fy27SalesBookings], fmt: 'num' }], labels: 'all', source: 'Company presentations; FY27 is management\'s guidance of about ₹20,000 cr' },
      { type: 'column', title: 'The cash from those sales has wiped out the debt', unit: 'Net cash / (net debt), development business (₹ crore)', x: ['Mar-22', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net cash', values: [K.netCash[0], K.netCash[3], K.netCash[4], q1.netCash], fmt: 'num' }], labels: 'all', source: 'Company presentations; Mar-25 derived from the FY26 net surplus' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where FY26 profit came from: mostly rent (through DCCDL) and interest', unit: '₹ crore, FY26', x: ['Operations before other income', 'Interest and other income (incl. one-offs)', 'Share of DCCDL and other JV profit', 'Interest paid, depreciation and tax', 'Net profit'], series: [{ name: '₹ crore', values: [A.ebitda[b], ownOther, f26.jvShare, -(f26.finance + f26.dep + f26.tax), f26.pat].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'Net profit', source: 'FY26 annual report; GAM Research' },
      { type: 'column', title: 'The rental joint venture grows every year', unit: 'DCCDL EBITDA, ₹ crore (100% of the venture)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EBITDA', values: [...DC.ebitda.slice(0, 4), ...X.OB.dccdlEbitda], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates. DLF owns 66.67%' },
    ] },
    { pair: [
      { type: 'line', title: `What the market has paid for a rupee of DLF's book: ${n2(HPB.med)}x on median, ${n2(nowFwd)}x now`, unit: 'Share price ÷ next March\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: pbMult, text: `Our multiple ${n2(pbMult)}x` }], source: 'Screener.in weekly closes (every fifth), 1-Apr-2021 to 30-Sep-2026; book value actual to FY26, GAM estimates after' },
      { type: 'column', title: 'The multiple stepped up when Gurugram luxury took off', unit: 'Median forward P/B by fiscal year (x)', x: byFy.map(x => x[0] + (x[0] === 'FY27' ? ' (to Sep)' : '')), series: [{ name: 'Median forward P/B', values: byFy.map(x => r2(x[1])), fmt: 'x' }], labels: 'all', source: 'As the chart alongside' },
    ] },
    { pair: [
      { type: 'hbar', title: `Our own count of the assets: ₹${n1(navPs)} a share`, unit: '₹ per share (base case)', x: ['Homes sold: cash and net receivables', 'Launched, unsold stock', 'Launch pipeline (25 msf)', 'Land outside the pipeline (137 msf)', 'Own rental assets', 'DCCDL (66.67%)'], series: [{ name: '₹/share', values: N.now.parts.map(p => Math.round(p.v / SH)), fmt: 'inr' }], labels: 'all', highlight: 'DCCDL (66.67%)', source: 'GAM Research: management project figures less our overheads and tax, discounted at 12.5%; rentals at a 7.75% cap rate' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM bear', 'Our NAV (cross-check)', 'GAM base (target)', 'Share price', 'GAM bull', 'Street median target'], series: [{ name: '₹/share', values: [SC.bear.tp, Math.round(navPs), V.tp, price, SC.bull.tp, medTp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base (target)', source: `GAM Research; ${X.ST.length} broker targets dated 10-Jun to 6-Aug-2026 (press and aggregator summaries; two notes read at source)` },
    ] },
  ],
};

const pjRows = PJ.rows.map(r => [`**${r[0]}**`, n0(r[1]), n0(r[2]), n0(r[3]), n0(r[4]), r[3] ? `${n0(r[4] / r[3] * 100)}%` : '–']);
const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A luxury home builder in Gurugram that also owns two-thirds of a large office and mall landlord',
  blocks: [
    { p: `DLF does two things. It **builds and sells homes**, almost all of them expensive and most of them in Gurugram. And it **owns offices and malls that it rents out**, mainly through DLF Cyber City Developers (DCCDL), a joint venture in which DLF holds ${C.structure.dccdlStakePct}% and Singapore's GIC the rest. It also runs hotels, clubs and building services. The market values the company at ${lakhCr(mcap)}.` },
    { exhibit: { type: 'table', title: 'The businesses at a glance', head: ['Business', 'Size', 'In DLF\'s accounts as', 'What drives it'], wide: [3], rows: [
      ['**Homes for sale**', `₹${n0(K.salesBookings[4])} cr sold in FY26; ₹${n0(PJ.total[3])} cr sold but not yet booked as revenue`, `Revenue on completion (₹${n0(f26.revDev + f26.revInvPropertySale)} cr in FY26)`, 'Launches of luxury projects in Gurugram; prices; pace of construction'],
      ['**DCCDL (66.67%)**', `${R.q1fy27.operationalMsf[1]} million sq ft of offices and malls; rent ₹${n0(R.q1fy27.rentalIncome[1])} cr a quarter; net debt ₹${n0(DC.q1fy27.netDebt)} cr`, `One line: share of profit, ₹${n0(f26.jvShare)} cr in FY26. Its assets and debt are not on DLF's balance sheet`, 'Office rents and occupancy; new buildings in Gurugram and Chennai'],
      ['**DLF\'s own rental assets**', `${R.q1fy27.operationalMsf[0]} million sq ft; rent ₹${n0(R.q1fy27.rentalIncome[0])} cr a quarter; 67% of Atrium Place (with Hines)`, `Rental revenue ₹${n0(f26.revRental)} cr in FY26`, 'Three malls opening in FY27; data centres'],
      ['**Hotels, clubs, services**', `Revenue ₹${n0(f26.revHotel + f26.revServices)} cr in FY26`, 'Revenue as earned', 'Occupancy; number of buildings maintained'],
    ], source: 'Q1FY27 results presentation; FY26 annual report' } },
    { h: 'How the money is made in homes' },
    { p: `DLF owns its land outright (JM Financial calls the land bank "fully paid"). In its recent Gurugram launches it sold most of the homes within days, at prices set at launch. It collects the money in stages as floors are built. Because the land is carried at old cost, the margin is high: management put the gross margin embedded in FY26 sales at ${K.embeddedMarginPct[4]}% (₹${n0(K.embeddedMargin[4])} cr on ₹${n0(K.salesBookings[4])} cr), and ${K.embeddedMarginPct[3]}% in FY25, the year The Dahlias was launched. Management says it aims for ₹9,000-10,000 cr of new margin a year and will not chase bookings.` },
    { exhibit: { type: 'table', title: 'Homes sold and not yet handed over, at 30 June 2026 (₹ crore)', head: ['Project', 'Sales booked', 'Revenue already recognised', 'Revenue still to come', 'Gross margin still to come', 'Margin on it'], wide: [0], rows: [...pjRows, { hl: true, cells: ['**Total**', ...PJ.total.map(v => `**${n0(v)}**`), `**${n0(PJ.total[3] / PJ.total[2] * 100)}%**`] }], source: 'Q1FY27 results presentation, p.14. Westpark margin is DLF\'s 51% share only' } },
    { p: `**Two projects are more than half of everything.** The Dahlias, a super-luxury project in DLF 5, has ₹${n0(PJ.rows[1][1])} cr of sales and carries a ${n0(PJ.rows[1][4] / PJ.rows[1][3] * 100)}% margin; apartments sell for more than ₹1 lakh a square foot, with entry prices above ₹100 cr. The Arbour and the three Privana phases in New Gurugram add ₹${n0(PJ.rows[3][1])} cr. None of this has been booked as revenue.` },
    { exhibit: { type: 'table', title: 'The launch plan (management, from FY25 onwards)', head: ['Segment', 'Planned (million sq ft)', 'Planned (₹ cr)', 'Launched by FY26 (₹ cr)', 'Still to launch (million sq ft)', 'Still to launch (₹ cr)'], rows: [...PL.rows.map(r => [`**${r[0]}**`, n1(r[1]), n0(r[2]), n0(r[4]), n1(r[5]), n0(r[6])]), { hl: true, cells: ['**Total**', n0(PL.total[0]), n0(PL.total[1]), n0(PL.total[3]), n0(PL.total[4]), `**${n0(PL.total[5])}**`] }], source: 'Q1FY27 results presentation, p.11. Sales values are management estimates; "to launch" is over the medium term, with no dates' } },
    { h: 'Where it is' },
    { p: `**Gurugram is the company.** Of ${L.total[0]} million sq ft of development potential, ${gurMsf} million (${n0(gurMsf / L.total[0] * 100)}%) is in Gurugram: DLF 5 (the golf-course district), DLF City and New Gurugram. The rest is in other northern cities and in metros, Mumbai among them. CRISIL lists "high reliance on the Gurugram market" among the rating's weaknesses (17-Oct-2025). DLF sold its first homes in Mumbai in FY26 (Westpark, a 51% joint venture, ₹${n0(PJ.rows[5][1])} cr).` },
    { callout: `**In one line:** a landowner with ${L.total[0]} million sq ft still to build, launching about 6.5 million a year (13 million in FY25 and FY26 together) at very high margins, plus two-thirds of a landlord earning ₹${n0(DC.ebitda[3])} cr of EBITDA. The company had ${'1,343'} permanent employees on its own rolls at March 2026.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: eighty years, one city, and a balance sheet rebuilt since 2020',
  blocks: [
    { p: 'DLF was founded in 1946 and listed in 2007. The part of its history that matters for an investor today is recent: the company cut its debt to nil between FY20 and FY26, and from 2023 a run of very large launches in Gurugram sold out within days.' },
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [`**${h[0]}**`, fx(h[1])]), source: 'FY26 annual report; company presentations and calls; press reports of the launch dates (Deccan Chronicle, Deccan Herald, Outlook Business). ' + fx(C.historyNote) } },
    { p: `**What the record shows.** The launches of 2023-2025 each sold in days: The Arbour (over ₹8,000 cr), Privana South (about ₹7,200 cr), Privana North (about ₹11,000 cr). That is unusual demand, and it is also a sign that the homes were priced to sell at once. The Dahlias is different: it is about ${G.dahlias.match(/\d+/)[0]}% sold since its launch in FY25, and management expects at least three more years to sell the rest.` },
  ],
};
module.exports = { narrative, business, history };
