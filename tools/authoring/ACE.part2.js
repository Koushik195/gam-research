// ACE report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ACE.ctx');
const { C, D, A, n0, n1, b, FY26, Q1 } = X;
const HSRC = C.src, R = FY26.segRev, R5 = FY26.segRevFY25, S = FY26.segResult, S5 = FY26.segResultFY25;
const gr = k => `${R[k] >= R5[k] ? '+' : ''}${n1((R[k] / R5[k] - 1) * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Cranes that lift and carry, plus forklifts, backhoes and tractors, made in one Haryana complex',
  blocks: [
    { p: `ACE's core product is the **pick-and-carry crane**: a wheeled hydraulic crane that lifts a load and drives with it across a site or factory floor. Two types matter. The older **hydra** design is cheap and used mostly in industrial areas and by rental operators; the **new-generation (NG)** design is safer and more stable and is used on infrastructure and construction sites. Hydras were ~60-65% of the market in FY25 and a little under 60% in FY26, when the CEV-V emission norms raised hydra prices more; management expects 60-40 this year and ~50-50 in one to three years (Q1FY27 call). Around this core ACE sells **tower cranes** (the fixed cranes on high-rise sites; ~680-690 in FY26), lorry loaders and heavier truck, crawler and rough-terrain cranes (moving to the KATO joint venture), **construction equipment** (backhoe loaders ~150-160 a quarter, rollers, motor graders, piling rigs), **material handling** (forklifts, telehandlers, access platforms) and **agri equipment** (tractors, harvesters). End-markets: manufacturing and logistics ~45%, infrastructure ~35%, real estate ~13%, agriculture ~7%.` },
    { exhibit: { type: 'table', title: 'Revenue and result by segment (₹ crore; segment result after depreciation and allocated common cost)', head: ['Segment', 'What it sells', 'FY26 revenue', 'Growth', 'FY26 result', 'Margin', 'FY25 margin'], wide: [1], rows: [
      ['Cranes, material handling & construction equipment (CMCE)', `Pick-and-carry, tower and other cranes; forklifts; backhoe loaders, rollers, graders; defence vehicles. ${n0(FY26.volumes.cmce.FY26)} units in FY26 (${n0(FY26.volumes.cmce.FY25)} in FY25)`, n0(R.cmce), gr('cmce'), n0(S.cmce), `${n1(S.cmce / R.cmce * 100)}%`, `${n1(S5.cmce / R5.cmce * 100)}%`],
      ['Agri equipment', `Tractors and harvesters (~${n0(FY26.volumes.agri)} units in FY26)`, n0(R.agri), gr('agri'), n1(S.agri), `${n1(S.agri / R.agri * 100)}%`, `${n1(S5.agri / R5.agri * 100)}%`],
      ['Others', 'An EPC project (first shown in FY26)', n0(R.others), '', n0(S.others), `${n1(S.others / R.others * 100)}%`, ''],
      ['Unallocated expenses', 'Corporate costs not charged to segments', '', '', `−${n0(FY26.unallocated)}`, '', ''],
      { hl: true, cells: ['**Consolidated**', '', `**${n0(A.sales[b])}**`, `${n1(A.salesGrowth[b])}%`, `**${n0(S.cmce + S.agri + S.others - FY26.unallocated)}** (EBIT before other income)`, '', ''] },
    ], source: 'AR FY26 consolidated note 40 (₹ lakh converted); Q4FY26 presentation (volumes)' } },
    { callout: `**So what:** ACE is a crane company with three smaller businesses attached. CMCE earned all the profit (₹${n0(S.cmce)} cr) at an ${n1(S.cmce / R.cmce * 100)}% segment margin; agri turned over ₹${n0(R.agri)} cr and earned ₹${n1(S.agri)} cr. Products are not split further, so we cannot show the crane margin alone; management's comments (rivals' crane margins 8-9%, its own 18-19%) suggest cranes carry the segment.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a Faridabad hydra maker to India\'s crane leader, through two cycles',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || 'Screener.in']), source: 'Company filings and news reports as cited' } },
    { p: `**Impact on the numbers.** (1) Shares rose from ~11.4 cr to 11.9 cr with the Sep-2021 QIP (56 lakh shares at ₹242); nothing since, apart from a small employee trust holding treasury shares. (2) Minorities are negligible (subsidiaries are 90-100% owned), so no patch is needed. (3) Exceptional items are small: ₹15 cr after tax in FY23 (Screener), ₹1-3 cr in FY25-26. (4) The overseas subsidiary SC Forma SA was liquidated (₹14.3 cr received in Sep-2025). (5) The KATO joint venture was incorporated in Mar-2026 and capitalised after year-end; it is not in the FY26 accounts.` },
    { callout: '**Why it matters for valuation:** EPS rose from ₹7-9 in FY21-22 to ₹28-35 in FY24-26, and the forward P/E from 10-16x to 28-39x. The house window (since Apr-2021) keeps both regimes. The GAM Research turnaround rule (start the window at the break) applies only to a break up from a loss or near-zero EPS; ACE earned a 15%+ ROE throughout, so it does not apply. The post-break windows are shown as flagged sensitivities.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Cranes and construction equipment: a capex-cycle business with an Indian twist',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: `${D.industry.competition} ${D.industry.risks}` },
    { callout: '**Our read:** the pick-and-carry crane is a local format with a dominant local maker, which is why ACE earns more than a typical equipment company. But demand is cyclical and credit-financed, and FY26 showed that a regulatory change (emission norms) can swing a year by 20% in volume. The heavier, faster-growing end of the crane market is where Chinese competition sits.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach ACE?', title: 'Infrastructure, defence and warehousing reach ACE; the margin does not move with them',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches ACE', 'Verdict'], wide: [1], rows: [
      ['Government infrastructure capex (₹12.2 lakh crore FY27 BE)', 'Infrastructure ~35% of revenue; CMCE volumes rose 15% from 11,643 (FY24) to 13,360 (FY25); revenue tripled FY21-25', '**Yes**'],
      ['Industrial capex, warehousing, data centres', 'Manufacturing and logistics ~45% of revenue; data centres ~1.5-2% (Q1FY27 call)', '**Yes**'],
      ['Real estate (high-rise)', `~60% share of tower cranes; ~680-690 sold in FY26, order books "full" (Q4FY26 call)`, '**Yes**'],
      ['Defence indigenisation', 'Defence ~3% of FY26 revenue → 5-6% in FY27; order book ~₹575 cr; QRSAM orders; plant 9 (~₹500 cr capacity)', '**Yes, small**'],
      ['Emission-norm upgrades (CEV-V)', `Raised prices but cut FY26 volumes 19% after FY25 pre-buying; hydra buyers returning in 2026`, '**Mixed**'],
      ['Conversion into margin', `Q1FY27 revenue +${n1((Q1.revenue / Q1.revenuePrior - 1) * 100)}% but EBITDA margin 15.0% (14.3% a year earlier) and gross margin −140 bp; management will not push margins higher`, '**No further**'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
