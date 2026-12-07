// Sarda Energy & Minerals report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, power, metals, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SARDAEN.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./SARDAEN.ctx');
const { F, V, A, SA, QS, n0, n1, pc1, price, mv, OWN, POST, PRE, MULT, POSTMULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, shares, nc27, ebSep, segSep, atMult, C } = X;
const P2 = require('./SARDAEN.part2'), P3 = require('./SARDAEN.part3'), P4 = require('./SARDAEN.part4'), P5 = require('./SARDAEN.part5'), P6 = require('./SARDAEN.part6');
const yrsE = ['FY23', 'FY24', 'FY25', 'FY26'], yrsAll = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const sa = fy => SA.find(a => a.fy === fy);
const O = C.q1fy27.oneOff;

const cover = {
  headline: 'A steel maker that bought a power plant cheaply and became a power company; the price now assumes it always was one: SELL',
  lead: `Sarda Energy & Minerals earned ₹1,787 cr of EBITDA in FY26 (Screener basis), up from ₹798 cr in FY24, because it bought SKS Power's 600 MW coal plant out of bankruptcy for ₹1,784 cr in Aug-2024 and runs it on its own coal. Power is now two-thirds of segment EBITDA; steel and ferro alloys earn less than they did in FY23. The plants are close to full use, the second 600 MW unit is due only in FY31, and Q1FY27's record profit included ₹${n0(O.netProfit)} cr of one-time hydro arrears. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr in FY27-29E. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x since 2021; steel and power peers ${Math.abs(sectorMv) < 0.05 ? "in line with" : pc1(sectorMv) + " vs"} their five-year medians) plus ₹${n0(nc27)} cr of net cash, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag a regime break: since the SKS deal the stock has traded at ${n1(POST.med)}x, and that window gives ₹${n0(atMult(POSTMULT))}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The SKS deal was excellent, and it is done', p: `600 MW for ₹1,784 cr is about ₹3 cr a MW; the assets were valued ₹1,732 cr above the price. With captive coal next door, the power segment's EBITDA went from ₹264 cr (FY24) to ₹1,356 cr (FY26). The Supreme Court closed the last challenge in Feb-2026 and the group is net debt-free. That gain is in the accounts and in the share price (₹44 in Apr-2021, ₹${n1(price)} now).` },
    { h: 'Earnings are flat until FY31', p: `The IPP ran at 86% PLF in Q1FY27; PPAs at ₹5-6 a unit now cover ~330 of 540 MW it can contract, which steadies prices but also caps them. Steel and ferro alloys (one-third of EBITDA) have no pricing power. Our EBITDA is ₹${n0(ebSep)} cr on Sep-28E, of which power ₹${n0(segSep.power)} cr. The next step-up, a second 600 MW at full cost, has no clearance, budget or PPA yet.` },
    { h: 'Q1FY27 looked better than it was', p: `Reported EBITDA (company basis) rose 9% to ₹762 cr; without ~₹${n0(O.ebitdaEffect)} cr of Sikkim tariff arrears it fell ~12%, because Q1FY26 had unusually high merchant power prices and a captive power unit was down, cutting billet and wire-rod output by two-thirds.` },
    { h: 'Valuation: a utility multiple on a half-merchant, half-commodity business', p: `At ₹${n1(price)} the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers. Its forward EV/EBITDA median was ${n1(PRE.med)}x before the deal and ${n1(POST.med)}x after; the full window gives ${n1(OWN.med)}x and our rule uses that. P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share. The only broker with a target (HDFC Securities, Apr-2026) uses 11x for ₹${n0(medTp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (other income in EBITDA, one-off arrears, deferred tax)', v: 'AMBER' },
    { k: 'Governance (loans to the promoter holding company, equities in treasury)', v: 'AMBER' },
    { k: 'Earnings momentum (underlying)', v: 'AMBER' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the seasonally strong hydro quarter, and the first without the Sikkim arrears.',
    'Merchant power prices through the winter, and any new medium- or long-term PPA for the ~210 MW still uncontracted.',
    'Terms of reference, public hearing and environmental clearance for the second 600 MW at Binjkot; its approved cost and funding.',
    'Restart of billet and wire-rod output after the 30 MW captive unit replacement; 50 MW captive solar (expected before Dec-2026).',
    'Shahpur West coal mine (0.6 MTPA) before end-FY27; steel anti-dumping decisions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Segment EBITDA: power ₹264 cr (FY24) → ₹1,356 cr (FY26); steel and ferro alloys lower than FY23', unit: 'Segment EBITDA (₹ crore, as reported: segment result + depreciation)', x: [...yrsE, ...F.years], series: [
        { name: 'Power', values: [...yrsE.map(f => sa(f).powerEbitda), ...F.seg.power.adjEbitda].map(Math.round), fmt: 'num' },
        { name: 'Steel', values: [...yrsE.map(f => sa(f).steelEbitda), ...F.seg.steel.adjEbitda].map(Math.round), fmt: 'num' },
        { name: 'Ferro alloys', values: [...yrsE.map(f => sa(f).ferroEbitda), ...F.seg.ferro.adjEbitda].map(Math.round), fmt: 'num' }], labels: 'none', source: 'Annual reports FY24-FY26 (segment note); GAM estimates FY27-29E. Segment depreciation is disclosed from FY23.' },
      { type: 'line', title: 'Power\'s share of segment profit: 11-13% in FY20-22, 65% in FY26', unit: 'Power as % of segment EBIT', x: yrsAll, series: [{ name: 'Power share', values: yrsAll.map(f => sa(f).powerEbitShare), fmt: 'pct0' }], labels: 'all', min: 0, max: 80, source: 'Annual reports FY20-FY26 (segment results before interest and tax)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: two peaks, both with help (Q1FY26 prices, Q1FY27 arrears)', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated). Q1FY27 includes ~₹129 cr of one-time Sikkim tariff arrears (net of a provision).' },
      { type: 'column', title: 'Net debt gone in two years; the ₹10,000 cr plan brings it back by FY29E', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...A.netDebt.slice(-4), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (full tax charged; expansion capex ₹800 cr in FY28E and ₹2,000 cr in FY29E assumed)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: 3-7x before SKS, 8-10x after; median ${n1(OWN.med)}x, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex: ₹650 cr in FY27E, then the second 600 MW', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance (25-May-2026); GAM assumptions for the expansion' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: X.SP.map(p => p.name.replace(/ \(.*$/, '').replace('Less: other income inside segment results', 'Less: other income in segments')), series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the one broker target and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM, post-SKS window (sensitivity)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), atMult(POSTMULT), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'HDFC Securities (12-Apr-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.power, P3.metals, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
