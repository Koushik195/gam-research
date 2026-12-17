// Embassy Developments report, part B-2: the story in charts, what the company does, history.
const X = require('./EMBDL.ctx');
const { C, D, SG, n0, n1, n2, price, sh, ps, now, group, pn, pnMed, mult, facWin, V, SC, R, qlab, cur, tpAt, BASE } = X;
const SQ = SG.quarterly, G = C.guidance, q1 = C.q1fy27, f26 = C.fy26;
const wfv = [group('oc') + group('legacy'), group('launched'), group('upcoming'), group('planned'), group('dm'), -cur.netDebt, -cur.shDebt].map(ps); const navPs = wfv.reduce((s, v) => s + v, 0); wfv.push(V.tp - navPs, V.tp);
const debtX = ['Mar-25', ...R.map(r => qlab(r.d))], debtV = [2273, ...R.map(r => r.netDebt + r.shDebt)];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales have taken off since the Embassy group took over', unit: 'Pre-sales (₹ crore)', x: ['FY25', 'FY26', 'FY27 target'], series: [{ name: 'Pre-sales, own projects', values: [2031, f26.preSales, G.fy27PreSalesOwn], fmt: 'num' }], labels: 'all', source: 'Company investor updates; FY27 is management\'s target' },
      { type: 'column', title: 'But reported profit is a loss, and will stay one for now', unit: 'Net profit / (loss), ₹ crore', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net profit', values: [194, f26.pat, ...X.F.pat.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company results; GAM estimates. Revenue is booked only at handover' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash collected lags sales: the FY26 launches are still in the ground', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => x.preSales), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company investor updates' },
      { type: 'column', title: 'So debt has almost doubled in fifteen months', unit: 'Net debt including shareholder loans (₹ crore)', x: debtX, series: [{ name: 'Net debt', values: debtV, fmt: 'num' }], labels: 'all', source: 'Company investor updates; Sep-25 and Dec-25 rounded in the source' },
    ] },
    { pair: [
      { type: 'waterfall', title: `What the projects are worth today: ₹${n0(navPs)} a share after debt; target ₹${n0(V.tp)}`, unit: '₹ per share (base case)', x: ['Completed + older projects', 'FY26 launches', 'FY27 pipeline', 'Planned (FY28+)', 'DM fees', 'Lender debt', 'Shareholder debt', `Market premium (${n2(mult)}x)`, 'Target'], series: [{ name: '₹/share', values: wfv }], fmt: 'num', totalFmt: 'num', source: 'GAM Research: management project surplus less our costs and tax, discounted at 13.5%' },
      { type: 'line', title: `The market has paid ${n2(pnMed)}x our NAV on median; ${n2(now.pnav)}x now`, unit: 'Share price ÷ our NAV per share (x)', x: pn.map(w => w[0]), series: [{ name: 'Price to NAV', values: pn.map(w => Math.round(w[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: pnMed, text: `Median ${n2(pnMed)}x`, color: '#cf8f1f' }, { v: 1, text: 'NAV' }], source: 'Screener.in weekly closes, 1-Oct-2025 to 30-Sep-2026; GAM Research NAV at each quarter-end' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Almost half the launched inventory is one tower in Worli', unit: 'Unsold inventory plus sold receivables, ₹ crore (30-Jun-2026)', x: ['Embassy Citadel, Worli', 'East Business Park Ph 1 (offices)', 'Embassy Eden', 'Embassy Park, Panvel', 'Embassy Greenshore', 'Nine other projects'], series: [{ name: '₹ crore', values: [8414, 3100, 1939, 1835, 1499, 19550 - 8414 - 3100 - 1939 - 1835 - 1499], fmt: 'num' }], labels: 'all', highlight: 'Embassy Citadel, Worli', source: 'Q1FY27 investor update (launched and under-construction projects, ₹19,550 cr in total)' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'NAV (no premium)', 'Share price', 'GAM base', 'GAM bull'], series: [{ name: '₹/share', values: [SC.bear.tp, Math.round(navPs), price, V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research. No named broker covers the stock' },
    ] },
  ],
};

const snap = C.snapshot, PR = [['Completed (occupancy certificate received)', 422, 261, 321, 362, 'Stock left to sell in finished projects'], ['Launched and under construction', 13630, 5920, 8030, 11520, 'Twelve projects; about 70% of the area sold (Q1FY27 call); Citadel 8% sold at Mar-2026'], ['FY27 launch pipeline', 13300, 0, 6271, 7029, 'Nine owned projects, 8.7 million sq ft'], ['Planned (FY28 onwards)', 23470, 0, 12698, 10772, 'Twelve projects, 20.3 million sq ft; no design work yet'], ['Development management (fees only)', 6100, 0, 0, 610, 'Two partner projects; Embassy earns about 10% of revenue']];
const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A home builder in Bengaluru, Mumbai and Gurugram, sitting on land it has already paid for',
  blocks: [
    { p: `Embassy Developments builds and sells homes, with some offices. It is the listed development arm of the Embassy group of Bengaluru, which is better known for office parks (it sponsored India's first listed REIT) and for bringing WeWork to India. The company was Indiabulls Real Estate until 2024. In January 2025 the Embassy group merged its own residential business into it and took control (see History).` },
    { p: `Its main markets are Bengaluru, the Mumbai region (MMR) and Gurugram. Management counts ${snap.projects} projects and ${snap.portfolioMsf} million sq ft across ${snap.cities} cities, with a sales value (gross development value, GDV) of about ₹${n0(snap.gdvTotal)} cr. It also owns ${n0(snap.landBankAcres)} acres of other land. Most projects are on land the group already owns, so the money still to be spent is mainly construction.` },
    { exhibit: { type: 'table', title: 'The project book at 30 June 2026 (₹ crore, management estimates)', head: ['Group', 'Unsold stock / sales value', 'Still to collect on homes sold', 'Cost to finish', 'Project surplus', 'Note'], wide: [0, 5], rows: [
      ...PR.map(r => [`**${r[0]}**`, n0(r[1]), r[2] ? n0(r[2]) : '–', r[3] ? n0(r[3]) : '–', n0(r[4]), r[5]]), { hl: true, cells: ['**Total**', '**56,922**', '**6,181**', '**27,320**', '**30,294**', 'Excludes all land bank and the Embassy Knowledge Park offices'] },
    ], source: 'Q1FY27 investor update, 10-Aug-2026 (project surplus = sales value still to come less cost to finish; before selling costs, overheads, interest and tax)' } },
    { p: `**"Project surplus" is the number management wants investors to use.** It is the cash the projects should release: unsold stock at planned prices, plus money still due on homes already sold, less the cost to finish. At ₹${n0(30294)} cr it is almost four times the market value of the company (₹${n0(X.mcap)} cr). But it is before selling costs, head-office costs, interest and tax; it arrives over ten years; and ₹${n0(7029 + 10772)} cr of it is on projects not yet launched. Our valuation starts from this number and takes those things off.` },
    { h: 'How the money is made' },
    { bullets: [
      '**Own land.** Most projects are on land bought long ago by the Embassy group or by Indiabulls. A buyer pays 10% on booking, about 10% more in 90 days, and the rest in stages as floors are built (Q1FY27 call). Cash therefore comes late in a project\'s life.',
      '**Joint development.** On some sites a landowner gives the land and takes a share of the homes or the revenue (Whitefield: Embassy\'s share 68.5%; Embassy Hub: 91%).',
      '**Development management (DM).** Embassy builds and sells for another owner and earns about 10% of revenue (Juhu, ₹3,050 cr; Sky Terraces, Bengaluru, ₹3,050 cr). No capital is needed. DM fees are booked as work is done, not at handover.',
      '**Offices.** Embassy East Business Park in Bengaluru (2.8 million sq ft in Phase 1) is under construction; management has not decided whether to sell it or keep it for rent.',
    ] },
    { exhibit: { type: 'table', title: 'The projects that matter (30 June 2026)', head: ['Project', 'Where', 'Completion target', 'Unsold stock + receivables (₹ cr)', 'Comment'], wide: [0, 4], rows: [
      ['**Embassy Citadel**', 'Worli, Mumbai', 'FY35', '8,414', 'An 81-floor tower, launched Q4FY26; all floors approved; 8% sold at Mar-2026'], ['**Embassy East Business Park, Phase 1**', 'Bengaluru', 'FY31', '3,100', 'Offices on 78 acres leased from KIADB; the lease is in court (see Governance)'], ['**Embassy Eden**', 'North Bengaluru', 'FY31', '1,939', 'Luxury villas; ₹954 cr sold in FY26'],
      ['**Embassy Park**', 'Panvel, MMR', 'FY30', '1,835', 'An old Indiabulls project revived; 74% sold'], ['**Embassy Greenshore**', 'North Bengaluru', 'FY31', '1,499', '₹1,012 cr sold in FY26'], ['**Embassy Verde 1 and 2**', 'Embassy Springs, Bengaluru', 'FY29 / FY31', '1,306', 'About 90% sold'], ['**Embassy Origins**', 'North Bengaluru', 'n.a.', 'GDV about 4,500', 'Villas and apartments on 85 acres at Embassy Knowledge Park; launched mid-September 2026'],
    ], source: 'Q1FY27 investor update; Q4FY26 investor update (percent sold); press report of the Embassy Origins launch (September 2026)' } },
    { callout: `**One project dominates.** Citadel is ₹8,414 cr of the ₹19,550 cr launched book, and it will not be finished until FY35. Whether Embassy can sell and build an 81-floor luxury tower in Worli on time matters more to the value than everything else under construction put together.` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: an old shell, a new owner, and a stock that halved after the merger',
  blocks: [
    { p: 'The listed company is the former Indiabulls Real Estate, incorporated in 2006. By FY22 its founders held almost nothing (promoter holding 0.03% in March 2022, nil in 2023 and 2024, Screener) and it was making losses. The Embassy group\'s merger turned it into a different business. For an investor, the history that counts starts in January 2025.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['2011', 'Power business (Sinnar Thermal Power) demerged from Indiabulls Real Estate', 'Fifteen years later a bank\'s claim on a guarantee for that business led to the insolvency order of December 2025'],
      ['May-2024', 'Preferential issue of about ₹3,908 cr of shares and warrants at ₹111.51, to the Embassy group and other investors', 'Paid down debt; warrant money kept arriving until FY26 (₹1,406 cr in FY26)'],
      ['7-Jan-2025', 'NCLAT approves the merger of NAM Estates and Embassy One Commercial Property Developments into the company; effective 24-Jan-2025', 'Embassy group becomes promoter with about 43%. Accounts restart: the Embassy side is the accounting buyer; old Indiabulls stock written up to fair value; ₹2,516 cr of goodwill'],
      ['25-Feb-2025', 'New board and management (Jitendra Virwani chairman, Aditya Virwani managing director); purchase of North Bengaluru assets from the promoter group for about ₹559 cr proposed', 'Related-party purchase at about a 10% discount to two valuations; public shareholders voted'],
      ['Q1FY26', 'About 25 acres at Whitefield, Bengaluru sub-leased and then sold', 'About ₹956 cr of gross proceeds'],
      ['9-Dec-2025', 'NCLT Delhi admits Canara Bank\'s insolvency petition; NCLAT stays it on 11-Dec-2025', 'Shares put in trade-to-trade from 16-Dec-2025; price fell from ₹72 to ₹42 by late March 2026'],
      ['Q4FY26', 'Embassy Citadel (Worli) and Verde 2 launched', 'Record quarterly pre-sales of ₹2,632 cr; FY26 ₹4,631 cr against ₹5,000 cr guided'],
      ['16-Mar-2026', 'KIADB orders resumption of 78 acres at Kadugodi (East Business Park)', 'Single judge set the order aside on 12-May-2026; a Division Bench set that aside on 15-Jun-2026. Open'],
      ['4-May-2026', 'NCLAT sets aside the insolvency order', 'Shares back to normal trading from 6-May-2026; price ₹46 to ₹70 in two weeks'],
      ['10-Aug-2026', 'Board approves 3.25 crore warrants to the promoter at ₹111.51 (₹363 cr), floor price ₹61.45', 'Put to shareholders on 8-Sep-2026; to repay the promoter\'s own loan to the company'],
      ['Mid-Sep-2026', 'Embassy Origins launched in North Bengaluru (first phase about ₹4,500 cr)', 'First of the FY27 launches; sales figures were not published by 30-Sep-2026'],
    ], source: 'FY26 annual report; investor updates of 25-Feb-2025, 11-Aug-2025, 21-May-2026 and 10-Aug-2026; Screener.in weekly prices; press report (Embassy Origins)' } },
    { callout: '**Why the history matters for valuation.** There are only about 20 months of trading as the merged company, and project surplus has been disclosed only since the September 2025 quarter. We therefore measure the stock against its own value over the twelve months to 30-Sep-2026, and pair that with what happened to other developers over the same twelve months. Those twelve months include the insolvency scare; we show the periods before and after it separately in Valuation.' },
  ],
};
module.exports = { narrative, business, history };
