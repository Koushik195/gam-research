// Bharti Hexacom report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, mobile, homes, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in BHARTIHEXA.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json.
const X = require('./BHARTIHEXA.ctx');
const { F, V, SA, QS, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, C, atMult, half, R24 } = X;
const P2 = require('./BHARTIHEXA.part2'), P3 = require('./BHARTIHEXA.part3'), P4 = require('./BHARTIHEXA.part4'), P5 = require('./BHARTIHEXA.part5'), P6 = require('./BHARTIHEXA.part6');
const QN = QS.map(q => q.q);

const cover = {
  headline: `Airtel's two-circle listed arm: a strong operator whose price now asks for little more than its own history and a de-rated sector; ${MULT.base}x Sep-28E EBITDA gives ${rating}`,
  lead: `Bharti Hexacom runs Airtel's business in Rajasthan and the North-East: ${n1(Q1.mobileSubsM)} m mobile customers paying ₹${Q1.arpu} a month in Q1FY27, 46% revenue share across the two circles, a 54.8% company EBITDA margin and net debt (excluding leases) of only ₹960 cr. The stock fell 27% from its Jun-2025 high to ₹${n0(price)} on 30-Sep-2026, ${n1(fwdEvNow)}x our FY28E EBITDA. The street values it on EV/EBITDA. Since Oct-2024 (after the IPO re-rating) its forward multiple has a median of ${n1(OWN.med)}x, and listed telecom names have de-rated ${Math.abs(sectorMv).toFixed(1)}% against their own medians over the same two years, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt including leases of ₹${n0(nd27)} cr: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street's median target is ₹${n0(medTp)} (${ST.filter(s => /Buy/.test(s.rating)).length} Buys, ${ST.filter(s => /Reduce|Sell/.test(s.rating)).length} Reduce). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'ARPU is the whole story, and the next step needs a tariff hike', p: `ARPU rose from ₹205 (Q1FY25) to ₹241 (Q3FY25) on the Jul-2024 tariff round, then only to ₹259 over the next six quarters, on mix. Airtel dropped its ₹299 entry plan in Aug-2026; Jio kept it and locked existing users' prices to Sep-2027. We assume a ~10% industry hike late in FY27: ARPU ₹${bld.map(r => r.arpu).join(' / ')} in FY27-29E (MOSL ₹270 / 301 / 322).` },
    { h: 'A share-gainer in both circles, but Rajasthan is a real fight', p: 'Revenue market share rose to 43.4% in Rajasthan and 57.9% in the North-East by FY26 (+925 bp in five years). Management calls Rajasthan "far more competitively heated"; Q1FY27 net adds were only 210k and churn rose to 2.3%. Homes (0.92 m customers, +83% YoY) is growing fast but is 5% of revenue and burns cash after capex.' },
    { h: 'The balance sheet is almost clean; the cash goes to dividends', p: `Bank debt was repaid in FY26; what is left is ₹2,694 cr of spectrum and AGR instalments owed to the government and ₹3,432 cr of leases, against ₹1,724 cr of investments. We see net debt including leases at ₹${n0(-F.treasury[0])} cr by Mar-27E and a small net cash position by Mar-29E, even with a ~50% payout (₹18 a share for FY26).` },
    { h: 'Valuation: cheaper than its own history; the overhangs explain part of it', p: `At ₹${n0(price)} Hexacom trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS against a ${n1(OWN.med)}x forward EV/EBITDA median since Oct-2024; its premium to Bharti has shrunk (MOSL: ~40% → ~11%). TCIL's 15% (~₹10,700 cr) is a likely OFS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; DCF ₹${n0(mv('dcf').value)}; without the sector move (${half(OWN.med)}x) ~₹${n0(atMult(half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (USOF grants in company EBITDA; regulatory exceptional items most years)', v: 'AMBER' },
    { k: 'Governance (Airtel 70%; network, brand and towers bought from related parties)', v: 'AMBER' },
    { k: 'Earnings momentum (ARPU +5% YoY, margin up; net adds soft)', v: 'GREEN' },
    { k: 'Balance sheet (net debt incl. leases 0.8x EBITDA, falling)', v: 'GREEN' },
    { k: 'Valuation (below its own history; TCIL overhang)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): ARPU after the withdrawal of the ₹299 plan, net adds and churn, the diesel cost effect.',
    'An industry tariff increase (brokers expect 10-15% in H2FY27; nothing announced by 30-Sep-2026), and Jio\'s pricing ahead of its IPO.',
    'TCIL\'s 15% stake: an OFS (reported as being prepared, Jul-2026) would add supply but end the overhang.',
    'The next spectrum auction (TRAI recommendations out; no date) and any renewal payments.',
    'Homes: net adds recovering from 75k a quarter as FWA device prices settle and fibre reaches more of the 121 cities.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Mobile ARPU: the Jul-2024 hike, then slow gains from mix; our FY27-29E averages assume one more hike', unit: '₹ per customer per month', x: [...QN, ...F.years], series: [{ name: 'ARPU', values: [...QS.map(q => q.arpu), ...bld.map(r => r.arpu)], fmt: 'num' }], labels: 'all', source: 'Company quarterly reports (Q1FY25-Q1FY27); GAM estimates (annual averages)' },
      { type: 'column', title: 'Mobile customers: 27-29 m, growing ~3% a year', unit: 'Mobile customers (million, quarter-end)', x: QN, series: [{ name: 'Customers', values: QS.map(q => q.mobileSubsM), fmt: 'n1' }], labels: 'all', source: 'Company quarterly reports' },
    ] },
    { pair: [
      { type: 'line', title: 'Segment EBITDA margins: mobile 48% → 55%, homes 31% → 40%', unit: 'EBITDA margin (%, company basis)', x: QN, series: [{ name: 'Mobile', values: QS.map(q => q.mobileMargin), fmt: 'pct' }, { name: 'Homes', values: QS.map(q => q.homesMargin), fmt: 'pct' }], labels: 'last', source: 'Company quarterly reports' },
      { type: 'column', title: 'Homes customers tripled in two years, from a small base', unit: 'Homes customers (000)', x: QN, series: [{ name: 'Homes', values: QS.map(q => q.homesSubsK), fmt: 'num' }], labels: 'all', source: 'Company quarterly reports' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(OWN.med)}x median from Oct-2024, ${n1(fwdEvNow)}x on 30-Sep; our ${MULT.base}x`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median since ${R24.slice(0, 7)}: ${n1(OWN.med)}x` }], source: 'Screener.in prices; company net debt incl. leases; FY26 actual and GAM FY27-28E EBITDA (steps each April are the switch of forward year)' },
      { type: 'hbar', title: `Telecom peers' EV/EBITDA vs their own medians since Oct-2024: median ${pc1(sectorMv)}`, unit: '% vs own median, Oct-2024 to Sep-2026 (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'Vodafone Idea (excluded)', 'Bharti Hexacom (subject)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.IDEA * 10) / 10, Math.round(X.evMove.BHARTIHEXA * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Bharti Hexacom (subject)', source: 'Screener.in; telecom set from BHARTIARTL.ctx.js (Vodafone Idea excluded as distorted)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*\)/, '')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'n1', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mobile, P3.homes, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
