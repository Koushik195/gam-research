// GAIL report, part 3: one chapter per important segment (transmission, marketing, petrochemicals and LPG/LHC) and the
// competitive-advantage scorecard. Forecast figures come from the model (F.seg) and the transmission build in the ctx.
const X = require('./GAIL.ctx');
const { F, SA, SG, n0, n1, ngtBuild, A26 } = X;
const QQ = [...SG.quarterly].reverse(), QL = QQ.map(q => q.q), FYS = SA.map(a => a.fy), YRS = [...FYS, ...F.years];
const seg = k => F.seg[k], fe = k => seg(k).adjEbitda.map(Math.round), fr = k => seg(k).revenue.map(Math.round);
const hist = f => SA.map(a => Math.round(a[f]));

const transmission = {
  id: 'transmission', nav: 'Gas transmission', kicker: 'Segment 1', title: 'Gas transmission: a regulated annuity whose growth comes from the tariff, not from volume',
  blocks: [
    { p: `GAIL owns ~65% of India's gas pipeline capacity. PNGRB sets one "unified" tariff for its integrated network (zonal by distance) to give a regulated return on capital. The interim revision from 1-Jan-2026 lifted it 12.1% to ₹65.69/mmBtu; GAIL had asked for ~₹78 and filed a review for +₹15 more, citing operating costs, capex, transmission losses and revenue sharing that the order left out. Volume is the weak spot: 127 mmscmd in FY25, 122 in FY26, 122.36 in Q1FY27, guided ~123 for FY27, against pipelines built for far more. Segment EBITDA was ₹7,604 cr in FY26 (margin 68%) and ₹2,142 cr in Q1FY27 (70%).` },
    { pair: [
      { type: 'column', title: 'Quarterly volume has been 119-132 mmscmd for two years', unit: 'Gas transmission volume (mmscmd)', x: QL, series: [{ name: 'Volume', values: QQ.map(q => q.ngtVol), fmt: 'n1' }], labels: 'all', min: 100, source: 'Motilal Oswal Q1FY27 note (2-Aug-2026), company' },
      { type: 'column', title: 'Tariff per unit up ~10% with the Jan-2026 interim order', unit: 'Average tariff (₹ per thousand scm)', x: QL, series: [{ name: 'Tariff', values: QQ.map(q => q.ngtTariff), fmt: 'num' }], labels: 'all', min: 2000, source: 'Motilal Oswal Q1FY27 note (2-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Our transmission build', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Volume (mmscmd)', '127.3', '122.2', ...ngtBuild.map(r => n1(r.vol))],
      ['Revenue per scm (₹)', (SA.find(a => a.fy === 'FY25').ngtRev * 10 / (127.3 * 365)).toFixed(2), (A26.ngtRev * 10 / (122.18 * 365)).toFixed(2), ...ngtBuild.map(r => r.tariff.toFixed(2))],
      ['Revenue (₹ cr)', n0(SA.find(a => a.fy === 'FY25').ngtRev), n0(A26.ngtRev), ...fr('ngt').map(n0)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(SA.find(a => a.fy === 'FY25').ngtEbitda)}**`, `**${n0(A26.ngtEbitda)}**`, ...fe('ngt').map(v => `**${n0(v)}**`)] },
      ['EBITDA margin', `${Math.round(SA.find(a => a.fy === 'FY25').ngtEbitda / SA.find(a => a.fy === 'FY25').ngtRev * 100)}%`, `${Math.round(A26.ngtEbitda / A26.ngtRev * 100)}%`, ...F.years.map((_, i) => `${n1(fe('ngt')[i] / fr('ngt')[i] * 100)}%`)],
    ], source: 'AR FY25-26 segment notes; GAM estimates (volumes: FY27 guidance, then MNJPL/KKMBPL ramp-up; tariff flat at the interim level)' } },
    { callout: '**What we assume and what we leave out:** 123 / 127 / 131 mmscmd and a flat tariff. We do not include the +₹15/mmBtu review (up to ~₹2,500 cr a year if granted in full, pro rata to the ~₹1,200 cr GAIL put on the +₹7.08 interim rise; our bull case assumes part of it) or the next regular revision. A higher cost of system-use gas (PNGRB now wants it bought on 3-year contracts) is the main risk to the 68-69% margin.' },
  ],
};

const marketing = {
  id: 'marketing', nav: 'Gas marketing', kicker: 'Segment 2', title: 'Gas marketing: a ₹4,500 cr business in a normal year that made ₹3,481 cr in one quarter',
  blocks: [
    { p: 'GAIL buys ~16.5 mmtpa of long-term LNG plus domestic gas and resells it. Its margin is the gap between how a cargo is priced and how it is sold: (1) ~5.8 mmtpa (21 mmscmd) of US LNG is priced on Henry Hub, of which about half is sold back-to-back, ~20% goes to Pata and 25-30% is sold on Brent-linked prices (a "cross-index" margin when US gas is cheap); (2) a 2.4 mmtpa contract is priced on 9-month average Brent with a 2-month lag, while sales use 3-month Brent, so a crude spike earns a timing gain and a crude fall gives it back. In Q1FY27 Brent jumped to ~US$97 and both worked at once: segment EBIT ₹3,481 cr against ₹4,500 cr guided for the whole year. Management kept the guidance and said the gain "will get cured within the year".' },
    { pair: [
      { type: 'column', title: 'Marketing EBIT per quarter: −₹151 cr to +₹3,481 cr', unit: 'Gas marketing segment EBIT (₹ crore)', x: QL, series: [{ name: 'EBIT', values: QQ.map(q => Math.round(q.mktEbit)), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal Q1FY27 note (2-Aug-2026)' },
      { type: 'column', title: 'Annual marketing EBITDA: −₹599 cr to ₹6,756 cr; ours ₹5,200-6,000 cr', unit: 'Gas marketing EBITDA (₹ crore)', x: YRS, series: [{ name: 'EBITDA', values: [...hist('mktEbitda'), ...fe('mkt')], fmt: 'num' }], labels: 'all', source: 'AR segment notes (FY25 excl. the ₹2,440 cr settlement); GAM estimates' },
    ] },
    { callout: `**Our view:** FY27E ₹${n0(fe('mkt')[0])} cr of EBITDA = Q1's ₹3,766 cr plus ~₹745 cr a quarter, because Brent is falling (the JCC lag reverses) and Pata now absorbs Henry Hub gas that was sold at a profit in Q1. FY28-29E ₹${n0(fe('mkt')[1])} / ${n0(fe('mkt')[2])} cr: the ~₹4,500 cr EBIT management has guided for three years, plus ~₹1,000 cr of ship-charter depreciation that sits in this segment. Emkay expects ₹6,500 cr; we see no reason to pay for that until the new contracts (Vitol, ADNOC) show their margins.` },
  ],
};

const other = {
  id: 'petchem', nav: 'Petrochemicals & LPG', kicker: 'Segments 3-6', title: 'Petrochemicals lose money at today\'s gas prices; LPG and liquid hydrocarbons ride the oil price',
  blocks: [
    { p: `**Petrochemicals.** Pata makes polyethylene from gas. At a landed gas cost of US$13-14/mmBtu it needs a polymer price of ~₹1,30,000/t to break even (management); in FY26 it lost ₹1,008 cr of EBITDA. It was shut until mid-May 2026 when gas was diverted to priority users; it now runs at 100% with gas at US$10.54. Prices spiked to ~₹1,46,000/t in Q1 and are falling. GAIL is adding a 500 KTA propane-to-polypropylene plant at Usar (PDH-PP, ₹11,256 cr, now likely Dec-2027) and the PTA plant at its Mangalore subsidiary. We forecast EBITDA of ₹${n0(fe('pc')[0])} / ${n0(fe('pc')[1])} / ${n0(fe('pc')[2])} cr.` },
    { p: `**LPG and liquid hydrocarbons.** Four plants strip LPG, propane and pentane from rich gas. Profit is LPG price (Saudi contract price) minus gas cost (APM gas ~US$7, new-well gas US$12-13). Q1FY27 EBITDA was ₹802 cr at ₹90,796/t (₹54,600 in Q4FY26) on 232 kt, +20% after a bigger gas allocation. We assume ₹${n0(fe('lhc')[0])} cr in FY27E and ₹${n0(fe('lhc')[1])}-${n0(fe('lhc')[2])} cr at ~US$70 crude. **LPG transmission** (₹${n0(A26.lpgtEbitda)} cr) and **other** (own city gas, ₹${n0(A26.othEbitda)} cr) are small and steady.` },
    { pair: [
      { type: 'column', title: 'Petrochemicals EBITDA: from +₹1,730 cr to −₹1,008 cr', unit: 'Petrochemicals EBITDA (₹ crore)', x: YRS, series: [{ name: 'EBITDA', values: [...hist('pcEbitda'), ...fe('pc')], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'column', title: 'LPG & LHC EBITDA follows the LPG price', unit: 'LPG & liquid hydrocarbons EBITDA (₹ crore)', x: YRS, series: [{ name: 'EBITDA', values: [...hist('lhcEbitda'), ...fe('lhc')], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in pipes, none in chemicals',
  blocks: [
    { verdicts: [
      ['Pipeline network', 'Strong', '~65% of India\'s gas pipeline capacity; a second network rarely makes sense; 25% open access is regulated', 'Natural monopoly, but the return is set by PNGRB, not by GAIL'],
      ['LNG portfolio', 'Moderate', '16.5 mmtpa long-term, the largest in India; shipping fleet; Dabhol terminal', 'Scale gives optionality; pricing is set by global indices'],
      ['Customer base', 'Moderate', 'Fertiliser and power plants, CGD and industry; ~48% of India\'s gas sales', 'Losing share to CGDs sourcing directly (management acknowledged the gap)'],
      ['Petrochemicals', 'Weak', 'Gas-based cracker competing with ethane and naphtha crackers and Chinese capacity', 'No cost advantage at US$10-14 gas'],
      ['LPG extraction', 'Weak-moderate', 'Depends on the government\'s gas allocation (raised in Q1FY27)', 'Policy-given, policy-taken'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'GAM Research; GAIL ARs and calls' },
    { callout: '**Honest verdict:** GAIL has a moat in transmission and scale in gas trading. It has none in petrochemicals or LPG. Because the regulator caps the pipeline return, the moat protects GAIL\'s earnings more than it raises them.' },
  ],
};

module.exports = { transmission, marketing, other, moat };
