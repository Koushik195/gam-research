// PRESTIGE report, part B-2: the story in charts, what the company does, history.
const X = require('./PRESTIGE.ctx');
const { C, SG, A, V, SC, N, n0, n1, n2, fx, price, mcap, SH, sPb, HPB, byFy, nowFwd, pbMult, medTp, lakhCr, ST } = X;
const f26 = C.fy26, q1 = C.q1fy27, O = C.fy26ops, R = C.resi, AN = C.annuity, PL = C.pipeline, G = C.guidance, S = C.scale, P = C.profile, SA = SG.annual, SQ = SG.quarterly, navPs = N.now.navPs;
const r2 = v => Math.round(v * 100) / 100, exitRent = AN.years.map((_, i) => Math.round(AN.officeExitRent[i] + AN.retailExitRent[i]));
const allPl = [...PL.launchedQ1, ...PL.planned], cities = [...new Set(allPl.map(x => x[1]))].map(c => [c, allPl.filter(x => x[1] === c)]).map(([c, a]) => [c, a.length, a.reduce((s, x) => s + x[2], 0), a.reduce((s, x) => s + x[4], 0)]).sort((a, c) => c[3] - a[3]);
const plGdv = cities.reduce((s, c) => s + c[3], 0), plMsf = cities.reduce((s, c) => s + c[2], 0), big = PL.planned.slice().sort((a, c) => c[4] - a[4]).slice(0, 5);
const servicesRev = f26.revContract + f26.revFacility + f26.revOtherOp;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Home sales tripled in four years; FY26 had one very large launch', unit: 'Homes sold (₹ crore)', x: [...SA.map(x => x.fy), 'FY27 guidance (low end)'], series: [{ name: 'Pre-sales', values: [...SA.map(x => Math.round(x.preSales)), G.fy27PreSalesLow], fmt: 'num' }], labels: 'all', source: `Company presentations; FY27 is management's guidance of ${G.fy27PreSalesGrowth} growth. Q1FY27: ₹${n0(q1.preSales)} cr` },
      { type: 'column', title: 'Debt is rising again, two years after a ₹5,000 cr share issue', unit: 'Net debt (₹ crore)', x: ['Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: SQ.slice(1).map(x => Math.round(x.netDebt)), fmt: 'num' }], labels: 'all', source: 'Company presentations. Excludes the share of joint ventures\' debt (about ₹2,200 cr)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue: seven rupees in ten from homes handed over', unit: '₹ crore, FY26', x: ['Homes and offices sold', 'Rent (offices, malls, sub-leases)', 'Hotels', 'Maintenance, contracting, other'], series: [{ name: '₹ crore', values: [f26.revDev, f26.revRental, f26.revHospitality, servicesRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report, revenue note' },
      { type: 'column', title: 'Management expects rent to rise more than fourfold by FY31', unit: 'Annualised rent at year end, offices and malls (₹ crore, Prestige\'s share)', x: AN.years.map(y => y + 'E'), series: [{ name: 'Exit rent', values: exitRent, fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, pp.40-42. Management projections; they assume the buildings are finished on time and fully let' },
    ] },
    { pair: [
      { type: 'line', title: `What the market has paid for a rupee of Prestige's book: ${n2(HPB.med)}x on median, ${n2(nowFwd)}x now`, unit: 'Share price ÷ next March\'s book value per share (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: pbMult, text: `Our multiple ${n2(pbMult)}x` }], source: 'Screener.in weekly closes (every fifth), 1-Apr-2021 to 30-Sep-2026; book value actual to FY26, GAM estimates after; the September 2024 share issue is taken out of the book for earlier dates' },
      { type: 'column', title: 'The multiple doubled in FY24-FY25 and has been falling since', unit: 'Median forward P/B by fiscal year (x)', x: byFy.map(x => x[0] + (x[0] === 'FY27' ? ' (to Sep)' : '')), series: [{ name: 'Median forward P/B', values: byFy.map(x => r2(x[1])), fmt: 'x' }], labels: 'all', source: 'As the chart alongside' },
    ] },
    { pair: [
      { type: 'hbar', title: `Our own count of the assets: ₹${n0(navPs)} a share`, unit: '₹ per share (base case)', x: ['Homes launched', 'Homes in the launch pipeline', 'Land bank', 'Offices and malls earning rent', 'Offices and malls being built', 'Hotels', 'Services', 'Net debt'], series: [{ name: '₹/share', values: N.now.parts.map(p => Math.round(p.v / SH)), fmt: 'inr' }], labels: 'all', source: `GAM Research: management project figures less our overheads and tax, discounted at ${N.BASE.r}%; rent at cap rates of ${N.BASE.capOp}% and ${N.BASE.capNew}%` },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['GAM bear', 'Our NAV (cross-check)', 'GAM base (target)', 'Share price', 'GAM bull', 'Street median target'], series: [{ name: '₹/share', values: [SC.bear.tp, Math.round(navPs), V.tp, price, SC.bull.tp, medTp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base (target)', source: `GAM Research; ${ST.length} broker targets dated 22-May to 28-Sep-2026` },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A home builder from Bengaluru, now in six large cities, that reinvests its cash in offices, malls and hotels',
  blocks: [
    { p: `Prestige does two things. It **builds and sells homes**: apartments, villas and plots, mostly mid-priced to premium, in Bengaluru, Hyderabad, Mumbai, the Delhi region, Chennai and other southern cities. And it **builds offices, malls and hotels that it keeps and rents out**. It also maintains the buildings it has built. It had completed ${S.completed[0]} projects (${S.completed[1]} million sq ft) by June 2026, had ${S.ongoing[0]} under construction (${S.ongoing[1]} million sq ft) and ${S.upcoming[0]} planned (${S.upcoming[1]} million sq ft). The market values the company at ${lakhCr(mcap)}.` },
    { exhibit: { type: 'table', title: 'The businesses at a glance', head: ['Business', 'Size', 'FY26 revenue (₹ cr)', 'What drives it'], wide: [1, 3], rows: [
      ['**Homes for sale**', `₹${n0(O.preSales)} cr sold in FY26 (${n1(O.areaSoldMsf)} million sq ft, ${n0(O.units)} homes); ₹${n0(q1.unrecognisedRevenue)} cr sold but not yet booked as revenue`, n0(f26.revDev), 'Launch approvals; demand in Bengaluru, Hyderabad, Mumbai and NCR; pace of construction'],
      ['**Offices**', `${n1(AN.officeOperating.pgMsf)} million sq ft earning rent at Prestige's share, ${O.officeOccupancyPct}% let; ${S.office.ongoingMsf} million sq ft being built and ${S.office.upcomingMsf} million planned (all partners' shares)`, n0(f26.rentOffice), 'Completion and leasing of new towers in Mumbai (BKC, Mahalaxmi) and Bengaluru'],
      ['**Malls**', `${n1(AN.retailOperating.pgMsf)} million sq ft at Prestige's share, ${O.retailOccupancyPct}% let; shoppers spent ₹${n0(O.mallTurnover)} cr in them in FY26`, n0(f26.rentRetail), 'New Forum malls; shop sales'],
      ['**Sub-leased buildings**', 'Buildings Prestige leases from their owners and lets on to tenants', n0(f26.rentSublease + f26.rentFitout), 'The lease cost is in depreciation and interest, so this revenue adds little to profit'],
      ['**Hotels**', `${n0(P.hotelKeys)} rooms open; ${P.hotelProjects} more hotel projects under way or planned. Held in Prestige Hospitality Ventures (100% owned at 30-Sep-2026)`, n0(f26.revHospitality), 'Room rates and occupancy; two large hotels at Delhi Aerocity due to open'],
      ['**Maintenance, contracting and other**', 'Upkeep of Prestige buildings; interior and construction contracts', n0(servicesRev), 'Number of buildings completed'],
    ], source: 'FY26 annual report; Q4FY26 and Q1FY27 results presentations' } },
    { h: 'How the money is made in homes' },
    { p: `Prestige buys land, or signs a joint development agreement in which the landowner gets a share of the homes instead of cash. It launches the project once approvals are in, sells homes over two to three years, collects the money in stages and hands over in three to four years. Across projects already launched, management's own figures show a sale value of ₹${n0(R.ongoing.saleValue)} cr against a cost of ₹${n0(R.ongoing.costOfDevelopment)} cr: a project margin of ${n0(N.mOng * 100)}% before overheads of about ₹${n0(G.overheads)} cr a year. The reported operating margin of the homes segment is lower, ${G.marginNow}% now, because overheads are charged when spent while revenue lags. Management says ${G.marginStable}% is normal for a steady business and ${G.marginCaughtUp}% is possible only once revenue catches up with sales.` },
    { h: 'Where it is, and what is to come' },
    { exhibit: { type: 'table', title: 'The launch plan at 30 June 2026, by city', head: ['City', 'Projects', 'Area (million sq ft)', 'Sale value (₹ cr)', 'Share of value'], rows: [...cities.map(c => [`**${c[0]}**`, n0(c[1]), n1(c[2]), n0(c[3]), `${n0(c[3] / plGdv * 100)}%`]), { hl: true, cells: ['**Total**', n0(allPl.length), n1(plMsf), `**${n0(plGdv)}**`, '100%'] }], source: `Q1FY27 presentation, pp.21-22: projects launched in Q1FY27 (₹${n0(PL.launchedQ1Total[1])} cr) and those planned. Sale values are management estimates for the whole project, including partners' and landowners' shares` } },
    { p: `**The plan is large and depends on a handful of projects.** The five biggest planned launches are ${big.map(x => `${x[0]} in ${x[1]} (₹${n0(x[4])} cr)`).join(', ')}. In FY26 a single launch, The Prestige City Indirapuram near Delhi, brought ₹${n0(O.indirapuramSales)} cr of the year's ₹${n0(O.preSales)} cr. Bengaluru is still the home market, but in Q1FY27 it was only ${q1.geoPct.Bengaluru}% of sales; Hyderabad was ${q1.geoPct.Hyderabad}% and Mumbai ${q1.geoPct.Mumbai}%.` },
    { p: `**New land keeps arriving.** In FY26 Prestige added projects with a sale value of about ₹${n0(O.bdGdvAdded)} cr, and in Q1FY27 another ₹${n0(PL.bdQ1Total)} cr on ${PL.bdQ1Acres} acres. It also holds ${n0(C.land.acres)} acres with no project announced (${n0(C.land.pgAcres)} acres at its own share), most of it on the edges of Bengaluru (see Land bank).` },
    { callout: `**In one line:** a developer selling about ₹30,000 cr of homes a year at a ${G.marginNow}-${G.marginStable}% operating margin, which puts the cash, plus borrowed money, into ₹${n0(AN.officeCapex.ongoingBalance + AN.officeCapex.upcomingBalance + AN.retailCapex.ongoingBalance + AN.retailCapex.upcomingBalance)} cr of offices and malls still to be built. It had ${n0(C.structure.employees)} employees at March 2026.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: forty years in Bengaluru, a national developer only since 2021',
  blocks: [
    { p: `Prestige was started in ${P.founded} by Irfan Razack and his two brothers and listed in ${P.listed}. For most of its life it was a Bengaluru developer with a sideline in offices and malls. The part of its history that matters for an investor today is recent: since 2021 it has sold a set of its rental buildings, entered Mumbai and the Delhi region, tripled its home sales and raised ₹5,000 cr of new equity.` },
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [`**${h[0]}**`, fx(h[1])]), source: 'FY26 annual report, p.9; company presentations; company filing of 10-Aug-2026; press reports of 25-Sep and 29-Sep-2026 for the hotel arm (filings not read at source)' } },
    { p: `**What the record shows.** The company has grown by recycling capital: it built offices and malls, sold a number of them after 2021, and is now building a second, larger set. The same pattern is visible in hotels, where it has agreed to sell about 27% of the hotel arm to CPP Investments of Canada. Each round has been bigger than the last, and each has been financed partly with debt and partly by selling shares or assets. Shareholders were diluted by ${n1((1 - C.structure.sharesBeforeQip / SH) * 100)}% in 2024.` },
  ],
};
module.exports = { narrative, business, history };
