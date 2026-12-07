// JSW Cement report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, GGBS, cement and the North, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in JSWCEMENT.ctx.js; forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json.
const X = require('./JSWCEMENT.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, C, atMult, half, R12 } = X;
const P2 = require('./JSWCEMENT.part2'), P3 = require('./JSWCEMENT.part3'), P4 = require('./JSWCEMENT.part4'), P5 = require('./JSWCEMENT.part5'), P6 = require('./JSWCEMENT.part6');
const yrs = SA.map(a => a.fy);
const ND = C.netDebtHistory, NDQ = ['Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'];

const cover = {
  headline: `India's GGBS leader is becoming a pan-India cement maker; at ${n1(fwdEvNow)}x FY28E EBITDA the price already reflects a sector that has de-rated, not a bargain: ${rating}`,
  lead: `JSW Cement sold ${n1(X.A26.totalMt)} MT in FY26 (cement ${n1(X.A26.cementMt)} MT, GGBS ${n1(X.A26.ggbsMt)} MT), earned ₹${n0(EPT.FY26)} of operating EBITDA a tonne and entered the North with its Nagaur plant in Mar-2026; it plans to grow from 24.1 to 43.5 MTPA by FY30 for ~₹7,500 cr. It listed in Aug-2025 (IPO price ₹147) and closed at ₹${n0(price)} on 30-Sep-2026. The street values it on EV/EBITDA; its own forward multiple since Oct-2025 has a median of ${n1(OWN.med)}x and listed cement peers have de-rated ${Math.abs(sectorMv).toFixed(1)}% against their own medians over the same year, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}, ${ST.filter(s => /Buy|Accum/.test(s.rating)).length} of ${ST.length} positive) uses 13-14x FY28E. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'GGBS is a real niche, but it is slowing and it caps the per-tonne economics', p: `JSW sells ~84% of India's GGBS (company estimate), made from JSW Steel's slag under a five-year contract. It is low-carbon, low-capex and sold to ready-mix makers at ~₹3,700/t. Growth was 12% in FY26 but only 2.6% in Q1FY27, and guidance was cut to high single digits; the price reset on the slag contract (every 2.5 years from Oct-2024) is in JSW Steel's hands.` },
    { h: 'The North changes the mix, at a cost first', p: `Nagaur (3.3 MTPA clinker, 2.5 MTPA grinding, +1 MTPA from end-Sep 2026) lifted cement volume 26.5% in Q1FY27 at 55% utilisation (68% in June), but lost ~₹40 cr of EBITDA after ₹33 cr of marketing. Ex-North EBITDA was ₹979/t; overall ₹${n0(Q1.opEbitdaPerT)}/t. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT and ₹${bld.map(r => n0(r.ept)).join(' / ')}/t for FY27-29E.` },
    { h: 'The IPO reset the balance sheet; the expansion uses it up again', p: `The ₹1,600 cr fresh issue and the CCPS conversion took net debt from ₹4,566 cr (Jun-25) to ₹3,231 cr (Sep-25); it was ₹${n0(ND['Jun-26'])} cr (2.95x) by Jun-26. With ₹2,100-2,500 cr of capex a year we see ~3.4-3.6x through FY28E, above the board's 3x ceiling, so capex slows, margins rise faster or the ceiling gives.` },
    { h: 'Valuation: cheaper than its own short history, in line with a de-rated sector', p: `At ₹${n0(price)} JSW trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, below its own forward median since Oct-2025 (${n1(OWN.med)}x). Cement peers trade ${pc1(sectorMv)} against their medians over the same year; ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}. P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)} (heavy capex). Without the sector move (${half(OWN.med)}x) the value is ~₹${n0(atMult(half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (CCPS charges, one-off gains, deferred-tax write-back, incentive accounting open)', v: 'AMBER' },
    { k: 'Governance (JSW group 72%; slag, clinker, power and RMC flow through related parties)', v: 'AMBER' },
    { k: 'Earnings momentum (North start-up, GGBS guidance cut)', v: 'AMBER' },
    { k: 'Balance sheet (net debt ~3.4-3.6x EBITDA through FY28E on our numbers)', v: 'RED' },
    { k: 'Valuation (below its own short history; sector de-rated)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the North reached EBITDA break-even and how fuel costs moved.',
    'Commissioning of the extra 1 MTPA at Nagaur (end-Sep/early-Oct 2026) and its overland conveyor, waste-heat and alternative-fuel systems.',
    'Booking of the Rajasthan incentive (~₹50 cr a year for three years; accounting treatment still open in Aug-2026).',
    'GGBS volumes recovering to high single digits as RMC and aggregate disruptions ease.',
    'Price reset on the JSW Steel slag contract (every 2.5 years from Oct-2024) and any decision on Central India or a second clinker line in the North.',
    'JSW One (13.56% joint venture) listing plans; the UAE grinding unit (within 12 months of the Jul-2026 groundbreaking).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Cement grows faster than GGBS from FY27, as the North and the new grinding units arrive', unit: 'Volume sold (MT)', x: [...yrs, ...F.years], series: [{ name: 'Cement', values: [...SA.map(a => a.cementMt), ...bld.map(r => r.cv)], fmt: 'n1' }, { name: 'GGBS', values: [...SA.map(a => a.ggbsMt), ...bld.map(r => r.gv)], fmt: 'n1' }], labels: 'all', source: 'Abridged prospectus (FY23-FY25), AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'Operating EBITDA per tonne: ₹684-888 in FY25-26, ₹784 in Q1FY27; we assume ₹870-1,030', unit: '₹ per tonne (company basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.opEbitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Prospectus and AR KPIs; Q1FY27 presentation; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly operating EBITDA per tonne: up in FY26, down in Q1FY27 with the North start-up', unit: '₹ per tonne', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.opEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q1FY25 backed out from Q1FY26 growth rates)' },
      { type: 'column', title: 'Net debt: the IPO cut it; the expansion builds it back', unit: 'Net debt (₹ crore)', x: [...NDQ, 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Net debt', values: [...NDQ.map(q => ND[q]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company presentations (actuals, excl. leases); GAM estimates (model basis: incl. leases, less investments)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(OWN.med)}x median from Oct-2025, ${n1(fwdEvNow)}x on 30-Sep; our ${MULT.base}x`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median since ${R12.slice(0, 7)}: ${n1(OWN.med)}x` }], source: 'Screener.in prices; company net debt; GAM FY27-28E EBITDA (the step in Apr-2026 is the switch to FY28E)' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their own 12-month medians: median ${pc1(sectorMv)}; JSW ${pc1(X.evMove12.JSWCEMENT)}`, unit: '% vs own median, Oct-2025 to Sep-2026 (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'JSW Cement (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove12[s] * 10) / 10), Math.round(X.evMove12.JSWCEMENT * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'JSW Cement (not in set)', source: 'Screener.in; GAM (set excludes JSW Cement, Ambuja, ACC, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', 'Shiva minorities'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'n1', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ggbs, P3.cement, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
