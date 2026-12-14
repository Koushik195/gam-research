// Elecon Engineering report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// gears, MHE, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in ELECON.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./ELECON.ctx');
const { C, F, V, A, BL, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNB, MULT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, trailPeCore, fwdCoreW, mv, byFY, Q1, FY26, epsCoreB } = X;
const P2 = require('./ELECON.part2'), P3 = require('./ELECON.part3'), P4 = require('./ELECON.part4'), P5 = require('./ELECON.part5'), P6 = require('./ELECON.part6');
const peMult = MULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const ix = l => A.labels.indexOf(l);

const cover = {
  headline: `Elecon Engineering: India's industrial-gear leader has a record order book but a slipping margin, and the price is about right on the house rule; ${rating}`,
  lead: `Elecon makes industrial gearboxes (72% of FY26 revenue) and bulk material-handling equipment (28%). Exiting turnkey projects and repaying debt took EPS from ₹${n1(A.eps[ix('FY21')])} in FY21 to ₹${n1(A.eps[ix('FY25')])} in FY25; FY26 slipped (revenue +6%, gear margin down ~6 points, EPS ₹${n1(epsCoreB)} before one-offs) while open orders rose to a record ₹${n0(Q1.ob)} cr by Jun-2026 (+37%). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below every broker whose estimates we have seen. Four brokers have standing targets; the three that disclose a method all use P/E on FY28E. Applying **${peMult}x** (Elecon's ${n1(OWN.med)}x forward-P/E median since Apr-2021, on EPS before one-offs, adjusted ${sector5 >= 0 ? '+' : ''}${sector5.toFixed(1)}% for the industrial-machinery peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The window matters: that median mixes 3-15x forward P/Es in FY22-23, before the market believed the turnaround, with medians of 34-39x in FY25-26. Since Apr-2023 the median is ${n1(OWNB.med)}x and the target would be ₹${n0(altTp.postApr23)} (a BUY); we publish on the house rule and flag it. Street median ₹${n0(medTp)}; DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}} (it assumes the FY22-23 multiple returns).`,
  arguments: [
    { h: 'Gears: the order book is there, the conversion is not', p: `Gear open orders were ₹${n0(Q1.obGear)} cr at Jun-2026 (+47%), 73% engineered products, and Q1FY27 gear revenue rose 16%. But FY26 gear revenue fell 3.6% as customers deferred dispatches (US tariffs, West Asia), and management guides only "low double-digit" group growth for FY27. We model gear revenue +12% / +14% / +13%.` },
    { h: 'MHE: fixed, and now the faster-growing half', p: `Material handling lost ₹50 cr in FY21 on turnkey projects; after moving to product supply and aftermarket it grew 38% in FY26 (ex-arbitration) at a ~25% EBIT margin. Q1FY27 revenue dipped on two power orders awaiting design clearance, but intake rose 38% and open orders 19%.` },
    { h: 'Margins: a recovery, not a return to FY24-25', p: `The Screener-basis EBITDA margin fell from 24.6% (FY25) to 22.1% (FY26) and 21.0% (Q1FY27; gross margin -7 points on steel and bearing costs). We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}. With depreciation up on the ₹400 cr capex, EPS grows ~${Math.round(X.epsCagr)}% a year from FY26's ₹${n1(epsCoreB)}.` },
    { h: `Valuation: ${rating} on the rule, with a window flag`, p: `At ₹${n0(price)} the stock trades at ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS (${n1(trailPe)}x trailing reported EPS, ${n1(trailPeCore)}x before the goodwill write-off). Its forward P/E was ${n1(byFY(2022).med)}x in FY22, ${n1(byFY(2023).med)}x in FY23, ${n1(byFY(2024).med)}x in FY24, ${n1(byFY(2025).med)}x in FY25 and ${n1(byFY(2026).med)}x in FY26. The turnaround rule does not apply (forward EPS in the window never fell below ₹10.6), so the low years stay in.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the two delayed power-sector MHE orders bill and the June finished goods turn into revenue.',
    'An update to the FY27 guidance (management called "low double-digit" conservative and may revisit it).',
    'The Indian Navy aircraft-carrier gearbox order (management: Q4FY27, though in July the CFO spoke only of the enquiry coming then).',
    'Gross margin as Q1 price increases flow through (steel and bearing costs).',
    'Progress of the ₹400 cr capex and any new capex the board approves.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const YR = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const line = k => [SA.find(a => a.fy === 'FY24')[k], SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const fwdS = fwdCoreW.filter(x => x[0] >= '2021-04-01');
const OB = SQ.filter(q => q.ob);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +6% in FY26; FY27-29E +10-13%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'Gears are ~70% of revenue; MHE the faster grower', unit: 'Revenue by division (₹ crore); FY27-29E = GAM', x: YR, series: [['gear', 'Gear'], ['mhe', 'MHE']].map(([key, name]) => ({ name, values: line(key), fmt: 'num' })), labels: 'none', source: 'AR FY24 segment note; Q4FY26 presentation; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: ~21% for four quarters', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in (Q1FY26 incl. the ₹25 cr arbitration award)' },
      { type: 'line', title: 'Gear EBIT margin: 26% (FY24) to 19% (FY26)', unit: 'Segment EBIT ÷ segment revenue (%)', x: SA.map(a => a.fy), series: [{ name: 'Gear', values: SA.map(a => Math.round(a.gearEbit / a.gear * 1000) / 10), fmt: 'pct' }, { name: 'MHE', values: SA.map(a => Math.round((a.mheEbitAdj || a.mheEbit) / (a.mheAdj || a.mhe) * 1000) / 10), fmt: 'pct' }], labels: 'all', min: -40, max: 35, source: 'AR segment notes (FY21-24); Q4FY26 presentation (FY25-26; MHE FY26 ex-arbitration)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹2.6 (FY21) → ₹18.5 (FY25) → ₹15.2 (FY26); FY27-29E +${Math.round(X.epsCagr)}% a year`, unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (reported); GAM estimates' },
      { type: 'column', title: `Open orders: ₹${n0(OB[0].ob)} cr → ₹${n0(OB.at(-1).ob)} cr in under two years`, unit: 'Consolidated open order book (₹ crore)', x: OB.map(q => q.q), series: [{ name: 'Open orders', values: OB.map(q => q.ob), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 3-15x in FY22-23, 20-46x from FY25; median since Apr-2021 ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x), EPS before one-offs', x: fwdS.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2023: ${n1(OWNB.med)}x`, color: '#8a8a8a' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EPS before one-offs, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Axis Securities (22-Jun-2026), Emkay (14-Jul-2026), Sushil Finance (15-Jul-2026), Keynote Capitals (16-Jul-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.gears, P3.mhe, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
