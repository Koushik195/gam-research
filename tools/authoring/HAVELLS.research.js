// Havells India report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in HAVELLS.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HAVELLS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, HA, sector, MULT, ALT, epsSep, rating, latest, medTp, EPS_ADJ26, EPS_REP26, segM } = X;
const P2 = require('./HAVELLS.part2'), P3 = require('./HAVELLS.part3'), P4 = require('./HAVELLS.part4'), P5 = require('./HAVELLS.part5'), P6 = require('./HAVELLS.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const cover = {
  headline: 'A strong electricals franchise, de-rated by Lloyd and a costly year',
  lead: `Havells makes switchgear, wires and cables, lighting, fans and appliances, and Lloyd air conditioners: ₹22,528 cr of revenue in FY26, no debt. Revenue has doubled since FY21 but the EBITDA margin has fallen from 15% to ~10%, Lloyd has lost money in four of the last five years, and FY26 EPS before a one-off solar-stake gain was ₹${n2(EPS_ADJ26)}, flat on FY25. Q1FY27 revenue rose 20% but EBITDA fell 9% as advertising doubled. The stock fell from ~₹1,500 a year earlier to ₹${n0(price)} on 30-Sep-2026, ${n1(X.fwdNow)}x our FY28E EPS. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, a little below the street. The street values the stock on **P/E on FY28E EPS** (40-45x). The house rule (its own forward P/E median since 2021, ${n1(HA.med)}x on EPS before one-offs, moved by the appliance and electrical peers' ${pc1(sector)} de-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The multiple is far above today's; on the post-de-rating window (${ALT.post12}x) or the street's 40-45x the value is ₹${tpAt(ALT.post12)} or ₹${tpAt(40)}-${tpAt(45)}.`,
  arguments: [
    { h: 'The core franchise is intact', p: `Switchgear still earns ~23% EBIT margins and cables ~11-13%; together they made 80% of FY26 segment profit. Havells has ~20,700 dealers, 17 plants and no debt, and pays out ~40% of profit. Cables revenue has grown ~22% a year since FY21, and Renewables went from ₹94 cr to ₹314 cr a quarter in a year.` },
    { h: 'But earnings have stalled', p: `EPS before one-offs: ₹23.5 (FY25), ₹${n2(EPS_ADJ26)} (FY26); Q1FY27 profit -15%. Margins have slipped in switchgear (28% to 23%), lighting (19% to 14%) and ECD (17% to 9%) since FY21, and Lloyd lost ₹214 cr in FY26. We model Lloyd at ${segM('lloyd').map(n1).join(' / ')}% and EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'The price already reflects much of this', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, the lowest in five years (median ${n1(HA.med)}x), and in line with peers. Every post-Q1 broker target (₹1,220-1,530; median ₹${n0(medTp)}) is above the 30-Sep price.` },
    { h: 'Valuation: BUY on the rule, with a wide range', p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}. The cross-checks are lower: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The base assumes the market pays close to Havells' own history again; we flag that as the key judgement (a regime break under the house decisions) and show the lower values.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family-run)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether advertising normalises and the EBITDA margin returns above 9%.',
    'Lloyd in the 2027 summer: contribution margin back to double digits, as management expects.',
    'Switchgear exports recovering from the West Asia shipping disruption.',
    'Cable volumes and the new capacity (₹800 cr of FY27 capex); entry of a large cement company into house wires.',
    'Renewables scale-up and the value of the Goldi Solar stake (marked to fair value each quarter).',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 15% in FY21, ~10% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 segment profit: cables and switchgear carry the company', unit: 'Segment EBIT (₹ crore)', x: ['Cables & Wires', 'Switchgears', 'ECD', 'Lighting', 'Renewables', 'Others', 'Lloyd'], series: [{ name: 'EBIT', values: ['cab', 'sw', 'ecd', 'lit', 'ren', 'oth', 'lloyd'].map(k => Math.round(SA.at(-1)[k + 'Res'])), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 5; PL Capital restatement' },
      { type: 'line', title: 'Segment margins since FY21: every consumer line lower', unit: 'Segment EBIT margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Switchgears', values: SA.map(r => Math.round(r.swRes / r.swRev * 1000) / 10), fmt: 'pct' }, { name: 'Cables', values: SA.map(r => Math.round(r.cabRes / r.cabRev * 1000) / 10), fmt: 'pct' }, { name: 'ECD (old basis)', values: SA.map(r => Math.round(r.ecdOldRes / r.ecdOldRev * 1000) / 10), fmt: 'pct' }, { name: 'Lloyd', values: SA.map(r => Math.round(r.lloydRes / r.lloydRev * 1000) / 10), fmt: 'pct' }], labels: 'last', source: 'AR segment notes (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n2(EPS_REP26)} reported in FY26 (₹${n2(EPS_ADJ26)} before one-offs), ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA: ₹474 cr in Q1FY27, -9% YoY on revenue +20%', unit: 'EBITDA (₹ crore, standalone)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Company information updates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(HA.med)}x median since 2021, ${n1(X.fwdAdj.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs (FY26), GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 17-20 Jul-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cables, P3.switchgear, P3.consumer, P3.lloyd, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
