// GMR Airports report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, Delhi, Hyderabad, Goa/new airports/platform, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in GMRAIRPORT.ctx.js (+ ctx2.js);
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./GMRAIRPORT.ctx');
const { F, V, A, SA, QS, n0, n1, pc2, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, evRows, ST, Q1, nd27, ebSep, C, SEGK, SH, DIL } = X;
const P2 = require('./GMRAIRPORT.part2'), P3 = require('./GMRAIRPORT.part3'), P4 = require('./GMRAIRPORT.part4'), P5 = require('./GMRAIRPORT.part5'), P6 = require('./GMRAIRPORT.part6');
const Q = C.q1fy27, yr = f => SA.find(a => a.fy === f);
const segName = { del: 'Delhi', hyd: 'Hyderabad', goa: 'Mopa-Goa', oth: 'Platform, new airports, others' };
const hk = { del: 'delEbitda', hyd: 'hydEbitda', goa: 'goaEbitda', oth: 'othEbitda' };
const gr = (a, b) => Math.round((a / b - 1) * 100);

const cover = {
  headline: `Two of India's best airports, a heavy balance sheet and a fair entry price: ${rating}`,
  lead: `GMR Airports runs Delhi (20% of India's air passengers in Q1FY27) and Hyderabad, has opened Mopa-Goa, Nagpur and Bhogapuram, and sells duty free, cargo and land around them. Delhi's new tariff (from Apr-2025) lifted FY26 EBITDA ${gr(yr('FY26').coEbitda, yr('FY25').coEbitda)}% and gave the first annual profit to owners in twelve years. Q1FY27 revenue rose ${gr(Q.revenue, Q.revenuePrev)}% and EBITDA ${gr(Q.ebitda, Q.ebitdaPrev)}% on flat traffic; Hyderabad's traffic is falling and its new tariff is flat. We forecast EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr for FY27-29E. The street values the airports on EV/EBITDA; the stock's own forward median since the Feb-2022 demerger is ${n1(OWN.med)}x and infrastructure-asset peers trade ${pc2(sectorMv)} against their medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr and minorities: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street median is ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Delhi: the asset that carries the group', p: `Delhi handled ${n1(yr('FY26').delPax)} mn passengers in FY26 and earned ₹${n0(yr('FY26').delEbitda)} cr of EBITDA after paying 45.99% of its revenue to the Airports Authority. The CP4 tariff more than doubled aero revenue (₹${n0(yr('FY25').delAero)} cr to ₹${n0(yr('FY26').delAero)} cr); duty free (₹580 cr in Q1FY27) and 230 acres of Aerocity land add the unregulated upside.` },
    { h: 'Hyderabad makes FY27 a soft year', p: `Hyderabad's passengers fell 12% in Q1FY27 and 10-12% in July-August, and AERA's fourth-period order (from 1-Sep-2026) sets yield at ₹426 a passenger against ₹445 before (ICICI Securities, 27-Aug-2026). We forecast Hyderabad revenue −3% in FY27E and EBITDA growth for the group of only ${gr(F.ebitda[0], yr('FY26').coEbitda)}%.` },
    { h: 'Leverage and dilution are the real risks', p: `Net debt is ~₹${n0(Math.round(A.netDebt[A.labels.indexOf('FY26')] / 100) * 100)} cr (6.4x FY26 EBITDA, incl. the ADP FCCB); book equity to owners is negative. On top of ${n1(SH.asOf)} cr shares sit ${n1(SH.ocrps.remainingShares)} cr of OCRPS conversions and ~${n0(SH.fccb.sharesPrincipal)} cr FCCB shares, and the board has approved raising up to ₹5,000 cr. Equity is ~${n0(X.equityShare)}% of our target EV: each 1x on the multiple moves the target ~₹${n0(ebSep / X.shares)}.` },
    { h: 'Valuation: a little below its own history', p: `At ₹${n1(price)} the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA, below its own forward median of ${n1(OWN.med)}x. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; the fully diluted construction gives ₹${X.dilTp}. The DCF (₹${n0(mv('dcf').value)}) is far lower because interest and minorities take most of the cash for a decade: it is a warning on leverage, not the price of the airports.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit to owners (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2']],
  flags: [
    { k: 'Accounting (profit to owners after minorities; exceptional items; negative book equity)', v: 'AMBER' },
    { k: 'Governance (two promoters; pledged shares and personal guarantees; related-party platform)', v: 'AMBER' },
    { k: 'Predictability (AERA tariff orders, traffic, appeals)', v: 'AMBER' },
    { k: 'Earnings momentum (FY27 slowed by Hyderabad)', v: 'AMBER' },
    { k: 'Competitive position (local monopolies on long concessions)', v: 'GREEN' },
    { k: 'Valuation (below own median; street higher)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with Hyderabad\'s new tariff (from 1-Sep-2026) and Nagpur.',
    'Bhogapuram start of commercial operations and its first months of traffic.',
    'Monthly traffic: Delhi growth and whether Hyderabad stops falling; West Asia flights.',
    'The ₹5,000 cr fundraise (equity or convertibles) and further OCRPS conversions by ADP.',
    'TDSAT ruling on DIAL\'s appeal against the Delhi CP4 order; Noida airport\'s opening.',
    'Aerocity One office handover (expected Q3FY27) and new land deals.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segE = k => [...['FY25', 'FY26'].map(f => yr(f)[hk[k]]), ...F.seg[k].adjEbitda.map(Math.round)];
const qd = QS.filter(q => q.delAero != null);
const ndHist = ['FY23', 'FY24', 'FY25', 'FY26'].map(f => A.netDebt[A.labels.indexOf(f)]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Delhi aero revenue more than doubled with the CP4 tariff (from 16-Apr-2025)', unit: 'Delhi aero revenue (₹ crore a quarter)', x: qd.map(q => q.q), series: [{ name: 'Delhi aero', values: qd.map(q => q.delAero), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q2FY26 derived from the half-year' },
      { type: 'stacked', title: 'EBITDA by airport: Delhi is about half', unit: 'EBITDA (₹ crore, Screener basis)', x: ['FY25', 'FY26', ...F.years], series: SEGK.map(k => ({ name: segName[k], values: segE(k), fmt: 'num' })), labels: 'none', source: 'Company segment disclosure less other income; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹1,000 cr to ₹1,450-1,700 cr since the tariff reset', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.coEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in' },
      { type: 'column', title: 'Net debt peaks in FY27E on our numbers, then edges down', unit: 'Net debt (₹ crore, incl. the ADP FCCB)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', ...F.years], series: [{ name: 'Net debt', values: [...ndHist, ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Feb-2022: median ${n1(OWN.med)}x, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Infrastructure-asset peers' EV/EBITDA vs their medians since Feb-2022: median ${pc2(sectorMv)}`, unit: '% vs own median since 11-Feb-2022 (trailing EV/EBITDA, 30-Sep-2026)', x: X.SET.map(X.shortName), series: [{ name: 'Move', values: X.SET.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*\)/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'n1', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.delhi, P3.hyderabad, P3.others, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
