// Container Corporation of India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, EXIM, domestic, unit economics and the land licence fee, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in CONCOR.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CONCOR.ctx');
const { F, V, SA, SQ, n0, n1, pc1, price, mv, EVS, EV12, OWN, secEv, evMULT, ALT, ebSep, ndSep, rating, medTp, Q1, QS, LLF, sa, mo, el, jm, jf, tpEv, subsets } = X;
const { ratingFor } = require('../../src/ratings');
const P2 = require('./CONCOR.part2'), P3 = require('./CONCOR.part3'), P4 = require('./CONCOR.part4'), P5 = require('./CONCOR.part5'), P6 = require('./CONCOR.part6');
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const g = (a, c) => Math.round((a / c - 1) * 100);
const f26 = sa('FY26'), volQ = (QS.eximTeu + QS.domTeu) / (QS.eximTeuQ1FY26 + QS.domTeuQ1FY26);

const cover = {
  headline: 'The rail-container leader is moving more boxes for less money; at the logistics sector\'s multiple that is a HOLD, on rail or infrastructure peers a BUY',
  lead: `Container Corporation of India (CONCOR), 54.8% owned by the government, runs India's largest container rail network: ${n1((f26.eximTeuK + f26.domTeuK) / 1000)} mn TEU in FY26 through ${X.C.fleet.locations} locations, with ₹${n0(X.cashMar26)} cr of cash and deposits. Volumes grew ~8% a year over FY22-26 but revenue per TEU fell (EXIM ₹${n0(sa('FY22').eximRealisation)} → ₹${n0(f26.eximRealisation)}), so EPS has stayed at ₹15-17 since FY23. Q1FY27 showed the pattern again: volumes +${n0((volQ - 1) * 100)}%, revenue +${n1((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, net profit +${g(Q1.pat, Q1.patQ1FY26)}%, with the land licence fee paid to the Railways up to ₹${LLF.Q1FY27} cr. Management raised its FY27 volume guide to +18%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The house rule (own one-year-forward EV/EBITDA median since Apr-2021, ${n1(EVS.med)}x, moved ${pc1(secEv)} with listed logistics peers, the set brokers file CONCOR in) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr plus ₹${n0(-ndSep)} cr of net cash = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, below all four broker targets (median ₹${n0(medTp)}). **Flag: the rating depends on the peer set.** Railway PSUs (${pc1(subsets.rail)}) give ~₹${n0(tpEv(ALT.evRail))}, infrastructure assets (${pc1(subsets.infra)}) ~₹${n0(tpEv(ALT.evInfra))}, logistics + ports (${pc1(subsets.portsLog)}) ~₹${n0(tpEv(ALT.evPortsLog))}: all ${rt(ALT.evPortsLog)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A network rivals cannot copy quickly', p: `CONCOR handled 55% of India's rail container volume in Q1FY27 (EXIM 54%, domestic 59%), 62.6% at JNPT, where the Western Dedicated Freight Corridor now reaches. Terminals on railway land, ~${n0(X.C.fleet.containers / 1000)},000 owned containers and a net-cash balance sheet give it a scale private operators lack. But at Mundra its share is ~34%: the moat is scale, not a monopoly.` },
    { h: 'More boxes, less money per box', p: `EXIM revenue per TEU fell from ₹${n0(sa('FY22').eximRealisation)} (FY22) to ₹${n0(f26.eximRealisation)} (FY26) and ₹${n0(QS.eximRealisation)} in Q1FY27, the lowest since FY12 (MOSL); domestic fell harder. MOSL puts the Q1 fall partly down to shorter hauls; private operators compete hardest at Mundra. We model EXIM revenue per TEU −4.5% in FY27E and +1% a year after, with volumes +9-12% a year: revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr.` },
    { h: 'The Railways are supplier, landlord and owner', p: `Haulage paid to the Railways (₹5,011 cr in FY26) is CONCOR's largest cost, and the land licence fee (₹${n0(LLF.FY26)} cr in FY26; a further ₹${n0(LLF.contingentFY26)} cr disputed and shown as contingent) is set by the same ministry that appoints the board. The fee swings: FY24 included a ₹${n0(LLF.FY24writeBack)} cr write-back; Q1FY27 alone was ₹${LLF.Q1FY27} cr. Governance and accounting are AMBER for that reason.` },
    { h: 'Valuation: cheap against its past, fair against logistics', p: `At ₹${n0(price)} the stock trades at ${n1(X.evSepNow)}x Sep-28E EV/EBITDA (leases as debt, cash out) and ${n1(X.sepNow)}x Sep-28E EPS, against ${n1(EVS.med)}x / ${n1(OWN.med)}x medians since 2021 and ${n1(EV12.med)}x over the last 12 months. Logistics peers are ${Math.abs(secEv).toFixed(0)}% below their medians and CONCOR ${Math.abs(X.ownEv).toFixed(0)}%, so the rule applies the sector's larger de-rating: ${evMULT.base}x, just above today's ${n1(X.evSepNow)}x. P/E agrees (₹${n0(mv('pe').value)}); the DCF (₹${n0(mv('dcf').value)}) says the cash flows do not yet justify even that.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether revenue per TEU stops falling as volumes grow toward the +18% guide.',
    'Land licence fee: the quarterly charge (₹68 cr in Q4FY26, ₹112 cr in Q1FY27) and any settlement of the ₹2,345 cr contingent claim.',
    'Cement and bulk-in-container contracts (MoUs with UltraTech and Adani Cement) turning into domestic volume.',
    'The ramp-up of double-stack trains on the Western DFC into JNPT (connected 20-Jun-2026; Q1FY27 had ten days of it).',
    'Any government stake sale: a 2-3% dilution in FY27 was reported in Jul-2026; a strategic sale was shelved in 2024.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], KF = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~4% a year FY23-26; ~9% a year on our numbers', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Volumes up 37% since FY22; EXIM revenue per TEU down 12%', unit: "TEU ('000) / EXIM revenue per TEU (₹)", x: KF, series: [{ name: "TEU ('000)", values: KF.map(y => sa(y).eximTeuK + sa(y).domTeuK), fmt: 'num' }, { name: 'EXIM ₹ per TEU', values: KF.map(y => sa(y).eximRealisation), fmt: 'num' }], labels: 'all', source: 'Company presentations and AR FY26 (TEU); AR segment notes; GAM calculation' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin by quarter: ${SQ[SQ.length - 1].marginPct}% in Q1FY27`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 15, max: 26, source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: `Revenue per TEU by quarter: EXIM ₹${n0(QS.eximRealisation)}, domestic ₹${n0(QS.domRealisation)} in Q1FY27`, unit: '₹ per TEU (standalone)', x: SQ.map(q => q.q), series: [{ name: 'EXIM', values: SQ.map(q => q.eximRealisation), fmt: 'num' }, { name: 'Domestic', values: SQ.map(q => q.domRealisation), fmt: 'num' }], labels: 'all', source: 'MOSL 27-Jul-2026 Exhibit 4' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹15-17 since FY23; growth only from FY28E on our numbers', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (bonus-adjusted); GAM estimates' },
      { type: 'column', title: 'EXIM earns ~90% of segment profit; domestic shrank to ₹153 cr in FY26', unit: 'Segment result (₹ crore)', x: FYS, series: [{ name: 'EXIM', values: FYS.map(y => Math.round(sa(y).eximEbit)), fmt: 'num' }, { name: 'Domestic', values: FYS.map(y => Math.round(sa(y).domEbit)), fmt: 'num' }], labels: 'all', source: 'Annual reports, consolidated segment notes' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x FY28E now vs ${n1(EVS.med)}x median since Apr-2021`, unit: 'EV (leases as debt, cash out) ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EBITDA FY22-26, GAM estimates FY27-28E; net debt at the prior year-end' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the other peer sets', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['JM Financial (May-26)', 'Elara (May-26)', 'MOSL (Jul-26)', 'Jefferies (Jun-26)', 'Railway-PSU set', 'Infrastructure set', 'Logistics + ports', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [jm.tp, el.tp, mo.tp, jf.tp, tpEv(ALT.evRail), tpEv(ALT.evInfra), tpEv(ALT.evPortsLog), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.exim, P3.domestic, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
