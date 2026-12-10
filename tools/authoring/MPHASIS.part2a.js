// Mphasis report, part 2a: the central question (durability of growth: concentration and AI) and the tailwind test.
const X = require('./MPHASIS.ctx2');
const { n0, n1, rup, SRC, SQ, A26, A25, Q1, FY26, price, eps, epsSep28, impliedG, usdGrowth, F5A, qq } = X;
const tq = SQ.filter(q => q.tcvM && q.usdRevM), q1 = qq('Q1FY27'), q4 = qq('Q4FY26');
const insM = q => q.insResRs / q.insRs * 100;

const aiq = {
  id: 'centralq', nav: 'The central question', kicker: 'The central question', title: 'Can a concentrated, bank-heavy book keep growing ~9% a year while AI shrinks the work? FY26 says yes; Q1FY27 shows how fragile it is',
  blocks: [
    { p: `Mphasis's shares fell from a 52-week closing high of ₹2,954 (5-Dec-2025) to ₹${n0(price)} on 30-Sep-2026, and its one-year-forward P/E to ~${Math.round(price / eps[1])}x our FY28E, as AI fears hit IT stocks. Two readings. **The bull reading:** FY26 was the best year in three: Direct revenue +${FY26.directCcPct}% in constant currency, BFS +18.6% and insurance +36%, record orders of US$2.12 bn (+68%) and a pipeline that management says is 2.8x its size when Mphasis.ai was launched, ~70% of it "AI-led". Banks are spending again to modernise old systems, and Mphasis wins share by buying out clients' smaller vendors. **The bear reading:** growth rests on a handful of relationships. The top client is ${Q1.topClientPct}% of revenue and the top ten ${q1.top10Pct}%; BFS and insurance are two-thirds. When one big logistics client consolidated elsewhere, the Logistics vertical lost half its revenue in a year (₹1,772 cr to ₹872 cr) and nearly all its profit (segment result ₹611 cr to ₹67 cr). And much of what Mphasis sells (maintenance, testing, process work) is exactly what AI makes cheaper.` },
    { exhibit: { type: 'table', title: 'The evidence, both ways', head: ['Evidence', 'Points to', 'Source'], wide: [0], rows: [
      ['Net new TCV US$2,123 m in FY26 (+68%), 60% AI-led; five quarters in a row above US$400 m to Q1FY27', 'Durable growth', 'Q4FY26 deck; Q1FY27 press release'],
      ['Pipeline a record: +8% QoQ and +28% YoY in Q1FY27; BFS pipeline +100% YoY; non-BFS +18% QoQ', 'Durable growth', 'Q1FY27 call'],
      ['Q1FY27 TCV US$461 m vs US$760 m a year earlier (−39%); TTM TCV ~US$1.8 bn vs US$2.1 bn at Mar-26', 'Slower growth ahead', 'Q1FY27 deck; Q4FY26 deck (TCV-revenue R² 0.91)'],
      [`Insurance: revenue −3.1% QoQ in Q1FY27 and segment margin ${n1(insM(q4))}% → ${n1(insM(q1))}% on milestone completions`, 'Lumpy, concentrated', 'Q1FY27 results (segment note)'],
      ['Logistics: FY26 segment revenue −51%, result −89%; Q1FY27 −20% YoY (a large client consolidated to another vendor)', 'Concentration risk is real', 'AR FY26; Q1FY27 deck; BOBCAPS (26-Jul-2026)'],
      ['Customer-contract purchases at ~1-1.2x revenue: OKIN added ₹38 cr in Q1FY27; Red Oak (up to US$28 m) from Q2', 'Part of growth is bought', 'Q1FY27 results note 7 and 9; Q1FY27 call'],
      ['"Productivity is real and increasing", passed back partly; "net effect, at least for us, is not pure deflation"', 'Manageable, so far', 'Q4FY26 call (CEO)'],
      ['Operating cash flow 76% of profit in FY26 (>100% before) as large deals need year-one savings funded by Mphasis', 'Growth costs cash', 'Q4FY26 call (CFO)'],
    ].map(r => r.map(rup)), source: 'As listed; all published by 30-Sep-2026' } },
    { pair: [
      { type: 'hbar', title: `Top ten clients are ${q1.top10Pct}% of revenue`, unit: 'Share of Q1FY27 revenue (%)', x: ['Top client', 'Clients 2-5', 'Clients 6-10'], series: [{ name: 'Share', values: [Q1.topClientPct, Q1.top2to5Pct, Q1.top6to10Pct], fmt: 'pct' }], labels: 'all', highlight: 'Top client', source: 'PL Q1FY27 note (24-Jul-2026); BOBCAPS (top 10 at 56%)' },
      { type: 'column', title: 'Book-to-bill: 1.7x in Q1FY26, ~1x since', unit: 'Net new TCV ÷ revenue in the quarter (x)', x: tq.map(q => q.q), series: [{ name: 'Book-to-bill', values: tq.map(q => Math.round(q.tcvM / q.usdRevM * 100) / 100), fmt: 'x' }], labels: 'all', source: 'Mphasis decks; GAM calculation (Q2FY26 revenue derived)' },
    ] },
    { bullets: [
      '**How big is the deflation?** Mphasis does not quantify it. Application maintenance, testing and process work are where AI tools bite first; if a third of revenue is run-type work repriced 10-15% lower at renewal every 3-4 years, that is a ~1-1.5% a year drag, which new modernisation deals have so far more than offset.',
      '**What offsets it?** Modernisation of legacy bank and insurance systems (where Mphasis has deep domain knowledge), vendor consolidation and contract purchases, and the new platforms (NeoIP, TRIA) that let it price on outcomes. Fixed-price revenue rose from ~32% to 44% in FY26.',
      '**What is cyclical?** US mortgage activity (Digital Risk) and logistics volumes; insurance milestones make that vertical lumpy quarter to quarter.',
    ] },
    { callout: `**Our verdict:** FY26 proved Mphasis can grow again, and we model USD growth of ${usdGrowth.map(g => n1(g)).join('% / ')}% in FY27-29E, close to the street. But it is a high-single-digit grower with more client concentration than most peers, not a share-gaining leader. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E EPS, which at our ${n1(X.roeFwd)}% ROE and ${n1(X.V.ke)}% cost of equity implies ~${n1(impliedG)}% a year rupee earnings growth forever: roughly what we forecast, so the price is fair rather than cheap. The multiple the market paid before AI (median ${n1(F5A.med)}x since Apr-2021) has fallen across the sector.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Mphasis captures the bank-modernisation wave; the rupee and AI help less than they seem',
  blocks: [
    { verdicts: [
      ['Bank technology spending and vendor consolidation', 'Yes', `BFS +18.6% CC in FY26 (Direct); Q1FY27 BFS US$${q1.bfsUsd} m, +9.4% YoY; BFS pipeline +100% YoY.`, 'The engine of growth; also the concentration.'],
      ['Insurance modernisation (AI in underwriting and claims)', 'Yes, paused', `Insurance +36% in FY26; Q1FY27 −3.1% QoQ and segment margin ${n1(insM(q1))}%.`, 'Large programmes end in milestones; growth to resume per management.'],
      ['AI-led modernisation', 'Partly', `63% of Q1FY27 TCV and ~70% of the pipeline "AI-led"; AI revenue not disclosed.`, 'AI wins deals; it also shrinks run work.'],
      ['US mortgage recovery', 'Unclear', 'Digital Risk sits in BFS/process services; not disclosed separately.', 'A rate-cut cycle would help; not in our numbers.'],
      ['Rupee depreciation', 'Partly', `Gross ₹/US$ ${FY26.inrPerUsdGross} (FY26) to ${Q1.inrPerUsdGross} (Q1FY27), but hedge losses took ₹${n0(-Q1.hedgeRsM / 10)} cr (1.9% of revenue) in Q1.`, 'EBIT gain arrives only as the hedge book rolls off, and management keeps the band.'],
      ['Global capability centres', 'Small', 'Aokah stake (26%) for GCC lead generation; ROW +6% QoQ in Q1FY27.', 'Optionality, not a driver.'],
      ['Logistics and transportation', 'No', `US$${q1.logUsd} m in Q1FY27, −20% YoY; ${n1(A26.logUsd / A26.usdRevM * 100)}% of FY26 revenue (13%+ two years earlier).`, 'A lesson in concentration risk.'],
    ].map(r => r.map(rup)), head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

module.exports = { aiq, tailwind, ...require('./MPHASIS.part2b') };
