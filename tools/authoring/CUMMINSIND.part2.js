// Cummins India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CUMMINSIND.ctx');
const { C, D, A, n0, n1, b, SA } = X;
const f26 = SA.at(-1), sh = v => Math.round(v / f26.sales * 100);
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Engines, gensets and the service that follows: power generation ${sh(f26.pg)}% of sales, distribution ${sh(f26.dist)}%, industrial ${sh(f26.ind)}%, exports ${sh(f26.exports)}%`,
  blocks: [
    { p: `Cummins India designs, makes and sells diesel and gas engines, mostly as generator sets (engine plus alternator) assembled by genset makers (GOEMs; the GOEM dealer network grew from 117 to 133 in FY26, AR FY26), plus engines for construction, compressors, rail, mining, marine and defence. Its **Distribution** business sells parts, service contracts, overhauls, engine rebuilds (Master Rebuild Centre, Phaltan), emission retrofits and digital monitoring across the installed base: 3,500 trained engineers and 450 touchpoints with its dealers (Q1FY27 call). **Exports** go mainly to Cummins group companies (Cummins Ltd UK bought ₹1,018 cr in FY26) and distributors abroad. Plants are in Pune (Kothrud, Kasar Amboli) and the Phaltan Megasite. It has ${n0(C.profile.employees)} permanent employees.` },
    { p: `Two equity-accounted affiliates add ~₹270 cr a year of profit: **Valvoline Cummins** (50% JV, lubricants, FY26 revenue ₹3,011 cr) and **Cummins Generator Technologies India** (48.74%, alternators, ₹2,334 cr). The 100% subsidiary Cummins Sales & Service was sold with effect from 1-Apr-2025, so the consolidated accounts are the standalone business plus these two stakes; there are no minorities.` },
    { exhibit: { type: 'table', title: 'Sales by business line, FY26 (standalone net sales, ₹ crore)', head: ['Business line', 'FY26', 'Share', 'Growth FY26', 'Q1FY27', 'Growth Q1'], rows: [
      ['Power Generation (domestic)', n0(f26.pg), sh(f26.pg) + '%', '+24%', n0(C.q1fy27.pg), '+35%'],
      ['Distribution', n0(f26.dist), sh(f26.dist) + '%', '+22%', n0(C.q1fy27.dist), '+14%'],
      ['Industrial (domestic)', n0(f26.ind), sh(f26.ind) + '%', '−1%', n0(C.q1fy27.ind), '+10%'],
      ['High-horsepower exports', n0(f26.hhpExp), sh(f26.hhpExp) + '%', '+20%', n0(C.q1fy27.hhpExp), '+16%'],
      ['Low-horsepower exports', n0(f26.lhpExp), sh(f26.lhpExp) + '%', '+3%', n0(C.q1fy27.lhpExp), '−20%'],
      ['Other (domestic other, export spares)', n0(f26.sales - f26.pg - f26.dist - f26.ind - f26.hhpExp - f26.lhpExp), '', '', n0(C.q1fy27.salesStandalone - C.q1fy27.pg - C.q1fy27.dist - C.q1fy27.ind - C.q1fy27.hhpExp - C.q1fy27.lhpExp), ''],
      { hl: true, cells: ['**Net sales (standalone)**', `**${n0(f26.sales)}**`, '100%', '+18%', `**${n0(C.q1fy27.salesStandalone)}**`, '+18%'] },
    ], source: 'Q4FY26 call (29-May-2026); Q1FY27 call (06-Aug-2026). Consolidated revenue from operations (₹12,143 cr in FY26) also includes other operating revenue.' } },
    { callout: `**So what:** this is a power-generation and service business more than an industrial-engine one. About ${sh(f26.pg + f26.dist)}% of sales are domestic gensets and their aftermarket, and the aftermarket earns more per rupee of sales than new engines (management does not split margins).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Sixty years as Cummins Inc.\'s Indian arm; CPCB IV+ in 2023 was the turning point for margins',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, `${HSRC[s]?.what || s}`]), source: 'Company filings and call transcripts as cited' } },
    { p: `**Impact on the numbers.** There have been no share issues, splits or buybacks since FY17: 27.72 cr shares of ₹2. Cummins Inc. has held 51% throughout. CPCB IV+ (from 1-Jul-2023 for gensets up to 800 kW) brought a pre-buy in Q4FY23-Q1FY24, then a step-up in prices and margins: EBITDA margin ${n1(A.ebitdaMargin[A.labels.indexOf('FY23')])}% in FY23, ${n1(A.ebitdaMargin[A.labels.indexOf('FY24')])}% in FY24. The only exceptional items in five years are in FY26: a ₹94 cr labour-code charge and a ₹13 cr gain on the subsidiary sale (consolidated net −₹82 cr, ~3% of profit), so reported EPS is a fair guide to earnings power.` },
    { callout: '**Why it matters for valuation:** the stock\'s multiple history has two regimes. Before FY24 the market paid ~20x forward earnings for a slow-growing, 14-16%-margin engine maker; after CPCB IV+ and the data-centre wave it paid 40-50x. Our house rule uses the whole window since Apr-2021; we show the post-Apr-2024 window as a sensitivity (the GAM Research house rule on regime breaks).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Gensets for a power-hungry economy: data centres, factories and buildings, under tighter emission norms',
  blocks: [
    { p: D.industry.gensets },
    { p: D.industry.dataCentres },
    { p: `${D.industry.industrial} ${D.industry.exports}` },
    { p: D.industry.costs },
    { callout: '**Our read:** the demand story is real but concentrated: data centres account for most of the recent growth in power generation, and the rest of the genset market is growing at single digits with 10-12 competitors. Competition in high horsepower is limited by capacity today, not by technology; rivals are adding capacity too.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Cummins India?', title: 'Yes for data centres and service; partly for infrastructure; not for exports today',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Cummins India', 'Verdict'], wide: [1], rows: [
      ['Data-centre build-out', 'Data centres 40% of domestic power generation in Q1FY27 (23% a year earlier); hyperscaler deliveries in both halves of FY26; customers asking to bring deliveries forward', '**Strong**'],
      ['Emission norms (CPCB IV+)', 'Higher prices since FY24; retrofit and service demand as CPCB IV+ engines leave warranty from Jun-2026 (Citi)', '**Strong**, already in margins'],
      ['Manufacturing and real-estate capex', 'Non-data-centre power generation grew single digits in Q1FY27 (MOSL)', '**Partial**'],
      ['Infrastructure (roads, rail, mining)', 'Construction flat, no new national-highway tenders; rail and mining improving (Q1FY27 call)', '**Mixed**'],
      ['Global data centres / exports', 'Exports flat in Q1FY27; Middle East weak; Europe and Asia-Pacific growing; FY27 related-party limits raised', '**Not yet**'],
      ['Battery storage (BESS)', 'Demonstrator at Phaltan; "very close" to first orders but none by Aug-2026', '**Option only**'],
    ], source: 'Q4FY26 and Q1FY27 calls; MOSL (06-Aug-2026); Citi (01-Jun-2026); AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
