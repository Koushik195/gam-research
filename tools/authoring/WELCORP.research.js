// Welspun Corp report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, businesses and order book, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in WELCORP.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./WELCORP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, OWN, OWNB, sector, MULT, ALT, epsSep, rating, latest, medTp, medPost, tpAt, SOTP, streetPe, C } = X;
const P2 = require('./WELCORP.part2'), P3 = require('./WELCORP.part3'), P4 = require('./WELCORP.part4'), P5 = require('./WELCORP.part5'), P6 = require('./WELCORP.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'The best line-pipe cycle in a decade, already in the price three times over',
  lead: `Welspun Corp makes large-diameter steel pipe for oil, gas and water lines in India, the US and (from FY27) Saudi Arabia, and owns 22% of the Saudi pipe maker EPIC. The US gas-pipeline boom (LNG exports, power for AI data centres) has lifted operating EBITDA from ₹494 cr in FY23 to ₹2,236 cr in FY26 and ₹692 cr in Q1FY27; a ~US$1.8 bn US order in August took the order book to ~₹42,100 cr, 2.5x FY26 revenue. The stock went from ~₹850 in April to ₹${n0(price)} on 30-Sep. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (FY27E includes a ₹548 cr EPIC gain). The house rule (own forward P/E median since April 2021 on EPS before one-offs, ${n1(OWN.med)}x, moved by the ${pc1(sector)} five-year move of the steel-pipe peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Flag: the stock re-rated in 2026 (regime break); on the post-break window the method gives ~₹${n0(tpAt(ALT.postBreak))}, still far below the price, while the street's post-order median is ₹${n0(medPost)}.`,
  arguments: [
    { h: 'A real franchise in a real up-cycle', p: 'Few mills can make 56-inch LSAW pipe for critical lines, and Welspun makes it inside the US Section 232 wall. US revenue rose from ₹3,732 cr (FY25) to ₹6,365 cr (FY26) at a ~17% pre-tax margin; US mills are booked through FY28 and the new US$1.8 bn order runs over FY28-29. New US (HFIW, LSAW) and Saudi (LSAW, DI) mills arrive in FY27. ROCE was 22-23% and the company is net cash (₹2,336 cr at Jun-2026).' },
    { h: 'Peak-cycle margins, and a history that says so', p: `Profit to owners fell from ₹768 cr (FY21) to ₹207 cr (FY23) in the last downturn. US EBITDA per tonne is "much higher" than management's own US$300 mid-cycle guide, FY30 is unbooked, Saudi rivals are building plants, and the Indian DI, stainless, TMT and Sintex businesses made ~₹20 cr of pre-tax profit on ₹4,451 cr of revenue in FY26. We model margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; the bear case cuts Sep-28E EPS to ₹${n2(epsSep.bear)}.` },
    { h: 'Reported profit needs reading with care', p: 'FY25 profit included ₹843 cr of pre-tax gains from selling stakes (Nauyaan Shipyard, EPIC) and Q1FY27 a ₹548 cr gain on another 4.5% of EPIC, booked in other income. EPIC\'s share of profit is ~16% of pre-tax profit. Six days after the record order, the promoter group and the CEO were named as sellers in a ₹1,433 cr block deal.' },
    { h: `Valuation: the rule says ${rating}`, p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS. Its forward P/E before one-offs was 5-12x for most of 2021-25 (median ${n1(OWN.med)}x) and ${n1(OWNB.med)}x since April-2026. ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}, EPIC at market ₹${n0(SOTP.value)}. The street's post-order median (₹${n0(medPost)}) implies ~${n1(streetPe)}x our EPS: the market is paying for the cycle to last.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): US execution, EBITDA run-rate against the ₹2,850 cr FY27 guide, and the board\'s plan for surplus cash.',
    'Commissioning of the Saudi LSAW and DI plants (guided progressively by Q3FY27) and the US LSAW mill (by end-FY27).',
    'New US orders for FY29-30 and pricing on them; Saudi order wins (Aramco gas grid, East-West lines, water).',
    'Any change in US Section 232 or anti-dumping duties; the Saudi DI anti-dumping decision.',
    'Further EPIC sell-downs (management: none planned) or new diversification spending.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹494 cr (FY23) to ₹2,236 cr (FY26)', unit: 'EBITDA excl. other income (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Operating EBITDA', values: SA.map(a => a.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'US revenue: ₹3,732 cr (FY25) to ₹6,365 cr (FY26), 38% of the total', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'USA', values: [3732, 6365], fmt: 'num' }, { name: 'India', values: [9340, 10142], fmt: 'num' }, { name: 'Rest of world', values: [906, 264], fmt: 'num' }], labels: 'all', source: 'Annual Report FY26, note 49 (geographical revenue)' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: ₹23,500 cr (Oct-25) to ~₹42,100 cr (Aug-26)', unit: '₹ crore', x: ['Oct-25', 'Jan-26', 'May-26', 'Jul-26', 'Aug-26'], series: [{ name: 'Order book', values: [23500, 23600, 25350, 25750, 42100], fmt: 'num' }], labels: 'all', source: 'Company presentations and calls; 20-Aug-2026 filing as reported by Outlook Business' },
      { type: 'line', title: 'Operating margin by quarter: 11.9% (Q1FY25) to 17.0% (Q1FY27)', unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.screenerEbitda / q.sales * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before one-offs (FY25 and FY27E carry stake-sale gains)', unit: 'EPS (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(X.epsR[y] * 10) / 10), fmt: 'n1' }, { name: 'Before one-offs', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(X.epsB[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in (Profit for PE / EPS); GAM estimates' },
      { type: 'line', title: `Forward P/E before one-offs: 5-12x for years, ~25x now; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, as the house forwardMedian); FY23 trough dates left out; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'The share price trebled between April and September 2026', unit: '₹ per share (weekly close)', x: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[0]), series: [{ name: 'Welspun Corp', values: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', source: 'Screener.in weekly prices to 30-Sep-2026' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest target per broker on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports 28-Jul to 3-Sep-2026; median ₹${n0(medTp)} (₹${n0(medPost)} post-order); GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
