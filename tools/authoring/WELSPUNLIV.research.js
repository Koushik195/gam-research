// Welspun Living report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, home textiles, flooring and newer businesses, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in WELSPUNLIV.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./WELSPUNLIV.ctx');
const { C, F, V, SG, n0, n1, n2, pc1, price, OWN, MULT, SENS, sectorMv, rating, medTp, fwdEvNow, fwdEv27, fwdPe, evRows, ST, nd27, ebSep, atMult, ND, NDY, TP, RAWMULT, USED, evMove, shortName } = X;
const P2 = require('./WELSPUNLIV.part2'), P3 = require('./WELSPUNLIV.part3'), P4 = require('./WELSPUNLIV.part4'), P5 = require('./WELSPUNLIV.part5'), P6 = require('./WELSPUNLIV.part6');
const SA = SG.annual, QS = SG.quarterly, yrs = SA.map(a => a.fy);
const r1 = v => Math.round(v * 10) / 10;

const cover = {
  headline: `The tariff recovery is real and the market has paid for it: ${rating} after a 40% run in seven weeks`,
  lead: `Welspun Living makes towels, sheets and rugs in Gujarat for large US and UK retailers; about 59% of revenue faces the US. A 50% US duty cut FY26 revenue by 11% to ₹${n0(C.fy26.revenue)} cr and profit to owners by two-thirds to ₹${n0(C.fy26.patOwners)} cr. The duty has been 10% since February 2026 and Q1FY27 revenue rose 24%. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E and value the company at ${MULT.base}x Sep-28E EBITDA less net debt and minorities: ₹${n0(V.tp)}, ${pc1(TP.upRounded)} from ₹${n0(price)}.`,
  arguments: [
    { h: 'Earnings are recovering, and we forecast that', p: `Q1FY27 EBITDA was ₹${n0(C.q1fy27.ebitdaScreener)} cr against ₹225 cr a year earlier; home-textile B2B sales rose 31%. We have revenue of ₹${n0(F.sales[0])} cr in FY27E (+${n1(F.salesGrowth[0])}%) and EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr in FY27-29E against ₹${n0(C.fy26.ebitdaScreener)} cr in FY26. Net debt was ₹775 cr at Mar-2026 on the company's count, half the level a year before.` },
    { h: 'But the margin is not going back to 14% soon', p: `A 10% US duty with no expiry is shared "50-50" with customers; cotton and man-made fibre are dearer (Q1 gross margin −246 bp); bed linen ran at 60% in Q1; the Vapi flood hits Q2; the RoSCTL rebate is extended only to 31-Dec-2026. We assume ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} against 14.1% in FY24. Our FY28E EPS is ${n0((1 - F.eps[1] / 9.4) * 100)}% below MOFSL's.` },
    { h: 'The price already assumes the recovery', p: `The stock rose from ₹164 on the day of the Q1 results to ₹${n0(price)}. That is ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA, and ${n1(fwdPe)}x FY28E EPS. The street's median target is ₹${n0(medTp)}; four of five targets are below the price. Our P/E cross-check gives ₹${n0(X.mv('pe').value)} and the DCF ₹${n0(X.mv('dcf').value)}.` },
    { h: 'The HOLD depends on how the house rule treats two bad years', p: `Own forward EV/EBITDA median since Apr-2021 ${n2(OWN.med)}x × the textile set's move (${pc1(sectorMv)}) = ${n2(RAWMULT)}x, rounded to ${MULT.base}x. Unrounded, ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} (${pc1(TP.upUnrounded)}) and ${n2(RAWMULT)}x gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}): HOLD either way. But FY23 and FY26, at 55% and 58% of prior peak EBITDA, just miss the 50% trough line; with them out the multiple is ${SENS.strict}x and the value ₹${n0(atMult(SENS.strict))}, a SELL. We publish on the rule and flag it.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (EBITDA quoted incl. other income; ₹553 cr of grants receivable)', v: 'AMBER' },
    { k: 'Governance (promoter trust reported selling twice; MD paid by parent and subsidiary)', v: 'AMBER' },
    { k: 'Predictability (profit halved twice in four years on cotton and tariffs)', v: 'RED' },
    { k: 'Earnings momentum (Q1FY27 revenue +24%, profit +84%)', v: 'GREEN' },
    { k: 'Competitive position (scale leader, no pricing power; 59% US)', v: 'AMBER' },
    { k: 'Balance sheet (net debt 0.9x EBITDA; CARE AA)', v: 'GREEN' },
    { k: `Valuation (${n1(fwdEvNow)}x FY28E EBITDA vs our ${MULT.base}x on Sep-28E; street median below the price)`, v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the cost of the Vapi flood and whether the margin held above 10%.',
    'India-US trade agreement: signature and the duty rate (10% now; 15-18% has been discussed).',
    'RoSCTL beyond 31-Dec-2026.',
    'The Sep-2026 shareholding pattern (due in October): confirmation of the reported 2.59% promoter sale.',
    'Bed-linen utilisation and UK orders under the FTA in force since 15-Jul-2026; the India-EU agreement coming into force.',
    'Cotton prices in the new season (from October).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fl = QS.filter(q => q.screenerEbitda);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: −11% in FY26 under the US duty; we see FY27E just above FY25', unit: 'Revenue from operations (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'Revenue', values: [...SA.map(a => a.sales), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA margin: 8.4% in FY26; we assume 13% by FY29E, not FY24\'s 14.1%', unit: 'Operating profit ÷ revenue (%, Screener basis)', x: [...yrs, ...F.years], series: [{ name: 'Margin', values: [...SA.map(a => a.screenerMargin), ...F.ebitdaMargin.map(r1)], fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹153 cr at the worst of the duty, ₹321 cr in Q1FY27', unit: 'EBITDA (₹ crore, Screener basis)', x: fl.map(q => q.q), series: [{ name: 'EBITDA', values: fl.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt has fallen and keeps falling on our numbers', unit: 'Net debt incl. leases (₹ crore, Screener basis)', x: [...NDY.slice(-4).map(f => 'Mar-' + f.slice(2)), ...F.years], series: [{ name: 'Net debt', values: [...NDY.slice(-4).map(f => ND[f]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (actuals: borrowings incl. leases − cash − investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Textile peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: USED.map(shortName), series: [{ name: 'Move', values: USED.map(s => r1(evMove[s])), fmt: 'pct' }], labels: 'all', source: 'Screener.in files of each peer at the NSE close on 30-Sep-2026; set fixed in the Alok Industries report' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Minorities'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
