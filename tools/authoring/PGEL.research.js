// PG Electroplast report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, verticals, new capacity and incentives, moat, Q1FY27 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in PGEL.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PGEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, OWN, OWNB, sector, subsets, MULT, ALT, epsSep, rating, latest, medTp, tpAt, LINES } = X;
const P2 = require('./PGEL.part2'), P3 = require('./PGEL.part3'), P4 = require('./PGEL.part4'), P5 = require('./PGEL.part5'), P6 = require('./PGEL.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'The AC maker brands rely on, priced for a recovery its own history does not support',
  lead: `PG Electroplast makes room air conditioners, washing machines and plastic parts for 70+ brands: ₹5,288 cr of FY26 revenue, 62% of it ACs, at a 7.3% operating margin. FY26 was a washed-out AC year (profit −33%); Q1FY27 bounced back (revenue +35%, profit +13%) and management talks of 25-30% growth in FY27-28 as washing-machine, refrigerator and compressor plants fill up. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below the two brokers that publish numbers. The street values the stock on **P/E on FY28E EPS** (40-48x). The house rule (its own forward P/E median since April 2021, ${n1(OWN.med)}x, adjusted for the ${pc1(sector)} five-year move of the appliance peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The median mixes 2021-24, when the stock traded at 13-20x, with the 50-130x of 2024-26; since the April-2024 re-rating the same method gives ~₹${n0(tpAt(ALT.postBreak))}, above the street's ₹${n0(medTp)} median. Read this SELL as the rule's verdict on a re-rated stock, flagged as a regime break.`,
  arguments: [
    { h: 'A real franchise in outsourced ACs, now widening', p: `PG Electroplast made ~1.75 mn AC sets in FY26 (~11-12% of India's AC output, the largest outsourced share) and has not lost an AC client in five years. Washing machines grew 52% in FY26 and 67% in Q1FY27 on a new 1.8 mn plant; refrigerators (1.2 mn, Sri City) and rotary compressors (2 mn, Supa) start in Q4FY27. We model revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}}: ACs ₹${n0(LINES.rac[0])} cr in FY27E and new lines ₹${n0(LINES.newLines[1])} cr in FY28E.` },
    { h: 'Thin, negotiated margins, propped by incentives', p: `Brands pay a fixed rupee amount per unit, so copper and the rupee squeeze the percentage margin until prices are reset. Operating margin was 9.9% in FY25, 7.3% in FY26 and 7.3% in Q1FY27. FY26 included ₹135 cr of government incentives (35% of operating EBITDA; ₹91 cr a state grant covering FY22-25 investment); excluding them the margin was ~4.8%. The white-goods PLI scheme ends with FY27. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth bought with shareholders\' money', p: 'Free cash flow was negative in every year from FY22 to FY26 (−₹1,653 cr in total). Two QIPs (₹2,000 cr) and a 5.3% promoter sale funded the build-out; ROE fell to 6.6% in FY26. Management now promises to "sweat" assets; FY27 capex ~₹400 cr. Weather, channel inventory and one or two brands\' sourcing decisions still decide each year.' },
    { h: 'Valuation: the rule says SELL; the street pays for the recovery', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS. Its forward P/E was 13-20x in FY22-24 and 50-130x in FY25-26 (median ${n1(OWN.med)}x since Apr-2021, ${n1(OWNB.med)}x since Apr-2024). The rule's ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA gives ₹${n0(mv('ev').value)} and the DCF only ₹${n0(mv('dcf').value)} (working capital eats the cash). Brokers: ₹675-780 (median ₹${n0(medTp)}). We publish the rule and flag the break.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the weak off-season quarter (Q2FY26 profit ₹3 cr) and how much commodity cost has been passed on.',
    'Mass production at the Supa compressor plant (targeted December 2026 / January 2027) and the decision on a second 2 mn line (April-May 2027).',
    'Commercial production at the Sri City refrigerator plant in Q4FY27 and the anchor customer\'s volumes.',
    'The summer of 2027 (Q4FY27 and Q1FY28): channel inventory, prices and outsourcing orders for the season.',
    'Recognition and receipt of incentives: ₹71 cr of PLI for FY26 (management: in FY27) and the ₹91 cr PSI-2019 receivable.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const fwdX = X.fwd.map(x => x[0]), fwdV = X.fwd.map(x => x[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Products (ACs, washing machines, coolers) went from 23% to 76% of revenue', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Products', values: SA.map(a => a.products), fmt: 'num' }, { name: 'Plastic moulding & others', values: SA.map(a => Math.round(a.plastic + a.moulds)), fmt: 'num' }, { name: 'Electronics', values: SA.map(a => a.electronics), fmt: 'num' }], minLabel: 300, source: 'AR FY26 page 21 (vertical revenue FY20-FY26)' },
      { type: 'column', title: 'Room ACs by quarter: the season decides the year', unit: 'RAC revenue (₹ crore)', x: QL.slice(2), series: [{ name: 'Room ACs', values: SQ.slice(2).map(q => q.rac), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls; Q3FY25-Q4FY25 back-calculated from reported growth' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Operating margin: back to ~8-8.5%, not to FY25\'s 9.9%', unit: 'EBITDA margin excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 11, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹10.2 in FY25, ₹6.9 in FY26, ₹{{F.eps.2|n1}} in FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex far above operating cash since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 13-20x to FY24, 50-130x after; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdX, series: [{ name: 'Forward P/E', values: fwdV, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, as the house forwardMedian); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 28-May to 10-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.capacity, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
