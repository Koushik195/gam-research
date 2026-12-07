// Voltas report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, Voltbek, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in VOLTAS.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./VOLTAS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, C, Q1, n0, n1, n2, pc, pc1, price, mv, HB, HR, sectorDr, MULT, ALT, epsSep, rating, latest, medTp, segM } = X;
const P2 = require('./VOLTAS.part2'), P3 = require('./VOLTAS.part3'), P4 = require('./VOLTAS.part4'), P5 = require('./VOLTAS.part5'), P6 = require('./VOLTAS.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tpRep = Math.round(ALT.reported * epsSep.base / 5) * 5;
const epsPerUcpPt = (F.seg.ucp.revenue[1] + F.seg.ucp.revenue[2]) / 2 * 0.01 * (1 - 0.255) / F.shares;

const cover = {
  headline: 'The room-AC leader at a cyclical low: share is up, margin has to follow',
  lead: `Voltas, the Tata group's air-conditioning company, sells more room ACs than anyone in India (17.3% of retail volume in Apr-Jun 2026, ~4 points ahead of No. 2) and also builds MEP projects in India and the Middle East. FY26 was a bad year: a cool summer and buyers waiting for the GST cut took the room-AC margin to 3.2% and EPS to ₹${n2(A.eps[b])}, less than half of FY25's ₹25.43. Q1FY27 was the rebound (RAC volume +45%, EPS ₹${n2(Q1.eps)}, +52%), yet the stock fell to ₹${n0(price)} by ${X.ASOF_TXT}, below every broker's target. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below the street because we let the AC margin recover only to 7% by FY29E. The street values Voltas on **P/E on FY28E** (37-45x) or a SOTP built on it. The house rule (its own forward P/E median since Apr-2021 on EPS before exceptional items, ${n1(HB.med)}x with the trough years FY24 and FY26 left out, moved by the ${pc1(sectorDr)} de-rating of appliance and electrical peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The call rests on how FY23 is treated: on reported EPS (FY23 a trough year too) the multiple is ${ALT.reported}x and the value ₹${n0(tpRep)}, a HOLD.`,
  arguments: [
    { h: 'The leader is gaining share again', p: `Voltas's retail share of room ACs fell to 15.9% in FY26 and rose to 17.3% in Apr-Jun 2026 (18.6% in July), with volume up 45% against an industry up 20-22% (primary). It sold 1 mn ACs in 81 days from plants at Pantnagar and Chennai that now run near full. A Tata brand, a dealer network deep into small towns and in-house capacity make it the default AC for first-time buyers.` },
    { h: 'Margin, not volume, decides the earnings', p: `The room-AC segment earned 13.8% in FY21, 8.3-8.5% in FY23-FY25 and 3.2% in FY26; Q1FY27 was 5.3% at the peak of the season. Management aims for 7%+ over about eight quarters but says share comes first. We model {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}}; each point of UCP margin is worth ~₹${n1(epsPerUcpPt)} of Sep-28E EPS (~₹${n0(epsPerUcpPt * MULT.base)} a share at our multiple).` },
    { h: 'Projects and Voltbek are the drags to watch', p: `International projects cost ₹244 cr (FY23 provision) and a ₹328 cr segment loss (FY24); FY26 was clean (7.4% margin) and the Sidra guarantees were cancelled after a court award in Q1FY27, but the Middle East conflict has delayed new orders (EMPS revenue −27% in Q1). Voltbek, the 49% appliance JV with Arçelik, keeps gaining share (washing machines 9.4%) and keeps losing money: Voltas's share was −₹130.6 cr in FY26 (~₹3 of EPS). We assume it shrinks to −₹${n0(-X.AJ.jvShare[2])} cr by FY29E.` },
    { h: 'Valuation: cheap on the house rule, fair on a stricter reading', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E and ${n1(X.sepNow)}x Sep-28E EPS, against a forward median of ${n1(HB.med)}x since Apr-2021 (on EPS before exceptional items) and street multiples of 37-45x. Our ${MULT.base}x gives {{dcf.tp|inr}}, above the street median target (₹${n0(medTp)}). The base keeps the Apr-2021 to Mar-2022 weeks, when the stock traded at ~104x FY23 EPS before the overseas provision; without them (since Apr-2023) the multiple is ${ALT.since23}x and the value ₹${n0(Math.round(ALT.since23 * epsSep.base / 5) * 5)}. The DCF (₹${n0(mv('dcf').value)}) does not support today's price at all: the stock is a bet on margin recovery.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (Tata)', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the room-AC margin in the lean quarter (−3.8% a year earlier) and whether EMPS revenue stops falling.',
    'Summer 2027: the March and June quarters set the year; FY25 (heatwave) and FY26 (cool, early monsoon) show the range.',
    'Definitive agreement and investment for the Atomberg compressor JV (2.8 mn compressors; production in ~18 months).',
    'Voltbek: EBITDA breakeven, now pushed out by a few quarters.',
    'International project orders once the Middle East settles; any recovery on the terminated FY23 contracts after the Sidra court award.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Room ACs are two-thirds of revenue and peak in the March and June quarters', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Unitary Cooling Products', values: SQ.map(q => q.ucpRev), fmt: 'num' }, { name: 'Projects (EMPS)', values: SQ.map(q => q.empsRev), fmt: 'num' }, { name: 'Engineering products', values: SQ.map(q => q.epsRev), fmt: 'num' }], minLabel: 600, source: 'PL result notes (company data); segment revenue before other operating income' },
      { type: 'line', title: 'Room-AC margin: 10% in Q4FY25, −3.8% in Q2FY26, 5.3% in Q1FY27', unit: 'Segment EBIT, % of revenue', x: QL, series: [{ name: 'Unitary Cooling Products', values: SQ.map(q => q.ucpMargin), fmt: 'pct' }, { name: 'Projects (EMPS)', values: SQ.map(q => q.empsMargin), fmt: 'pct' }], labels: 'last', source: 'PL result notes (company data)' },
    ] },
    { pair: [
      { type: 'column', title: 'Segment profit: the AC business carried FY25, then collapsed in FY26', unit: 'Segment EBIT (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Unitary Cooling Products', values: SA.map(a => a.ucpEbit), fmt: 'num' }, { name: 'Projects (EMPS, before exceptional items)', values: SA.map(a => a.empsEbit), fmt: 'num' }, { name: 'Engineering products', values: SA.map(a => a.epsEbit), fmt: 'num', color: '#7a6a9a' }], labels: 'none', source: 'Annual reports FY22, FY24, FY26 (segment notes)' },
      { type: 'line', title: 'Room-AC margin: 13.8% in FY21, 3.2% in FY26, 7.0% in FY29E', unit: 'UCP segment EBIT margin (%)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'UCP margin', values: [...SA.map(a => a.ucpMargin), ...segM('ucp').map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: 'Annual reports; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `EPS: ₹25.43 in FY25, ₹${n2(A.eps[b])} in FY26, ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹), after minorities', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E. FY23 after a ₹244 cr exceptional provision (₹11.45 before it)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before exceptional items): median ${n1(HB.med)}x outside the trough years`, unit: 'Price ÷ next full-year EPS (x)', x: X.HS.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.HS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every 5th point, as the house series); FY24 and FY26 forward years left out as troughs; FY27-28E EPS GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports, 14-Aug to 23-Sep-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.voltbek, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
