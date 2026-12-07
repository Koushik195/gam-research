// Apar Industries report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in APARINDS.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./APARINDS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, latest, medTp, segM, tpAt, POST, sectorB, Q1, qipPerShare } = X;
const P2 = require('./APARINDS.part2'), P3 = require('./APARINDS.part3'), P4 = require('./APARINDS.part4'), P5 = require('./APARINDS.part5'), P6 = require('./APARINDS.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const fy26 = SA.at(-1);

const cover = {
  headline: 'A world-scale conductor and cable franchise, priced as if Q1FY27 were the new normal',
  lead: `Apar makes aluminium and copper conductors for power lines (52% of FY26 gross segment revenue), transformer and speciality oils (22%) and power, telecom and speciality cables (25%): ₹22,902 cr of revenue in FY26, ~30% exported, EPS ₹243 (₹233 on the post-QIP share count). Q1FY27 EPS was ₹116 (₹65 a year earlier); ~₹${n0(X.oilWindfall * 0.75 / 4.0174)} a share of it was an oil-inventory gain that CARE does not expect to be sustained and management would not guide on. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E on 4.19 cr shares, below the street for FY28E. The street values Apar on **P/E on FY28E / Mar-28E earnings** (PL: 40x conductors and cables, 16x oils). The house rule (the stock's own forward P/E median since 2021, ${n1(FM.median)}x, moved by the cable peers' ${pc1(sector)}) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} The stock re-rated from 4-11x to 25-40x forward earnings over 2023-24; on the post-2023 window the same method gives ${ALT.post}x (₹${tpAt(ALT.post)}), on the window since 2024 ${ALT.post2}x (₹${tpAt(ALT.post2)}), and at the street's 40x our EPS gives ₹${tpAt(40)}. The price is above every broker target we found (post-Q1 median ₹${n0(medTp)}).`,
  arguments: [
    { h: 'A real, global franchise', p: `The world's largest aluminium-conductor maker and India's largest transformer-oil supplier (CARE, 9-Sep-2026); premium conductors (HTLS, AL59, copper, OPGW) are ${Q1.premiumPct}% of the division; the conductor order book reached ₹${n0(Q1.cdOrderBook)} cr in Jun-2026 (57% export) after ₹2,800 cr+ of US and European utility orders; CARE upgraded the company to AA after the QIP.` },
    { h: 'Q1FY27 flatters the run-rate', p: `Oil EBITDA was ₹${Q1.oilEbitda} cr (₹${n0(Q1.oilPerKl)}/KL) against ₹84-105 cr a quarter in FY26: base oil bought on lagging contracts and sold at spot-linked prices after gas oil spiked. Conductor volume fell ${Math.abs(Q1.cdVolYoY)}%. We put oil back at 6.8% margin from FY28E and conductors at ~₹47,000/MT (guidance ₹35-36k + tailwinds), so EPS grows {{F.epsGrowth.0|chg}} in FY27E and {{F.epsGrowth.1|chg}} in FY28E.` },
    { h: 'Cables are the growth engine', p: `Cable revenue ₹${n0(fy26.cbRev)} cr in FY26 (+26%), margin ${n1(segM('cb')[0])}% in our forecasts (guide 10-11%); US data-centre approvals (Meta, Microsoft, Google via contractors) and ₹850 cr of FY27 capex. We model +{{as.segments.2.growth.0|pct}} / +{{as.segments.2.growth.1|pct}} / +{{as.segments.2.growth.2|pct}}; cables become ~${Math.round(F.seg.cb.adjEbitda[2] / X.divE(2) * 100)}% of division EBITDA by FY29E.` },
    { h: 'Valuation: the rule says SELL, and so does the street\'s arithmetic', p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x. EV/EBITDA gives ₹${n0(mv('ev').value + qipPerShare)} and the DCF ₹${n0(mv('dcf').value + qipPerShare)} (both incl. ₹${n0(qipPerShare)}/share of QIP cash). The house multiple is low partly because the 2021-22 window priced in no growth; we flag the regime break, but even the post-break windows and every broker target we found (₹10,740-15,400) sit below ₹${n0(price)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Balance sheet (LC acceptances)', v: 'AMBER' },
    { k: 'Earnings quality (Q1 oil gain)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the oil gain reverses as gas oil eased, and whether conductor clearances (deferred in Q1) come back.',
    'Deployment of the ₹2,472 cr QIP money: acceptances and interest cost should fall from Q2.',
    'US trade policy: Section 232 (50% on aluminium conductors) and Section 301 terms for India; shipments of the US and European utility orders.',
    'Domestic transmission and HVDC ordering (conductors and transformer oil follow the HVDC awards in FY27-FY28).',
    'Commissioning of the ₹1,500 cr FY27 capex, mainly cables for India and US data centres.',
  ],
};

const STL = latest.concat(X.ST.filter(s => !s.current)).slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: one step up in FY23, an oil spike in FY27E', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 12, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 division EBITDA: conductors half, cables a third', unit: 'Division EBITDA post open-period forex (₹ crore)', x: ['Conductors', 'Cables', 'Oils', 'Others'], series: [{ name: 'EBITDA', values: [fy26.cdEbitda, fy26.cbEbitda, fy26.oilEbitda, fy26.othEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 earnings-call update (28-May-2026)' },
      { type: 'line', title: 'Division margins: conductors 3.5% (FY21) to 8-11%; cables ~10%', unit: 'Division EBITDA margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Conductors', values: SA.map(r => Math.round(r.cdEbitda / r.cdRev * 1000) / 10), fmt: 'pct' }, { name: 'Oils', values: SA.map(r => Math.round(r.oilEbitda / r.oilRev * 1000) / 10), fmt: 'pct' }, { name: 'Cables', values: SA.map(r => Math.round(r.cbEbitda / r.cbRev * 1000) / 10), fmt: 'pct' }], labels: 'last', source: 'Company investor updates FY21-FY26' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹42 in FY21, ₹167 in FY23, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹; FY26 on post-QIP shares)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Oil EBITDA: ₹81-105 cr a quarter, then ₹329 cr in Q1FY27', unit: 'Oil division EBITDA (₹ crore)', x: QL, series: [{ name: 'Oil EBITDA', values: SQ.map(q => q.oilEbitda), fmt: 'num' }], labels: 'all', source: 'Company earnings-call updates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(X.house.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)}${s.current ? '' : '-' + s.date.slice(2, 4)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes (Nov-2025 to Jul-2026); post-Q1 median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.conductors, P3.oils, P3.cables, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
