// HINDALCO report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in HINDALCO.ctx.js;
// forecast and valuation figures are live tokens where the engine has them.
const X = require('./HINDALCO.ctx');
const { F, V, SA, SQ, QL, n0, n1, pc, price, MULT, NAL, NOV, CONS, now, novSep, indSep, rating, medTp, ST, own, seg, sotpAt, Q1, sectorMv } = X;
const P2 = require('./HINDALCO.part2'), P3 = require('./HINDALCO.part3'), P4 = require('./HINDALCO.part4'), P5 = require('./HINDALCO.part5'), P6 = require('./HINDALCO.part6');
const yrs = SA.map(a => a.fy), segRow = (f, k) => [...SA.map(a => a[f]), ...seg(k).adjEbitda.map(Math.round)];
const thin = own.filter((_, i) => i % 2 === 0 || i === own.length - 1);

const cover = {
  headline: 'A record year priced as if it will last: the war lifted aluminium, our multiples do not',
  lead: `Hindalco is two businesses: India's integrated aluminium and copper producer (₹22.7K cr of segment EBITDA in FY26) and Novelis, the world's largest aluminium roller (₹14.5K cr). The Iran war pushed LME aluminium to ~US$3,577/t in Q1FY27 and Hindalco earned a record ₹14,989 cr of EBITDA in the quarter; by 30-Sep LME was back at US$3,160 and Indian coal costs were rising. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, in line with the top half of the street. The street values Hindalco on a **sum of the parts** at 6-7.5x EBITDA; on the house rule (multiples derived from Hindalco's own history and NALCO's, cut by the ${pc(sectorMv)} non-ferrous de-rating) we apply **Novelis ${MULT.nov.base}x and India ${MULT.ind.base}x Sep-28E EV/EBITDA**, plus group shares at market less 20%, less net debt: **{{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'India upstream: a windfall, not a new base', p: `Upstream EBITDA was US${n0(Q1.upstream.usdT)}/t in Q1FY27 (55% margin) against US$1,583 in FY26 and US$822 in FY24. Only 29% of FY27 metal is hedged (US$3,004/t) and costs rise 5-6% in Q2 on coal. We model US$2,050/t in FY27E and US$1,800 in FY28-29E at ~US$3,000 LME; captive coal (FY28-29) and 374 kt of new smelting (Dec-2027 onward) are the only structural upgrades.` },
    { h: 'Novelis: recovering, but leveraged and late', p: `US$${Q1.novelis.usdT}/t in Q1FY27 (US$525 without the Oswego insurance) after two fires; leverage 4.5x; free cash flow negative until Q4FY27. Bay Minette cost doubled to ~US$5 bn and ships only from Q1FY28. We model US$540 / 560 / 590 per tonne: management's US$600+ target is reached only in FY30 on our numbers.` },
    { h: 'The market already pays above Hindalco\'s own history', p: `On ${X.ASOF_TXT} the stock traded at ${n1(now.cons)}x our forward (FY28E) EBITDA against a ${n1(CONS.med)}x median since 2021; valuing India like NALCO (${n1(NAL.med)}x), the price implied ${n1(now.nov)}x for Novelis against a ${n1(NOV.med)}x median. Metal stocks were de-rated (${pc(sectorMv)} vs their five-year medians), not re-rated.` },
    { h: 'Why we are below the street', p: `The street median target is ₹${n0(medTp)} (ten post-results notes). Its 6-7.5x multiples are well above what Hindalco has usually traded on against the EBITDA it actually earned a year later (median ${n1(CONS.med)}x); applied to our Sep-28E EBITDA (Novelis ₹${n0(novSep)} cr, India ₹${n0(indSep)} cr), Motilal Oswal's 7.5x / 7.0x would give ₹${n0(sotpAt(7.5, 7, 10))}. Our {{dcf.tp|inr}} assumes no premium for a windfall.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): upstream margin after lower LME and costlier coal; Oswego ramp; Novelis leverage at end-September.',
    'Gulf smelter restarts (EGA full output targeted for Q1 2027; Alba idle lines): the main driver of LME and premiums.',
    'Bay Minette first commercial shipments (Q1FY28) and any further change to its ~US$5 bn cost.',
    'Captive coal from Chakla (first coal ~Q4FY27) and Bandha; Aditya smelter Phase 1 (Dec-2027).',
    'Final Oswego insurance settlement (~US$0.8 bn still to come) and group net debt against the ₹80-90K cr peak guidance.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'India upstream EBITDA per tonne: US$1,273 to US$2,331 in two years', unit: 'US$ per tonne', x: QL, series: [{ name: 'Upstream EBITDA/t', values: SQ.map(q => q.upUsdT), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Novelis EBITDA per tonne: US$406-563, below its US$600 target', unit: 'US$ per tonne (adjusted, US GAAP)', x: QL, series: [{ name: 'Novelis EBITDA/t', values: SQ.map(q => q.novUsdT), fmt: 'num' }], labels: 'all', lines: [{ v: 600, text: 'Long-term target US$600+' }], source: 'Novelis and Hindalco presentations' },
    ] },
    { pair: [
      { type: 'stacked', title: 'India now earns more than Novelis; FY27E is the war year', unit: 'Segment EBITDA (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'Novelis', values: segRow('novEbitda', 'nov'), fmt: 'num' }, { name: 'Upstream', values: segRow('upEbitda', 'up'), fmt: 'num' }, { name: 'Downstream', values: segRow('dnEbitda', 'dn'), fmt: 'num' }, { name: 'Copper', values: segRow('cuEbitda', 'cu'), fmt: 'num' }], minLabel: 6000, source: 'Company presentations; GAM estimates' },
      { type: 'column', title: `EPS: ₹60 in FY26 (after ₹7K cr of fire losses), ₹${Math.round(F.eps[0])} in FY27E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (EPS on 221.98 cr shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt doubled in fifteen months', unit: 'Net debt (₹ crore, company definition)', x: QL.slice(3), series: [{ name: 'Net debt', values: SQ.slice(3).map(q => q.netDebt), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: `Novelis multiple implied by Hindalco's price: ${n1(now.nov)}x now vs ${n1(NOV.med)}x median`, unit: 'Implied Novelis EV ÷ forward EBITDA (x)', x: thin.map(o => o.d), series: [{ name: 'Implied Novelis multiple', values: thin.map(o => Math.round(o.nov * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(NOV.med * 10) / 10, text: `Median since 2021: ${n1(NOV.med)}x` }], source: 'Screener.in prices and balance sheets; India at NALCO\'s forward median; GAM forward EBITDA for FY27E-28E' },
    ] },
    { pair: [
      { type: 'line', title: `Hindalco's forward EV/EBITDA: ${n1(now.cons)}x now vs ${n1(CONS.med)}x median`, unit: 'Core EV ÷ next-year EBITDA (x)', x: thin.map(o => o.d), series: [{ name: 'Forward EV/EBITDA', values: thin.map(o => Math.round(o.cons * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(CONS.med * 10) / 10, text: `Median: ${n1(CONS.med)}x` }], source: 'Screener.in; realised forward EBITDA (GAM FY27E-28E for recent dates)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 6-26 Aug-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.competition, P3.novelis, P3.india, P3.copper, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
