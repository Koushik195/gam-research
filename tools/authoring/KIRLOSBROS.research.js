// Kirloskar Brothers report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// India, international, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in KIRLOSBROS.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./KIRLOSBROS.ctx');
const { C, F, V, A, BL, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector5, sectorB, rating, latest, medTp, fwdNow, fwd27, trailPe, fwdCoreW, mv, byFY, Q1, FY26, epsCoreB } = X;
const P2 = require('./KIRLOSBROS.part2'), P3 = require('./KIRLOSBROS.part3'), P4 = require('./KIRLOSBROS.part4'), P5 = require('./KIRLOSBROS.part5'), P6 = require('./KIRLOSBROS.part6');
const peMult = MULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10, E = FY26.entities, QE = Q1.entities, QP = Q1.entitiesPrior;
const gq = (a, p) => Math.round((a / p - 1) * 100);

const cover = {
  headline: `Kirloskar Brothers: India's pump leader fixed its margins, and the price already pays for it; a ${rating} on the house rule, with a window flag`,
  lead: `Kirloskar Brothers (KBL) is India's largest pump maker and, through SPP in the UK and US, a global name in fire and building pumps. A margin turnaround lifted EPS from ₹${n1(A.eps[A.labels.indexOf('FY22')])} in FY22 to ₹${n1(A.eps[A.labels.indexOf('FY25')])} in FY25; FY26 slipped (revenue +1%, EPS ₹${n1(A.eps[b])}) as SPP UK's profit fell and domestic dispatches stalled, while orders pending grew to ₹${n0(Q1.orders.pendingTotal)} cr by Jun-2026 (+21%). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The only broker with a standing target (Axis, Buy ₹2,330) values it on P/E. Applying **${peMult}x** (KBL's ${n1(OWN.med)}x forward-P/E median since Apr-2021, on EPS before exceptional items, adjusted ${sector5 >= 0 ? '+' : ''}${sector5.toFixed(1)}% for the pump and capital-goods peers' five-year move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The window decides the call: that median spans FY22-23, when the stock traded at 6-13x earnings the market did not foresee, and FY25-26 at 30-40x. Since the FY23 earnings jump (Apr-2023) the median is ${n1(OWNB.med)}x and the target would be ₹${n0(altTp.postApr23)} (a BUY); we publish on the house rule and flag it. DCF ₹${n0(dcfR)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'India: a broad franchise with a full order book', p: `KBL standalone (₹${n0(E.kbl[0])} cr, equal to 62% of consolidated FY26 revenue) sells everything from farm pumps for cash to nuclear cooling pumps. Its pending orders were ₹${n0(Q1.orders.pendingDomestic)} cr in Jun-2026 (+23%), led by water, power (incl. nuclear) and buildings, and management guides double-digit growth in FY27 after foundry and Jal Jeevan Mission problems held FY26 revenue down 2.5%.` },
    { h: 'Overseas: SPP USA up, SPP UK down', p: `The international arm (₹${n0(E.kbibv[0])} cr) earned a 9.2% EBITDA margin in FY26 against 12.3% in FY25. SPP USA is growing fast on data centres (Q1FY27 EBITDA margin 16%); SPP UK fell to a loss in Q1FY27 as UK energy prices idle its chemical service customers. Management expects services to return from Q2-Q3FY27.` },
    { h: 'Margins: recovery, not a new high', p: `We model a Screener-basis EBITDA margin of {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} (12.0% in FY26, 13.6% in FY25): price rises (~10% since January) and a working foundry help India; we give SPP UK only a partial recovery. EPS grows ~${Math.round(X.epsCagr)}% a year from FY26's ₹${n1(epsCoreB)} before exceptionals.` },
    { h: `Valuation: ${rating} on the rule, with a window flag`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS, against ${n1(OWN.med)}x over five years and ${n1(OWNB.med)}x since Apr-2023. Its forward P/E was ${n1(byFY(2023).med)}x in FY23 (before the turnaround showed), ${n1(byFY(2024).med)}x in FY24, ${n1(byFY(2025).med)}x in FY25 and ${n1(byFY(2026).med)}x in FY26. The house rule keeps the low years in, because FY22 EPS (₹11.9) was a dip, not a near-zero base. The family dispute (holders of 24% of the shares) is another reason the multiple may not hold its FY25-26 level.` },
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
    'Q2FY27 results (due by mid-November 2026): whether domestic dispatches pick up after the foundry work and SPP UK service income returns.',
    'Nuclear pump orders: primary- and secondary-circuit orders worth ~₹110 cr in Q1FY27; the fleet-mode reactor tender.',
    'US data-centre framework contract (being finalised in Aug-2026, under NDA).',
    'Jal Jeevan Mission fund releases by states; the monsoon for farm-pump demand.',
    'The Kirloskar trademark appeal in the Bombay High Court and the family litigation.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const YR = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const ent = k => [SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const fwdS = fwdCoreW.filter(x => x[0] >= '2021-04-01');
const OB = SQ.filter(q => q.pending);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat in FY26; FY27-29E +10-12%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'KBL standalone is ~55% of group revenue before eliminations; overseas ~30%', unit: 'Revenue by group company (₹ crore, before eliminations); FY27-29E = GAM', x: YR, series: [['kbl', 'KBL standalone'], ['kpml', 'Karad Projects & Motors'], ['kcpl', 'Kirloskar Corrocoat'], ['kbibv', 'International (KBIBV)']].map(([key, name]) => ({ name, values: ent(key), fmt: 'num' })), labels: 'none', source: 'Q4FY26 and Q1FY27 presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: Q1 is always the low point', unit: 'EBITDA margin (%, Screener)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in' },
      { type: 'column', title: 'Q1FY27 EBITDA: India up, international down', unit: 'EBITDA incl. other income (₹ crore), Q1FY26 vs Q1FY27', x: ['KBL standalone', 'Karad Projects & Motors', 'International (KBIBV)'], series: [{ name: 'Q1FY26', values: [QP.kbl[1], QP.kpml[1], QP.kbibv[1]], fmt: 'num' }, { name: 'Q1FY27', values: [QE.kbl[1], QE.kpml[1], QE.kbibv[1]], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (03-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹12 (FY22) → ₹52 (FY25) → ₹47 (FY26); FY27-29E +${Math.round(X.epsCagr)}% a year`, unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (reported, owners); GAM estimates' },
      { type: 'column', title: `Pending orders: ₹${n0(OB[0].pending)} cr → ₹${n0(OB.at(-1).pending)} cr in five quarters`, unit: 'Consolidated pending orders (₹ crore; domestic excludes small pumps)', x: OB.map(q => q.q), series: [{ name: 'Pending orders', values: OB.map(q => q.pending), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 6-16x before FY24, 25-55x since; median since Apr-2021 ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x), EPS before exceptionals', x: fwdS.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2023: ${n1(OWNB.med)}x`, color: '#8a8a8a' }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EPS before exceptional items, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Axis Securities (18-May-2026); one broker with a standing target` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.international, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
