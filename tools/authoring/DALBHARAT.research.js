// Dalmia Bharat report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, cement economics, regions and the central India deal, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in DALBHARAT.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./DALBHARAT.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, atMult, half, STAKES } = X;
const P2 = require('./DALBHARAT.part2'), P3 = require('./DALBHARAT.part3'), P4 = require('./DALBHARAT.part4'), P5 = require('./DALBHARAT.part5'), P6 = require('./DALBHARAT.part6');
const yrs = SA.map(a => a.fy);

const cover = {
  headline: `A low-cost, low-return cement maker buying its way into Central India; at the sector's de-rated multiple the price is about fair: ${rating}`,
  lead: `Dalmia Bharat sold 30.0 MT of cement in FY26 from 49.5 MTPA, bought 5.2 MTPA in Central India from Jaiprakash Associates on 29-May-2026 (EV ₹2,850 cr) and is building to ~67 MTPA by Q3FY28. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis); we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E. The street values cement on EV/EBITDA; Dalmia's own forward median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr, with the IEX and Dalmia Sugar stakes marked to the 30-Sep price less 20%: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}, ${ST.filter(s => /Buy|Add|Accum/.test(s.rating)).length} of ${ST.length} Buy) uses 11-12x. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth now comes from capacity, mostly bought', p: `Volume grew only 2% in FY25 and FY26 against 6-8% for the industry; Q1FY27 was +9%. The step-up comes from the central India plants (Chunar running, Rewa clinker on trial) and Belgaum, Pune and Kadapa (+12 MTPA by Q3FY28). We model ${bld.map(r => n1(r.vol)).join(' / ')} MT for FY27-29E.` },
    { h: 'A real cost edge in the hardest markets', p: 'Total cost per tonne fell ₹183 since Q1FY25 to ₹3,790 in Q4FY26, the lowest in five years; 82% blended cement, 48% green power, among the lowest logistics costs. But 54% of capacity (Jun-26) is in the East and North-East, where 10-11 MTPA a year of new supply arrives in FY27-28 (company) and prices are the lowest in India.' },
    { h: 'Returns have not followed', p: `ROCE (Screener) has been 6-10% since FY21; the company's own core-cement ROCE was 12.1% in FY26. The central assets lose money for a couple of quarters and need 7-8 quarters to reach Dalmia's average margin (management). Net debt went from ₹1,428 cr to ₹4,431 cr in one quarter.` },
    { h: 'Valuation: cheap against its own history, fair against the sector', p: `At ₹${n0(price)} Dalmia trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS. Its own forward EV/EBITDA median is ${n1(OWN.med)}x; the sector has de-rated ${pc1(sectorMv)} and Dalmia itself ${pc1(X.evMove.DALBHARAT)}. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Without the sector move (${half(OWN.med)}x) the value would be ~₹${n0(atMult(half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (restructuring intangibles, incentives, exceptional items)', v: 'AMBER' },
    { k: 'Governance (promoter pay, legacy legal cases)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet (net debt ~1.5x EBITDA after the deal; 2x ceiling)', v: 'AMBER' },
    { k: 'Valuation (at the de-rated sector multiple)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the size of the Q2 cost spike (HDFC expects ~₹750/t) and the first central India volumes.',
    'Rewa clinker unit and the UP grinding units fully running (management: Q3FY27); EBITDA break-even of the central assets by the end of FY27.',
    'Belgaum commissioning (~Q4FY27), then Pune (~Q2FY28) and Kadapa (~Q3FY28).',
    'NCLT approval for Bhilai Jaypee Cement (2.2 MTPA grinding, 1.1 MTPA clinker; letter of intent 28-Jul-2026) and its price.',
    'East prices: whether the Q1 rises of ₹15-20 a bag hold as 10-11 MTPA of new East capacity arrives each year.',
    'Sale of the remaining IEX stake (₹1,031 cr at the 30-Sep close) and use of the ₹4,000 cr fund-raising approval.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 20.7 MT (FY21) → 41.8 MT (FY29E), the jump bought and built', unit: 'Sales volume (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'Company presentations (FY21-26); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: ₹819-1,338 over six years; we assume ~₹1,000', unit: '₹ per tonne (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹600-900 cr, lowest in Q3FY26', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt: from net cash to ~₹5,000 cr after the central India deal', unit: 'Net debt (₹ crore, Screener basis; negative = net cash)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => X.A.netDebt[X.A.labels.indexOf(f)]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (actuals, incl. leases, investments at fair value); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}; Dalmia ${pc1(X.evMove.DALBHARAT)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'Dalmia (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.DALBHARAT * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Dalmia (not in set)', source: 'Screener.in; GAM (set excludes Dalmia, Ambuja, ACC, Orient, India Cements; includes UltraTech and JK Cement)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)', ...STAKES.map(s => `${s.label} stake (net)`), 'Minorities (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.economics, P3.central, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
