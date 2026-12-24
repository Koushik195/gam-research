// GAIL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, transmission, marketing, petchem & LPG, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in GAIL.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json.
const X = require('./GAIL.ctx');
const { F, V, A, SA, SG, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, ebSep, fwdEvNow, fwdPe, SP, evRows, ST, listedMv, sh } = X;
const P2 = require('./GAIL.part2'), P3 = require('./GAIL.part3'), P4 = require('./GAIL.part4'), P5 = require('./GAIL.part5'), P6 = require('./GAIL.part6');
const ps = re => SP.filter(p => re.test(p.name)).reduce((s, p) => s + p.perShare, 0);

const cover = {
  headline: 'Good pipes, volatile everything else, and a sector that has de-rated: SELL',
  lead: `GAIL owns ~65% of India's gas pipelines and sells about half its gas. Its Q1FY27 profit more than tripled from Q4 to ₹4,292 cr as an oil spike handed its LNG book a timing gain that management itself expects to reverse. On our numbers EPS goes ₹${n1(F.eps[0])} → ₹${n1(F.eps[1])} → ₹${n1(F.eps[2])} in FY27-29E, 10-15% below the street, as crude normalises. GAIL's own history prices its operating business at ${n1(OWN.med)}x forward EBITDA once the stakes are taken out, and gas stocks trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year EV/EBITDA medians. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt, plus Petronet, IGL, MGL, ONGC and China Gas stakes at market less 20%, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (four BUYs, median ₹${n0(medTp)}) pays 6.7-7.6x on higher earnings. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The pipeline annuity is real, but it grows with the tariff, not volume', p: `Transmission EBITDA rose from ₹4,686 cr (FY21) to ₹7,604 cr (FY26) on two tariff revisions; volume was 111 mmscmd in FY22 and 122 in FY26, guided ~123 for FY27 despite 1,700 km of new pipe. We forecast 123 / 127 / 131 mmscmd at the interim tariff: ₹${n0(F.seg.ngt.adjEbitda[0])}-${n0(F.seg.ngt.adjEbitda[2])} cr. The +₹15/mmBtu review is upside we do not count.` },
    { h: 'Q1 was a windfall, not a run-rate', p: `Marketing EBIT of ₹3,481 cr in one quarter (77% of the ₹4,500 cr annual guidance) came from a 9-month vs 3-month Brent lag and Henry Hub gas sold on Brent prices. Management kept the guidance and warned that a falling Brent reverses the gain. LPG/LHC (₹802 cr) and petchem prices have already softened. We take marketing EBITDA to ₹${n0(F.seg.mkt.adjEbitda[0])} cr in FY27E and ₹${n0(F.seg.mkt.adjEbitda[1])} cr in FY28E.` },
    { h: 'Capital goes where the state wants', p: 'PDH-PP (₹11,256 cr), the Mangalore PTA plant, Talcher coal gasification, two proposed urea plants (~₹21,000 cr) and a petchem complex that lost ₹1,008 cr of EBITDA in FY26. Free cash flow is thin (₹1,800-3,600 cr a year on our numbers) and the board has had no independent directors since March-2026.' },
    { h: 'Valuation: the street\'s method, a derived multiple', p: `We value the six segments on one EV/EBITDA multiple, as MOSL and Emkay do, and add the listed stakes (₹${n0(listedMv)} cr at market, ₹${n0(listedMv * 0.8 / sh)} a share after 20%). At ₹${n1(price)} the stock already pays ${n1(fwdEvNow)}x our FY28E core EBITDA and ${n1(fwdPe)}x FY28E EPS, above its own history in a sector that has de-rated. Cross-checks agree: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (one-offs, index timing, life change)', v: 'AMBER' },
    { k: 'Governance (no independent directors; state-directed capex)', v: 'RED' },
    { k: 'Earnings momentum (Q1 windfall reversing)', v: 'AMBER' },
    { k: 'Competitive position (pipelines)', v: 'GREEN' },
    { k: 'Valuation (vs own history and sector)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the Q1 marketing gain reverses as Brent falls; Pata at full load.',
    'PNGRB decision on the +₹15/mmBtu tariff review petition.',
    'Transmission volumes vs the ~123 mmscmd guidance; offtake on MNJPL (Jharsuguda).',
    'Commissioning of the Mangalore PTA plant and PDH-PP Usar (now likely Dec-2027); decisions on the two urea plants.',
    'Board appointments: independent directors.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = [...SG.quarterly].reverse(), QL = QQ.map(q => q.q), FYS = SA.map(a => a.fy);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Transmission EBITDA: up 62% in five years on tariffs', unit: 'Gas transmission EBITDA (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'EBITDA', values: [...SA.map(a => Math.round(a.ngtEbitda)), ...F.seg.ngt.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'column', title: 'Transmission volume: 127 → 122 mmscmd; ~123 guided', unit: 'Volume (mmscmd)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Volume', values: [111, 107, 120, 127.3, 122.2, ...X.ngtBuild.map(r => r.vol)], fmt: 'n1' }], labels: 'all', min: 80, source: 'Investor presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Marketing EBIT: one quarter made 77% of the year\'s guidance', unit: 'Gas marketing EBIT (₹ crore)', x: QL, series: [{ name: 'EBIT', values: QQ.map(q => Math.round(q.mktEbit)), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal Q1FY27 note (2-Aug-2026)' },
      { type: 'column', title: 'Petrochemicals: from profit to a ₹1,008 cr loss', unit: 'Petrochemicals EBITDA (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'EBITDA', values: [...SA.map(a => Math.round(a.pcEbitda)), ...F.seg.pc.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹1,152 cr in Q4FY26, ₹6,376 cr in Q1FY27', unit: 'Standalone EBITDA (₹ crore)', x: X.M.quarterly.labels, series: [{ name: 'EBITDA', values: X.M.quarterly.ebitda, fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'line', title: `Forward core EV/EBITDA: ${n1(OWN.med)}x median, our ${MULT.base}x`, unit: 'Core EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward core EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Gas transmission', 'Gas marketing', 'Petchem, LPG/LHC, other', 'Corporate costs', 'Net debt (Sep-27E)', 'Listed stakes: revaluation'], series: [{ name: '₹/share', values: [ps(/^Natural gas trans/), ps(/^Natural gas mark/), ps(/^(Petrochem|LPG|Other)/), ps(/unallocated/), ps(/net debt/), ps(/Listed stakes/)].map(v => Math.round(v)), fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => s.short), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.transmission, P3.marketing, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
