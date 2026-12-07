// Tata Communications report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, core connectivity, digital portfolio, STT/AGR, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in TATACOMM.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./TATACOMM.ctx');
const { F, SA, QS, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, ebSep, tSep, pc1, C, V } = X;
const P2 = require('./TATACOMM.part2'), P3 = require('./TATACOMM.part3'), P4 = require('./TATACOMM.part4'), P5 = require('./TATACOMM.part5'), P6 = require('./TATACOMM.part6');
const QC = C.q1fy27, FY = C.fy26;
const yrs = SA.map(a => a.fy), QL = QS.map(q => q.q);

const cover = {
  headline: `A world-class B2B network carrying a loss-making digital portfolio; priced about right: ${rating}`,
  lead: `Tata Communications owns a global subsea cable ring and sells connectivity and digital services to ~300 of the Fortune 500. FY26 revenue was ₹${n0(FY.revenue)} cr and EBITDA ₹${n0(FY.ebitda)} cr (${FY.ebitdaMargin}%): the core network earns well, but the ₹${n0(FY.digital)} cr digital portfolio, built partly through Kaleyra and The Switch, still loses money (normalised margin ${QC.digitalNormMargin}% in Q1FY27). A new CEO (Apr-2026) wants double-digit EBITDA growth; we forecast EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr for FY27-29E. The street values the stock on EV/EBITDA; its own forward median since Apr-2021 is ${n1(OWN.med)}x and telecom peers trade ${pc1(sectorMv)} against their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(-tSep)} cr of net debt incl. leases: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street median is ₹${n0(medTp)}, all but one broker at Buy. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The network is the moat', p: `Core connectivity (₹${n0(FY.core)} cr, ~43% EBITDA margin on our estimate) rides a wholly owned subsea ring that carries ~35% of global internet routes (company). Growth is slow (+3-6% a year) but Q1FY27's +${QC.coreYoY}% was the best in ten quarters, helped by data-centre-to-data-centre links in India.` },
    { h: 'Digital: big, growing, not yet profitable', p: `Digital revenue tripled from ₹3,688 cr (FY21) to ₹${n0(FY.digital)} cr (FY26), +${QC.digitalYoY}% in Q1FY27, but its normalised margin is ${QC.digitalNormMargin}% (${QC.digitalMarginFY25}% in FY25). Group EBITDA margin fell from ~25% (FY21-22) to ${FY.ebitdaMargin}%; ROCE from 28% (FY23) to 15%.` },
    { h: 'Much of the growth is the rupee', p: `Q1FY27 revenue +${QC.revenueYoY}% and data +${QC.dataYoY}%, but only +${QC.fxAdjRevenueYoY}% and +${QC.fxAdjDataYoY}% at constant currency (the rupee averaged ${QC.usdInrAvg} per US$ vs ${QC.usdInrAvgQ1FY26}). We assume no further rupee fall: revenue +${F.salesGrowth.map(n1).join(' / ')}% for FY27-29E.` },
    { h: 'Valuation: fair, with upside only if digital delivers', p: `At ₹${n0(price)} the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. leases) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}, just short of our BUY line; P/E cross-check ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Book equity is tiny (₹3,447 cr), so ROE and P/B say nothing.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num']],
  flags: [
    { k: 'Accounting (exceptional items, acquisitions, contingent AGR demands)', v: 'AMBER' },
    { k: 'Governance (Tata-controlled; new CEO and CFO in 2026)', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position (strong network, weak digital)', v: 'AMBER' },
    { k: 'Balance sheet (net debt ~2x EBITDA, tiny book equity)', v: 'AMBER' },
    { k: 'Valuation (multiple vs own history and peers)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the double-digit EBITDA growth aspiration holds without rupee help.',
    'Investor Day (promised within ~6 months of the Jul-2026 call): longer-term revenue and EBITDA plans, cloud strategy and capital allocation.',
    'STT GDC India IPO: the route to monetise Tata Comm\'s 26% stake (MOSL values it at ₹8,000 cr).',
    'Digital break-even: quarterly digital margin moving from −6.9% toward zero.',
    'DoT licence-fee (AGR) demands: ₹11,025 cr with interest, treated as contingent.',
    'The rupee: ~61-63% of data revenue is billed in foreign currency.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'Digital is now half of data revenue (29% in FY21)', unit: 'Digital portfolio ÷ data revenue (%)', x: [...yrs, 'Q1FY27'], series: [{ name: 'Digital share', values: [...SA.map(a => Math.round(a.digital / a.data * 1000) / 10), Math.round(Q1.digital / Q1.data * 1000) / 10], fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company data pack' },
      { type: 'column', title: 'Digital portfolio by line, FY26: CPaaS/collaboration is half', unit: 'FY26 revenue (₹ crore)', x: ['Collaboration & CPaaS', 'Cloud & security', 'Media', 'Next-gen connectivity', 'MoVE & IoT'], series: [{ name: '₹ crore', values: [SA[5].collab, SA[5].cloud, SA[5].media, SA[5].nextGen, SA[5].iot], fmt: 'num' }], labels: 'all', source: 'Company data pack' },
    ] },
    { pair: [
      { type: 'line', title: 'Group EBITDA margin: 25% → 19%; data margin 32% → 18%', unit: 'EBITDA margin (%)', x: yrs, series: [{ name: 'Group', values: SA.map(a => Math.round(a.ebitda / a.revenue * 1000) / 10), fmt: 'pct' }, { name: 'Data (core + digital)', values: SA.map(a => Math.round(a.dataEbitda / a.data * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Company data pack' },
      { type: 'hbar', title: 'Q1FY27 growth: reported vs constant currency', unit: 'YoY growth (%)', x: ['Revenue, reported', 'Revenue, constant currency', 'Data, reported', 'Data, constant currency'], series: [{ name: 'Growth', values: [QC.revenueYoY, QC.fxAdjRevenueYoY, QC.dataYoY, QC.fxAdjDataYoY], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 call (22-Jul-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV incl. leases ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E' },
      { type: 'hbar', title: `Telecom peers' EV/EBITDA vs five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.SET.map(X.shortName), series: [{ name: 'Move', values: X.SET.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (Tata Comm itself and Vodafone Idea excluded)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹1,120-1,280 cr; Q1FY27 hit by a ₹51 cr one-off', unit: 'EBITDA (₹ crore, company)', x: QL, series: [{ name: 'EBITDA', values: QS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Company data pack' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.digital, P3.stt, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
