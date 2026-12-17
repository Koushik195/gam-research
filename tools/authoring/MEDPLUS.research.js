// MedPlus report, part B: cover, the story in charts, and the merger of parts 2-6 (business, history, industry, tailwind test,
// stores and unit economics, own labels and franchise, moat, Q1FY27 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in MEDPLUS.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MEDPLUS.ctx');
const { F, V, SG, n0, n1, pc1, price, rating, medTp, Q1, sa, HIST, PLAN, BS, EVS, EVB, evMULT, MULT, ALT, secEv, tpEv, tpPe, mv, kn, ar, nm, opEbitdaF } = X;
const P2 = require('./MEDPLUS.part2'), P3 = require('./MEDPLUS.part3'), P4 = require('./MEDPLUS.part4'), P5 = require('./MEDPLUS.part5'), P6 = require('./MEDPLUS.part6');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10, sg = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round(g(a, c)))}%`;
const SQ = SG.quarterly, FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const cover = {
  headline: `India's second-largest pharmacy chain after a sharp profit miss in Q1FY27: the stores work, the price has fallen 31% from its high, and our rule still finds only ${V.upside >= 0 ? '+' : '−'}${Math.abs(Math.round(V.upside))}%`,
  lead: `MedPlus runs ${n0(Q1.stores)} small pharmacies in nine states and sells a fifth of its goods under its own labels. That mix lifted net profit from ₹${n0(sa('FY24').pat)} cr in FY24 to ₹${n0(sa('FY26').pat)} cr in FY26. In Q1FY27 (reported 21-Jul-2026) revenue grew ${sg(Q1.revenue, Q1.revenueQ1FY26).replace('+', '')} but net profit fell ${Math.abs(Math.round(g(Q1.pat, Q1.patQ1FY26)))}%: customers resisted own-label substitution, two states raised minimum wages, and the board approved (then shelved) ₹155 cr of unrelated projects. The shares fell 17.8% in a day and ended September at ₹${n0(price)}, a 52-week low. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. Brokers value MedPlus on EV/EBITDA; so do we, counting store leases as debt. Its own forward multiple since April 2022 (median ${n1(EVS.med)}x), cut by the ${pc1(secEv).replace('−', '')} that listed retail peers trade below their own medians, gives ${evMULT.base}x Sep-28E EBITDA and a target of {{dcf.tp|inr}}: **${rating}**. All three brokers we could date say Buy (median ₹${n0(medTp)}).`,
  arguments: [
    { h: 'The store model works, and the network is young', p: `Stores older than 12 months grew ${Q1.matureRevGrowthPct}% in Q1FY27 and earn a ${Q1.matureStoreEbitdaPct}% store margin and ~${Q1.matureStoreRocePct}% on capital. ${Q1.storesUnder2yPct}% of stores are under two years old, 663 were added in the last 12 months and 800 are guided for FY27, about half franchised. We model revenue ${F.sales.map((s, i) => sg(s, i ? F.sales[i - 1] : sa('FY26').revenue)).join(' / ')} for FY27-29E; the company's internal plan for FY27 is +22%.` },
    { h: 'The margin engine has stalled', p: `Own labels went from ${HIST[1].privateLabelPct}% of pharmacy revenue (FY23) to ${HIST[4].privateLabelPct}% (FY26) and took gross margin from ${HIST[1].grossMarginPct}% to ${HIST[4].grossMarginPct}%. In Q1FY27 the share fell to ${Q1.privateLabelPct}% and gross margin to ${Q1.grossMarginPct}%, while employee cost rose 21%. Operating EBITDA after rent was ₹${n1(Q1.opEbitda)} cr, ${PLAN.q1Achieved.opEbitdaPct}% of the internal plan. We assume a slow rebuild: EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% vs ${n1(sa('FY26').marginPct)}% in FY26, and FY27E operating EBITDA ${Math.round((1 - opEbitdaF[0] / PLAN.opEbitda) * 100)}% below the plan.` },
    { h: 'Governance: three lapses in one quarter', p: `On the Q1FY27 call the CFO put the promoters' debt at "close to around ₹1,150 crores", in reply to an analyst who asked about the loan "taken against the pledge", and said there was no plan at present to reduce it. The board approved a food park and a wellness facility (~₹155 cr) on 21-Jul-2026 and put them on hold the next day. An internal board file with the annual plan was uploaded to the exchanges by mistake. None of this is alleged to be unlawful; all of it earns a RED flag.` },
    { h: 'Valuation: de-rated, but so is every retailer', p: `At ₹${n0(price)} the stock is on ${n1(X.evSepNow)}x Sep-28E EBITDA (leases as debt), against ${n1(EVS.med)}x since April 2022 and ${n1(EVB.med)}x since April 2024. The five listed retail peers trade ${pc1(secEv).replace('−', '')} below their own medians over the same window, so the rule gives ${evMULT.base}x, not ${evMULT.bull}x. Keynote (${kn.multiple}) and Arete (${ar.multiple}) pay close to MedPlus's recent range and reach ₹${n0(kn.tp)} and ₹${n0(ar.tp)}. The P/E cross-check gives ₹${n0(tpPe(MULT.base))}; the DCF, which counts every new lease as capex, ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter of the new minimum wages, the 19% discount and the ₹149 membership fee; whether own-label share stops falling.',
    'Management\'s promised full-year margin view ("allow us one quarter").',
    'Net store additions against the 800 guided for FY27, and franchise-store closures after the 27 of Q1FY27.',
    'Any formal withdrawal, or revival, of the food-park and wellness projects.',
    'Disclosure on the promoters\' debt and pledged shares in the quarterly shareholding filings.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 15% a year since FY23; we see 12-17% from here', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: `Stores: ${n0(HIST[0].stores)} to ${n0(Q1.stores)} in four years`, unit: 'Stores at period end', x: [...HIST.map(h => h.fy), 'Q1FY27'], series: [{ name: 'Stores', values: [...HIST.map(h => h.stores), Q1.stores], fmt: 'num' }], labels: 'all', source: 'Company presentations; AR FY23' },
    ] },
    { pair: [
      { type: 'column', title: 'Own labels and gross margin rose together, and fell together in Q1FY27', unit: '% of pharmacy revenue / % of revenue', x: [...HIST.map(h => h.fy), 'Q1FY27'], series: [{ name: 'Own-label share', values: [...HIST.map(h => h.privateLabelPct), Q1.privateLabelPct], fmt: 'pct' }, { name: 'Gross margin', values: [...HIST.map(h => h.grossMarginPct), Q1.grossMarginPct], fmt: 'pct' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Operating EBITDA after rent by quarter: Q1FY27 the lowest in five', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Operating EBITDA (company basis)', values: SQ.map(q => q.opEbitda), fmt: 'n1' }], labels: 'all', source: 'Company quarterly presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: 'EPS: tripled in two years; we see slower growth from FY27', unit: 'EPS (₹)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x now vs ${n1(EVS.med)}x median since Apr-2022`, unit: 'EV incl. leases ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EBITDA FY23-26, GAM estimates FY27-28E; cash and leases from annual reports' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['Nomura (22-Jul-26)', 'Keynote (28-Jul-26)', 'Arete (24-Jul-26)', 'P/E cross-check', 'Post-2024 window', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [nm.tp, kn.tp, ar.tp, tpPe(MULT.base), tpEv(ALT.evPost), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as dated; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.network, P3.model, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
