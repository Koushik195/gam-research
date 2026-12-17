// Maharashtra Seamless report, part 3: the businesses (volumes, profit per tonne, order book, our business-line build)
// and the competitive-advantage scorecard.
const X = require('./MAHSEAMLES.ctx');
const { C, D, SA, SQ, RB, F, n0, n1 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const lineRow = l => [l.name, n0(l.fy26), ...l.values.map(n0), `${n1((Math.pow(l.values[2] / l.fy26, 1 / 3) - 1) * 100)}%`];
const OB = C.orderBook.points, J = C.orderBook.jul26;
const SV = SA.filter(a => a.seamlessKt);
const PPT = 'Company quarterly presentations (Q4FY25 to Q1FY27; latest 7-Aug-2026)';

const segments = {
  id: 'segments', nav: 'The businesses', kicker: 'Business lines', title: 'Volumes held at ~100 kt a quarter; profit per tonne halved from FY24 and has recovered a little since',
  blocks: [
    { h: 'Seamless pipes: volume is steady, profit per tonne is not' },
    { p: 'Seamless pipe earned ₹527 cr of the company\'s ₹684 cr of FY26 EBITDA. Volumes have been stable: 399 kt in FY24, 442 kt in FY25, 419 kt in FY26, at 70-75% of the 550 kt of active capacity. Profit has not: EBITDA per tonne was ₹25,931 in FY24, ₹16,288 in FY25 and ₹12,591 in FY26. Management puts the fall down to fewer oil-sector tenders, a low export share (under 10% of dispatches in FY26 against 25% in FY23) and Chinese imports. The last two quarters were better (₹15,446 and ₹15,660 a tonne) on a richer mix of oil-sector and export orders. Management guides to ₹10,000-15,000 a tonne and gives no number beyond that: "we operate on a short-cycle order book".' },
    { pair: [
      { type: 'column', title: 'Seamless volumes: 94-124 kt a quarter for two years', unit: 'Seamless pipe sold (kt)', x: SQ.map(q => q.q), series: [{ name: 'Seamless', values: SQ.map(q => q.seamlessKt), fmt: 'num' }], labels: 'all', source: PPT },
      { type: 'column', title: 'Seamless EBITDA per tonne: ₹9,000-20,000, no trend', unit: '₹ per tonne', x: SQ.map(q => q.q), series: [{ name: 'EBITDA per tonne', values: SQ.map(q => q.seamlessEbitdaPerT), fmt: 'num' }], labels: 'all', source: PPT },
    ] },
    { exhibit: { type: 'table', title: 'EBITDA by business (company figures, standalone, ₹ crore)', head: ['', ...SV.map(a => a.fy), 'Q1FY27'], rows: [
      ['Seamless (kt sold)', ...SV.map(a => n0(a.seamlessKt)), '96'],
      ['Seamless EBITDA per tonne (₹)', ...SV.map(a => n0(a.seamlessEbitdaPerT)), '15,660'],
      ['Seamless EBITDA', ...SV.map(a => n0(a.seamlessEbitda)), '151'],
      ['ERW EBITDA', ...SV.map(a => n0(a.erwEbitda)), '2'],
      ['Renewable power EBITDA', ...SV.map(a => a.renewEbitda == null ? 'n.d.' : n0(a.renewEbitda)), '17'],
      ['Rig EBITDA', ...SV.map(a => a.rigEbitda == null ? 'n.d.' : n0(a.rigEbitda)), '14'],
      { hl: true, cells: ['**Total EBITDA (company)**', ...SV.map(a => `**${n0(a.companyEbitda)}**`), '**184**'] },
      ['Operating profit (Screener, consolidated)', ...SV.map(a => n0(a.screenerEbitda)), '179'],
    ], source: `${PPT}. n.d. = not split out in that year. The company's total is ₹15-25 cr a year above Screener's consolidated operating profit, which our model uses.` } },
    { h: 'ERW, power and the rig' },
    { p: 'ERW pipe (92 kt in FY26) earns far less per tonne and its profit moves with the mix: API-grade pipe for oil and gas pays well, water pipe barely covers cost. ERW EBITDA was ₹34 cr in Q4FY26 and ₹2 cr in Q1FY27. The 57 MW of solar and wind power earns a steady ₹16-18 cr a quarter, mostly by replacing grid power in the plants. The rig Jindal Explorer was idle for refurbishment for much of FY26, went on a three-year contract on 15-Nov-2025 and has earned ₹14 cr a quarter since. Together these gave ₹33 cr of Q1FY27 EBITDA, against ₹151 cr from seamless.' },
    { h: 'The order book' },
    { p: `The order book was ₹${n0(J.ongcOil + J.others)} cr at 31-Jul-2026, the highest of the five dates the company has disclosed since May-2025. ONGC and Oil India orders were ₹${J.ongcOil} cr (42%), exports about ₹${J.exportsCr} cr (${J.exportsPct}%), cylinder pipes ₹${J.cylinderPipes} cr. Management says 63-65% of it is higher-margin work to be dispatched mostly in Q2FY27. The book is small by design: at three to four months of sales it shows the next quarter or two and nothing after. An analyst on the 8-Aug-2026 call said a larger competitor had been out of tenders after an API certification problem; management replied "we've also benefited". Part of the 2026 order gain may therefore not repeat.` },
    { pair: [
      { type: 'column', title: 'Order book: ₹1,149-1,709 cr, three to four months of sales', unit: '₹ crore', x: OB.map(p => p[0]), series: [{ name: 'Order book', values: OB.map(p => p[1]), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations (order-book slide)' },
      { type: 'column', title: 'ERW EBITDA: ₹1 cr to ₹68 cr a quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'ERW EBITDA', values: SQ.map(q => q.erwEbitda), fmt: 'num' }], labels: 'all', source: PPT },
    ] },
    { h: 'Capacity and capex' },
    { p: rup(`${C.guidance.capex}. The Telangana mill can roll 200 kt a year but can finish only about half of it; the finishing line releases the rest, so volume can grow without a new mill. Management has not given a start date for the hot-mill upgrade.`) },
    { h: 'Our business-line build' },
    { exhibit: { type: 'table', title: 'Revenue by business line (₹ crore) and growth FY26-29E', head: ['Business line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'CAGR FY26-29E'], rows: [
      ...RB.map(lineRow),
      { hl: true, cells: ['**Consolidated revenue (model)**', '**4,674**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${n1((Math.pow(F.sales[2] / 4674, 1 / 3) - 1) * 100)}%**`] },
    ], source: 'FY26: Annual Report FY26 (segment note) and presentations. FY27-29E: GAM Research (assumptions.json explains each line); MAHSEAMLES.ctx.js checks the lines add to model revenue.' } },
    { p: 'Pipes: 425 kt of seamless in FY27E (management: 410-430 kt "reasonably possible"; Q1 was 96 kt after a gas-supply disruption at the Telangana plant in April), then 450 kt and 475 kt as the finishing line lets idle capacity run, with ERW at 90-100 kt. Realisation rises from ~₹90,300 a tonne to ~₹95,500 on a richer oil and export mix. We hold power flat and assume the rig contract (to Nov-2028) is renewed at a similar rate.' },
    { callout: '**So what:** this is a volume-stable, margin-volatile business. Our FY27E operating margin of {{F.ebitdaMargin.0|pct}} is above FY26\'s 14.3% because the first quarter and the order book support it; we then fade it to {{F.ebitdaMargin.2|pct}} by FY29E because the book shows only a few months and the import duty is under review.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, approvals and a strong balance sheet, but little pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => [r[0], r[1], rup(r[2])]), source: 'Q1FY27 presentation and call (7/8-Aug-2026); Q3FY26 call (29-Jan-2026); ICRA (18-Aug-2026); GAM Research' } },
    { callout: '**Verdict:** a narrow moat. Maharashtra Seamless is the largest and best-financed Indian seamless maker, holds the approvals PSU buyers require and can outlast weaker rivals in a downturn. None of that sets the price: PSU orders go by tender and Chinese pipe sets the floor, so profit per tonne halved in two years with volumes unchanged. Part of the protection is a duty that lapses on 27-Jan-2027 unless renewed.' },
  ],
};

module.exports = { segments, moat };
