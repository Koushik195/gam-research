// PVR INOX report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./PVRINOX.ctx');
const { C, D, n0, n1, Q1, FY26, f26, f25, f24, SQ } = X;
const AR = 'AR FY26 (19-Aug-2026)', P4 = 'Q4FY26 presentation (11-May-2026)', P1 = 'Q1FY27 presentation (23-Jul-2026)';
const BZ = C.business, RS = FY26.revenueSplit, K = FY26.kpi, I = D.industry;
const pctOf = v => `${n1(v / f26.revenue * 100)}%`, gr = (a, c) => `${a >= c ? '+' : '−'}${n1(Math.abs(a / c - 1) * 100)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const grossBo = K.admitsMn * K.atp / 10, boShare = grossBo / I.fy26Gboc * 100; // ours: admissions x gross ATP, Rs crore
const ticketNetPerHead = RS.tickets / K.admitsMn * 10, fnbNetPerHead = RS.fnb / K.admitsMn * 10, revPerHead = f26.revenue / K.admitsMn * 10;
const LINES = [['Movie tickets', 'tickets', `${n1(K.admitsMn)} mn admissions at a gross average ticket price of ₹${K.atp}; the distributor takes ${n1(FY26.variable.fhcPct)}% of net ticket sales as film hire`],
  ['Food and beverages', 'fnb', `Gross spend of ₹${K.sph} a head; cost of goods ${n1(FY26.variable.cogsPct)}% of sales, so this is the highest-margin rupee in the building`],
  ['Advertising', 'ads', 'On-screen and in-lobby advertising, sold nationally; almost all of it is profit'],
  ['Convenience fees', 'convenience', `The company's share of online booking fees; ${n1(Q1.onlinePenetrationPct)}% of tickets were booked online in Q1FY27`],
  ['Other operating income', 'otherOperating', `Film distribution (₹${n0(RS.filmDistribution)} cr), management fees for ${BZ.managementScreens} screens run for others, and other items`]];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `India's largest cinema chain: ${n0(BZ.screensJun26)} screens, ${n1(K.admitsMn)} mn tickets a year, and 31% of the country's box office`,
  blocks: [
    { p: `PVR INOX runs ${n0(BZ.screensJun26)} screens in ${BZ.cities} cities (30-Jun-2026), nearly all in India and nearly all in rented space inside shopping malls; ${BZ.managementScreens} of them are run for other owners for a fee. It was formed in 2023 when the two largest chains, PVR and INOX Leisure, merged. In FY26 it sold ${n1(K.admitsMn)} mn tickets at an occupancy of ${K.occupancyPct}%: three seats in four were empty on an average show. Gross ticket sales were about ₹${n0(grossBo)} cr (admissions × the gross ticket price), ${n0(boShare)}% of India's gross box office of ₹${n0(I.fy26Gboc)} cr (our arithmetic on the company's figures). By screens ${BZ.regionShareJun26Pct.South}% are in the south, ${BZ.regionShareJun26Pct.North}% in the north and ${BZ.regionShareJun26Pct.West}% in the west; ${BZ.tierShareJun26Pct.Metro}% are in metros. ${BZ.premiumScreens} screens (${BZ.premiumSharePct}%) are premium formats such as IMAX, 4DX and recliner halls.` },
    { exhibit: { type: 'table', title: 'The revenue lines (FY26)', head: ['Line', 'Revenue (₹ cr)', 'Share', 'Growth', 'What it is'], wide: [4], rows: [
      ...LINES.map(([name, k, what]) => [name, n0(f26[k]), pctOf(f26[k]), gr(f26[k], f25[k]), what]),
      { hl: true, cells: ['**Revenue from operations**', `**${n0(f26.revenue)}**`, '100%', gr(f26.revenue, f25.revenue), 'Continuing operations (the 4700BC popcorn business, sold in January 2026, is excluded from both years)'] },
    ], source: `${P4}; ${AR}. Net of taxes.` } },
    { pair: [
      { type: 'donut', title: 'Tickets 53% of revenue, food 31%, advertising 7%', unit: '% of FY26 revenue', x: LINES.map(l => l[0]), series: [{ name: 'Share', values: LINES.map(l => Math.round(f26[l[1]] / f26.revenue * 1000) / 10), fmt: 'pct' }], source: P4 },
      { type: 'donut', title: `Where the ${n0(BZ.screensJun26)} screens are`, unit: '% of screens, 30-Jun-2026', x: Object.keys(BZ.regionShareJun26Pct), series: [{ name: 'Share', values: Object.values(BZ.regionShareJun26Pct), fmt: 'pct0' }], source: P1 },
    ] },
    { callout: `**How it makes money:** each visitor brought ₹${n0(revPerHead)} of net revenue in FY26: ₹${n0(ticketNetPerHead)} for the ticket and ₹${n0(fnbNetPerHead)} for food, the rest from advertisers and booking fees. Film hire and food costs take ${n1(FY26.variable.variablePctOfRevenue)}% of revenue. Everything else is fixed: rent ₹${n0(FY26.fixedCosts.rent)} cr, common-area maintenance ₹${n0(FY26.fixedCosts.cam)} cr, staff ₹${n0(FY26.fixedCosts.personnel)} cr, power ₹${n0(FY26.fixedCosts.utilities)} cr and other costs ₹${n0(FY26.fixedCosts.other)} cr, ₹${n0(FY26.fixedCosts.exDistribution)} cr in all (₹${n1(FY26.perScreen.fy26FixedCostMn / 10)} cr a screen), or ₹${n0(FY26.fixedCosts.total)} cr with film-distribution costs. The company needs about ${n0(FY26.fixedCosts.total / (1 - FY26.variable.variablePctOfRevenue / 100) / revPerHead * 10)} mn visitors a year at FY26 prices to cover them before depreciation and interest; it had ${n1(K.admitsMn)} mn in FY26 and ${n1(K.fy25.admitsMn)} mn in FY25.` },
  ],
};

const IMPACT = ['–', 'Per-share history starts here', 'Screens bought, not built', '32 screens added', 'Borrowings rose from ₹831 cr (FY18) to ₹1,282 cr (FY19)', 'Share count rose from 4.8 cr (FY19) to 6.1 cr (FY22) to survive two years without income',
  'Share count 6.1 cr → 9.8 cr; net worth ₹1,370 cr → ₹7,330 cr, of which merger goodwill ₹4,634 cr. Per-share figures before and after are not comparable', 'The base year for our valuation window (from 1-Apr-2024)',
  'EBITDA after rent fell to ₹393 cr: the sensitivity to films in one number', 'EBITDA after rent ₹872 cr; net profit includes a ₹195 cr gain', 'Share count 9.82 cr → 9.61 cr; FY26 EPS in this report is restated on the new count (₹34.75 against ₹34.02 reported)'];
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by acquisition: Cinemax, DT, SPI, then INOX in 2023, which doubled the company and put ₹4,634 cr of goodwill on the books',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map((h, i) => [h[0], rup(h[1]).replace(/ \(AR FY26.*\)$/, ''), IMPACT[i] || '–']), source: `${AR}, "Journey over the years"; Q4FY23 presentation (merger dates); post-buyback announcement (28-Sep-2026); Screener.in (profits, equity capital)` } },
    { callout: `**Why it matters:** two things in this history shape the valuation. First, the merger makes anything before FY24 unusable as a yardstick: FY23 is a hybrid year and FY21-22 were Covid years, so we measure the stock against its own multiples only from April 2024. Second, shareholders have funded this company repeatedly (two placements, a rights issue, and the dilution of the merger) and received no dividend since FY20. The September 2026 buyback is the first cash returned in six years.` },
  ],
};

const G = I.gbocCr, gk = Object.keys(G);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `India's box office: ₹${n0(I.fy26Gboc)} cr in FY26 (+${I.fy26GbocGrowthPct}%), growing 7-8% a year over a decade, with large swings by slate`,
  blocks: [
    { p: `India's gross box office was ₹${n0(G.CY2015)} cr in calendar 2015, ₹${n0(G.CY2019)} cr in 2019 and ₹${n0(G.CY2025)} cr in 2025 (Ormax Media, as shown in the company's presentations): about 7% a year before Covid and 8% a year since 2022. Most of that is ticket price; the company's own admissions were ${n1(f24.admitsMn)} mn in FY24, ${n1(f25.admitsMn)} mn in FY25 and ${n1(f26.admitsMn)} mn in FY26, with no trend. FY26 collections were ₹${n0(I.fy26Gboc)} cr (+${I.fy26GbocGrowthPct}% on ₹${n0(I.fy25Gboc)} cr), and Q1FY27 ₹${n0(I.q1fy27Gboc)} cr (+${I.q1fy27GrowthPct}%).` },
    { bullets: I.points.map(rup) },
    { pair: [
      { type: 'column', title: `India gross box office: ₹${n0(G.CY2015)} cr (2015) to ₹${n0(G.CY2025)} cr (2025)`, unit: 'Gross box-office collections (₹ crore), calendar years', x: gk.map(k => k.replace('CY', '')), series: [{ name: 'India box office', values: gk.map(k => G[k]), fmt: 'num' }], labels: 'all', source: `Ormax Media, as charted in the ${P4}. ${I.gbocNote.split('. ')[1] || ''}` },
      { type: 'column', title: `PVR INOX admissions: ${n1(f24.admitsMn)} mn, ${n1(f25.admitsMn)} mn, ${n1(f26.admitsMn)} mn`, unit: 'Admissions (million)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Admissions', values: [f24, f25, f26].map(r => r.admitsMn), fmt: 'n1' }], labels: 'all', source: 'Company results presentations' },
    ] },
    { callout: '**So what:** PVR INOX has no listed rival of comparable size, and its share of the box office (about 31%) gives it weight with distributors and advertisers, so industry structure is not the question. Demand is. The box office grows with ticket prices and with the number of films that draw a crowd, and the company controls only the first. Streaming has not killed cinema-going, but admissions have not grown either: the growth in this industry has been price, food and premium formats on a flat number of visits.' },
  ],
};

const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.at(-1);
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach the company?', title: 'Box-office growth reaches PVR INOX through price and food; advertising and visitor numbers have not followed',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches PVR INOX?', 'Evidence'], wide: [2], rows: [
      ['India box office growth', 'Yes', `Industry +${I.fy26GbocGrowthPct}% in FY26, the company's ticket sales ${gr(f26.tickets, f25.tickets)}; industry +${I.q1fy27GrowthPct}% in Q1FY27, the company +${Q1.splitGrowthPct.tickets}% (regional films, where it is weaker, led the quarter)`],
      ['Premium formats and higher prices', 'Yes', `Average ticket price ₹${f25.atp} → ₹${f26.atp} (+${n0((f26.atp / f25.atp - 1) * 100)}%) in FY26 and +${Q1.atpGrowthPct}% in Q1FY27; ${BZ.premiumScreens} premium screens`],
      ['Spending on food', 'Yes', `Spend per head ₹${f25.sph} → ₹${f26.sph} (+${n0((f26.sph / f25.sph - 1) * 100)}%) in FY26 and +${Q1.sphGrowthPct}% in Q1FY27`],
      ['More people going to the cinema', 'No', `Admissions ${n1(f26.admitsMn)} mn in FY26 against ${n1(f24.admitsMn)} mn in FY24 on ${n0(f26.screens - f24.screens)} more screens; occupancy ${f26.occupancyPct}%`],
      ['Advertising recovery', 'Not yet', `₹${n0(f26.ads)} cr in FY26 (${gr(f26.ads, f25.ads)}; ₹${n0(f24.ads)} cr in FY24) and ${String(Q1.splitGrowthPct.ads).replace('-', '−')}% in Q1FY27`],
      ['Small-town screens ("smart screens")', 'Not yet', 'A plan for about 1,000 screens over five years, mostly paid for by developers; none of it is in the numbers yet'],
    ], source: `${P4}; ${P1}; Q1FY27 call; GAM Research` } },
    { callout: '**Verdict:** the tailwind is real and it reaches the company, but as price and food spending on roughly 150 mn visits a year, not as more visits. That makes revenue per visitor dependable and the number of visitors the swing factor, which is exactly what FY25 and FY26 showed.' },
  ],
};

module.exports = { business, history, industry, tailwind, grossBo, boShare, revPerHead };
