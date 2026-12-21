// ABREL report, part B-2: the story in charts, what the company does, history.
const X = require('./ABREL.ctx');
const { C, D, SG, A, F, V, SC, N, n0, n1, n2, price, mcap, SH, b, sPb, HPB, HPB_PRE, byFy, nowFwd, pbMult, medTp, bvSep28, ST } = X;
const K = C.kpis, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, PJ = C.projects, PL = C.pipeline, R = C.rental, NB = N.now.by, G = C.guidance, PS = C.paperSale, DB = C.debt, RG = C.regions, SU = C.surplus;
const r2 = v => Math.round(v * 100) / 100, navPs = N.now.navPs, ndAfter = NB.debt.netDebt;
const worliUnlaunched = N.GDV.worli, niyaaraSold = PJ.rows[1][6] + PJ.rows[2][6];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Home sales rose thirteen-fold in five years, then stalled at about ₹8,100 cr', unit: 'Booking value (₹ crore)', x: K.years, series: [{ name: 'Bookings', values: K.bookings, fmt: 'num' }], labels: 'all', source: 'Company presentation, Q1FY27 (13-Aug-2026)' },
      { type: 'column', title: 'Almost none of those sales has reached the profit and loss account', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue booked (continuing operations)', values: [f25.revenue, f26.revenue, ...F.sales].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report; GAM estimates. Bookings were ₹8,088 cr in FY25 and ₹8,136 cr in FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'The paper sale clears the debt', unit: 'Net debt (₹ crore)', x: [...DB.dates, 'After the sale (our estimate)'], series: [{ name: 'Net debt', values: [...DB.net, Math.round(ndAfter)], fmt: 'num' }], labels: 'all', source: 'Company presentations; the last bar is June 2026 net debt less the ₹3,498 cr sale price plus our estimate of tax on the gain. Management: "virtually zero"' },
      { type: 'column', title: 'Mumbai is three-quarters of what is still to be launched', unit: 'Sales value of projects (₹ crore)', x: RG.rows.map(r => r[0]), series: [{ name: 'Launched (ongoing)', values: RG.rows.map(r => r[2]), fmt: 'num' }, { name: 'Not yet launched', values: RG.rows.map(r => r[4]), fmt: 'num' }], labels: 'all', source: 'Company presentation, Q1FY27, p.11' },
    ] },
    { pair: [
      { type: 'line', title: `What the market has paid for the book since the paper sale was signed: ${n2(HPB.med)}x on median, ${n2(nowFwd)}x now`, unit: 'Share price ÷ book value per share at the end of the next full fiscal year (x)', x: sPb.map(w => w[0]), series: [{ name: 'Forward P/B', values: sPb.map(w => r2(w[1])), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: r2(HPB.med), text: `Median ${n2(HPB.med)}x`, color: '#cf8f1f' }, { v: pbMult, text: `Our multiple ${n2(pbMult)}x` }], source: 'Screener.in weekly closes, 1-Apr-2025 to 30-Sep-2026; book value: FY26 actual, GAM estimates after' },
      { type: 'column', title: 'Before April 2025 the market was pricing a paper and textile company', unit: 'Median forward P/B by fiscal year (x)', x: byFy.map(x => x[0] + (x[0] === 'FY27' ? ' (to Sep)' : '')), series: [{ name: 'Median forward P/B', values: byFy.map(x => r2(x[1])), fmt: 'x' }], labels: 'all', source: 'As the chart alongside, from April 2021. The paper sale was signed on 31-Mar-2025 (end of FY25)' },
    ] },
    { pair: [
      { type: 'hbar', title: `Our own count of the assets: ₹${n0(navPs)} a share`, unit: '₹ per share (base case)', x: ['Launched projects', 'Worli land not yet launched', 'Other projects not yet launched', 'Two leased offices', 'Planned Worli office tower', 'Net debt and deposit'], series: [{ name: '₹/share', values: N.now.parts.map(p => Math.round(p.v / SH)), fmt: 'inr' }], labels: 'all', highlight: 'Launched projects', source: 'GAM Research: management project figures less our overheads and tax, discounted at 12.5%; offices at a 7.75% cap rate' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per share', x: ['Share price', 'GAM bear', 'Our NAV (cross-check)', 'GAM base (target)', 'Street median target', 'GAM bull'], series: [{ name: '₹/share', values: [price, SC.bear.tp, Math.round(navPs), V.tp, medTp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base (target)', source: `GAM Research; ${ST.length} broker targets dated 7-May to 17-Aug-2026 (six notes read at source)` },
    ] },
  ],
};

const pjRows = PJ.rows.map(r => [`**${r[0]}**`, r[1], r[2], n0(r[3]), n2(r[4]), r[4] ? `${n0(r[5] / r[4] * 100)}%` : '–', n0(r[6]), n0(r[8]), r[10]]);
const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A home builder that owns some of the best land in Mumbai, inside a 129-year-old company that has just sold its last factory',
  blocks: [
    { p: `Aditya Birla Real Estate (ABREL) was Century Textiles and Industries until 2024. It made cotton cloth, rayon, cement and paper. All of those are now gone: cement in FY19, textiles in FY24, and the pulp and paper business on 1 August 2026, sold to ITC for ₹${n0(PS.price)} cr. What is left is **Birla Estates**, a wholly owned home builder started in 2016, and the land the old mills stood on in Worli, central Mumbai. The market values the company at ₹${n0(mcap)} cr.` },
    { exhibit: { type: 'table', title: 'The businesses at a glance', head: ['Business', 'Size', 'In the accounts as', 'What drives it'], wide: [3], rows: [
      ['**Homes for sale (Birla Estates)**', `₹${n0(K.bookings[5])} cr sold in FY26; ₹${n0(SU.pendingCollections[1])} cr still to be collected on homes sold; projects worth ₹${n0(K.gdvPortfolio)} cr in all`, `Revenue only when a project is completed (₹${n0(f26.revDev)} cr in FY26)`, 'Launches, mostly premium and luxury homes in Mumbai, Gurugram, Bengaluru and Pune; approvals; new land deals'],
      ['**Leased offices**', `Birla Aurora and Birla Centurion, Worli: ${n2(R.aurora.msf + R.centurion.msf)} million sq ft, fully let; rent ₹${n0(R.aurora.rentFy26 + R.centurion.rentFy26)} cr in FY26`, `Rent ₹${n0(f26.rentInvProp)} cr; net leasing income ₹${n1(K.netLeasingFy26)} cr`, 'Rents in central Mumbai; a planned 1.3 million sq ft tower'],
      ['**Century Rayon (run by Grasim)**', 'A rayon plant near Kalyan handed to Grasim to run for 15 years from February 2018', `Rent of ₹${n0(f26.rentOther)} cr a year, mostly an upfront fee of ₹605 cr spread over the term: no cash`, 'Nothing until 2033, when ₹200 cr of deposit is repayable'],
      ['**Sold: Century Pulp and Paper**', `Sales ₹${n0(PS.fy26.sales)} cr and profit after tax ₹${n0(PS.fy26.pat)} cr in FY26`, 'Discontinued operation; gone from 1-Aug-2026', '–'],
    ], source: 'FY26 annual report; Q1FY27 results presentation' } },
    { h: 'How the money is made in homes' },
    { p: `Birla Estates gets land in three ways. **It owns the Worli mill land** outright, at a book cost that is tiny against today's prices. **It buys land** (Thane, Pune, Gurugram's Sector 71, south Mumbai). And **it partners landowners**, sharing revenue or profit instead of paying upfront (Gurugram, Bengaluru, Delhi). Two foreign investors fund projects with it: Mitsubishi Estate owns 49% of Birla Evara in Bengaluru, and IFC has put ₹420 cr into the Thane and Pune projects for 44% of their economics. Homes are sold at launch and paid for in stages as floors go up. Management says it aims to recover each project's cash outlay early and guides to margins of ${G.marginRedevelopment[0]}-${G.marginRedevelopment[1]}% on bought and partnered land and above ${G.marginNiyaara}% at Worli.` },
    { exhibit: { type: 'table', title: 'Launched projects at 30 June 2026 (sales value and bookings in ₹ crore)', head: ['Project', 'City', 'Land', 'Sales value', 'Area (m sq ft)', 'Area sold', 'Booked', 'Unsold', 'Due (RERA)'], wide: [0, 2], rows: [...pjRows, { hl: true, cells: ['**Total**', '', '', `**${n0(RG.total[1])}**`, `**${n1(RG.total[0])}**`, `${RG.soldPctOfLaunched}%`, `**${n0(SU.launchedGdv[1] - SU.unsold[1])}**`, `**${n0(SU.unsold[1])}**`, ''] }], source: 'Q1FY27 results presentation, p.12-16. Multi-phase rows are our sums. "RERA" is the date registered with the real-estate regulator' } },
    { p: `**One project is a third of everything launched.** Birla Niyaara at Worli has ₹${n0(PJ.rows[1][3] + PJ.rows[2][3])} cr of sales value in its first two towers, of which ₹${n0(niyaaraSold)} cr is sold, at ₹36,000 a square foot in the first tower and ₹58,000 in the second. A third tower (₹4,868 cr) is waiting for approval. Beyond Niyaara the company owns a further plot at Worli (₹14,870 cr of sales value on its estimate) and a smaller one called Worli West (₹2,699 cr). In all, **₹${n0(worliUnlaunched)} cr of Worli homes have yet to be launched**, on land the company already owns.` },
    { exhibit: { type: 'table', title: 'Not yet launched: the pipeline', head: ['Project', 'City', 'Company\'s share', 'Sales value (₹ cr)', 'Area (m sq ft)', 'When'], wide: [0, 5], rows: [...PL.rows.map(r => [`**${r[0]}**`, r[1], `${r[2]}%`, n0(r[3]), n1(r[4]), r[5]]), { hl: true, cells: ['**Company\'s total (without Vashi)**', '', '', `**${n0(PL.fy27LaunchGdv + PL.futureGdv)}**`, '14.7', `₹${n0(PL.fy27LaunchGdv)} cr planned for FY27`] }], source: 'Q1FY27 results presentation, p.17-18; Q1FY27 call. "Share" is the company\'s economic interest' } },
    { callout: `**So what:** this is a land story and an execution story. The land at Worli is real, owned and very valuable. The business built around it sells about ₹8,000 cr of homes a year, has not grown for two years, and has yet to show an accounting profit. The paper sale removes the debt and the last distraction.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History and corporate actions', title: 'History: a mill company that sold its factories one by one and kept the land',
  blocks: [
    { exhibit: { type: 'table', title: 'What happened, and what it did to the numbers', head: ['When', 'Event', 'Effect on the accounts'], wide: [1, 2], rows: [
      ['1897', 'Century Spinning and Manufacturing is founded in Mumbai as a cotton mill. It later adds rayon, cement and paper.', 'The Worli mill land dates from this era and sits in the books at old cost.'],
      ['2016', 'Enters real estate as Birla Estates.', 'Bookings were ₹621 cr in FY21, the first year the company shows.'],
      ['Feb-2018', 'Century Rayon is handed to Grasim Industries (same group) to run for 15 years: ₹605 cr upfront, ₹200 cr deposit.', `Shows as rent of about ₹${n0(f26.rentOther)} cr a year with no cash; ₹200 cr is repayable in 2033.`],
      ['FY19', 'Cement business demerged to UltraTech Cement.', 'Revenue halves (₹7,645 cr in FY17, ₹3,944 cr in FY19). Screener\'s FY19 "other income" of ₹5,673 cr is the accounting gain; it is not a guide to anything.'],
      ['FY24', 'Textile operations at Bharuch stop.', 'Textiles become a discontinued operation; ₹59 cr of buildings written down in FY26, against an ₹85 cr gain on lease rights.'],
      ['2024', 'Name changed to Aditya Birla Real Estate.', 'None.'],
      ['31-Mar-2025', `Sale of Century Pulp and Paper to ITC signed: ₹${n0(PS.price)} cr.`, `Paper (sales ₹${n0(PS.fy26.sales)} cr in FY26) leaves reported revenue. FY24-FY26 revenue in this report is real estate and rent only; FY23 and earlier still include paper. **This is the break in the company's history, and in our valuation window.**`],
      ['1-Aug-2026', `Sale completed; ₹${n0(PS.received)} cr received by mid-August.`, `Net debt of ₹${n0(q1.netDebt)} cr at June 2026 falls to about nil. We estimate a one-off gain of about ₹${n0(PS.gainEstimate)} cr before tax in FY27 (the company has not published it).`],
    ], source: 'FY26 annual report; Q1FY27 presentation and call; Screener.in for older figures' } },
    { p: `**Why the old numbers mislead.** A ten-year chart of this company shows revenue falling from ₹7,967 cr to ₹${n0(f26.revenue)} cr. That is not a business in decline. It is four businesses being removed from one set of accounts while a fifth, which books revenue only on completion, grows underneath. For the same reason the share's own valuation history before April 2025 tells us what investors paid for a paper maker with a land option, not for a home builder. We come back to this in Valuation.` },
  ],
};
module.exports = { narrative, business, history };
