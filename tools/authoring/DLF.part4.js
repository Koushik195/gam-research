// DLF report, part B-4: land bank, competitive advantage, earnings quality.
const X = require('./DLF.ctx');
const { C, D, N, A, F, n0, n1, n2, fx, SH, b, price, mcap, ICICI_LAND, impliedLand, impliedLandPs, BK } = X;
const L = C.land, NB = N.now.by, LD = NB.land, f26 = C.fy26, f25 = C.fy25, CF = C.cashFlow, K = C.kpis, GV = C.governance.claims;
const balMsf = L.total[3], rowMsf = LD.rows.reduce((t, r) => t + r.msf, 0), perSf = v => v * 10 / rowMsf, iciciLand = ICICI_LAND * SH, pace = N.BASE.pace;
const landRows = LD.rows.map((r, i) => [`**${r.loc}**`, n0(L.rows[i][1]), n1(L.rows[i][2]), n0(L.rows[i][3]), `**${n0(r.msf)}**`, `₹${n0(r.px)} (${r.basis})`, `${r.m}%`, n0(r.pv)]);

const land = {
  id: 'land', nav: 'Land bank', kicker: 'The asset that decides the argument', title: `The land bank: ${balMsf} million sq ft beyond the launch plan, about ${LD.yrs} years of building at today's pace`,
  blocks: [
    { p: `DLF says its land can carry ${L.total[0]} million sq ft of homes and shops for sale. ${L.total[1]} million is being built, ${L.total[2]} million is in the launch plan, and **${balMsf} million has no launch date**. How much that last block is worth is the main difference between our value and the brokers'. It is also the main thing a buyer of the share is paying for.` },
    { exhibit: { type: 'table', title: 'Development potential by location, and how we value the land with no launch date', head: ['Location', 'Potential (msf)', 'Being built', 'Launch plan', 'Balance (msf)', 'Selling price we assume (₹ / sq ft)', 'Gross margin', 'Present value (₹ cr)'], wide: [0, 5], rows: [...landRows, { hl: true, cells: ['**Total**', n0(L.total[0]), n0(L.total[1]), n0(L.total[2]), `**${balMsf}**`, '', '', `**${n0(LD.v)}**`] }], source: 'Q1FY27 results presentation, p.15 (saleable area, revised for transit-oriented development and transferable rights; includes 100% of joint ventures); GAM Research. msf = million sq ft. The balance column adds to 138 because the source rounds each row. Prices are today\'s, from the launch-plan table, with no inflation' } },
    { h: 'How we value it, and why the answer is low' },
    { p: `We do not use a "market value" for the land. We ask what DLF would earn by building on it. DLF launched ${n0(C.pipeline.total[2])} million sq ft in FY25 and FY26 together, about ${pace} million a year. At that pace the ${C.pipeline.total[4]} million in the launch plan takes about four years and the remaining ${balMsf} million takes ${LD.yrs} more. We give each location the price and margin of the nearest launched project, take off ${N.BASE.ohNew}% of sales value for selling and overhead costs and tax at ${n2(N.TAX)}%, and spread the cash evenly from year ${LD.TL[0]} to year ${LD.TL[1]}. That cash adds up to ₹${n0(LD.net)} cr. Discounted at ${N.BASE.r}%, it is worth **₹${n0(LD.v)} cr today: ₹${n0(LD.v / SH)} a share, or about ₹${n0(perSf(LD.v))} for each square foot that can be built.**` },
    { p: `**Time is what shrinks it.** One rupee received evenly over years ${LD.TL[0]} to ${LD.TL[1]} is worth ${n0(LD.f * 100)} paise today at ${N.BASE.r}%. And our inputs are not harsh: we price all ${LD.rows[0].msf} million sq ft left in DLF 5 at The Dahlias' ₹${n0(LD.rows[0].px)} a sq ft with a ${LD.rows[0].m}% margin, which makes that one location ₹${n0(LD.rows[0].pv)} cr, half of the total. If the rest of DLF 5 sold at ordinary luxury prices the land would be worth much less.` },
    { exhibit: { type: 'table', title: 'Three values for the same land', head: ['Whose value', '₹ crore', '₹ a share', '₹ per buildable sq ft', 'How it is reached'], wide: [4], rows: [
      { hl: true, cells: ['**GAM Research**', `**${n0(LD.v)}**`, `**${n0(LD.v / SH)}**`, n0(perSf(LD.v)), `Developed at ${pace} million sq ft a year; profit after costs and tax, discounted at ${N.BASE.r}%`] },
      ['What the share price implies', n0(impliedLand), n0(impliedLandPs), n0(perSf(impliedLand)), `Market value of ₹${n0(mcap)} cr less our value of everything else (₹${n0(N.exLand)} cr)`],
      ['ICICI Direct (5-Aug-2026)', n0(iciciLand), n0(ICICI_LAND), n0(perSf(iciciLand)), '"Balance land bank at market value"; the note does not show the workings. Half of its ₹810 target'],
    ], source: 'GAM Research; ICICI Direct note of 5-Aug-2026. Elara (10-Jun-2026) puts land outside the launch plan at about 70% of its development value' } },
    { p: `**What would make the brokers right.** Land is worth its "market value" only if someone will pay it: DLF would have to sell land, bring in partners at disclosed prices, or build much faster. Doubling the pace to 13 million sq ft a year lifts our land value to ₹${n0(N.navOf({ pace: 13 }).by.land.v)} cr, but that needs bookings near ₹40,000 cr a year against the ₹${n0(K.salesBookings[4])} cr DLF has chosen to sell. Management's stated aim is ₹9,000-10,000 cr of new margin a year, not volume. On that policy the land is a store of value that is released slowly.` },
    { callout: `**So what:** at ₹${n0(price)} the market pays about ₹${n0(impliedLandPs)} a share for land with no launch date, three times our figure. That is the gap between our SELL and the street's BUY. We would change our mind on evidence that the land is being turned into cash faster: a second city on the scale of Gurugram, land sales, or bookings well above ₹20,000 cr at the same margin.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: land nobody else can buy, in one city',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Land already owned', `${L.total[0]} million sq ft of potential, fully paid (JM Financial). New land cost DLF only ₹${n0(CF.land[1])} cr in FY26 against collections of ₹${n0(CF.collectionsSales[1])} cr. A rival must buy land at today's prices`, 'GREEN'],
      ['Pricing power', `Margin embedded in new sales of ${K.embeddedMarginPct[4]}-${K.embeddedMarginPct[3]}% in FY25-FY26; The Dahlias sells above ₹1 lakh a sq ft; three Gurugram launches sold within days`, 'GREEN'],
      ['Balance sheet', `Net cash ₹${n0(C.q1fy27.netCash)} cr; CRISIL AA+/Stable (upgraded 17-Oct-2025). DLF can build without borrowing and wait for its price`, 'GREEN'],
      ['Rental franchise', `${C.rental.q1fy27.operationalMsf[3]} million sq ft in use, ${C.rental.occupancyAreaPct}% occupied; DCCDL rated AAA`, 'GREEN'],
      ['Concentration', `${n0(L.rows.slice(0, 3).reduce((s, r) => s + r[1], 0) / L.total[0] * 100)}% of development potential is in Gurugram. CRISIL names reliance on Gurugram as a weakness. Mumbai (Westpark) is a first step outside`, 'RED'],
      ['Market share', 'Elara: three-year share of the Gurugram market down to about 16% from nearly 20% in FY23. Bookings flat for three years while peers grow', 'AMBER'],
      ['Return on equity', `${n1(A.roe[b])}% in FY26 on book value that carries land at old cost. On the market value of the equity the return is ${n1(f26.pat / mcap * 100)}%`, 'AMBER'],
    ], source: 'Company presentations; CRISIL rationale of 17-Oct-2025; Business Standard, 5-Aug-2026; Business Today, 10-Jun-2026; GAM Research' } },
    { p: '**The advantage is real but local.** In Gurugram, DLF owns the land, the brand and the neighbourhoods buyers want to live in; no competitor can copy that. Outside Gurugram it is one good developer among several. The moat protects margins. It does not by itself produce growth, and the company has chosen not to chase growth.' },
    { callout: '**Verdict: a strong moat in a single market.** That supports the high margin in our forecasts and the premium to book in our multiple. It does not support paying today for land that will be built on in the 2040s.' },
  ],
};

const und = { pbt: f26.pbt - f26.exceptional - f26.oiWriteBack }, undTax = und.pbt * f26.taxRatePct / 100, undPat = und.pbt - undTax + f26.jvShare;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: clean audit, but FY26 profit was flattered by tax credits and write-backs; about ₹${n0(Math.round(undPat / 100) * 100)} cr on a normal basis`,
  blocks: [
    { p: `The accounts are audited by ${C.profile.auditor}. The audit opinion on the consolidated accounts is not qualified; it carries an "emphasis of matter" paragraph that points the reader to the litigation note (the competition-law penalty and related cases, see Governance). The accounting policies are standard for an Indian developer. The difficulty is in reading the profit, not in trusting it.` },
    { exhibit: { type: 'table', title: 'FY26 net profit, reported and on a normal basis (₹ crore)', head: ['', 'Reported', 'Normal basis', 'Why'], wide: [3], rows: [
      ['Profit before tax and JV share', n0(f26.pbt), n0(und.pbt), `Less exceptional gains of ₹${n0(f26.exceptional)} cr (mainly recovery of an old impaired loan) and ₹${n0(f26.oiWriteBack)} cr of provisions written back`],
      ['Tax', n0(-f26.tax), n0(-undTax), `Reported tax was ${n1(f26.tax / f26.pbt * 100)}% of this profit: past losses were used (₹203 cr) and deferred tax on losses recognised (₹206 cr). We apply the full ${n2(f26.taxRatePct)}%`],
      ['Share of DCCDL and other JV profit', n0(f26.jvShare), n0(f26.jvShare), 'Already after tax'], { hl: true, cells: ['**Net profit**', `**${n0(f26.pat)}**`, `**${n0(undPat)}**`, `EPS ₹${n1(f26.eps)} reported; about ₹${n1(undPat / SH)} on a normal basis`] },
    ], source: 'FY26 annual report (notes 30, 35 and 55); GAM Research arithmetic' } },
    { bullets: [
      `**FY25 was flattered more.** Tax was a credit of ₹${n0(-f25.tax)} cr: a cut in the tax rate on capital gains reduced deferred tax by ₹1,532 cr, partly offset by a ₹675 cr settlement of old disputes. FY25 and FY26 net profit look alike (₹${n0(f25.pat)} cr and ₹${n0(f26.pat)} cr); neither is a clean base. This is why our FY27E profit of ₹${n0(F.pat[0])} cr is lower than both.`,
      `**Cash runs ahead of profit, for now.** Operating cash flow after tax was ₹${n0(CF.ocfAfterTax[1])} cr in FY26 on the company's presentation, almost twice net profit, because buyers pay before revenue is booked. Customer advances rose from ₹${n0(f25.contractLiabilities)} cr to ₹${n0(f26.contractLiabilities)} cr. This reverses when the big projects are handed over: profit will then be booked on cash already received.`,
      `**The DCCDL share is profit, not cash.** DLF booked ₹${n0(f26.jvShare)} cr as its share and received ₹${n0(CF.dccdlDividendIn[1])} cr as dividend.`,
      `**Presentation and audited revenue differ.** The Q4FY26 presentation shows FY26 revenue of ₹8,552 cr; the audited figure is ₹${n0(f26.revenue)} cr. About ₹358 cr is regrouped into both revenue and cost; profit is the same. We use audited figures.`,
      `**Contingent items.** ₹630 cr deposited with the Supreme Court against the 2011 competition penalty is carried as recoverable, with no provision. Income-tax demands are contested; one of ₹3,916 cr was struck down on appeal in March 2026 (annual report). CRISIL put income-tax demands at ₹6,105 cr at March 2025.`,
      '**Data note.** Screener.in shows tax rate and dividend payout one column late for DLF and leaves the JV share out of profit before tax. We have corrected both in our model.',
    ] },
    { callout: `**Verdict: AMBER.** Nothing here suggests the accounts are wrong. But a reader who takes FY26 EPS of ₹${n1(f26.eps)} as the run-rate will be surprised by FY27. Revenue timing, one-off tax items and a profit line that is two-fifths joint venture make earnings a poor guide; assets and cash are better ones.` },
  ],
};
module.exports = { land, moat, quality };
