// Cupid report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test, products,
// costs, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in CUPID.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./CUPID.ctx');
const { F, V, A, SQ, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, Q1, FY26, BS, GD, INV, C, tpAt, OWN12, OWNC } = X;
const P2 = require('./CUPID.part2'), P3 = require('./CUPID.part3'), P4 = require('./CUPID.part4'), P5 = require('./CUPID.part5'), P6 = require('./CUPID.part6');
const PM = C.productMix;

const cover = {
  headline: `A rare certificate and a real earnings break, priced at ${n1(X.sepNow)}x Sep-28E EPS; the house rule gives ${rating} at ₹${n0(V.tp)}`,
  lead: `Cupid makes male and female condoms, lubricants and rapid test kits in Nashik and sells them to UN agencies, global health funds and governments in 125+ countries; it is one of very few factories prequalified by WHO/UNFPA for both male and female condoms. It has added a branded personal-care range in India. FY26 revenue doubled to ₹${n0(FY26.revenue)} cr, EBITDA margin rose to ${FY26.ebitdaMarginPct}% and profit to ₹${n0(FY26.pat)} cr; Q1FY27 revenue rose ${n1((Q1.revenue / Q1.revenueLy - 1) * 100)}% to ₹${n1(Q1.revenue)} cr with a ${Q1.ebitdaMarginPct}% margin, and management raised FY27 guidance to ₹725-750 cr of revenue and ₹210-225 cr of profit. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below guidance. The share price has risen ${Math.round(X.mult5y)}-fold since April 2021 to ₹${n1(price)}: ${n1(X.trailPe)}x trailing and ${n1(X.sepNow)}x our Sep-28E EPS. No broker covers the stock. The house rule (own one-year-forward P/E median since April 2021, ${n1(FM.median)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of FMCG stocks) gives **${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. Even the most generous window we test (the last 12 months, ${ALT.last12}x) gives ₹${n0(tpAt(ALT.last12))}.`,
  arguments: [
    { h: 'The franchise is real', p: `WHO/UNFPA prequalification for both male and female condoms, CE-IVDR approvals for test kits and a long-term supply contract with PFSCM put Cupid on a short list that a cheaper rival cannot buy its way onto. Female condoms rose from ₹${n1(PM.FY25.female)} cr in FY25 to ₹${n1(PM.FY26.female)} cr in FY26, and exports from ₹${n0(C.fy25.exports)} cr to ₹${n0(FY26.exports)} cr.` },
    { h: 'The earnings break is real too, but young', p: `EBITDA went from ₹${n0(C.fy25.ebitda)} cr (FY25) to ₹${n0(FY26.ebitda)} cr (FY26) and ₹${n1(Q1.ebitda)} cr in one quarter (Q1FY27). The step-up came with a weak rupee, a 10% export price increase and large tenders; ₹${n1(X.gainsFY26)} cr of FY26 pre-tax profit was gains on investments; and operating cash flow was ₹${n0(FY26.cfo)} cr against EBITDA of ₹${n0(FY26.ebitda)} cr. Guidance for FY28-29 was raised 24-30% within three months.` },
    { h: 'The new growth leg is a retailer\'s warrants', p: `Management expects ~₹150 cr of FY27 revenue from selling Cupid products through Baazar Style Retail's 260+ stores, backed by a ₹${n1(INV.baazar.commitment)} cr commitment to that retailer's warrants (₹${n1(INV.baazar.deployedApr26 + INV.baazar.deployedMay26)} cr paid by May-2026). We model FMCG rising from ${Math.round(PM.FY26.fmcg / FY26.revenue * 100)}% to ~${Math.round(X.fmcgShare[0])}% of revenue in FY27E; it is unproven and lower-margin than tenders.` },
    { h: 'Valuation: the price has outrun every yardstick we have', p: `At ₹${n1(price)} the market value is ~₹${n0(Math.round(X.mcap / 100) * 100)} cr, ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS; even on management's May-2026 FY28-29 profit targets it is ${n1(X.impliedPeGuide)}x. The rule gives ${MULT.base}x. Windows after the 2023 change of control give ${ALT.coc}x (₹${n0(tpAt(ALT.coc))}) and ${ALT.last12}x over the last 12 months (₹${n0(tpAt(ALT.last12))}); we show them as flagged sensitivities. Every one is far below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether revenue holds above ₹150 cr a quarter and the margin near Q1\'s 38.8% after the export price increase annualises.',
    'First reported FMCG sales through Baazar Style stores, and whether Cupid converts the remaining Baazar Style warrants (~₹212 cr).',
    'Palava plant: phased commissioning of the new capacity (~1.25 bn male, ~125 mn female condoms a year when complete).',
    'New tenders and re-bids with UN agencies and national programmes; progress of the nitrile female condom towards prequalification.',
    'Index inclusion and a much larger shareholder base (2.95 lakh holders in Jun-2026): flows can move the price far from fundamentals in both directions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ixA = y => A.labels.indexOf(y), r2 = v => Math.round(v * 100) / 100;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat for six years, doubled in FY26; we forecast a tripling by FY29E', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => A.sales[ixA(y)]), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: ₹0.30 for three years, ₹0.81 in FY26', unit: 'EPS (₹, on today\'s share count)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => r2(A.eps[ixA(y)])), ...F.eps.map(r2)], fmt: 'n2' }], labels: 'all', source: 'Screener.in (bonus- and split-adjusted); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Product mix: FMCG and female condoms grew fastest in FY26', unit: '₹ crore', x: ['Male condoms', 'Female condoms', 'IVD and lubricants', 'FMCG'], series: [{ name: 'FY25', values: [PM.FY25.male, PM.FY25.female, PM.FY25.ivd, PM.FY25.fmcg], fmt: 'num' }, { name: 'FY26', values: [PM.FY26.male, PM.FY26.female, PM.FY26.ivd, PM.FY26.fmcg], fmt: 'num' }], labels: 'all', source: 'Company presentations (Aug-2025, May-2026): indicative mix; FY25 IVD excludes lubricants' },
      { type: 'line', title: `EBITDA margin by quarter: ${SQ[0].marginPct}% to ${Q1.ebitdaMarginPct}% in two years`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Screener.in consolidated quarters; Q1FY27 results (7-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'Guidance has been raised twice in a year', unit: 'Revenue target (₹ crore)', x: ['FY27', 'FY28', 'FY29'], series: [{ name: 'May-2026', values: [GD.may26.FY27.revenue, GD.may26.FY28.revenue, GD.may26.FY29.revenue], fmt: 'num' }, { name: 'Aug-2026', values: [737.5, GD.aug26.FY28.revenue, GD.aug26.FY29.revenue], fmt: 'num' }, { name: 'GAM', values: F.sales.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (15-May-2026); AR FY26 chairman\'s letter (Aug-2026; FY27 = midpoint of ₹725-750 cr); GAM' },
      { type: 'column', title: 'Cash from operations has lagged EBITDA since FY24', unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EBITDA', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.ebitda[ixA(y)]), fmt: 'num' }, { name: 'Cash from operations', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.cfo[ixA(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~9x until 2023, ${n1(X.fwdNow)}x FY28E now; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY23-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the cross-checks, the sensitivity windows and the price', unit: '₹ per share', x: ['GAM (base)', 'EV/EBITDA', 'DCF', `Since Oct-2023 (${ALT.coc}x)`, `Last 12 months (${ALT.last12}x)`, 'Bull', 'Share price'], series: [{ name: 'Value', values: [V.tp, Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.coc), tpAt(ALT.last12), X.SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.costs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
