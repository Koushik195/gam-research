// Welspun Corp report, part 3: the businesses (US and the order book, India, Saudi Arabia and EPIC, the diversifications)
// and the competitive-advantage scorecard.
const X = require('./WELCORP.ctx');
const { C, D, SA, SQ, QL, RB, F, n0, n1, SOTP, wsslMv, wsslStakeMv } = X;
const OB = C.orderBook, E = C.epic;
const lineRow = l => [l.name, n0(l.fy26), ...l.values.map(n0), l.fy26 ? `${n1((Math.pow(l.values[2] / l.fy26, 1 / 3) - 1) * 100)}%` : 'new'];

const segments = {
  id: 'segments', nav: 'The businesses', kicker: 'Business lines', title: 'The US plant is the profit engine; the order book has doubled to ~₹42,100 cr since July',
  blocks: [
    { h: 'USA and the order book' },
    { p: `The order book was ₹23,500 cr (Oct-2025), ₹25,350 cr (May-2026) and ~₹25,750 cr at the Q1FY27 call (27-Jul-2026), about two-thirds US and one-third India; US mills were "booked well through FY28". On 20-Aug-2026 Welspun announced its largest single order: ~US$1.8 bn (~₹17,200 cr) for the US plant, to be executed in FY28-FY29, at prices locked in when the order was signed, with no extra capex beyond the US$200-250 mn programme. The order book rose to US$4.4 bn (~₹42,100 cr), 2.5x FY26 revenue. Management has not disclosed the customer, the tonnage or the margin. The US mid-cycle guide is US$300 of EBITDA per tonne; today it is "much higher" (27-Jul-2026).` },
    { pair: [
      { type: 'column', title: 'Order book: ₹23,500 cr (Oct-25) to ~₹42,100 cr (Aug-26)', unit: '₹ crore (company, at the date stated)', x: ['Oct-25', 'Jan-26', 'May-26', 'Jul-26', 'Aug-26'], series: [{ name: 'Order book', values: [OB['2025-10-30'], OB['2026-01-21'], OB['2026-05-21'], OB['2026-07-27'], OB['2026-08-20']], fmt: 'num' }], labels: 'all', source: 'Q2FY26, Q3FY26, Q4FY26 presentations; Q1FY27 call; exchange filing of 20-Aug-2026 as reported by Outlook Business' },
      { type: 'column', title: 'Line-pipe volume (India + US): 165-265 kt a quarter', unit: 'Sales volume (kt), excluding EPIC', x: QL, series: [{ name: 'Line pipes', values: SQ.map(q => q.linePipeKt), fmt: 'num' }, { name: 'DI pipes', values: SQ.map(q => q.diKt), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q1FY25 = FY25 less Q2-Q4)' },
    ] },
    { h: 'Our business-line build' },
    { exhibit: { type: 'table', title: 'Revenue by business line (₹ crore, before inter-company eliminations) and growth FY26-29E', head: ['Business line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'CAGR FY26-29E'], rows: [
      ...RB.map(lineRow),
      { hl: true, cells: ['**Consolidated revenue (model)**', '**16,770**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${n1((Math.pow(F.sales[2] / 16770, 1 / 3) - 1) * 100)}%**`] },
    ], source: 'FY26: Form AOC-1 (AR FY26). FY27-29E: GAM Research (assumptions.json explains each line); WELCORP.ctx.js checks the lines add to model revenue.' } },
    { h: 'Saudi Arabia: new plants and the EPIC stake' },
    { p: `Welspun's new 100%-owned Saudi plants (LSAW 350 ktpa; DI 250 ktpa with a hot-mould line for pipes above DN 1200) were due in Q2FY27 and are now guided "progressively by Q3" after "minor hiccups" from the regional conflict. Separately, Welspun owns 22% of EPIC (East Pipes Integrated Company for Industry), down from 26.5% after selling 4.5% for SAR 283.46 mn on 9-Jun-2026; the CEO says there will be no further dilution. EPIC earned SAR 621 mn before tax on SAR 2,298 mn revenue in the year to Mar-2026, and its share of profit (₹342 cr in FY26) was 16% of Welspun's pre-tax profit. At SAR ${E.price20260923Sar} (23-Sep-2026) the 22% stake is worth ~₹${n0(SOTP.epicMv)} cr, ₹${n0(SOTP.epicPs)} a Welspun share; at book it sits inside the ~₹1,860 cr of investments.` },
    { h: 'The diversifications: DI pipes, stainless, TMT, Sintex' },
    { exhibit: { type: 'table', title: 'The non-line-pipe businesses earned ~₹20 cr of pre-tax profit on ₹4,451 cr of revenue in FY26', head: ['Business', 'FY26 revenue (₹ cr)', 'FY26 PBT (₹ cr)', 'State at Q1FY27'], wide: [3], rows: [
      ['DI pipes (Welspun DI Pipes)', '2,034', '54', 'Volume 69 kt (+6%); domestic demand under "severe pressure"; capacity shifted to pig-iron exports'],
      ['Stainless bars and pipes (WSSL, 55.17%)', '886', '22', `Volume 6.3 kt (−24%) on weak exports; listed: market value ~₹${n0(wsslMv)} cr at the 30-Sep close (Welspun's stake ~₹${n0(wsslStakeMv)} cr)`],
      ['TMT rebars (Anjar TMT)', '899', '24', 'Volume 47 kt (+18%)'],
      ['Water tanks and plastic pipes (Sintex)', '632', '−81', 'Revenue hit by the water slowdown; still investing in brand and distribution (retailers ~37k from ~19k in two years)'],
    ], source: 'Form AOC-1 (AR FY26); Q1FY27 presentation and call; NSE close for WSSL (₹53.98) × 66.2 cr shares' } },
    { callout: '**So what:** the investment case is the US plant and the order book. The diversifications are small, earn close to nothing and absorb management time; at best they are options on an Indian water-infrastructure recovery.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real but narrow moat (approvals and local plants), no cost advantage',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => [r[0], r[1], r[2]]), source: 'Q1FY27 call; CARE; Annual Report FY26; GAM Research' } },
    { callout: '**Verdict:** Welspun has a moat in qualification (few mills are approved for critical lines) and in geography (plants inside the US and Saudi tariff and local-content walls). It has no moat in cost: steel is bought, and the conversion spread moves with the cycle. When US pipeline demand cools, approvals do not stop prices falling; they only decide who gets the orders. The diversified businesses have no moat.' },
  ],
};

module.exports = { segments, moat };
