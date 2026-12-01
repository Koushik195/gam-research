// Ola Electric report, part 3: volumes and distribution (revenue build), unit economics and the breakeven
// arithmetic, the cell business (start-up losses, storage optionality), and the moat.
const X = require('./OLAELEC.ctx');
const { C, D, SQ, QL, A26, F, AS, bld, n0, n1, pc1, rup } = X;
const AK = C.annualKpis, Q = C.q1fy27, SEG = C.fy26.segments, GQ = SQ.filter(q => q.gmPct != null);
const g = (a, p) => pc1((a / p - 1) * 100);

const volumes = {
  id: 'volumes', nav: 'Volumes & distribution', kicker: 'Volume drivers', title: 'Volumes: the factory is not the limit, demand and distribution are',
  blocks: [
    { p: `Ola delivered ${n0(A26.units)} vehicles in FY26 (−52%) and ${n0(Q.deliveries)} in Q1FY27 (+94% on Q4 but −43% on Q1FY26). Capacity is not a constraint: the Futurefactory can make ~1 mn a year. The constraints are brand trust, service and reach. Ola is changing its sales model: company stores become fewer, larger experience centres, and dealers (live from early Sep-2026) take over most sales and service, stocking parts on a cash-and-carry basis. Dealers should widen reach in smaller towns, where motorcycles matter, and lower Ola's fixed costs; they also take a margin out of each sale. Management gives no volume guidance ("steady growth").` },
    { pair: [
      { type: 'column', title: 'Deliveries halved in FY26; Q1FY27 back to FY26\'s Q2 level', unit: 'Vehicles delivered', x: QL, series: [{ name: 'Deliveries', values: SQ.map(q => q.units), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Revenue per delivery: ₹1.31 lakh in Q1FY25, ₹1.16 lakh in Q1FY27', unit: 'Revenue ÷ deliveries (₹ \'000)', x: QL, series: [{ name: 'Revenue per delivery', values: SQ.map(q => Math.round(q.revenue * 1e7 / q.units / 100) / 10), fmt: 'n1' }], labels: 'ends', source: 'Screener.in revenue ÷ company deliveries (includes PLI, service and cell sales)' },
    ] },
    { exhibit: { type: 'table', title: 'Our volume and revenue build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**Deliveries**', `**${n0(A26.units)}**`, ...bld.map(r => `**${n0(r.units)}**`)] },
      ['  growth', '−52%', ...bld.map((r, i) => g(r.units, i ? bld[i - 1].units : A26.units))],
      ['  a month', n0(A26.units / 12), ...bld.map(r => n0(r.units / 12))],
      ['Vehicle revenue per unit, incl. PLI (₹)', n0((A26.revenue - 130 - 8) * 1e7 / A26.units), ...bld.map(r => n0(r.vrpu))],
      ['Vehicle revenue (₹ crore)', n0(A26.revenue - 130 - 8), ...bld.map(r => n0(r.veh))],
      ['Service and parts (₹ crore)', '~130', ...bld.map(r => n0(r.service))],
      ['Cells and storage to outsiders (₹ crore)', '~8', ...bld.map(r => n0(r.storage))],
      { hl: true, cells: ['**Revenue (₹ crore)**', `**${n0(A26.revenue)}**`, ...bld.map(r => `**${n0(r.rev)}**`)] },
      ['Revenue per delivery, blended (₹)', n0(AK[2].revenuePerUnit), ...bld.map(r => n0(r.rpu))],
    ], source: 'Company; GAM estimates (assumptions.json "build"). FY26 split: service ~₹130 cr (Q1FY27 letter), cell revenue ₹20 cr less ₹12 cr sold to the vehicle business (AR note 39). Model and build agree on volume and revenue.' } },
    { callout: `**Our view:** FY27E ${n0(F.volume[0])} (+${n1(AS.volume.growth[0])}%) assumes ~13-14k a month in Q2 (Vahan: 13,113 in July, 13,849 in August) and ~16k a month in H2 as dealers add reach. FY28E-FY29E assume Ola holds ~8% of a market that grows 25% and 20%. That reaches the bottom of management's 20,000-25,000-a-month breakeven band only in FY29E. Every 1pp of share is ~25-30k vehicles a year at FY28E market size.` },
  ],
};

const economics = {
  id: 'economics', nav: 'Unit economics & breakeven', kicker: 'Unit economics', title: 'Unit economics: a 30% gross margin, but fixed costs built for three times the volume',
  blocks: [
    { p: `Ola's gross margin (revenue less materials) rose from ${AK[1].gmPct}% in FY25 to ${AK[2].gmPct}% in FY26 and was ${Q.gmPct}% in Q1FY27, the highest among e-scooter makers on the company's own comparison. Four reasons: the Gen-3 platform (Jan-2025) cut material cost; motors, electronics and packs are made in-house; warranty costs collapsed (₹500+ cr in FY25, ₹59 cr in FY26); and PLI-Auto incentives (₹390 cr in FY25, ₹96 cr in FY26, booked as revenue). Q4FY26's 38.5% included PLI (33.5% without). In Q1FY27 commodities rose ~11% and the mix shifted to cheaper models, so revenue per delivery fell to ₹1.16 lakh. Management targets 30-32%.` },
    { pair: [
      { type: 'line', title: 'Gross margin: 14% → 38% → 30%', unit: 'Consolidated gross margin (%)', x: GQ.map(q => q.q), series: [{ name: 'Gross margin', values: GQ.map(q => q.gmPct), fmt: 'pct' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Adjusted operating EBITDA: still −₹195 cr a quarter', unit: '₹ crore (before other income, after lease rent)', x: GQ.map(q => q.q), series: [{ name: 'Adj. operating EBITDA', values: GQ.map(q => q.adjOpEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: `Below gross margin, 85-90% of costs are fixed (company). Opex including lease rent fell from ~₹844 cr a quarter (Q4FY25) to ₹428 cr (Q4FY26) and ₹333 cr in Q1FY27, but Q1 included a one-time ~₹55 cr reversal of the cell business's ACC-PLI penalty provision, so the underlying figure was ~₹380 cr. **The breakeven arithmetic:** at the ₹300-325 cr quarterly opex target (₹100-108 cr a month, incl. lease rent) and Q1FY27's gross profit of ~₹35,500 per vehicle (₹139 cr ÷ 39,192), Ola needs ~28,000-30,000 deliveries a month to break even on adjusted operating EBITDA. Management's figure is 20,000-25,000 a month "subject to pricing, mix and commodity conditions", which needs more gross profit per vehicle (premium and motorcycle mix, service, own cells) than Q1 delivered. Q1FY27 ran at ~13,000 a month. On top of EBITDA sit depreciation (~₹510 cr a year) and interest (~₹290 cr), so net breakeven is much further out.` },
    { exhibit: { type: 'table', title: 'From gross margin to EBITDA (% of revenue, Screener basis)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Material cost', '{{A.materialPct.4|pct0}}', '{{A.materialPct.5|pct0}}', '{{A.materialPct.6|pct0}}', '70%', '–', '–', '–'],
      ['Employee cost', '{{A.employeePct.4|pct0}}', '{{A.employeePct.5|pct0}}', '{{A.employeePct.6|pct0}}', '11%', '–', '–', '–'],
      { hl: true, cells: ['**EBITDA margin**', '{{A.ebitdaMargin.4|pct}}', '{{A.ebitdaMargin.5|pct}}', '{{A.ebitdaMargin.6|pct}}', '−36.3%', '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**'] },
    ], source: 'Screener.in cost schedules; GAM estimates. Forecast costs are not split by line.' } },
    { callout: '**Our view:** the gross margin is real and the cost cuts are real, but the business is sub-scale. We model gross margin at ~30-32% and opex excluding lease rent of ~₹1,215 / 1,240 / 1,300 cr in FY27-29E, so EBITDA stays negative to FY29E ({{F.ebitdaMargin.2|pct}}). The cheapest route to profit is volume, which is exactly what Ola has struggled to win back.' },
  ],
};

const cell = {
  id: 'cell', nav: 'The cell business', kicker: 'Cells & storage', title: 'The cell business: a strategic option with start-up losses, not yet a profit stream',
  blocks: [
    { p: `Ola Cell Technologies is the only Indian two-wheeler-linked cell maker at scale: 6 GWh of 4680 cylindrical capacity (Krishnagiri), a 46100 LFP cell certified in 2026 and a 20 GWh PLI-ACC allocation. In FY26 the segment had ₹${SEG.cellRevenue} cr of revenue, an EBITDA loss of ₹${-SEG.cellEbitda} cr, a segment loss of ₹${-SEG.cellResult} cr after depreciation and interest, ₹${n0(SEG.cellAssets)} cr of assets and ₹${n0(SEG.cellLiab)} cr of liabilities (mostly debt guaranteed by the parent). Cell FCF was −₹647 cr in FY26 and −₹143 cr in Q1FY27. The IPO money earmarked for the plant (₹1,228 cr) was redirected; the next stage (6 → 20 GWh, prismatic) is to be funded by outside equity in the subsidiary, which was being marketed (up to ₹2,000 cr, Mar-2026) but not done by 30-Sep-2026.` },
    { bullets: [
      '**Why it could matter.** Own cells could cut battery cost (LFP for ~80% of vehicles, management), secure supply and qualify for local-content rules; storage (Shakti for homes and shops, Mahashakti for utilities and data centres) is a large market (>400 GWh needed by 2032, CEA). The Axis Energy MoU (up to 20 GWh by 2032) and defence/drone MoUs show interest.',
      '**Why we are cautious.** Yields were high-70s to ~80% before the Q1FY27 pause (HSBC: ~70%, rising to ~90% in 6-9 months); 6 GWh was promised for Mar-2026 and slipped to Sep-2026; the ACC-PLI first milestone was missed (penalty demanded Nov-2025; timelines extended in Aug-2026); MoUs are non-binding; Shakti Gen-1 was paused because its margin was below target.',
      `**In our numbers.** Storage sales to outsiders of ₹${AS.build.storage.join(' / ')} cr in FY27-29E at ~20% gross margin; the cell plant's fixed costs stay in consolidated opex. We put no separate value on the 20 GWh expansion: it needs outside equity and would dilute Ola's share of the cell business.`,
    ] },
    { callout: '**How the start-up losses are valued (PLAYBOOK §7c).** We value Ola on consolidated EV/Sales, so the cell plant\'s losses to breakeven sit inside our EBITDA forecasts, the net debt they create to Sep-2028 is deducted from the target, and the multiple (Ola\'s own history) already reflects the market\'s view of them; we do not add a perpetuity value for the cell business. Emkay, the only broker that discloses a method, values the vehicle business alone at 3.5x EV/Sales and gives the cell business nothing.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a cost and technology edge with no customers to spread it over; no moat',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls, Vahan, broker notes to Sep-2026)' },
    { callout: '**Honest verdict:** Ola has no moat. It has built more manufacturing and technology than any Indian EV start-up (vehicles, motors, packs, cells), and its gross margin proves the product cost is competitive. But a moat shows up in market share and returns, and Ola\'s share has fallen from 29% to ~8% in a booming market while it lost ₹1,833 cr in FY26. Brand and service, not technology, decide this market today.' },
  ],
};

module.exports = { volumes, economics, cell, moat };
