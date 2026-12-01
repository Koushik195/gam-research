// SAIL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// steel economics, mines and special plants, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SAIL.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./SAIL.ctx');
const { F, V, A, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, shares, nd27, ebSep } = X;
const P2 = require('./SAIL.part2'), P3 = require('./SAIL.part3'), P4 = require('./SAIL.part4'), P5 = require('./SAIL.part5'), P6 = require('./SAIL.part6');
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const fcfTxt = F.fcf.map(v => (v < 0 ? '−' : '') + n0(Math.abs(v))).join(' / ');

const cover = {
  headline: 'A state-owned steelmaker with captive ore, a big capex bill and a price that already counts on good spreads: SELL',
  lead: `SAIL sold 19.9 MT of steel in FY26 from five integrated plants fed by its own iron ore. Q1FY27 EBITDA was ₹${n0(Q1.ebitdaPerT)} a tonne (Screener basis), the best since FY22, helped by a safeguard duty on imports; the FY23-26 average was ~₹5,900. We assume ₹8,300 in FY27E and ₹7,700-7,800 in FY28-29E as a pay revision (due from Jan-2027) and the duty's step-down bite. Capex rises from ₹9,100 cr (FY26) to ₹14,000-24,000 cr a year for the 35 MTPA plan, so net debt grows. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x, steel peers ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}% vs their five-year medians), less net debt of ₹${n0(nd27)} cr at Sep-27E including leases, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) uses 5.5-7.5x on debt that leaves out ₹10,258 cr of leases. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Captive ore is a real edge; it has not made SAIL a high-return company', p: `SAIL mines all its iron ore (38 MT in FY26), yet earned ROCE of only 6-8% in FY23-FY26 (24% in the FY22 boom). Old plants, ~49,750 staff (₹11,392 cr of employee cost in FY26, ~₹5,700 a tonne) and ~85% imported coking coal absorb the ore advantage. Iron-ore sales to others (1.1 MT in Q1, target up to 8 MT) are a new, small plus.` },
    { h: 'Q1FY27 was close to a best case', p: `NSR ₹57,100/t (₹52,000 in Q4FY26) under a safeguard duty, against coal bought before the Middle East spike fed through. Volumes fell 8.5% (repairs advanced), so management's 22-22.5 MT guidance needs ~6 MT a quarter. We use ${n1(bld[0].vol)} MT. The pay revision from 1-Jan-2027 is outside guidance and most forecasts.` },
    { h: 'The expansion is debt-funded and back-ended', p: `~₹1 lakh cr over FY27-31 (55-65% debt, India Ratings); new capacity mostly from FY30-31. Free cash flow ₹${fcfTxt} cr in FY27-29E on our numbers; net debt (incl. leases) from ₹26,856 cr to ~₹${n0(-F.treasury[2])} cr by Mar-29E. A 5% FPO was reported as under consideration in Aug-2026.` },
    { h: 'Valuation: the market already pays the median multiple on good-year EBITDA', p: `At ₹${n1(price)} SAIL trades at ${n1(fwdEvNow)}x FY28E EBITDA (own forward median ${n1(OWN.med)}x) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; the DCF (₹${n0(mv('dcf').value)}) says the capex plan destroys value at today's margins. Each ₹1,000/t of EBITDA is worth ~₹${n0(1000 * (bld[1].vol + bld[2].vol) / 20 * MULT.base / shares)} a share.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (recurring "exceptional" items, contingent liabilities)', v: 'AMBER' },
    { k: 'Governance (state control, board composition)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA per tonne after the fall in long-product prices and lower coking coal; whether inventory and volumes recover.',
    'Pay revision from 1-Jan-2027: the Government\'s guidelines and the provision SAIL takes in Q4FY27.',
    'Trade policy: the anti-dumping probe on HR coil (China, Japan, Russia); the safeguard duty steps down to 11.5% on 21-Apr-2027.',
    'The reported 5% FPO (DIPAM approval sought, Aug-2026): size, price and timing.',
    'Expansion milestones: IISCO Burnpur ground work, Bokaro tenders, Bhilai approval; Tasra coal from Dec-2026; Durgapur TMT mill (Sep-Dec 2027).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ₹5,000-6,500 in normal years, ₹13,200 at the peak, ₹10,000 in Q1FY27', unit: 'EBITDA per tonne sold (₹, Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹ per tonne', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company sales volumes; GAM estimates FY27-29E' },
      { type: 'column', title: 'Sales volume: 14.2 MT (FY20) → 22.0 MT (FY29E)', unit: 'Steel sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'Company presentations, AR FY26; GAM estimates. FY26 includes ~1.1 MT of NMDC Steel product.' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹2,300 cr (Q3FY26) to ₹4,400 cr (Q4FY26)', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt (incl. leases) rises again with capex', unit: 'Net debt (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [A.netDebt[A.labels.length - 4], A.netDebt[A.labels.length - 3], A.netDebt[A.labels.length - 2], A.netDebt[A.labels.length - 1], ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex steps up: ₹14,000-24,000 cr a year', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Steel operations (EBITDA × multiple)', 'Net debt at Sep-27E'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.steel, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
