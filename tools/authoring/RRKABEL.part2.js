// R R Kabel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./RRKABEL.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const fy26 = SA.at(-1), PR = C.profile, F26 = C.fy26, Q1 = C.q1fy27;
const m = (r, v) => n1(r / v * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A house-wire brand and exporter that is adding cables and consumer electricals',
  blocks: [
    { p: `R R Kabel turns copper, aluminium and PVC into house wires, flexible and industrial wires, and low- and medium-voltage power, control, solar and special cables, and sells fans, lights, switches, switchgear and small appliances (FMEG). In FY26 Wires & Cables (W&C) was ₹${n0(fy26.wcRev)} cr of revenue (${m(fy26.wcRev, fy26.rev)}) and FMEG ₹${n0(fy26.fmRev)} cr. Inside W&C, cables were ~27% and wires ~73% (Q4FY26 call). About 30% of W&C is exported, ~40% of that to the Middle East; total exports were ₹${n0(fy26.exports)} cr (${fy26.exportPct}% of revenue) in FY26. In India it sells through distributors and dealers to more than 1.5 lakh retailers, with electricians choosing the brand; cable sales to projects and industry (B2B) are a newer push. Plants: ${PR.plants}. Utilisation: ${PR.utilisationQ1}. The Kabra family owns 61%.` },
    { pair: [
      { type: 'hbar', title: 'W&C is 90% of revenue and all of the profit', unit: 'FY26 segment EBIT (₹ crore)', x: ['Wires & Cables', 'FMEG'], series: [{ name: 'EBIT', values: [fy26.wcRes, fy26.fmRes].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'stacked', title: 'Exports are about a quarter of revenue', unit: 'Revenue by geography (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'India', values: SA.map(r => Math.round(r.rev - r.exports)), fmt: 'num' }, { name: 'Outside India', values: SA.map(r => Math.round(r.exports)), fmt: 'num' }], minLabel: 500, source: 'Annual reports (revenue by geography)' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26)', head: ['Segment', 'Products', 'Revenue (₹ cr)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Wires & Cables', 'House and flexible wires (~73%); LV/MV power, control, instrumentation, solar, fire-survival and special cables (~27%); capability up to 66kV, 220kV planned', n0(fy26.wcRev), m(fy26.wcRes, fy26.wcRev), 'Housing and commercial construction, industry, power and renewables, exports (Europe, Middle East); copper and aluminium (passed on)'],
      ['FMEG', 'Ceiling and other fans (incl. BLDC), LED lighting, switches, MCBs, water heaters, coolers, small appliances (RR Signature, ex-Luminous); 1/3 made in-house', n0(fy26.fmRev), m(fy26.fmRes, fy26.fmRev), 'Housing, summer weather (fans, coolers), premium mix (~25% of FMEG), distribution reach'],
    ], source: 'AR FY26 note 38 and pp.22-30; Q4FY26 and Q1FY27 calls' } },
    { callout: `**So what:** this is a wire company with a cable push and a consumer bet on the side. W&C earned ₹${n0(fy26.wcRes)} cr of segment profit in FY26; FMEG lost ₹${n0(-fy26.fmRes)} cr. The two strategic questions are whether cables (more capital, lower domestic margin today) can grow into the margin of wires, and whether FMEG can turn its first breakeven quarter into a profit.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a family wire maker to a listed exporter; an IPO that raised almost no new money',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event, h.impact]), source: 'AR FY24 pp.16-20 and directors\' report; AR FY26; company calls; Screener.in prices; press as cited in the research file' } },
    { callout: `**Corporate actions:** the IPO (listed ${'20-Sep-2023'}, ₹1,035 a share, ₹1,964 cr) was ₹181 cr of new shares and ₹1,783 cr of sales by existing holders (TPG and others); preference shares held before the IPO were converted into equity. Shares outstanding are 11.31 cr (face value ₹5); small employee-option allotments only, no bonus, split or buyback since listing. Dividend ₹9.50 a share for FY26 (interim ₹4.00 + final ₹5.50), 22% of profit. The ₹77 cr purchase of U M Cables' optical-fibre cable business (approved 24-Sep-2026) is too small to change our forecasts.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: ~₹1 lakh cr growing 10-15% a year; new money arriving in house wires',
  blocks: [
    { p: D.industry.demand },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue: W&C carries the growth', unit: 'Segment revenue (₹ crore)', x: QL, series: [{ name: 'Wires & Cables', values: SQ.map(q => Math.round(q.wcRev)), fmt: 'num' }, { name: 'FMEG', values: SQ.map(q => Math.round(q.fmRev)), fmt: 'num' }], minLabel: 150, source: 'Company presentations (segment results)' },
      { type: 'column', title: 'W&C revenue growth: +57% in Q1FY27 (volume +17%)', unit: 'W&C revenue growth vs a year earlier (%)', x: QL.slice(4), series: [{ name: 'Growth', values: SQ.slice(4).map((q, i) => Math.round((q.wcRev / SQ[i].wcRev - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'New competition', head: ['Who', 'What and when'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'Business Standard (27-Feb and 20-Mar-2025); Business Today (2-Sep-2026); Upstox (9-Sep-2026); R R Kabel Q4FY26 call' } },
    { p: 'Why it matters for R R Kabel more than for most peers: house wires are the most branded and most profitable slice (R R Kabel earns 11-12% on domestic wires vs 6-7% on domestic cables, Q1FY27 call), and wires are where a newcomer with a cement or building-materials dealer network can start. Polycab is 70-75% cables; R R Kabel is ~73% wires. Management says it has "not seen anything special" in pricing from new entrants so far (Q1FY27 call), but that was before Ultravolt\'s first month of production. The stock fell 23% in the week of the UltraTech announcement (Feb-2025) and 16% in the week Ultravolt started and JM downgraded it (Sep-2026).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach R R Kabel? Yes in volume; profit depends on wires holding up',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Housing and construction', 'Yes', 'Yes', `Wire volume ~12% in Q1FY27; domestic wires earn 11-12%; FMEG revenue +${n1(Q1.fmYoY)}% in Q1FY27`],
      ['Power, renewables, industry (cables)', 'Yes', 'Not yet', `Cable volume >25% in Q1FY27; cable plants ~90% used; domestic cables earn only 6-7% (Q1FY27 call)`],
      ['Copper and aluminium inflation', 'Yes', 'Partly', 'Q1FY27 revenue +54% on volume +17%; ~25% product price rise; no inventory gain claimed; working capital rose ₹760 cr of inventory in FY26'],
      ['Exports / China+1', 'Yes, lumpy', 'Yes', `Exports ₹${n0(F26.exports)} cr in FY26 (+31%), ~29% of Q1FY27 revenue; export cables earn 11-12%, export wires ~5%; Middle East ~40% of exports`],
      ['Unorganised to organised shift', 'Yes, slowly', 'Yes', '2-3% of the market a year (management, Q1FY27 call)'],
      ['Data centres', 'Barely', 'No', '"Still more on announcement phase"; conventional cables only (Q1FY27 call)'],
    ], source: 'Company presentations and calls (30-Apr and 27-Jul-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach R R Kabel\'s volume, and in FY26-Q1FY27 they reached profit too, mostly through operating leverage. But the profit pool still sits in domestic house wires, the slice most exposed to new entrants; cables, where the growth is, earn half the margin at home. The margin story depends on cables reaching scale before wires come under price pressure.' },
  ],
};

module.exports = { business, history, industry, tailwind };
