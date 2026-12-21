// Signatureglobal report, part B-3: the Gurugram market, what helps and hurts, the launch pipeline.
const X = require('./SIGNATURE.ctx');
const { C, D, SG, N, n0, n1, n2, PS, fx, shortDate } = X;
const SQ = SG.quarterly.filter(q => q.areaSoldMsf), G = C.guidance, q1 = C.q1fy27, f26 = C.fy26, f25 = C.fy25, H = D.evHistory, S0 = C.snapshot, DB = C.debt;
const fwdGdv = N.GDV.forthcoming, fwdMsf = N.FWD.reduce((t, x) => t + x.msf, 0);

const industry = {
  id: 'industry', nav: 'The Gurugram market', kicker: 'Industry', title: 'The market: Delhi NCR sold the most homes in a decade, and Gurugram has become a luxury market',
  blocks: [
    { p: 'Signature sells in one market: Gurugram and the towns around it, part of the Delhi National Capital Region (NCR). What happens to demand and prices there decides its sales. Three things stand out from the sources we could date.' },
    { exhibit: { type: 'table', title: 'What the dated sources say about the market', head: ['Fact', 'Source', 'Published'], wide: [0], rows: D.industry.facts.map(f => [fx(f[0]), f[1], shortDate(f[2])]), source: 'As listed. ICRA and Cushman & Wakefield figures are as quoted by the company; we did not read the original reports' } },
    { pair: [
      { type: 'column', title: 'The average price of a Signature home has doubled since FY23', unit: '₹ per sq ft sold', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Average price realised', values: [H.realisation.FY23, H.realisation.FY24, H.realisation.FY25, H.realisation.FY26, q1.realisation], fmt: 'num' }], labels: 'all', source: 'Company investor presentations' },
      { type: 'column', title: 'It is selling less area each quarter', unit: 'Area sold (mn sq ft)', x: SQ.map(x => x.q), series: [{ name: 'Area sold', values: SQ.map(x => x.areaSoldMsf), fmt: 'n2' }], labels: 'all', source: 'Company investor presentations' },
    ] },
    { h: 'What this means for Signature' },
    { bullets: [
      `**Price did the work, not volume.** Pre-sales went from ₹${n0(H.preSales.FY23)} cr in FY23 to ₹${n0(H.preSales.FY26)} cr in FY26 while the average price went from ₹${n0(H.realisation.FY23)} to ₹${n0(H.realisation.FY26)} a sq ft. Part of this is the same land selling for more; most is the move from price-capped flats to market-priced towers. In FY26 the company sold ${f26.areaSoldMsf} million sq ft; in Q1FY27, ${q1.areaSoldMsf} million.`,
      '**The market has cooled from its peak.** Management said in February 2026 that demand and supply in Gurugram were "somewhat balanced" and that "the market has softened" against the year before. Launch prices were still rising in mid-2026 (Cushman & Wakefield, as quoted by the chairman), and unsold stock across NCR was low on ICRA\'s September 2025 count.',
      '**It now competes with the large names.** Homes at ₹17,000 a sq ft and about ₹5 crore each put Signature against DLF, Godrej Properties and other established luxury builders in the same corridors. It has not yet handed over a home at this price level.',
      '**One city.** Every project is in the Gurugram region. A local shock (a change in Haryana\'s land or licensing rules, a fall in corporate hiring in the city, a glut on one road) hits the whole company. The large listed developers sell in several cities.',
    ] },
    { callout: `**So what:** the tailwind of 2023-25, when prices in Gurugram rose fast and almost anything launched sold out, is no longer something to count on. Our forecasts assume pre-sales of ₹${n0(PS.FY27E)} cr in FY27, below the ₹${n0(G.fy27PreSales)} cr management targets, and growth of 8-10% a year after that, which is roughly price inflation with no growth in area sold.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'What helps, what hurts', kicker: 'Drivers', title: 'What helps and what hurts: a large sold book to build out, against a slower market and dearer land',
  blocks: [
    { exhibit: { type: 'table', title: 'The forces on the next three years', head: ['Force', 'Direction', 'Evidence'], wide: [2], rows: [
      ['Homes already sold but not yet built', 'Helps', `CARE counts ₹${n0(DB.soldValueOngoing)} cr of homes sold in projects under way (${DB.bookedPct}% of their value), with ₹${n0(DB.committedReceivables)} cr still to be collected from buyers as building proceeds. Only ${DB.costIncurredPct}% of the cost has been spent`],
      ['Revenue to be booked', 'Helps', `About ₹${n0(N.GDV.ongoing)} cr on older projects over four to five quarters, then ₹${n0(S0.recentLaunchGdv)} cr on the launches since February 2024. Reported revenue and profit should rise for several years even if sales stay flat`],
      ['Land already in hand', 'Helps', `${n1(S0.forthcomingMsf)} mn sq ft still to launch; management says most of this land is owned and paid for`],
      ['Demand in Gurugram', 'Hurts', `Pre-sales fell 20% in FY26 and ${Math.abs(q1.preSalesYoY)}% in Q1FY27 against a year earlier. Management calls the market balanced, not short of homes`],
      ['Bigger tickets', 'Cuts both ways', 'Fewer buyers can pay ₹5 crore than ₹50 lakh. Higher prices lift margin per home but each launch depends on a few hundred buyers'],
      ['Land and building cost', 'Hurts', 'Management says land prices have risen and that building cost rises 7-8% a year. Planned land spending is ₹1,500-1,800 cr in FY27 against ₹710 cr in FY26'],
      ['Speed of building', 'Hurts for now', 'Collections follow construction. FY26 collections were ₹4,010 cr against the ₹6,000 cr first planned; pollution-related building bans and a heavy monsoon cost working days (Q3FY26 call)'],
      ['Cost of money', 'Hurts', `${DB.ifcNcdRatePct}% on the ₹${n0(DB.ifcNcd)} cr of debentures; CARE says the cost of debt "continues to remain elevated"`],
    ], source: 'CARE Ratings, 22-Sep-2026; company presentations and calls; GAM Research' } },
    { p: `**The sold book is the strongest fact in the case.** Whatever happens to new sales, the company has about ₹${n0(DB.committedReceivables)} cr due from buyers on homes it has already sold, against gross debt of about ₹${n0(DB.grossAug26)} cr. That money arrives only as it builds, and building has been slower than planned. So the question for the next two years is less "will it sell" than "will it build on time".` },
    { callout: '**So what:** the help is in what is already sold; the risk is in what must still be sold. That is why we value the company on one year of new sales at a time, and show separately what the sold book and unsold land are worth (the NAV cross-check).' },
  ],
};

const fwdRows = N.FWD.map(x => [`**${x.n}**`, n1(x.msf), `₹${n0(x.p)}`, n0(x.gdv)]);
const pipeline = {
  id: 'pipeline', nav: 'Launch pipeline', kicker: 'Pipeline', title: `The launch pipeline: ₹${n0(fwdGdv)} cr of homes still to launch, more than half of it on one road`,
  blocks: [
    { p: `New sales come from new launches: in each of FY25 and FY26, pre-sales were 75-77% of the value launched in the year. So the launch plan is the best guide to pre-sales. Management plans ₹${n0(G.fy27Launches)} cr of launches in FY27. It launched ₹${n0(q1.tlrGdv)} cr in the first quarter (Tonino Lamborghini Residences, Sector 71) and expects ${G.h2Launches}.` },
    { pair: [
      { type: 'column', title: 'Launches have run below plan', unit: 'Sales value launched (₹ crore)', x: ['FY25', 'FY26', 'FY27'], series: [{ name: 'Plan at the start of the year', values: [G.fy25LaunchGuidance, G.fy26LaunchGuidanceOriginal, G.fy27Launches], fmt: 'num' }, { name: 'Launched (FY27: first quarter)', values: [f25.launches, f26.launches, q1.tlrGdv], fmt: 'num' }], labels: 'all', source: 'Company investor presentations and calls' },
      { type: 'hbar', title: 'Where the homes still to launch are', unit: 'Sales value at indicated prices (₹ crore)', x: N.FWD.map(x => x.n), series: [{ name: '₹ crore', values: N.FWD.map(x => Math.round(x.gdv)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation pp.17-18 (area and management estimates of price); GAM arithmetic' },
    ] },
    { exhibit: { type: 'table', title: 'Homes still to launch at 30 June 2026', head: ['Location', 'Area (mn sq ft)', 'Indicative price (₹ / sq ft)', 'Sales value (₹ crore)'], rows: [...fwdRows, { hl: true, cells: ['**Total homes**', `**${n1(fwdMsf)}**`, '', `**${n0(fwdGdv)}**`] }], source: 'Q1FY27 investor presentation pp.17-18 (area and management estimates of selling price; our assumption for "Others"); GAM arithmetic. Excludes 6.1 mn sq ft of commercial space, mostly in the RMZ joint venture' } },
    { bullets: [
      `**Sector 71 carries the plan.** ${n0(N.FWD[0].gdv / fwdGdv * 100)}% of the value still to launch is on the Southern Peripheral Road at about ₹22,000 a sq ft. Titanium, Cloverdale and Tonino Lamborghini Residences are on the same stretch, as is the RMZ office project. If this one micro-market slows, launches and pre-sales slow with it.`,
      `**The plan has been missed two years running.** Launches were ₹${n0(f25.launches)} cr in FY25 against a plan of ₹${n0(G.fy25LaunchGuidance)} cr, and ₹${n0(f26.launches)} cr in FY26 against ₹${n0(G.fy26LaunchGuidanceOriginal)} cr. Asked in February 2026, management said approvals were not the problem; it gave no single reason. We assume about four-fifths of the FY27 plan is launched.`,
      `**After these, the company must buy more land.** At ₹${n0(PS.FY27E)}-${n0(PS.FY29E)} cr of sales a year, ₹${n0(fwdGdv)} cr of unlaunched homes plus about ₹${n0(S0.recentLaunchGdv - S0.recentLaunchSold)} cr unsold in launched projects is roughly three years of sales. Land spending of ₹${G.fy27LandSpend} cr is planned for FY27. Management is also ${G.outsideNcr.replace(/;.*/, '')}.`,
      `**The RMZ joint venture is a different business.** About ${C.rmzJv.leasableMsf} mn sq ft of offices, a hotel and shops, to be built over several years and rented. It will need money from both partners before it earns any. Signature's half is in the books at ₹${n0(f26.jvInvestment)} cr.`,
    ] },
    { callout: `**So what:** our pre-sales forecast (₹${n0(PS.FY27E)} cr, ₹${n0(PS.FY28E)} cr and ₹${n0(PS.FY29E)} cr) needs about ₹12,000 cr of launches a year at the sell-through of the last two years. The land for the first two years of that is in hand. The record on launching to plan is poor, and that is the main reason we sit below guidance.` },
  ],
};
module.exports = { industry, tailwind, pipeline };
