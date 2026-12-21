// Container Corporation of India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CONCOR.ctx');
const { C, D, F, A, n0, n1, sa, sq, FY26, LLF, BS, b } = X;
const MS = C.marketShareFY26, GM = C.guidanceMay26, FL = C.fleet;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const a26 = sa('FY26'), a22 = sa('FY22');
const teu26 = (C.volumes.FY26.exim + C.volumes.FY26.dom) / 1e5;

const business = {
  id: 'business', nav: 'What CONCOR does', kicker: 'The business', title: `India's largest rail container operator: ${n1(teu26)} lakh TEUs in FY26, two-thirds of revenue from port (EXIM) boxes`,
  blocks: [
    { p: `Container Corporation of India (CONCOR) is a Navratna public-sector company under the Ministry of Railways, which owns 54.8%. It runs container trains between the gateway ports (JNPT/Nhava Sheva, Mundra, Pipavav, Chennai, Visakhapatnam, Kolkata) and inland container depots, and between domestic industrial clusters. It owns ~${FL.rakes} rakes (~${n0(FL.wagons)} wagons) and ${n0(FL.containers)} containers, runs ${FL.locations} terminals and other operating locations, ${FL.warehousingMnSqFt} mn sq ft of warehousing and ${FL.lngTrucks} LNG trucks for first and last mile (AR FY26). Railways provides the locomotives, crews and track and charges haulage (₹${n0(C.related.railFreightFY26)} cr in FY26, more than half of revenue), and licenses most of the terminal land (licence fee ₹${n0(LLF.FY26)} cr).` },
    { p: `**Two segments.** EXIM (export-import boxes to and from ports) earned ₹${n0(a26.eximRevenue)} cr of revenue and ₹${n0(a26.eximEbit)} cr of segment profit (after depreciation and the land fee; ${n1(a26.eximEbitPct)}% margin) in FY26 on ${n0(C.volumes.FY26.exim / 1000)}k TEUs handled. Domestic (boxes between inland points: cement, fly ash, steel, FMCG, agricultural goods) earned ₹${n0(a26.domRevenue)} cr at a ${n1(a26.domEbitPct)}% margin on ${n0(C.volumes.FY26.dom / 1000)}k TEUs. Revenue per TEU handled was ₹${n0(a26.eximRealisation)} in EXIM and ₹${n0(a26.domRealisation)} in domestic (our arithmetic). Rail freight income is ~74% of gross operating revenue (₹6,880 of ₹9,275 cr before rebates); handling, storage, road and other operating income the rest (AR FY26 note 42.2).` },
    { pair: [
      { type: 'column', title: 'EXIM is two-thirds of revenue and nine-tenths of segment profit', unit: '₹ crore (FY26, consolidated)', x: ['Revenue', 'Segment profit'], series: [{ name: 'EXIM', values: [Math.round(a26.eximRevenue), Math.round(a26.eximEbit)], fmt: 'num' }, { name: 'Domestic', values: [Math.round(a26.domRevenue), Math.round(a26.domEbit)], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated segment note 42.2' },
      { type: 'column', title: 'Market share of rail containers: slipping a point a year', unit: '% of rail container volume', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'EXIM', values: [MS.eximFY25, MS.exim, 54.0], fmt: 'pct' }, { name: 'Domestic', values: [MS.domFY25, MS.dom, 58.7], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 call (26-May-2026); Q1FY27 call via MOSL (27-Jul-2026)' },
    ] },
    { callout: '**In one line:** CONCOR sells rail capacity it rents from its own parent, through terminals on land it licenses from that parent. Its edge is network density and a debt-free balance sheet; its costs (haulage and land) are largely set by Railways.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from monopoly to a market leader with ~55% share; the land fee and the stalled sale shaped the last six years',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Nov-2019', 'Cabinet approves the strategic sale of 30.8% with management control (Informist)', 'Stock re-rated on the sale and land policy; the sale never reached bids'],
      ['Apr-2020', 'Land licence fee changes from a per-box charge to 6% of land value, +7% a year (Railways order of 19-Mar-2020)', `Fee ₹${n0(LLF.FY22)}-${n0(LLF.FY26)} cr a year since FY22; some terminals handed back (₹77 cr of assets shown as recoverable); EBITDA margin ~26% → ~22%`],
      ['FY20-21', 'Exceptional write-offs and Covid', 'FY20 EPS ₹5.3 and FY21 ₹6.6 (bonus-adjusted) vs ₹16.1 in FY19'],
      ['Sep/Oct-2022', 'Cabinet approves the railway land policy; Master Circular of 4-Oct-2022 sets the fee basis', 'Fee still booked on the company\'s own assessment and "not final" (AR FY26)'],
      ['Jul-2024', 'Strategic sale reported shelved (finance ministry official, Informist 25-Jul-2024)', 'Removed the control-premium case; the stock has lagged the Nifty by ~50% since Jun-2024 (Jefferies)'],
      ['Jul-2025', '1:4 bonus issue (allotted 7-Jul-2025)', `Shares 60.93 → ${n1(X.SHARES)} cr; all per-share history restated`],
      ['20-Jun-2026', 'Western DFC connected to JNPT: double-stack trains NCR-JNPT', 'The main volume catalyst; Q1FY27 had ten days of it'],
      ['1-Aug-2026', 'Ajit Kumar Panda (ex Director Projects & Services, ex RVNL) becomes CMD after Sanjay Swarup', 'Management change at the start of the DFC ramp-up'],
    ], source: 'AR FY22, AR FY24, AR FY26; Informist (25-Jul-2024); Business Today (22-Jun-2026); MOSL (27-Jul-2026)' } },
    { callout: '**What the history says:** the two biggest moves in CONCOR\'s value since 2019 came from the government, not from trade volumes: the strategic-sale promise and the land-fee change. Both are still open: the fee is not final and a smaller stake sale (2-3%) was reported as planned in Jul-2026 (Indian Infrastructure, no named source).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: rail moves only ~15% of JNPT\'s boxes; the DFC is the first real chance to change that',
  blocks: [
    { p: rs(`${D.industry.summary} ${D.industry.railShare} ${D.industry.dfc}`) },
    { exhibit: { type: 'table', title: 'Rail share and CONCOR\'s position at the main ports (FY26)', head: ['Port', 'Rail coefficient (share of the port\'s boxes moving by rail)', 'CONCOR share of rail boxes', 'Comment'], wide: [3], rows: [
      ['JNPT (Nhava Sheva)', `${MS.jnptRailCoeff}%`, `${MS.jnptShare}% (62.6% in Jun-2026)`, 'On the Western DFC since 20-Jun-2026; management targets ~30% rail share in three years, JM Financial 22-24%'],
      ['Mundra', `${MS.mundraRailCoeff}%`, `${MS.mundraShare}% (34% in Jun-2026)`, 'Share lost to private operators\' price competition (company; JM Financial)'],
      ['Pipavav', `${MS.pipavavRailCoeff}%`, '48.2% (Jun-2026)', 'Rail-heavy port; small volumes'],
    ], source: 'Q4FY26 call (26-May-2026); MOSL 27-Jul-2026 (Jun-2026 shares); JM Financial 12-Nov-2025' } },
    { callout: '**So what:** India\'s container trade grows with GDP and manufacturing, and rail should win share on long leads once double-stack trains run to JNPT. But road is cheaper door to door on short leads, private train operators (some owned by shipping lines and port operators) compete on price, and Railways sets haulage. Industry growth is a necessary condition for CONCOR, not a sufficient one.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach CONCOR?', title: 'Tailwind test: volumes yes (+8% a year), revenue barely (+4%), profit no (flat)',
  blocks: [
    { p: `FY22-26 handling volume grew ${n1((Math.pow((C.volumes.FY26.exim + C.volumes.FY26.dom) / (C.volumes.FY22.exim + C.volumes.FY22.dom), 1 / 4) - 1) * 100)}% a year (EXIM ${n1((Math.pow(C.volumes.FY26.exim / C.volumes.FY22.exim, 1 / 4) - 1) * 100)}%, domestic ${n1((Math.pow(C.volumes.FY26.dom / C.volumes.FY22.dom, 1 / 4) - 1) * 100)}%). Revenue grew ${n1((Math.pow(A.sales[b] / A.sales[b - 4], 1 / 4) - 1) * 100)}% a year and segment profit ${n1((Math.pow((a26.eximEbit + a26.domEbit) / (a22.eximEbit + a22.domEbit), 1 / 4) - 1) * 100)}%. The gap is revenue per TEU: EXIM ₹${n0(a22.eximRealisation)} → ₹${n0(a26.eximRealisation)} (FY22 → FY26), domestic ₹${n0(a22.domRealisation)} → ₹${n0(a26.domRealisation)}. Management explains it: "our double stacking has been increasing, which is leading to a lower realization. Our first mile and last mile is also increasing" (26-May-2026). Some of the fall is mix (shorter leads, more handling-only boxes), some is price.` },
    { pair: [
      { type: 'line', title: 'Revenue per TEU has fallen every year since FY22', unit: '₹ per TEU handled (our arithmetic)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EXIM', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).eximRealisation), fmt: 'num' }, { name: 'Domestic', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).domRealisation), fmt: 'num' }], labels: 'ends', source: 'Consolidated segment revenue ÷ standalone TEUs handled (AR FY22-26; Q3FY26 presentation; FY22 TEUs rounded)' },
      { type: 'column', title: "Volumes up ~37% since FY22 ('000 TEU)", unit: "'000 TEUs handled", x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EXIM', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).eximTeuK), fmt: 'num' }, { name: 'Domestic', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).domTeuK), fmt: 'num' }], labels: 'all', source: 'Q3FY26 presentation; AR FY26 (FY22 from the presentation chart, rounded)' },
    ] },
    { callout: '**Verdict:** the trade tailwind reaches CONCOR\'s terminals but not its income statement. Until revenue per TEU stops falling, extra boxes mostly replace lost yield. The DFC changes cost per box (double-stack, faster turns) more than price; management has said it will share part of the saving with customers.' },
  ],
};

module.exports = { business, history, industry, tailwind };
