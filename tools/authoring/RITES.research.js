// RITES report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, order book,
// segment margins, inspection and exports, Ministry of Railways, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, notes). Shared inputs in RITES.ctx.js / ctx1.js / ctx2.js.
const X = require('./RITES.ctx');
const { C, F, V, A, n0, n1, SA, price, OWN, OWNPOST, OWNPRE, MULT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, sepNow, fwd, mv, Q1, FY26, pc1, trailPe, BL, YRS, LINES, peerPeMin, peerPeMax, peerPeMed } = X;
const P2 = require('./RITES.part2'), P3 = require('./RITES.part3'), P4 = require('./RITES.part4'), P5 = require('./RITES.part5'), P6 = require('./RITES.part6');
const peMult = MULT.base;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value);
const PL = latest.find(s => s.broker === 'PL Capital'), AX = latest.find(s => s.broker === 'Axis Securities');
const SY = ['FY25', 'FY26', ...YRS];
const SM = SA.filter(a => a.consMargin != null);
const OBK = Object.entries(C.orderBook).filter(([k]) => k !== 'src');

const cover = {
  headline: 'The railways\' consultant is losing its protected work and filling the gap with exports and turnkey projects that earn far less',
  lead: `RITES advises on, designs, inspects and manages transport projects for the Ministry of Railways, which owns 72.20% of it, and for metros, ports and state governments; it also exports Indian-built coaches and locomotives, leases locomotives and builds projects on a turnkey basis. Indian Railways put inspection work, long given to RITES by nomination, out to tender from 2023-24, exports fell from ₹966 cr (FY22) to ₹11 cr (FY25), and EPS fell from ₹${A.eps[X.b - 3].toFixed(2)} (FY23) to ₹${A.eps[X.b - 1].toFixed(2)} (FY25); FY26 recovered to ₹${A.eps[X.b].toFixed(2)}. The order book is a record ₹${n0(Q1.orderBook)} cr, but half of it is turnkey work at 1.5-2% margins and 62% was won in competition. All three brokers with a disclosed method use **P/E** and all say Buy (median target ₹${n0(medTp)}); their FY28E EPS (₹${n1(PL.eps.FY28E)}-${n1(AX.eps.FY28E)}) is well above ours. We forecast EPS of ₹${F.eps[0].toFixed(2)} / ₹${F.eps[1].toFixed(2)} / ₹${F.eps[2].toFixed(2)} for FY27-29E: revenue grows, but the mix moves to low-margin work. Our house rule applies **${peMult}x** (RITES's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021, adjusted ${pc1(sector5)} for how railway PSUs trade against their own history) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** RITES's valuation history has a break, about 14x before mid-2023 and about 30x after it; the ${n1(OWN.med)}x median is close to the ${n1(fwdNow)}x the stock trades on today, and the post-2023 window alone would give ₹${n0(altTp.post)}. The 4% dividend yield supports the price; earnings do not yet move it. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The protected work is going', p: `Nominated orders were ${C.bookMix.nominationPct['Jun-25']}% of the book in June 2025 and ${Q1.nominationPct}% in June 2026; about 70% of new orders are now won on price. The consultancy segment margin fell from ${n1(SM.find(a => a.fy === 'FY23').consMargin)}% (FY23) to ${n1(SM.at(-1).consMargin)}% (FY26), and was 31.4% (standalone) in Q1FY27.` },
    { h: 'Growth comes in low-margin lines', p: `Exports and turnkey rise from ${Math.round((BL.FY26.exports + BL.FY26.turnkey) / A.sales[X.b] * 100)}% of revenue in FY26 to ${Math.round(X.lowShare('FY28E'))}% in FY28E on our build, at 13% and 1.6% segment margins against 37-39% for consultancy. Revenue grows {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} in FY27-28E; EPS {{F.epsGrowth.0|chg}} / {{F.epsGrowth.1|chg}}.` },
    { h: 'A pay revision and competition squeeze margins', p: `Headcount rose by about 450 in a year to ${n0(C.profile.employees.jun26)}; a public-sector pay revision is due. Management's floors are a 20% EBITDA margin and 15% PAT margin; we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} on our (stricter) definition.` },
    { h: 'Valuation: fair, with a dividend', p: `At ₹${n0(price)} RITES trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS; railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing. The rule gives ${peMult}x; the EV/EBITDA cross-check gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(dcfV)}. A 93% payout gives a yield near 4%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first Bangladesh coach rakes in export revenue, the consultancy margin against 31.4% in Q1, and new orders.',
    'Order book against management\'s ₹10,000 cr aim for FY27 (₹9,445 cr at June 2026), and how much of it is consultancy rather than turnkey.',
    'Booking of the US$35 mn South Africa locomotive order won in July 2026, and the start of Mozambique deliveries.',
    'The public-sector pay revision (PL Capital expects it from January 2027) and its effect on employee cost.',
    'Any further sale of shares by the government (72.20% held), and the Union Budget in February 2027 for railway capital spending.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,662 cr (FY22), ₹2,196 cr (FY25); we forecast ₹3,213 cr in FY28E', unit: 'Consolidated revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'stacked', title: 'Exports and turnkey drive the growth we forecast', unit: '₹ crore; FY27-29E = GAM', x: SY, series: LINES.filter(k => k !== 'power').map(k => ({ name: BL._labels[k].replace(/ \(.*\)/, ''), values: SY.map(y => BL[y][k]), fmt: 'num' })), labels: 'none', source: 'RITES AR FY26 decade table (FY25-26); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Consultancy segment margin: 49.5% (FY23) to 39.5% (FY26)', unit: 'Segment profit ÷ segment revenue (%)', x: SM.map(a => a.fy), series: [{ name: 'Consultancy', values: SM.map(a => a.consMargin), fmt: 'pct' }, { name: 'Leasing', values: SM.map(a => a.leaseMargin), fmt: 'pct' }, { name: 'Turnkey', values: SM.map(a => a.turnkeyMargin), fmt: 'pct' }], labels: 'last', min: 0, max: 55, source: 'RITES annual reports FY23-FY26 (consolidated segment notes); FY22-24 approximate (see Segment margins)' },
      { type: 'column', title: 'Order book: a record ₹9,445 cr at June 2026', unit: '₹ crore at period end', x: OBK.map(([k]) => k), series: [{ name: 'Order book', values: OBK.map(([, v]) => v), fmt: 'num' }], labels: 'all', source: 'RITES annual reports and quarterly presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹11.28 in FY23, ₹8.01 in FY25; FY29E still below FY23', unit: 'Consolidated EPS after minorities (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Screener.in (consolidated; restated for the bonus issues); GAM estimates' },
      { type: 'line', title: 'EBITDA margin: 28% (FY23) to 22.9% (FY26); about 20% from FY28E on our mix', unit: 'Consolidated EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 36, source: 'Screener.in (consolidated, after our patch); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWNPRE.med)}x before mid-2023, ${n1(OWNPOST.med)}x after; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => `${s.broker} (${X.sd(s.date).replace(/^\d+-/, '')})`), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May to Aug-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.exports, P3.customer, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
