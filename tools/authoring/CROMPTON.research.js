// Crompton Greaves Consumer Electricals report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in
// CROMPTON.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CROMPTON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, HA, sector, MULT, ALT, epsSep, rating, latest, medTp, EPS_ADJ26, EPS_REP26, segM } = X;
const P2 = require('./CROMPTON.part2'), P3 = require('./CROMPTON.part3'), P4 = require('./CROMPTON.part4'), P5 = require('./CROMPTON.part5'), P6 = require('./CROMPTON.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const m = (r, k) => Math.round(r[k + 'Res'] / r[k + 'Rev'] * 1000) / 10;

const cover = {
  headline: 'A fans-and-pumps leader at a record-low multiple, after a clean-up year',
  lead: `Crompton is India's leading ceiling-fan and residential-pump brand, with water heaters, lighting and 75% of the kitchen-appliance maker Butterfly: ₹8,096 cr of revenue in FY26, net cash, no promoter. FY26 showed a loss (EPS −₹${n2(-EPS_REP26)}) only because Crompton wrote down ₹716 cr of the goodwill and brands it paid for Butterfly; before exceptional items EPS was ₹${n2(EPS_ADJ26)}, below FY22's ₹9.34. Q1FY27 revenue rose 12% and profit 15%, and management set an 11-12% EBITDA-margin goal for FY29. The stock fell to ₹${n0(price)} on 30-Sep-2026, ${n1(X.fwdNow)}x our FY28E EPS, the lowest in five years. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, a little below the street. The street values the stock on **P/E on FY28E EPS** (28-32x). The house rule (its own forward P/E median since 2021, ${n1(HA.med)}x on EPS before exceptional items, moved by the appliance and electrical peers' ${pc1(sector)} de-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Most of the upside is re-rating; on the post-de-rating window (${ALT.post12}x) or the street's 28-32x the value is ₹${tpAt(ALT.post12)} or ₹${tpAt(28)}-${tpAt(32)}, still above the price.`,
  arguments: [
    { h: 'The core franchise is intact', p: `ECD (fans, pumps, water heaters, appliances) earned ₹809 cr of segment EBIT in FY26, 80% of the total, and gained share in fans, pumps, water heaters and coolers over FY23-26. The business runs on negative working capital, spends ~₹100 cr a year of capex and generates ~₹650-750 cr of operating cash.` },
    { h: 'But earnings have gone nowhere for five years', p: `EPS before exceptional items: ₹9.34 (FY22), ₹7.28, ₹6.84, ₹8.64, ₹${n2(EPS_ADJ26)} (FY26). The ECD margin fell from 19.7% (FY21) to 13.3% (FY26); Butterfly, bought for ~₹1,914 cr, earned ₹57 cr of EBIT. We model ECD at ${segM('ecd').map(n1).join(' / ')}% and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'The price already assumes little', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, against a five-year forward median of ${n1(HA.med)}x and a discount to every peer. Every post-Q1 target in our sources (₹290-410; median ₹${n0(medTp)}) is above the 30-Sep price.` },
    { h: 'Valuation: BUY on the rule, and on the street\'s multiples', p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}. The cross-checks are lower but above the price: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The base assumes the market pays close to Crompton's own history again; we flag that as a regime break and show the lower values.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (no promoter)', v: 'GREEN' },
    { k: 'Capital allocation (Butterfly)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): solar-rooftop revenue (~₹450 cr order book to execute in 6-8 months) and whether price rises hold the margin.',
    'The 2027 summer: Q4 and Q1 are the peak quarters (₹2,283 cr in Q4FY26 and ₹2,235 cr in Q1FY27 vs ₹1,898-1,916 cr in Q2-Q3FY26).',
    'BLDC and premium fans (BLDC +44-45% in Q1FY27); BEE 2.0 pushing out small makers.',
    'Butterfly: growth at a better margin, and any revived merger plan.',
    'Use of cash: the ~35% payout goal allows a buyback; the greenfield plant (~₹350 cr) is the only large capex.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 15% in FY21, 10-11.5% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 segment profit: ECD carries the company', unit: 'Segment EBIT (₹ crore)', x: ['ECD', 'Lighting', 'Butterfly'], series: [{ name: 'EBIT', values: ['ecd', 'lit', 'bfly'].map(k => Math.round(SA.at(-1)[k + 'Res'])), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'line', title: 'Segment margins since FY21: ECD down six points', unit: 'Segment EBIT margin (%)', x: SA.map(r => r.fy), series: [{ name: 'ECD', values: SA.map(r => m(r, 'ecd')), fmt: 'pct' }, { name: 'Lighting', values: SA.map(r => m(r, 'lit')), fmt: 'pct' }, { name: 'Butterfly', values: SA.map(r => (r.bflyRev ? m(r, 'bfly') : null)), fmt: 'pct' }], labels: 'last', source: 'AR segment notes (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before exceptional items: ₹9.34 (FY22), ₹${n2(EPS_ADJ26)} (FY26), ₹${n2(F.eps[2])} (FY29E)`, unit: 'EPS (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS before exceptional items', values: [9.34, 7.28, 6.84, 8.64, EPS_ADJ26, ...F.eps.map(v => Math.round(v * 100) / 100)], fmt: 'n2' }], labels: 'all', source: 'AR FY22 and FY26; Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA: ₹224 cr in Q1FY27 vs ₹192 cr a year earlier', unit: 'EBITDA (₹ crore, consolidated)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 7-25 Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ecd, P3.lighting, P3.butterfly, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
