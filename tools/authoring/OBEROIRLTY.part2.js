// Oberoi Realty report, part B-2: the story in charts, what the company does, history.
const X = require('./OBEROIRLTY.ctx');
const { C, D, SG, A, F, V, SC, AS, n0, n1, n2, price, sh, b, NAV, part, HPB, sPb, byFy, MULT, PB5, pbNowFwd, medTp, bvSep28, unsoldVal } = X;
const f26 = C.fy26, q1 = C.q1fy27, G = C.guidance, S = C.snapshot, NC = C.ncr, SA = SG.annual, R = f26.revSplit;
const ps = v => v / sh, r2 = v => Math.round(v * 100) / 100, fy = k => SA.find(x => x.fy === k), bk = SA.map(x => Math.round(x.bookings));
const wf = [part(NAV, 'book'), part(NAV, 'rental'), part(NAV, 'sold') + part(NAV, 'launched'), part(NAV, 'ncr2') + part(NAV, 'pipeline')].map(ps); wf.push(NAV.navPs);
const rentHist = ['FY23', 'FY24', 'FY25', 'FY26'].map(k => Math.round(fy(k).rentRev)), rentF = F.seg.rent.revenue.map(Math.round);
const ytd = Math.round(q1.bookings + NC.bookingsCr);
const unsoldRows = [...q1.unsold].sort((a, c) => c[1] * c[2] - a[1] * a[2]).map(([n, a, r]) => [n, n2(a / 1e5), n0(r), n0(a * r / 1e7)]);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'One launch in Gurugram sold more than a normal year', unit: 'Gross booking value (₹ crore)', x: [...SA.map(x => x.fy), 'FY27 to early July'], series: [{ name: 'Bookings', values: [...bk, ytd], fmt: 'num' }], labels: 'all', source: 'Company presentations (FY24, FY26, Q1FY27); Motilal Oswal chart (20-Jul-2026) for FY21-FY23 and FY25, rounded; FY27 = Q1 plus the ₹8,109 cr announced for Three Sixty North' },
      { type: 'column', title: 'Rent has more than tripled since FY23 and is now a fifth of revenue', unit: 'Rental revenue (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Rental revenue', values: [...rentHist, ...rentF], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates from FY27E' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit has grown every year since FY21, and we expect that to continue', unit: 'Net profit (₹ crore)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'Net profit', values: [...A.pat.slice(-4), ...F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates from FY27E' },
      { type: 'column', title: 'Margins on homes are high and move with the mix of projects', unit: 'Homes: operating margin before overheads (%)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Margin', values: [...[3, 2, 1, 0].map(i => f26.margins.res[i]), q1.resMarginPct], fmt: 'pct' }], labels: 'all', source: 'Company results presentations ("adjusted operating margin", residential)' },
    ] },
    { pair: [
      { type: 'line', title: `The market has paid a median ${n2(HPB.med)} times next year's book; it pays ${n2(pbNowFwd)} times now`, unit: 'Share price ÷ next fiscal year\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }], source: 'Screener.in prices and book values; GAM estimates for FY27E-FY28E book. Since 1-Apr-2021' },
      { type: 'column', title: 'The multiple peaked in FY25 with the sector and has come back', unit: 'Median forward P/B in each fiscal year (x)', x: byFy.map(r => r[0] === 'FY27' ? 'FY27 to date' : r[0]), series: [{ name: 'Median forward P/B', values: byFy.map(r => r2(r[1])), fmt: 'x' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our NAV cross-check: ₹${n0(NAV.navPs)} a share, of which book is ₹${n0(wf[0])}`, unit: '₹ per share (base case)', x: ['Book equity', 'Rental and hotel above cost', 'Sold and launched homes', 'Gurugram phase 2 and pipeline', 'NAV'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research: rental at a 7.75% cap rate; profit not yet booked, after tax, discounted at 12%. See Valuation' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM NAV (no premium)', 'GAM bear', 'GAM base', 'Share price', 'GAM bull', 'Street median'], series: [{ name: '₹/share', values: [Math.round(NAV.navPs), SC.bear.tp, V.tp, price, SC.bull.tp, medTp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; street median of five broker targets dated 21 July to 15 September 2026' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A luxury home builder in Mumbai that keeps its best offices and malls for rent',
  blocks: [
    { p: `Oberoi Realty builds and sells expensive homes, almost all of them in and around Mumbai, and owns offices, malls and a hotel that it rents out or runs. In FY26 it took bookings of ₹${n0(f26.bookings)} cr for ${n0(f26.unitsBooked)} homes: about ₹${n1(f26.bookings / f26.unitsBooked)} cr a home. Revenue was ₹${n0(f26.revenue)} cr, of which homes were ${n0(R.projects[0] / f26.revenue * 100)}% and rent ${n0(R.rent[0] / f26.revenue * 100)}%. It has ${n0(S.employees)} employees and builds through contractors; management says almost 18 towers of 60-65 floors are under construction.` },
    { exhibit: { type: 'table', title: 'Four lines of business', head: ['Line', 'What it is', 'FY26 revenue (₹ cr)', 'Margin before overheads'], wide: [1], rows: [
      ['**Homes**', 'Luxury apartments in large gated projects at Goregaon, Borivali, Mulund, Thane, Worli and Bandra; Gurugram from July 2026', n0(fy('FY26').resRev), `${n1(f26.margins.res[0])}%`],
      ['**Rental**', `${n2(S.officeGlaLakhSqft)} lakh sq ft of offices (Commerz I, II and III at Goregaon) and ${n2(S.retailGlaLakhSqft)} lakh sq ft of malls (Oberoi Mall, Sky City Mall)`, n0(fy('FY26').rentRev), `${n1(f26.margins.rent[0])}%`],
      ['**Hotel**', `The Westin Mumbai Garden City, ${S.hotelRooms} rooms. A Ritz-Carlton at Worli and a Marriott at Borivali are being finished`, n0(fy('FY26').hotelRev), `${n1(f26.margins.hotel[0])}%`],
      ['**Property management**', 'Running the buildings it has handed over', n0(fy('FY26').pmsRev), '10.8%'],
    ], source: 'Q4FY26 and Q1FY27 results presentations; annual report FY26' } },
    { h: 'How the money is made' },
    { p: 'A buyer books a flat, usually in a tower not yet finished, and pays in stages. Oberoi books revenue as construction proceeds once a tower crosses a set stage of completion; for finished flats it books revenue when the buyer has paid in full and taken possession. So three figures describe one flat: the booking (when the buyer signs), collections (when cash arrives) and revenue (when the accounts recognise it). Bookings show where profit is heading; revenue shows where it was. Oberoi sells slowly on purpose, raising prices as a project is built, which is why it carries a large stock of unsold flats in launched projects.' },
    { exhibit: { type: 'table', title: 'Unsold homes in launched projects at 30 June 2026', head: ['Project', 'Unsold carpet area (lakh sq ft)', 'Latest rate (₹ per sq ft)', 'Value at that rate (₹ cr)'], rows: [...unsoldRows, { hl: true, cells: ['**Eight projects**', `**${n2(q1.unsold.reduce((s, x) => s + x[1], 0) / 1e5)}**`, '', `**${n0(unsoldVal)}**`] }], source: 'Q1FY27 results presentation (pp.22-38); value = unsold area × the average rate of Q1FY27 bookings (our arithmetic). Excludes Three Sixty North' } },
    { p: `**What is already sold but not in the accounts.** At 31 March 2026 homes worth ₹${n0(f26.rpo)} cr had been sold but not yet booked as revenue. Add the ₹${n0(NC.bookingsCr)} cr booked at Three Sixty North in July and the figure is about ₹${n0(f26.rpo + NC.bookingsCr)} cr, more than three years of FY26 homes revenue. Unsold flats in launched projects add ₹${n0(unsoldVal)} cr at current rates.` },
    { exhibit: { type: 'table', title: 'What is planned next', head: ['Project', 'Status at the Q1FY27 call (20 July 2026)'], wide: [1], rows: [
      ['Three Sixty North, Gurugram: second phase', `Next year (FY28). Management put the whole project at ₹${n0(NC.totalGdvCr)} cr of sales value; the first phase sold ₹${n0(NC.bookingsCr)} cr`],
      ['Adarsh Nagar, Worli', 'Launch hoped for in Q3FY27; building approvals still to come'], ['Aurelius, Peddar Road', 'FY27'], ['New towers at Jardin (Pokhran Road) and Forestville (Kolshet), Thane', 'FY27'], ['Alibaug; Tardeo', 'FY27'],
      ['Mulund (land of the former Nirmal Lifestyle)', 'Designs ready, approvals in progress; possible in Q4FY27'], ['The Ritz-Carlton, Worli', 'Ready by the end of FY27; 80-90% of interiors done'], ['Marriott hotel, Borivali', 'First half of FY28 (brokers)'],
    ], source: 'Q1FY27 earnings call; ICICI Direct and Prabhudas Lilladher (21-Jul-2026) for the Marriott. The company does not publish the sales value of projects it has not launched' } },
    { callout: `**So what:** two businesses share one balance sheet. The homes business is lumpy and very profitable; the rental business is steady and now earns about ₹${n0(X.rentEbitdaNow)} cr a year before overheads. The rental income is why the company can sell homes slowly and hold out for price.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: fifteen years listed, one city until 2026',
  blocks: [
    { p: `Oberoi Realty listed in October 2010 and has been controlled throughout by Vikas Oberoi, who is Chairman and Managing Director and owns ${n2(C.promoters.list[0][1])}%. For most of that time it developed a handful of very large sites in Mumbai's suburbs, above all Oberoi Garden City at Goregaon, and it has issued new shares rarely: equity capital last rose in FY19. The last three years are different: it has bought or signed land at a pace it never did before, and in 2026 it left Mumbai for the first time.` },
    { exhibit: { type: 'table', title: 'Six years in numbers (₹ crore)', head: ['', ...SA.map(x => x.fy)], rows: [
      ['Bookings', ...bk.map(n0)], ['Collections from home buyers', ...SA.map(x => n0(x.collections))], ['Revenue', ...A.sales.slice(-6).map(n0)], ['of which rent', ...SA.map(x => (x.rentRev ? n0(x.rentRev) : 'n.a.'))], ['Operating profit', ...A.ebitda.slice(-6).map(n0)],
      { hl: true, cells: ['**Net profit**', ...A.pat.slice(-6).map(v => `**${n0(v)}**`)] }, ['Borrowings at year end', ...A.borrowings.slice(-6).map(n0)],
    ], source: 'Screener.in (consolidated); company presentations; Motilal Oswal chart (20-Jul-2026) for bookings and collections of FY21-FY23 and FY25, rounded to ₹100 cr' } },
    { bullets: [
      '**October 2010:** listed on NSE and BSE. We have not re-checked the issue price and size and give no figures for them.',
      '**FY19:** equity capital rose from ₹340 cr to ₹364 cr, the last share issue to date (Screener; terms not re-checked).',
      '**March 2023:** left the association that built Three Sixty West at Worli and took apartments in the project as its share. FY23 borrowings peaked at ₹3,944 cr.',
      `**2023:** bought ${NC.landAcres} acres in Sector 58, Gurugram, from Ireo for ₹${n0(NC.landCostCr)} cr (Business Today).`,
      '**FY24-FY26:** Commerz III (38 lakh sq ft of offices) began earning rent in FY24 and Sky City Mall in FY26; rent rose from ₹587 cr in FY24 to ₹1,191 cr in FY26.',
      '**October 2024:** raised ₹1,500 cr through debentures at 7.95-8.05% to pay for land and joint-development rights.',
      '**May 2025:** Alpha Wave invested ₹1,250 cr for 21.74% of I-Ven Realty, an Oberoi joint venture; Oberoi\'s share fell from 50% to 39.13%.',
      '**January to May 2026:** a consortium of Oberoi, Shree Naman Developers and JM Financial Properties took over Hotel Horizon Pvt Ltd through the insolvency court; Oberoi holds 49.999%.',
      `**June-July 2026:** launched Three Sixty North in Gurugram and booked ₹${n0(NC.bookingsCr)} cr. A court order briefly stopped further allotments; see Three Sixty North.`,
    ] },
    { callout: '**What the record shows:** a company that grew slowly, borrowed little and kept its margins. Bookings were ₹3,300-3,900 cr a year from FY21 to FY24. They stepped up to ₹5,300-5,400 cr in FY25 and FY26, when Elysian at Goregaon alone was ₹2,446 cr. The next step depends on projects that are new to it: a new city, redevelopment in south Mumbai, and second homes at Alibaug.' },
  ],
};
module.exports = { narrative, business, history };
