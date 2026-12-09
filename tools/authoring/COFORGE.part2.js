// COFORGE report, part 2: what the company does, its history, the industry and the AI question, verticals and clients.
const X = require('./COFORGE.ctx2');
const { D, SG, SA, SQ, QL, Q1, FY26, n0, n1, rup, PG, shortName, PEER_SYMS } = X;
const A26 = SA.find(a => a.fy === 'FY26'), A25 = SA.find(a => a.fy === 'FY25'), QQ = SQ.at(-1), VK = Object.keys(SG.names);

const business = {
  id: 'business', nav: 'What Coforge does', kicker: 'The business', title: 'A mid-tier IT-services firm built on travel, insurance and banking, now a quarter bigger with Encora',
  blocks: [
    { p: 'Coforge (formerly NIIT Technologies) builds and runs software for large companies: modernising old core systems (airline reservations, insurance policy administration, bank platforms), engineering new digital products with AI, moving data and applications to the cloud, testing software (Cigniti) and running back-office processes (BPM). It sells by industry: banking and financial services, insurance, travel and transport, healthcare and hi-tech, government work outside India, and a group of smaller verticals.' },
    { p: `It is small next to the leaders: FY26 revenue was US$${n0(FY26.usdRevenueM)} m, about a sixteenth of TCS. Its edge has been winning large, long modernisation deals in a few domains. The biggest is Sabre (US$1.56 bn over 13 years, signed in FY25), now its one US$100 m+ client. At Jun-26 Coforge had ${n0(Q1.headcount)} people (${n0(Q1.encoraHeadcount)} from Encora), utilisation of ${Q1.utilisationPct}% and attrition of ${Q1.attritionPct}%.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by vertical: no single industry above 27%', unit: 'Share of FY26 revenue (%)', x: VK.map(k => SG.names[k]), series: [{ name: 'Share', values: VK.map(k => A26[k]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 fact sheet' },
      { type: 'hbar', title: 'By service line, Q1FY27: AI-led engineering is half', unit: 'Share of Q1FY27 revenue (%)', x: Object.keys(SG.horizontalNames).map(k => SG.horizontalNames[k]), series: [{ name: 'Share', values: Object.keys(SG.horizontalNames).map(k => SG.horizontalQ1FY27[k]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 fact sheet' },
    ] },
    { exhibit: { type: 'tiles', title: 'Coforge in five numbers (Q1FY27)', tiles: [
      { k: 'Quarterly revenue', v: `US$${Q1.usdRevenueM} m`, d: `incl. Encora US$${Q1.encoraUsdM} m (two months)` },
      { k: 'EBITDA margin', v: `${Q1.ebitdaMarginPct}%`, d: `EBIT ${Q1.ebitMarginPct}% after amortisation` },
      { k: 'Executable order book', v: `US$${n0(Q1.executableUsdM)} m`, d: `+${Q1.executableYoYPct}% YoY` },
      { k: 'Top-5 clients', v: `${Q1.top5Pct}%`, d: `top-10 ${Q1.top10Pct}%` },
      { k: 'Free cash flow ÷ profit', v: `${Q1.fcfToPatPct}%`, d: `FY26 ${FY26.fcfToPatPct}%` },
    ] } },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From NIIT\'s IT arm to a Baring-built mid-tier, and now a board-run company with an Advent-linked block',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'Event', 'Why it matters'], wide: [1, 2], rows: D.history.map(h => [h.when, rup(h.event), rup(h.impact)]), source: 'Annual reports, deal presentations, CRISIL, press (see sources)' } },
    { callout: '**Why the history matters for valuation:** Baring\'s 2019-2023 ownership installed the current management and its acquisitive style; its exit left no anchor shareholder. Encora brings one back in a different form: Advent-linked holders with ~21% and two board seats. For the P/E history this matters less than it seems: the 1:5 split (Jun-2025) is already adjusted in Screener, and the deals were roughly EPS-neutral, so the five-year record is a fair yardstick (see the valuation chapter).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & the AI question', kicker: 'Industry', title: 'A slow industry in 2026, and AI is cutting the effort clients pay for; Coforge is growing anyway, for now',
  blocks: [
    { p: 'Indian IT services grew low-to-mid single digits in dollars in FY26 as clients cut discretionary projects and pushed AI-driven productivity into renewals. In Feb-2026 a run of agentic-AI releases set off a sector sell-off, and the peers now trade about a third below their own five-year median P/E (the sector factor in our valuation). Mid-tier firms with domain depth (Persistent, Coforge) kept growing faster than the leaders by winning vendor-consolidation and modernisation deals.' },
    { pair: [
      { type: 'hbar', title: 'Three-year rupee revenue CAGR, FY23-26: Coforge 27%, Persistent 21%, the leaders 1-9%', unit: 'Revenue CAGR FY23-26 (%)', x: PEER_SYMS.filter(s => s !== 'TECHM').map(shortName), series: [{ name: 'CAGR', values: PEER_SYMS.filter(s => s !== 'TECHM').map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Coforge', source: 'Screener.in (consolidated; acquisitions included)' },
      { type: 'hbar', title: 'Q1FY27 operating margin (Screener basis): Coforge mid-pack', unit: 'EBITDA margin, Jun-26 quarter (%)', x: PEER_SYMS.filter(s => s !== 'TECHM').map(shortName), series: [{ name: 'OPM', values: PEER_SYMS.filter(s => s !== 'TECHM').map(s => PG[s].opm), fmt: 'pct0' }], labels: 'all', highlight: 'Coforge', source: 'Screener.in quarterly results' },
    ] },
    { h: 'The AI question, honestly' },
    { bullets: [
      'Where AI hurts Coforge: application maintenance, code conversion and testing are the tasks AI tools do best. Cigniti (quality engineering, ~US$220 m) and the modernisation work behind Sabre-type deals are exposed to clients asking for the same scope at 15-30% less effort.',
      `Where it helps: Coforge says ${'86%'} of revenue is now AI-led engineering, data and cloud work; it invested ~US$58 m in AI in FY26, sells outcome-based contracts (6-7% of revenue) and an AI operating system (Nuuron). The US$230 m+ European deal signed in Jul-2026 is an AI-led transformation programme (callQ1FY27).`,
      'What we cannot see yet: how much of the order book is priced on effort vs outcomes. Deflation shows first in renewals; Coforge\'s top-10 share fell from 31.4% to 26.1% in one quarter (Encora dilution), which hides any repricing at the largest clients.',
      'Our stance: we model organic USD growth of 11.5% / 11% / 10% in FY27-29E and EBITDA margins near 20%: no collapse, but no acceleration to the ~15% organic pace the FY30 US$5 bn ambition needs. The bear case (organic ~6-7%, margin ~19%) is the AI-deflation case.',
    ] },
  ],
};

const verticals = {
  id: 'verticals', nav: 'Verticals & clients', kicker: 'Segments', title: 'Travel and banking carry the growth; insurance is fading; Encora pushes the mix to the Americas and hi-tech',
  blocks: [
    { p: `In FY26 Travel, Transportation & Hospitality rose to ${A26.tth}% of revenue (from ${A25.tth}%) on the Sabre ramp, Healthcare & Hi-Tech to ${A26.hct}% (${A25.hct}%), while Banking & Financial Services fell to ${A26.bfs}% (${A25.bfs}%) and Insurance to ${A26.ins}% (${A25.ins}%) despite growing in dollars (BFS +18%, Insurance +10%). With Encora, Healthcare & Hi-Tech jumped to ${QQ.hct}% in Q1FY27 and the Americas to ${QQ.am}% (Q4FY26 ${SQ[1].am}%). Organic Q1 growth was led by HC&HiTech (+11.6% QoQ CC), Insurance (+4.6%) and BFS (+2.9%); RoW (−22%) carried the India government exit.` },
    { exhibit: { type: 'table', title: 'Vertical and geography mix (% of revenue)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ...VK.map(k => [SG.names[k], A25[k], A26[k], SQ[0][k], SQ[1][k], QQ[k]].map((v, i) => (i ? `${v}%` : v))),
      ['Americas', `${A25.am}%`, `${A26.am}%`, '–', `${SQ[1].am}%`, `${QQ.am}%`], ['EMEA', `${A25.emea}%`, `${A26.emea}%`, '–', `${SQ[1].emea}%`, `${QQ.emea}%`], ['Rest of World', `${A25.row}%`, `${A26.row}%`, '–', `${SQ[1].row}%`, `${QQ.row}%`],
      { hl: true, cells: ['**Top-5 / top-10 clients**', `${A25.top5}% / ${A25.top10}%`, `${A26.top5}% / ${A26.top10}%`, '–', `${SQ[1].top5}% / ${SQ[1].top10}%`, `**${QQ.top5}% / ${QQ.top10}%**`] },
    ], source: 'Coforge fact sheets (Q1FY27 includes two months of Encora)' } },
    { pair: [
      { type: 'column', title: 'Order intake: US$3.5 bn in FY25 (Sabre), US$2.3 bn in FY26', unit: 'Order intake, TCV (US$ m)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Order intake', values: [1973, A25.orderIntake, A26.orderIntake], fmt: 'num' }], labels: 'all', source: 'Investor Day (Dec-2025); Q4FY26 fact sheet' },
      { type: 'column', title: 'Quarterly intake: US$507 m to US$691 m (organic)', unit: 'Order intake (US$ m)', x: QL, series: [{ name: 'Order intake', values: SQ.map(q => q.orderIntake), fmt: 'num' }], labels: 'all', source: 'Coforge fact sheets' },
    ] },
    { callout: `**So what:** concentration is moderate (top-5 ${QQ.top5}%) but one client matters: Sabre is the only US$100 m+ account and travel is ~21% of revenue. BFS and insurance (38% combined) are where AI-driven repricing has hit the leaders hardest. The executable book (US$${n0(Q1.executableUsdM)} m, +44%) is the best support for our 11.5% organic FY27E growth.` },
  ],
};

module.exports = { business, history, industry, verticals };
