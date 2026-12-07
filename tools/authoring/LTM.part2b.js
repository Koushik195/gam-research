// LTM report, part 2b: segments and markets, deals and clients, people and delivery (the operating chapters).
const X = require('./LTM.ctx2');
const { C, n0, n1, rup, SA, SQ, QL, A26, A25, Q1, FY26, SEGS, OLDV, SN, ON, UB, usd, usdGrowth } = X;
const last = SQ.at(-1), sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const segM = k => last.segResultCr[k] / last.segRevCr[k] * 100, oldM = k => A26.segResult[k] / A26.segRev[k] * 100;
const DRV = { fs: 'Banks, insurers, capital markets; top-client productivity pass-through now done; recovery is the swing factor', cons: 'Retail, CPG, travel and transport; vendor-consolidation wins drove +18% YoY', tech: 'Hi-tech, software, media and communications (likely includes the ≥10% client group, which sat in the old TMC vertical)', prod: 'Manufacturing, energy, utilities, public sector; CBDT ramp delayed, Middle East disruption' };

const verticals = {
  id: 'verticals', nav: 'Segments & markets', kicker: 'Segments', title: 'Segments: Consumer and Technology carry growth; Financial Services, a third of revenue, is shrinking',
  blocks: [
    { p: `In FY26 (old structure) Manufacturing & Resources (+${A26.mrUsdG}% in USD) and Consumer Business (+${A26.cbUsdG}%) led, Healthcare grew ${A26.hlsUsdG}%, BFSI only ${A26.bfsiUsdG}% and Technology, Media & Communications fell ${Math.abs(A26.tmcUsdG)}%. On the new structure, Q1FY27 showed the same split: Consumer ${sg(last.consCcYoY)} and Technology & Services ${sg(last.techCcYoY)} YoY in constant currency, Production ${sg(last.prodCcYoY)}, Financial Services ${sg(last.fsCcYoY)}. Financial Services did grow ${sg(last.fsCcQoQ)} QoQ, the first sign that the cuts at its largest clients are over. Margins differ widely: Technology & Services earned a ${n1(segM('tech'))}% segment result in Q1FY27, Financial Services ${n1(segM('fs'))}%.` },
    { exhibit: { type: 'table', title: 'Segments: what they are, how they grew, what we model', head: ['Segment', 'FY26 share', 'Q1FY27 CC YoY', 'Q1FY27 CC QoQ', 'Q1FY27 segment margin', 'GAM USD growth FY27E / FY28E', 'GAM FY28E revenue (US$ m)', 'What drives it'], wide: [7], rows: SEGS.map(k => [SN[k], `${n1(A26[k])}%`, sg(last[k + 'CcYoY']), sg(last[k + 'CcQoQ']), `${n1(segM(k))}%`, `${sg(UB.growthPct[k][0])} / ${sg(UB.growthPct[k][1])}`, n0(usd[1][k]), DRV[k]]), source: 'Q1FY27 fact sheet (restated segments, segment results before unallocated costs); GAM Research (assumptions.json usdBuild)' } },
    { exhibit: { type: 'table', title: 'Old verticals, FY24-26 (share of revenue; FY26 USD growth and segment margin)', head: ['Vertical', 'FY24', 'FY25', 'FY26', 'FY26 USD growth', 'FY26 segment margin', 'FY25 segment margin'], rows: OLDV.map(k => [ON[k], `${X.A24[k]}%`, `${A25[k]}%`, `${A26[k]}%`, sg(A26[k + 'UsdG']), `${n1(oldM(k))}%`, `${n1(A25.segResult[k] / A25.segRev[k] * 100)}%`]), source: 'Q4FY25 and Q4FY26 fact sheets; AR FY26 segment note' } },
    { pair: [
      { type: 'line', title: 'Mix shift: Financial Services down from 37% to 34% in a year', unit: 'Share of revenue (%)', x: SQ.filter(q => q.fs).map(q => q.q), series: SEGS.map(k => ({ name: SN[k], values: SQ.filter(q => q.fs).map(q => q[k]), fmt: 'pct' })), labels: 'last', source: 'Q1FY27 fact sheet (restated)' },
      { type: 'line', title: 'Europe ~15% and Rest of World 11-12% of revenue (North America ~73-74%)', unit: 'Share of revenue (%)', x: SQ.filter(q => q.eu).map(q => q.q), series: [{ name: 'Europe', values: SQ.filter(q => q.eu).map(q => q.eu), fmt: 'pct' }, { name: 'Rest of World', values: SQ.filter(q => q.eu).map(q => q.row), fmt: 'pct' }], labels: 'last', source: 'LTM fact sheets' },
    ] },
    { callout: `**So what:** our FY27E USD growth of ${n1(usdGrowth[0])}% assumes Consumer slows from +18% to ~+10% as consolidation wins annualise, Technology & Services holds ~+7.5% and Financial Services crawls back to ~+2%. The swing factor is Financial Services: every 1 pt of its growth is ~0.35 pt on LTM's.` },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals, clients & AI', kicker: 'Order book', title: 'Order book: steady inflow and bigger deals, but more of it is taken-over work at lower prices',
  blocks: [
    { p: `LTM booked US$${FY26.orderInflowBn} bn of orders in FY26 (US$5.99 bn FY25, US$5.64 bn FY24), ~1.4x a year's revenue, and US$${Q1.orderInflowBn} bn in Q1FY27. FY26 large deals were up 100%. The shape of the book is changing: more vendor-consolidation deals, where LTM takes over work from other suppliers (often with their staff as subcontractors at first), and more deals priced on outcomes. That keeps revenue growing but explains why subcontracting rose 320 bp YoY in Q1FY27 and why new deals are priced ~15% lower for the same scope. Client mining is thin at the top: only ${C.profile.scale.clients100mPlus} clients pay over US$100 m a year (TCS: 66), but ${C.profile.scale.clients10mPlus} pay over US$10 m.` },
    { pair: [
      { type: 'column', title: 'Order inflow: US$1.6-1.7 bn a quarter', unit: 'Order inflow (US$ m)', x: QL, series: [{ name: 'Order inflow', values: SQ.map(q => q.orderInflowM), fmt: 'num' }], labels: 'all', source: 'LTM fact sheets' },
      { type: 'line', title: 'Book-to-bill: ~1.4x quarterly revenue', unit: 'Order inflow ÷ revenue in the quarter (x)', x: QL, series: [{ name: 'Book-to-bill', values: SQ.map(q => Math.round(q.orderInflowM / q.usdRevM * 100) / 100), fmt: 'x' }], labels: 'all', min: 0, source: 'LTM fact sheets; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Recent deals and AI moves', head: ['When', 'What', 'Why it matters'], wide: [1, 2], rows: [
      ['FY26', 'Large-deal TCV doubled; order inflow US$6.6 bn (+10%)', 'Fuel for FY27-28 growth, at lower prices'],
      ['FY26-Q1FY27', 'Vendor-consolidation wins in Consumer (Consumer +18% YoY in Q1FY27)', 'Share gain; subcontracting cost until staffed'],
      ['FY26', 'CBDT (income-tax department) programme in India', 'Ramp delayed by hardware and memory-chip supply (Q1FY27 call)'],
      ['Q1FY27', 'Investments in Uniphore and Voicing.AI (small language models); Voicing.AI revalued (₹198 cr gain)', 'AI capability; one-off gain'],
      ['Jul-2026', 'Randstad 360: acquisition of US$500 m+ revenue (EV up to EUR160 m) plus a five-year IT-services deal and a talent MSP', '~+10% revenue, low margin (onsite gross margin 19-20%); excluded from our base'],
    ], source: 'Q4FY26 and Q1FY27 fact sheets and calls; Investor Day 2026' } },
    { callout: '**So what:** the order book is healthy; the question is what each dollar of it earns. Taken-over work starts at thin margins and AI-priced deals bill less for the same scope. We model USD growth of 5.5-7% and only +70 bp of EBIT margin by FY29E.' },
  ],
};

const rpe = SQ.slice(1).map((q, i) => ({ q: q.q, v: q.usdRevM * 4 / ((q.headcount + SQ[i].headcount) / 2) * 1000 })).filter(r => Number.isFinite(r.v));
const people = {
  id: 'people', nav: 'People & delivery', kicker: 'Workforce', title: 'People: headcount flat for three quarters while revenue grew; subcontractors fill the gap',
  blocks: [
    { p: `Headcount was ${n0(Q1.headcount)} at Jun-2026, almost unchanged since Dec-2025 (${n0(SQ.find(q => q.q === 'Q3FY26').headcount)}) while USD revenue grew ~1% and LTM added only ${n0(Q1.freshers)} freshers in Q1FY27. Attrition fell from 14.4% to ${Q1.attritionPct}% over the year and utilisation (excluding trainees) was ${Q1.utilisationPct}% against a target of 86-87%. Employee cost was ${FY26.employeeCostPct}% of FY26 revenue; subcontracting rose to ₹${n0(FY26.subcontractingCr)} cr in FY26 (${n1(FY26.subcontractingCr / FY26.revenueCr * 100)}% of revenue, from ₹2,631 cr in FY25) and another 320 bp YoY in Q1FY27. Wages: the FY27 hike was given in Q1 and cost ~100 bp of margin, offset by the rupee.` },
    { pair: [
      { type: 'column', title: 'Headcount: ~88,000, flat since Dec-2025', unit: 'Closing headcount', x: SQ.filter(q => q.headcount).map(q => q.q), series: [{ name: 'Headcount', values: SQ.filter(q => q.headcount).map(q => q.headcount), fmt: 'num' }], labels: 'all', source: 'LTM fact sheets' },
      { type: 'line', title: 'Attrition and utilisation', unit: '%', x: QL, series: [{ name: 'Attrition (TTM)', values: SQ.map(q => q.attritionPct), fmt: 'pct' }, { name: 'Utilisation ex trainees', values: SQ.map(q => q.utilPct), fmt: 'pct' }], labels: 'last', source: 'LTM fact sheets' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue per employee (annualised US$ thousand, average headcount)', head: ['', ...rpe.map(r => r.q)], rows: [['Revenue per employee', ...rpe.map(r => n1(r.v))]], source: 'LTM fact sheets; GAM calculation' } },
    { callout: '**So what:** more revenue per person is what AI and pyramid work should deliver, and LTM is getting it (~US$56k a head, annualised). But part of the gain is subcontracting, which is more expensive than LTM\'s own staff: if consolidation deals keep coming faster than hiring, margin gains will be slower than management\'s New Horizons plan implies.' },
  ],
};

module.exports = { verticals, deals, people };
