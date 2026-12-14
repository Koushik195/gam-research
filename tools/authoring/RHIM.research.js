// RHI Magnesita India report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in RHIM.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens.
const X = require('./RHIM.ctx');
const { F, V, A, C, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, fwdCore, mv, epsCore, epsCoreB, epsCagr, byFY } = X;
const P2 = require('./RHIM.part2'), P3 = require('./RHIM.part3'), P4 = require('./RHIM.part4'), P5 = require('./RHIM.part5'), P6 = require('./RHIM.part6');
const peMult = MULT.base, q1 = C.q1fy27;

const cover = {
  headline: 'RHI Magnesita India: the costly deal is written off and margins are recovering, but pricing power is unproven. Initiate at BUY, with a warning about the size of the target',
  lead: `RHI Magnesita India (RHIM) makes the heat-resistant linings (refractories) that steel, cement and glass furnaces wear out. It is India's largest maker by management's count and 56% owned by the global leader. It overpaid for Dalmia's plants in 2023: ₹${n0(C.impairments.total)} cr of goodwill has been written off in three charges, and EPS before those charges halved from ₹${n1(epsCore[2022])} (FY22) to ₹${n1(epsCoreB)} (FY26). Q1FY27 was better: margin ${q1.marginScreener}%, profit +83%, on price surcharges rather than volume (−6%). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street uses **P/E** (Nuvama 32x, Monarch Networth 28x averaged with EV/EBITDA; median target ₹${n0(medTp)}). Our house rule gives **${peMult}x** (the stock's own ${n1(OWN.med)}x forward-P/E median since Apr-2021 × the peers' ${pc(sector5)} move) on **Sep-28E EPS of ₹${n1(epsSep.base)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}.** Please read that with care. The median includes 2022-25, when investors paid 56-71x for profits that then disappointed. At the multiple paid since April 2025 the answer is ₹${n0(altTp.postBreak)} (${pc((altTp.postBreak / price - 1) * 100)}), and at brokers' 28-32x it is ₹${n0(altTp.mncl)}-${n0(altTp.nuvama)}. The rating is BUY on each; the size of the upside is not certain. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A consumable with a strong position', p: `Refractories are about 3% of a steelmaker's cost but stop the furnace if they fail. RHIM claims ~32% of steel and ~40% of cement refractories. A third of revenue comes from contracts where it manages the customer's linings per tonne of steel.` },
    { h: 'The deal damage is now in the numbers', p: `All the Dalmia goodwill is gone from the books. Net cash was ₹${q1.netCash} cr in June 2026 (company basis) and FY26 operating cash flow was ₹${n0(A.cfo[b])} cr, about 5% of the market value.` },
    { h: 'Margins are the whole debate', p: `Margin fell from 19.5% (FY22) to 11.0% (FY26) as rivals added plants. We assume {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, below Monarch Networth. Each point of margin is worth about ₹${n1(F.sales[1] * 0.01 * 0.74 / F.shares)} of FY28E EPS, or ${Math.round(F.sales[1] * 0.01 * 0.74 / F.shares / F.eps[1] * 100)}%.` },
    { h: 'Valuation: cheap against its past, not against its returns', p: `At ₹${n0(price)} RHIM trades at ${n1(fwd27)}x FY27E and ${n1(fwdNow)}x FY28E EPS, near the bottom of its five-year range. But return on equity is only {{F.roe.1|pct}} in FY28E, and our DCF (₹${n0(Math.round(mv('dcf').value / 5) * 5)}) sits below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does the margin hold near 13% once magnesite and gas costs rise? Do tonnes grow again?',
    'Coke-oven refractories: final contract for 30,000+ tonnes (price still being settled in August) and first deliveries in the second half of FY27.',
    'Own quartzite mines and the MINPRO recycling venture (start-up planned for Q4FY27): the first evidence of lower raw-material cost.',
    'New CEO Pankaj Malhan\'s first full plan; first reports by the new auditor, B S R & Co.',
    'New capacity from rivals (management names Calderys and IFGL): whether pricing worsens.',
  ],
};

const coreY = [2021, 2022, 2023, 2024, 2025, 2026], r1 = v => Math.round(v * 10) / 10;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Tonnes jumped with the 2023 deals, then slowed', unit: 'Shipments (thousand tonnes)', x: SA.map(a => a.fy), series: [{ name: 'Shipments', values: SA.map(a => a.vol), fmt: 'num' }], labels: 'all', source: 'Company presentations (Jun-2023 to May-2026)' },
      { type: 'line', title: 'Quarterly margin: back to 13.6% in Q1FY27', unit: 'EBITDA margin (%, before other income)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Reported EPS was wiped out three times by write-offs', unit: '₹ per share', x: coreY.slice(1).map(y => 'FY' + (y - 2000)), series: [{ name: 'Reported', values: [16.7, -27.9, -4.9, 9.8, -18.5], fmt: 'n1' }, { name: 'Before exceptional items', values: coreY.slice(1).map(y => r1(epsCore[y])), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY22-26 (basic EPS); GAM Research' },
      { type: 'column', title: `Our EPS: from ₹${n1(epsCoreB)} to ₹${n1(F.eps[2])} in three years`, unit: 'EPS before exceptional items (₹)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [r1(epsCoreB), ...F.eps.map(r1)], fmt: 'n1' }], labels: 'all', source: 'Annual report FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Price per tonne rose 12% in a year: surcharge and mix', unit: 'Average realisation (₹ thousand per tonne)', x: QL, series: [{ name: 'Realisation', values: SQ.map(q => r1(q.realisation / 1000)), fmt: 'n1' }], labels: 'all', min: 60, source: 'Company presentations' },
      { type: 'column', title: 'Profit per tonne is recovering from a low base', unit: 'EBITDA (₹ per tonne shipped)', x: QL, series: [{ name: 'EBITDA per tonne', values: SQ.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA; company shipments' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x at ₹385 against a ${n1(OWN.med)}x median`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: fwdCore.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdCore.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNP.med, text: `Since Apr-2025: ${n1(OWNP.med)}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth weekly close, so the last point is not 30-Sep-2026); GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} is far above the street`, unit: `₹ per share; price ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM at the post-Apr-2025 multiple', 'GAM (base, house rule)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), altTp.postBreak, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base, house rule)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Monarch Networth (13-Aug-2026); Nuvama (1-Jun-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.revenue, P3.costs, P3.plants, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.related, P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
