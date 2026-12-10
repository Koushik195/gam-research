// Mphasis report, part 2b: verticals, orders and contract purchases, people and delivery (the operating chapters).
const X = require('./MPHASIS.ctx2');
const { n0, n1, rup, SA, SQ, A26, A25, A24, Q1, FY26, C, VERT, VN, UB, usd, usdGrowth, qq } = X;
const q1 = qq('Q1FY27'), q0 = qq('Q1FY26'), q4 = qq('Q4FY26'), sg = v => `${v >= 0 ? '+' : ''}${n1(v)}%`;
const g26 = k => (A26[k + 'Usd'] / A25[k + 'Usd'] - 1) * 100, mrg = (o, k) => o.segResRs[k] / o.segRevRs[k] * 100, qm = (q, k) => q[k + 'ResRs'] / q[k + 'Rs'] * 100;
const VQ = SQ.filter(q => q.bfsUsd);
const DRV = { bfs: 'US banks, card and payments firms, mortgage (Digital Risk); wallet-share gains and new logos; BFS pipeline +100% YoY', ins: 'P&C and life insurers: AI in underwriting and claims, policy-admin modernisation (Wyde); large deals completed milestones in Q1FY27', tmt: 'Tech and telecom clients; Q1FY27 rebound after project ends in Q4FY26, incl. the OKIN contract', log: 'Shipping and logistics; a large client consolidated to another vendor in FY26', oth: 'Healthcare and retail; FY26 healthcare deal ramp-ups' };
const verticals = {
  id: 'verticals', nav: 'Verticals', kicker: 'Verticals', title: 'Verticals: BFS carries the company; insurance boomed then paused; logistics halved',
  blocks: [
    { p: `In FY26 BFS grew ${n1(g26('bfs'))}% in dollars to US$${n0(A26.bfsUsd)} m and is now over half of revenue; Insurance grew ${n1(g26('ins'))}% (US$${n0(A26.insUsd)} m) on large AI-led underwriting and claims programmes; TMT ${n1(g26('tmt'))}%; Others ${n1(g26('oth'))}%; Logistics fell ${n1(Math.abs(g26('log')))}%. In Q1FY27 the pattern shifted: TMT +${n1((q1.tmtUsd / q4.tmtUsd - 1) * 100)}% QoQ (incl. OKIN), BFS flat (+0.8% CC after eight quarters of 3.5%+ compound growth), Insurance −3.1% QoQ on milestone completions, Logistics −16% QoQ. The segment note shows how different the economics are: BFS earns a ${n1(mrg(A26, 'bfs'))}% segment margin (FY26, after direct employee cost only, before ₹2,076 cr of unallocated overheads), Insurance ${n1(mrg(A26, 'ins'))}% (${n1(qm(q1, 'ins'))}% in Q1FY27), TMT ${n1(mrg(A26, 'tmt'))}%, Logistics just ${n1(mrg(A26, 'log'))}%.` },
    { exhibit: { type: 'table', title: 'Verticals: what they are, how they grew, what we model', head: ['Vertical', 'FY26 share', 'FY26 USD growth', 'Q1FY27 USD YoY / QoQ', 'Segment margin FY26 / Q1FY27', 'GAM USD growth FY27E / 28E / 29E', 'What drives it'], wide: [6], rows: VERT.map(k => [VN[k], `${n1(A26[k + 'Usd'] / A26.usdRevM * 100)}%`, sg(g26(k)), `${sg((q1[k + 'Usd'] / q0[k + 'Usd'] - 1) * 100)} / ${sg((q1[k + 'Usd'] / q4[k + 'Usd'] - 1) * 100)}`, `${n1(mrg(A26, k))}% / ${n1(qm(q1, k))}%`, UB.growthPct[k].map(v => (v >= 0 ? '+' : '') + v + '%').join(' / '), DRV[k]]).concat([{ hl: true, cells: ['**Total**', '**100%**', `**+${n1((A26.usdRevM / A25.usdRevM - 1) * 100)}%**`, `**+${Q1.usdYoY}% / +${Q1.usdQoQ}%**`, '', `**${usdGrowth.map(g => '+' + n1(g) + '%').join(' / ')}**`, 'Gross USD revenue; hedge results are on top in rupees']}]).map(r => (Array.isArray(r) ? r.map(rup) : r)), source: 'Mphasis decks (vertical revenue, US$ m, all channels); FY26 and Q1FY27 segment notes (₹ revenue and result); GAM Research' } },
    { pair: [
      { type: 'column', title: 'BFS: US$215 m a quarter (Q4FY25) to US$248 m', unit: 'Revenue per quarter (US$ m)', x: VQ.map(q => q.q), series: VERT.map(k => ({ name: VN[k], values: VQ.map(q => q[k + 'Usd']), fmt: 'num', grey: k === 'oth' })), labels: 'none', source: 'Mphasis decks (Q2FY26 vertical split not in the sources we read)' },
      { type: 'column', title: 'USD revenue by vertical, FY24-29E', unit: 'US$ m', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: VERT.map(k => ({ name: VN[k], values: [A24[k + 'Usd'], A25[k + 'Usd'], A26[k + 'Usd'], ...usd.map(u => Math.round(u[k]))], fmt: 'num', grey: k === 'oth' })), labels: 'none', source: 'Q4FY26 deck; GAM estimates FY27-29E' },
    ] },
    { callout: `**So what:** BFS is both the best business (fastest growth, ~32% segment margin) and the biggest risk: at ${n1(A26.bfsUsd / A26.usdRevM * 100)}% of revenue with a ${Q1.topClientPct}% top client, a single bank's vendor decision moves the group. We model BFS +11% in FY27E (the Q1 run-rate alone gives +5.5%), Insurance +9% after the pause and Logistics −17% before it stabilises.` },
  ],
};

const deals = {
  id: 'deals', nav: 'Orders, deals & AI', kicker: 'Order book', title: 'Orders: a record FY26, five US$400 m+ quarters, and growth bought at the margin through contract purchases',
  blocks: [
    { p: `Mphasis booked net new TCV of US$${n0(FY26.tcvUsdM)} m in FY26 (+68%), led by a US$760 m Q1FY26, and US$${Q1.tcvUsdM} m in Q1FY27 (+13% QoQ, −39% YoY) with three large deals, one above US$100 m; ${Q1.tcvAiPct}% was "AI-led". Management shows a 0.91 R² between trailing TCV and trailing revenue: trailing TCV of ~US$1.8 bn (vs ~US$1.83 bn of trailing revenue) supports high-single-digit growth, not more. The pipeline is the bull case: a record, +${Q1.pipelineYoY}% YoY, BFS +${Q1.bfsPipelineYoY}%. Mphasis also adds revenue by **buying customer contracts** from clients' smaller vendors: it takes over the staff, the contract is novated, and it pays ~1-1.2x revenue, partly contingent on milestones; the price is booked as customer-relationship intangibles amortised over ~4 years. Five such deals since Oct-2024 (EDZ, tsQs, Locate, OKIN, Red Oak) total up to ~US$86 m. TAP (Apr-2026) is different: a small AI company (Continuum AI) whose sellers are paid mostly through an employment-linked earn-out booked as expense (~35 bp of EBIT for ~2 years; TAP lost ₹15 cr in Q1FY27).` },
    { pair: [
      { type: 'column', title: 'Net new TCV: US$390-760 m a quarter', unit: 'Net new TCV (US$ m)', x: SQ.filter(q => q.tcvM).map(q => q.q), series: [{ name: 'TCV', values: SQ.filter(q => q.tcvM).map(q => q.tcvM), fmt: 'num' }], labels: 'all', source: 'Mphasis decks' },
      { type: 'column', title: 'Annual TCV: US$1.27 bn to US$2.12 bn', unit: 'Net new TCV (US$ m)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'TCV', values: [1267, 1380, 2123], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck' },
    ] },
    { exhibit: { type: 'table', title: 'Contract purchases and acquisitions since FY25', head: ['When', 'What', 'Price (US$ m)', 'Of which contingent'], wide: [1], rows: C.deals.map(d => [d.when, rup(d.what), d.usdM ? n1(d.usdM) : '–', d.contingentUsdM ? n1(d.contingentUsdM) : '–']), source: 'AR FY26 note 6; Q1FY27 results notes 4-9' } },
    { callout: '**So what:** the order book supports our ~9% FY27E USD growth, helped by Red Oak in Q2. FY28 needs FY26-like bookings again. Contract purchases are a sensible, low-risk lever (Mphasis already works for these clients), but they mean part of "growth" is paid for: ~₹200-300 cr a year at our assumptions, which we include in capex.' },
  ],
};

const rpe = SQ.filter(q => q.usdRevM).map(q => { const i = SQ.indexOf(q); return { q: q.q, v: q.usdRevM * 4 / ((q.headcount + SQ[i - 1].headcount) / 2) * 1000 }; });
const people = {
  id: 'people', nav: 'People & delivery', kicker: 'Workforce', title: 'People: headcount flat at ~31,000 through FY26 while USD revenue grew 7%; then +918 in Q1FY27 for the ramp',
  blocks: [
    { p: `Headcount was ${n0(Q1.headcount)} at Jun-2026, +${Q1.headcountAdd} in the quarter, after hovering at 30,800-31,600 from Q2FY25 to Q4FY26 while USD revenue rose ~8%. Revenue per employee therefore climbed (table), helped by onsite work (60% of revenue), fixed-price deals, pass-through and the use of AI tools in delivery. Mphasis stopped publishing utilisation after Q3FY26 (83% incl. trainees, from 75-78% in FY25) and no longer gives quarterly attrition; the annual report says attrition "stabilised". In Q1FY27 utilisation fell ~300 bp (PL) as staff were hired ahead of the Q2 ramp, one reason EBIT dropped to 14.8%. Gross margin was 26.9% in Q1FY27 vs 28.4% for FY26.` },
    { pair: [
      { type: 'column', title: 'Headcount: ~31,000 for two years, then 32,100', unit: 'Closing headcount', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'ends', source: 'PL Q1FY27 note (Q2FY25-Q3FY26, thousands); Mphasis (Q4FY26, Q1FY27)' },
      { type: 'line', title: 'EBIT margin: 15.2-15.4% for seven quarters, then 14.8%', unit: 'EBIT margin, company (%)', x: SQ.map(q => q.q), series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitPct), fmt: 'pct' }], labels: 'all', min: 13, max: 17, source: 'PL Q1FY27 note; Mphasis press releases' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue per employee (annualised US$ thousand, average headcount)', head: ['', ...rpe.map(r => r.q)], rows: [['Revenue per employee', ...rpe.map(r => n1(r.v))]], source: 'Mphasis decks and PL; GAM calculation (Q2FY26 revenue derived)' } },
    { callout: '**So what:** FY25-26 margins were held by productivity (flat headcount, rising utilisation) while hedge losses and deal costs rose. With utilisation no longer reported and Q1FY27 showing a hiring-led dip, the margin cushion is thinner than the stable 15.3% suggests.' },
  ],
};
module.exports = { verticals, deals, people };
