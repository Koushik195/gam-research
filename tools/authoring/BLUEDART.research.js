// Blue Dart Express report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, network and airline, unit economics, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in BLUEDART.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BLUEDART.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, EVS, EVPOST, EV12, OWN, secEv, evMULT, MULT, ALT, ebSep, epsSep, rating, medTp, Q1, BL, sa, C, mo, em, tpEv, tpPe } = X;
const P2 = require('./BLUEDART.part2'), P3 = require('./BLUEDART.part3'), P4 = require('./BLUEDART.part4'), P5 = require('./BLUEDART.part5'), P6 = require('./BLUEDART.part6');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10;

const cover = {
  headline: 'India\'s only express airline, margins rising again after three years of decline; the house rule says BUY, above both brokers',
  lead: `Blue Dart, 75% owned by DHL, is India's premium express carrier: its airline subsidiary flies eight Boeing freighters every night and runs a ground network to 56,400+ locations. Revenue grew ${n1(X.CAGR.BLUEDART)}% a year over FY23-26 but the EBITDA margin fell from ${n1(sa('FY22').marginPct)}% (FY22) to ${n1(sa('FY26').marginPct)}% (FY26) and EPS from ₹161 to ₹${n1(X.epsAdj[2026])} before exceptionals. Q1FY27 turned: revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}% (tonnage +7%, yields ~+8% on price rises and fuel surcharges), EBITDA margin ${Q1.ebitdaMarginPct}% (+${Math.round((Q1.ebitdaMarginPct - Q1.ebitdaMarginQ1FY26Pct) * 100)} bp), profit +${Math.round(g(Q1.pat, Q1.patQ1FY26))}%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values Blue Dart on EV/EBITDA (MOSL 15x FY28E; Emkay's DCF implies 11x). The house rule (own one-year-forward EV/EBITDA median since Apr-2021, ${n1(EVS.med)}x, cut by the ${Math.abs(secEv).toFixed(1)}% de-rating of listed logistics peers) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, above MOSL (₹${n0(mo.tp)}) and Emkay (₹${n0(em.tp)}). Flags: since Apr-2025 the same method gives ~₹${n0(tpEv(ALT.evPost))}, the last 12 months ~₹${n0(tpEv(ALT.ev12))}, and the DCF (leases as capex) only ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A network nobody else has', p: `Six Boeing 757s and two 737s flying 500+ tonnes a night between metros, with belly space on airlines for 25-50 more cities, give Blue Dart overnight transit times rivals that buy belly space cannot guarantee. It holds 70%+ of organised document express and leads air express (management). That is why it can push a ~4-5% price rise every January and pass fuel costs through monthly surcharges.` },
    { h: 'The margin slide has stopped', p: `After FY22's ${n1(sa('FY22').marginPct)}% the margin fell for three years as two new freighters and new hubs added cost ahead of volume. FY25-26 held at ~15.5%, and Q1FY27 reached ${Q1.ebitdaMarginPct}% with the new aircraft 'fully stabilised' (pallet utilisation 85-90%). We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, not a return to FY22.` },
    { h: 'Growth is real but mostly ground, and mostly price this quarter', p: `Q1 tonnage +7% (ground +9%, air +2.6%) but shipments only +2%; revenue +15% came mostly from yield. Ground (75% of the weight, 40% of revenue) earns a fraction of air per kilo, so mix shift caps realisation: we model tonnage +${BL.tonnageGrowth.join('% / +')}% and revenue per kg +${BL.revPerKgGrowth.join('% / +')}%.` },
    { h: 'Valuation: the rule reads the de-rating as temporary', p: `At ₹${n0(price)} the stock trades at ${n1(X.evSepNow)}x Sep-28E EV/EBITDA (leases as debt) and ${n1(X.sepNow)}x Sep-28E EPS, against a ${n1(EVS.med)}x / ${n1(OWN.med)}x median since 2021. Logistics peers are ${Math.abs(secEv).toFixed(0)}% below their medians and Blue Dart ${Math.abs(X.ownEv).toFixed(0)}%. The rule restores part of the old premium (${evMULT.base}x). The post-Apr-2025 window (${n1(EVPOST.med)}x) gives ~₹${n0(tpEv(ALT.evPost))}, a BUY on a smaller margin; the DCF is a SELL.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether yields hold as fuel surcharges reset monthly and margins stay above 15.5%.',
    'The Oct-Dec festive peak (Q3FY27, the biggest quarter): volumes vs peak resourcing costs.',
    'The 1-Jan-2027 general price increase (GPI) and how much sticks.',
    'Repayment or rollover of the ₹200 cr DHL loan (due about Jan-2027) and any new hubs in Mumbai and the South.',
    'Fuel: ATF and diesel prices drive surcharges (revenue) and costs; a fall would lower both.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], KF = ['FY23', 'FY24', 'FY25', 'FY26'];
const QT = SQ.filter(q => q.tonnesK);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~6% a year FY23-26; ~10% a year on our numbers', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Tonnage +7% a year since FY24; revenue per kg down from ₹44.8 to ₹42.7', unit: "Tonnage ('000 t) / revenue per kg (₹)", x: KF, series: [{ name: "Tonnage ('000 t)", values: KF.map(y => sa(y).tonnesK), fmt: 'num' }, { name: 'Revenue per kg (₹)', values: KF.map(y => sa(y).revPerKg), fmt: 'n1' }], labels: 'all', source: 'AR FY25, AR FY26 (tonnage); Emkay 6-Aug-2026 Exhibit 3 (FY23-24 tonnage); GAM calculation' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: back to 15.7% in Q1FY27', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: 'Tonnage by quarter: +7% in Q1FY27', unit: "Tonnage ('000 t)", x: QT.map(q => q.q), series: [{ name: 'Tonnage', values: QT.map(q => q.tonnesK), fmt: 'num' }], labels: 'all', source: 'Earnings calls (Q3FY26-Q1FY27); MOSL notes (Q1-Q2FY26, rounded; Q2 derived)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: down three years to FY25; back above FY22 from FY27E', unit: 'EPS (₹; FY26 before exceptionals)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [...[2022, 2023, 2024, 2025, 2026].map(y => Math.round(X.epsAdj[y] * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; FY26 adds back the Labour Codes charge after tax; GAM estimates' },
      { type: 'column', title: 'Air is 60% of revenue but 25% of the weight', unit: '% (Q1FY27, management)', x: ['Revenue', 'Weight'], series: [{ name: 'Air', values: [60, 25], fmt: 'pct0' }, { name: 'Ground', values: [40, 75], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 earnings call (5-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x FY28E now vs ${n1(EVS.med)}x median since Apr-2021`, unit: 'EV (leases as debt) ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EBITDA FY22-26, GAM estimates FY27-28E; net debt incl. leases at the prior year-end' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['MOSL (5-Aug-26)', 'Emkay (6-Aug-26)', 'Since Apr-2025 window', 'P/E cross-check', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [mo.tp, em.tp, tpEv(ALT.evPost), Math.round(mv('pe').value), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL and Emkay 1QFY27 notes; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.network, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
