// Kajaria Ceramics report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in KAJARIACER.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KAJARIACER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, LINES, n0, n1, n2, pc1, price, mv, HA, sector, MULT, ALT, epsSep, rating, latest, medTp, medTpQ1, EPS_ADJ, Q1, FY26 } = X;
const P2 = require('./KAJARIACER.part2'), P3 = require('./KAJARIACER.part3'), P4 = require('./KAJARIACER.part4'), P5 = require('./KAJARIACER.part5'), P6 = require('./KAJARIACER.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const cover = {
  headline: 'India\'s tile leader, earning well again on Morbi\'s gas shock',
  lead: `Kajaria makes and sells tiles (89% of revenue), plus bathware and tile adhesives: ₹4,830 cr of revenue in FY26, net cash, and an 18% EBITDA margin after two years at 13-16%. Volumes have been slow (+6%, +3% in FY25-26), but the 2026 Gulf war nearly doubled gas prices in Morbi, where most Indian tiles are made, while Kajaria's plants outside Morbi saw far smaller rises. Morbi raised prices 40-45%, Kajaria 10-11%, and Q1FY27 revenue rose 20% with a 19.6% margin. The stock (₹${n0(price)} on 30-Sep-2026) trades at ${n1(X.fwdNow)}x our FY28E EPS, against a forward median of ${n1(HA.med)}x since 2021. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (post-buyback shares). The street values Kajaria on **P/E** (30-35x FY28E). The house rule (own forward median on EPS before one-offs, moved by the building-materials peers' ${pc1(sector)} de-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The base leans on a history the stock may not regain: on the post-de-rating window (${ALT.post12}x) the value is ₹${tpAt(ALT.post12)}, below today's price.`,
  arguments: [
    { h: 'The leader in a fragmented market', p: 'Kajaria sold 118.5 MSM of tiles in FY26 from eight plants (82.7 MSM of capacity) and outside vendors, through ~1,800 dealers. It has earned a 17-24% ROCE (Screener) without debt for six years, and paid out ~45-50% of profit.' },
    { h: 'Morbi\'s gas shock is Kajaria\'s opportunity', p: `Morbi's landed gas went from ~₹48 to ₹84-88/scm; the branded-unbranded price gap narrowed from ~40% to under 20%. Q1FY27: volume +${n1(Q1.volumeYoY)}%, realisation +${n1(Q1.realisationYoY)}%, EBITDA margin ${n1(Q1.ebitdaMargin)}%. Management guides double-digit volume growth for the rest of FY27 and an 18-19% margin; two new GVT lines (21 MSM) start in Mar-Apr 2027.` },
    { h: 'But the advantage is borrowed', p: 'Kajaria buys a quarter of its tiles from outside vendors and three of its plants are in Morbi. When gas eases and Morbi restocks (HSIE expects a return to pre-war dynamics), the price gap can re-widen. Volume growth has missed management\'s hopes in most recent years; adjacencies (plywood, the UK venture, a fraud at Kerovit) have cost money.' },
    { h: `Valuation: ${rating} on the rule, with a wide range`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The street median target is ₹${n0(medTp)} (₹${n0(medTpQ1)} for notes after Q1). The base assumes the market pays close to Kajaria's own history again; we flag this as a regime break and show the lower values.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance (family-run)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether volume growth reaches double digits and realisation holds as Morbi restocks.',
    'Morbi gas prices and the branded-unbranded price gap through the 2026-27 winter season.',
    'Commissioning of the Srikalahasti (10 MSM, by Mar-2027) and Gailpur (11 MSM, by Apr-2027) GVT lines.',
    'Bathware (Kerovit) now 100% owned: whether 35-40% growth and a better margin show up.',
    'Use of the remaining cash (~₹640 cr net after the buyback, before H1FY27 cash flow).',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const volX = [...SA.map(r => r.fy), ...F.years], volV = [...SA.map(r => r.vol), ...LINES.vol.map(v => Math.round(v * 10) / 10)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: a gas-cost story (13.5% in FY23, 18% in FY26)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Tile volume: +3-6% a year since FY24; we assume +8% a year', unit: 'Tile sales volume (million sq m)', x: volX, series: [{ name: 'Tile volume', values: volV, fmt: 'n1' }], labels: 'all', source: 'Company investor updates and analyst presentation (Mar-2024); GAM estimates FY27-29E' },
      { type: 'line', title: `Realisation: ₹355-364/sq m for six quarters, ₹${n0(Q1.realisation)} in Q1FY27`, unit: 'Tile revenue ÷ tile volume (₹ per sq m)', x: SQ.filter(q => q.realisation).map(q => q.q), series: [{ name: 'Realisation', values: SQ.filter(q => q.realisation).map(q => q.realisation), fmt: 'num' }], labels: 'all', min: 300, source: 'Company investor updates (Q2FY26 derived)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n2(FY26.epsReported)} reported in FY26 (₹${n2(EPS_ADJ[2026])} before one-offs), ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹); FY26 on post-buyback shares', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA margin: 11.3% in Q4FY25, 19.6% in Q1FY27', unit: 'EBITDA margin (%, consolidated)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs (FY25-26), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, May-Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.tiles, P3.adjacencies, P3.gas, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
