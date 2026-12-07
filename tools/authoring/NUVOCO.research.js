// Nuvoco report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, cement economics, Vadraj / RMX / MBM, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in NUVOCO.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./NUVOCO.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, half, atMult, A } = X;
const P2 = require('./NUVOCO.part2'), P3 = require('./NUVOCO.part3'), P4 = require('./NUVOCO.part4'), P5 = require('./NUVOCO.part5'), P6 = require('./NUVOCO.part6');
const yrs = SA.filter(a => a.ebitdaPerT).map(a => a.fy);
const ndA = ['FY23', 'FY24', 'FY25', 'FY26'].map(f => A.netDebt[A.labels.indexOf(f)]);

const cover = {
  headline: `Cheap capacity, a Gujarat option and leading East brands, but a sub-par return business already priced near its fair multiple: ${rating}`,
  lead: `Nuvoco sold ${n1(X.A26.salesMt)} MT of cement in FY26 from 25 MTPA, mostly in the East, and is growing to ~35 MTPA by FY28 through Vadraj Cement (bought out of insolvency for ₹1,800 cr; 2 MTPA at Surat restarted in Jul-2026, Kutch clinker from ~Jan-2027) and East debottlenecking. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and a record ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis); we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E. The street values cement on EV/EBITDA; Nuvoco's own forward median since Dec-2021 (listing months skipped) is ${n1(OWN.med)}x, and listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their medians over the same window, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr (incl. the Vadraj CCDs at book) and their accretion: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}, ${ST.filter(s => /Buy/.test(s.rating)).length} of ${ST.length} Buy) uses 8-9x on higher EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth returns in FY28, bought rather than built', p: `Volume grew ~3% a year in FY22-26 because the plants were full. Vadraj (6 MTPA of grinding, 3.5 MTPA of clinker in Gujarat, ~₹3,350 cr all-in with refurbishment and power) and 4 MTPA of East debottlenecking take capacity to ~35 MTPA by FY28. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E.` },
    { h: 'Margins: Q1 was a high-water mark', p: `EBITDA per tonne was ₹644-910 in FY22-26, with troughs in FY23 and FY25. Q1FY27's ₹${n0(Q1.ebitdaPerT)} came from price hikes to cover West Asia costs; HDFC Securities expects ~₹760 in Q2 and Vadraj loses money in year one. Our FY28E EBITDA (₹${n0(bld[1].ebitda)} cr) is near HDFC Securities and BOBCAPS, below PL, ICICI Securities and Arihant.` },
    { h: 'A leveraged balance sheet with a promoter-backed twist', p: 'Net debt ₹4,595 cr at Jun-2026 (~2.4x EBITDA, CRISIL AA), plus ₹900 cr of Vadraj CCDs booked as equity but carrying a 10.25-14.75% IRR that the Nirma group stands behind. We treat them as debt. The ₹490 cr CCI penalty is unprovided, indemnified up to a cap.' },
    { h: 'Valuation: cheap on tonnes, fair on earnings', p: `At ₹${n0(price)} Nuvoco trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, at about half the large peers' multiples, but its ROCE (2-7%) has never covered its cost of capital. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Without the sector move (${half(OWN.med)}x) the value would be ~₹${n0(atMult(half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (CCD IRR outside the P&L; auditor resigned mid-term)', v: 'AMBER' },
    { k: 'Governance (Nirma control, put-option fees, related parties)', v: 'AMBER' },
    { k: 'Earnings momentum (record Q1, weaker Q2 flagged)', v: 'AMBER' },
    { k: 'Balance sheet (~2.4-2.6x net debt/EBITDA + CCDs)', v: 'AMBER' },
    { k: 'Valuation (near our fair multiple; cheap per tonne)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the ~₹250/t cost rise HDFC Securities expects shows up, and whether October price hikes stick.',
    'Kutch clinker unit start (management: from ~Jan-2027) and Surat utilisation; Gujarat sales towards ~2 MT a year by Q4FY27.',
    'East debottlenecking at Jojobera and Panagarh (Q4FY27), Jajpur and Arasmeta (FY28).',
    'East prices: management expects utilisation above 80% within 18-24 months.',
    'Any decision on calling the Vadraj CCDs, and the reason for the auditor change.',
    'Supreme Court ruling on the 2016 CCI penalty.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Cement volume: 17.8 MT (FY22) → 25.7 MT (FY29E): flat until new capacity', unit: 'Cement sales volume (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => X.yr(f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: two troughs in five years; we assume ₹900-960', unit: '₹ per tonne (Screener basis, incl. RMX)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹220-590 cr, a record ₹568 cr in Q1FY27', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt: up with Vadraj in FY26, then falling on our numbers', unit: 'Net debt (₹ crore; FY27-29E incl. the CCDs at book)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...ndA, ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (actuals: borrowings incl. leases − cash − investments); GAM estimates (model basis, + ₹886 cr CCDs)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Dec-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their medians since Dec-2021: median ${pc1(sectorMv)}`, unit: '% vs own median (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'Nuvoco (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.NUVOCO * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Nuvoco (not in set)', source: 'Screener.in; GAM (set excludes Nuvoco, Ambuja, ACC, Orient, India Cements; includes UltraTech)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt incl. CCDs at book (Sep-27E)', 'CCD accretion'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.west, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
