// Elgi Equipments report, part 3: India; international (Americas, Europe, Australia, others); automotive equipment; moat.
// Two reported segments (compressors, automotive), results at PBT level; regional revenue from AR note 41(h); forecasts from
// assumptions.json businessLines (checked in ctx).
const X = require('./ELGIEQUIP.ctx');
const { C, D, BL, n0, n1, SA, SQ, FY26, Q1 } = X;
const H = SA, YR = [...H.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'];
const line = k => [...H.map(a => a[k]), ...['FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const G = FY26.geo, R = Q1.regions, SRC = 'AR FY22-FY26 (revenue from external customers by region); GAM estimates FY27-29E';
const cagr = (k, a, z) => n1((Math.pow(SA.find(x => x.fy === z)[k] / SA.find(x => x.fy === a)[k], 1 / 4) - 1) * 100);

const india = {
  id: 'india', nav: 'India', kicker: 'Region 1', title: 'India: the number two with a fast-growing installed base, and the source of the group\'s profit',
  blocks: [
    { p: `India (₹${n0(G.india)} cr, 53% of FY26 revenue) grew ${cagr('india', 'FY22', 'FY26')}% a year FY22-26 and 28% in Q1FY27 (standalone ₹${n0(R.india)} cr), "primarily volume driven" across industrial, portable, aftermarket and vacuum, helped by Demand=Match: a control technology launched in Sep-2025 that management says has brought in "customers who have never been our customers" (Q1FY27 call). Parts are ~28-30% of India revenue. Demand is broad: general engineering is the largest end-market for industrial screw compressors at ~30%; oil-free machines go to pharma and power plants; portables to construction, quarries and water-well rigs (Feb-2026 meet). Enquiries are strong, but order conversion has been slower since the West Asia conflict (Q4FY26 call).` },
    { p: `**New ranges.** A low-cost "Tier-4" range for the bottom of the market, where Chinese machines sell on price, was validated, won its first orders and launched in Sep-2026 through a separate distributor network; management expects only a marginal contribution in FY27 (Q1FY27 call). In-house motors (>95% made in-house) and airends keep costs down.` },
    { pair: [
      { type: 'column', title: `India: ${g3('india')} on our numbers`, unit: 'India revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'India', values: line('india'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Compressor segment margin (PBT): 13-15%', unit: 'Segment PBT ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Air compressors', values: SQ.map(q => q.compMargin), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'PL result notes (company quarterly segment data); Q2FY26 includes the US property gain' },
    ] },
    { callout: `**Our view:** India is a good business: share gains, a growing aftermarket and a new product cycle. We model ${g3('india')}, slowing from Q1's 28% because FY26's later quarters were strong (management's own warning).` },
  ],
};

const international = {
  id: 'international', nav: 'International', kicker: 'Regions 2-5', title: 'Overseas: half the revenue, much less of the profit',
  blocks: [
    { p: `**Americas (₹${n0(G.americas)} cr, 24%).** Four businesses: Elgi Industrial (sells through independent distributors; sales force doubled, distributors converted from rivals), owned distribution and service (Pattons, Michigan Air: equipment sales below target, service on target), Pattons Medical (growing) and portables sourced from Rotair. FY24 was lost to an ERP implementation; FY26 revenue rose 25% (in rupees) and Q1FY27 North America grew 37% (₹${n0(R.na)} cr). US tariffs on machines from India and Italy ran from 10% to 50% during FY26 and are ~25% now; the CFO says North America is profitable before tariffs (Feb-2026 meet).` },
    { p: `**Europe (₹${n0(G.europe)} cr, 10%).** Rotair (portables, Italy) and sales units in Spain, the UK, France and Italy. Core markets have "very low rates of growth", Rotair's exports to the US were hit by tariffs, and Europe lost money in FY26 despite restructuring (breakeven in Q4FY26). Management expects "marginal profitability" in FY27, plans to enter Germany organically and will not invest more capital there. Q1FY27 revenue +21% (₹${n0(R.europe)} cr), helped by the euro.` },
    { p: `**Australia (₹${n0(G.australia)} cr, 4%)** is "structurally the most profitable market" but its service business is being reset; Q1FY27 +17% (₹${n0(R.australia)} cr). **Others (₹${n0(G.others)} cr, 9%)**: the Middle East grows; South-East Asia is "a challenge" for an Indian brand and part of the restructuring (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: `Americas: ${g3('americas')} on our numbers`, unit: 'Americas revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Americas', values: line('americas'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: `Europe: ${g3('europe')}; Australia ${g3('australia')}`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Europe', values: line('europe'), fmt: 'num' }, { name: 'Australia', values: line('australia'), fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { callout: '**So what:** the FY31 target (18% EBITDA margin) is mostly an overseas story, and it has been promised before: the FY21-26 plan targeted a 16% margin and closed at ~15%. We give credit for growth abroad but only a slow margin catch-up.' },
  ],
};

const automotive = {
  id: 'automotive', nav: 'Automotive equipment', kicker: 'Segment 2', title: 'Automotive equipment: 9% of revenue, steady growth, thin and lumpy margins',
  blocks: [
    { p: `ATS Elgi makes vehicle lifts, wheel aligners and balancers, tyre changers and lubrication equipment for garages and dealer workshops, the founding business. Revenue was ₹${n0(FY26.autoRev)} cr in FY26 (+${n1((FY26.autoRev / FY26.autoRevFY25 - 1) * 100)}%) and ₹${n0(Q1.autoRev)} cr in Q1FY27 (+${n1((Q1.autoRev / Q1.autoRevPrior - 1) * 100)}%). The segment PBT margin was ${n1(FY26.autoPbt / FY26.autoRev * 100)}% in FY26 but swings by quarter from ~5% (Q1s) to ~15% (Q4FY26), as installations bunch at year-end.` },
    { exhibit: { type: 'column', title: 'Automotive equipment: revenue and segment PBT by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.autoRev), fmt: 'num' }, { name: 'Segment PBT', values: SQ.map(q => q.autoPbt), fmt: 'num' }], labels: 'none', source: 'PL result notes (company quarterly segment data)' } },
    { callout: '**Our view:** a small, steady adjunct that grows with India\'s vehicle parc; it does not move the valuation. We do not model it separately.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real product strength; a modest aftermarket; no scale advantage',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Call transcripts Feb-Aug 2026; AR FY26; GAM Research' } },
    { callout: '**Verdict: a narrow moat in India, none yet abroad.** In India Elgi has share, a dealer network and a growing parts business that earn a ~15%+ margin. Abroad it is a challenger buying its way into distributor networks against far larger rivals, with margins near breakeven in Europe. Its product edge (efficiency, Demand=Match, reliability) is real but has to be proven one distributor at a time.' },
  ],
};

module.exports = { india, international, automotive, moat };
