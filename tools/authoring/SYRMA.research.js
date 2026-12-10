// Syrma SGS report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// verticals, PCB and new ventures, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SYRMA.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SYRMA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, OWN, OWN12, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, LINES } = X;
const P2 = require('./SYRMA.part2'), P3 = require('./SYRMA.part3'), P4 = require('./SYRMA.part4'), P5 = require('./SYRMA.part5'), P6 = require('./SYRMA.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A better EMS business than two years ago, priced above anything it has sustained since listing',
  lead: `Syrma SGS makes electronic boards and products for ~350 customers across automotive, industrial, consumer, healthcare and IT: ₹4,819 cr of FY26 revenue, a quarter exported, at an 11.3% operating margin. FY26 profit to owners nearly doubled and Q1FY27 revenue rose 67%; management guides 35%+ growth this year and 30-35% after, with a bare-PCB plant from April 2027. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, close to the street. The street values the stock on **P/E on FY28E EPS** (45-52x). Syrma listed in August 2022, so the house rule uses its own forward P/E median since listing (${n1(OWN.med)}x from Dec-2022), adjusted for the ${pc1(sector)} same-window move of the EMS and appliance peers: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The stock rose ~20% in September to ₹${n0(price)}, above every published broker target (median ₹${n0(medTp)}).`,
  arguments: [
    { h: 'The mix fixed the margin', p: `After a consumer-heavy FY24 (6.4% margin, negative cash flow), management capped consumer at ~30% of sales and pushed exports (~₹1,200 cr, +41%), own designs (ODM ₹825 cr, +82%), MedTech and defence. Operating margin rose to 11.3% in FY26; Q1FY27 was 10.2% as consumer and component costs rose. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth is broad and well funded', p: `Every vertical grew in Q1FY27 (auto +78%, healthcare +100%, IT +199%); the order book was ₹6,770 cr. The ₹1,000 cr QIP (Aug-2025) left net cash of ₹467 cr at Mar-2026. We model revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}}, including ₹${n0(LINES.pcb[1])} cr of PCB sales in FY28E.` },
    { h: 'More of the profit belongs to partners', p: 'Johari MedTech (51%), Elcome (60%, ₹152 cr owed for the rest), the PCB JV (75%) and the Elemaster and Kaga JVs (60%) mean minorities already took 8% of FY26 profit. The PCB plant (~₹1,600 cr over 3-5 years, half subsidised) dilutes returns before it adds to them, and inventory built against component shortages cut net cash to ₹122 cr by Jun-2026.' },
    { h: 'Valuation: the rule says SELL; so, at this price, does the street', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS. Its forward P/E median is ${n1(OWN.med)}x since Dec-2022 and ${n1(OWN12.med)}x over the last 12 months (${ALT.last12}x and ~₹${n0(tpAt(ALT.last12))} with the same-window move). EV/EBITDA gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)}. The brokers' own 45-52x on our EPS give ₹${n0(tpAt(45))}-${n0(tpAt(52))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether growth stays above the 35% guidance and the margin returns to the 10.5-11% range.',
    'Release of the strategic inventory built in Q1FY27 (management expects component supply to normalise by end-CY26) and net cash.',
    'PCB plant: equipment from October 2026, power-on January-March 2027, commercial production from April 2027 and first ECMS claims.',
    'Series production for global auto and industrial clients onboarded in FY25-26 (management: FY28) and the Kaga and Elemaster JVs.',
    'Any equity raise under the enabling ₹1,000 cr QIP resolution, or new deals (solar inverters, semiconductors with a partner).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const COL = { auto: '#1f5fa8', consumer: '#cf8f1f', healthcare: '#2a9d6f', industrial: '#7a4fb3', itRail: '#b4232a' };
const VN = { auto: 'Automotive', consumer: 'Consumer', healthcare: 'Healthcare', industrial: 'Industrial', itRail: 'IT & railways' };
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Five verticals; consumer down from 40% to 30% of revenue', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: Object.keys(VN).map(k => ({ name: VN[k], values: SA.map(a => a[k]), fmt: 'num', color: COL[k] })), minLabel: 300, source: 'Company presentations (industry segment)' },
      { type: 'column', title: 'Quarterly revenue nearly doubled in two years', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.total), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Operating margin: 6.4% (FY24) to 11.3% (FY26); ~11% ahead', unit: 'EBITDA margin excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 13, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹6.0 in FY24, ₹16.5 in FY26, ₹{{F.eps.2|n1}} in FY29E', unit: 'EPS (₹, owners)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Cash flow turned positive in FY25-26 after three negative years', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Dec-2022; ${n1(X.fwdNow)}x at the as-of close`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every weekly close); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 30/31-Jul-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.capacity, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
