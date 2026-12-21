// TECHNOE report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// smart meters and data centres, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, notes). Shared inputs in TECHNOE.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./TECHNOE.ctx');
const { C, F, V, A, n0, n1, SQ, QL, b, price, OWN, OWNREP, OWN24, OWNPRE, MULT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd, mv, Q1, FY26, nBuy, pc1, stMult, tpAt, trailPe, T0, TR, corePeNow, otherShare, SOTP, ASOF } = X;
const P2 = require('./TECHNOE.part2'), P3 = require('./TECHNOE.part3'), P4 = require('./TECHNOE.part4'), P5 = require('./TECHNOE.part5'), P6 = require('./TECHNOE.part6');
const peMult = MULT.base, OB = C.orderBook.history;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'A cash-rich substation builder turning its treasury into data centres; fairly priced on our numbers',
  lead: `Techno Electric & Engineering builds extra-high-voltage substations and transmission works for India's grid, installs and finances smart meters, and since 2021 has been building data centres. Revenue has grown 3.9x in three years to ₹${n0(A.sales[b])} cr at a 14% EBITDA margin, the order book is about ₹11,000 cr (August 2026), and the company has almost no debt and ₹${n0(T0)} cr of net treasury. But ${Math.round(otherShare)}% of FY26 pre-tax profit was interest and fund income on that treasury, which is now being spent on data centres that earn little yet; Q1FY27 consolidated EPS fell 31%. Both brokers with 2026 notes rate it Buy on **P/E** (22-30x), median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, about a fifth below ICICI Direct for FY28E, because we let other income fall as the cash is spent. Our house rule applies **${peMult}x** (Techno's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021 on EPS before the wind-sale gain and late-payment surcharges, adjusted ${pc1(sector5)} for the capital-goods peers) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flagged: on reported EPS the median is ${n1(OWNREP.med)}x (₹${n0(altTp.rep)}, SELL), and since the 2024 re-rating the stock has traded at ${n1(OWN24.med)}x (₹${n0(altTp.w24)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A good contractor in a strong cycle', p: `Order book ₹${n0(Q1.orderBook)} cr at June 2026 and about ₹11,000 cr in August (2.9x our FY27E EPC revenue), plus ₹2,100 cr of L1; ₹2,196 cr won in FY27 by mid-August against a ₹4,000 cr full-year target. India plans about ₹9 lakh cr of transmission spending in FY27-32 and Techno says it built about 350 of the country's ~500 substations of 400 kV and above. Revenue guidance: ₹4,000 cr or more for FY27.` },
    { h: 'But the profit mix is changing for the worse', p: `Other income was ₹${n0(FY26.otherIncome)} cr in FY26 and is ₹{{F.otherIncome.0|num}} cr in our FY27E as the treasury goes into data centres (₹628 cr spent, ₹1,000 cr more planned for FY27) and smart meters. Depreciation is rising from ₹${n0(FY26.depreciation)} cr to ₹{{F.dep.2|num}} cr by FY29E. So EPS grows ~${Math.round(X.epsCagr)}% a year to FY29E on revenue growth of ~18%.` },
    { h: 'Data centres are an option, not yet a business', p: 'About 6 MW live and only ~0.6 MW of Chennai contracted after a year; FY27 revenue guidance cut to ₹40-50 cr. Management talks of 250 MW and ₹400-500 cr of revenue by FY30 at ~50% margin. At cost (₹628 cr) data centres are ~5% of the market value; we value them through group earnings and show them at cost in our sum-of-the-parts check.' },
    { h: 'Valuation: fair on the rule, rich on cash flow', p: `At ₹${n0(price)} Techno trades at ${n1(trailPe)}x trailing-twelve-month EPS (to June 2026; ${n1(price / A.eps[b])}x FY26) and ${n1(fwdNow)}x our FY28E EPS; strip out the treasury and data centres at cost and the EPC business is on ~${Math.round(corePeNow)}x trailing earnings. The rule gives ${peMult}x (₹${n0(X.V.tp)}); the street's ${stMult}x would give ₹${n0(tpAt(stMult))}; the DCF, which counts every rupee of data-centre capex before it earns, only ₹${n0(dcfV)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): revenue run-rate against the ₹4,000 cr guide, standalone margin against 13-14%, other income and depreciation.',
    'Sale of the Ishanagar and Dhule transmission assets to IndiGrid (planned in FY27) and of the Madhya Pradesh smart-meter company: cash back and a possible gain.',
    'Data-centre leasing: contracts for Chennai phase 1 (about 5 MW), Noida first phase (targeted Q4FY27), and whether Chennai phase 2 starts.',
    'Order intake against the ₹4,000 cr FY27 target; conversion of ₹2,100 cr of L1; new FGD or HVDC tenders.',
    'End of smart-meter installation (all states by end-FY27) and collections from the utilities.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 3.9x in three years; we assume +23% / 18% / 14%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order book: ₹8,700 cr to about ₹11,000 cr', unit: 'Order book (₹ crore)', x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'Company presentations; ICICI Direct (Sep-25); Q1FY27 call (Aug-26, approximate)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 14-15% since FY24; we model 14.8-15.2%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Other income falls as the treasury is spent', unit: 'Other income (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in (actual years include discontinued and exceptional items); GAM estimates (5% on opening net treasury)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹40.75 in FY26; growth slows to ~7% a year', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Quarterly revenue up 20-91% a year; Q1FY27 margin 15.9%', unit: 'Revenue by quarter (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(OWN.med)}x median since 2021; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS before the FY23 wind-sale gain and FY25-26 late-payment surcharge; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (2026 notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Ajcon Global (17-Aug-2026), ICICI Direct (29-May-2026); median ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
