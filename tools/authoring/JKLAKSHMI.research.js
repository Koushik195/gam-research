// JK Lakshmi Cement report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, cement economics, expansion and non-cement, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in JKLAKSHMI.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JKLAKSHMI.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, OWN_12M, MULT, sectorMv, k, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, atMult, half, ND, NDY } = X;
const P2 = require('./JKLAKSHMI.part2'), P3 = require('./JKLAKSHMI.part3'), P4 = require('./JKLAKSHMI.part4'), P5 = require('./JKLAKSHMI.part5'), P6 = require('./JKLAKSHMI.part6');
const yrs = SA.map(a => a.fy);
const pos = ST.filter(s => /Buy|Add|Accum/.test(s.rating)).length;
const m12 = half(OWN_12M * k);

const cover = {
  headline: `A plain regional cement maker, cheap even after the sector's de-rating, at the start of a debt-funded build-out: ${rating}`,
  lead: `JK Lakshmi sold ${n1(X.A26.salesMt)} MT of cement and clinker in FY26 (+10%) from 18 MTPA of capacity in Rajasthan, Gujarat, Haryana, Chhattisgarh and Odisha; Durg line 2 (+4.6 MTPA, ₹3,000 cr) is due by Mar-2028. It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis), far below the larger peers; we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E, in line with the street. The street values cement on EV/EBITDA; JK Lakshmi's own forward median since Apr-2021 is ${n1(OWN.med)}x and listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt of ₹${n0(nd27)} cr at Sep-27E: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock fell from ₹571 on 6-Aug to ₹${n0(price)} and trades at ${n1(fwdEvNow)}x FY28E EBITDA. The street's median target is ₹${n0(medTp)} (${pos} of ${ST.length} positive, at 9-10x). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The price already assumes a lot goes wrong', p: `At ₹${n0(price)} the market value is ₹${n0(X.mcap)} cr and EV ₹${n0(X.evCoreNow)} cr: ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, about ₹${n0(X.evCoreNow / 18 * 10)} of EV per tonne of capacity. Its own forward EV/EBITDA has had a median of ${n1(OWN.med)}x since Apr-2021 (25th percentile ${n1(OWN.p25)}x); after the sector's ${pc1(sectorMv)} move we use ${MULT.base}x. The P/E cross-check gives ₹${n0(mv('pe').value)} and the DCF ₹${n0(mv('dcf').value)}.` },
    { h: 'Earnings are flat, and we do not assume a margin leap', p: `EBITDA has been ₹800-1,050 cr for seven years; FY26 EPS (₹33.2) is below FY21's. EBITDA per tonne was ₹${n0(EPT.FY24)} / ${n0(EPT.FY25)} / ${n0(EPT.FY26)} in FY24-26. Q2FY27 costs rise by ₹150 a tonne or more (fuel, packing). Our FY28E EBITDA of ₹${n0(bld[1].ebitda)} cr sits inside the street's ₹1,176-1,262 cr range.` },
    { h: 'The build-out is the risk: debt rises before EBITDA does', p: `Capex of ~₹1,500 / 2,000 / 1,500 cr is guided for FY27-29 against ₹800-1,100 cr of operating cash. We see net debt going from ₹${n0(ND.FY26)} cr (Mar-26) to ₹${n0(-F.treasury[1])} cr (Mar-28E), ~2.8x EBITDA, above management's 2.5-2.75x comfort line; Durg line 2 adds volume only from FY29. Our target deducts net debt at Sep-27E (₹${n0(nd27)} cr), not today's.` },
    { h: 'No moat, and governance costs something', p: `A price-taker with 41% non-trade sales and no white cement; ROCE 10-12% in FY25-26. Key managers were paid ₹57 cr in FY26 (~10% of pre-tax profit); proxy advisers opposed some AGM resolutions; ₹130 cr paid for a cancelled Assam mining contract is carried as recoverable. On the last 12 months' own multiple (${n1(OWN_12M)}x → ${m12}x) the value would be only ~₹${n0(atMult(m12))}: the call rests on the five-year history.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (₹130 cr claim carried as recoverable; incentives on receipt)', v: 'AMBER' },
    { k: 'Governance (high promoter pay; proxy advisers opposed AGM resolutions)', v: 'AMBER' },
    { k: 'Predictability (EBITDA per tonne ₹710-880; price-taker)', v: 'AMBER' },
    { k: 'Earnings momentum (Q1 EBITDA −17%; Q2 costs up)', v: 'RED' },
    { k: 'Competitive position (regional, no moat)', v: 'AMBER' },
    { k: 'Balance sheet (net debt 1.3x → ~2.8x EBITDA by FY28E)', v: 'AMBER' },
    { k: 'Valuation (6x FY28E EBITDA vs own median 10x)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the ₹150 a tonne cost increase was passed on in the monsoon quarter.',
    'Fuel: imported coal and petcoke prices after the West Asia conflict (US$130-145 a tonne in early August).',
    'Durg line 2 and the eastern grinding units: progress against the Mar-2028 date and the ₹3,000 cr budget.',
    'Net debt each quarter against the 2.5-2.75x EBITDA ceiling; any spending on Kutch and Nagaur land.',
    'The arbitration over the ₹130 cr paid for the Assam mining contract; details of the north-east project.',
    'Prices in the North and Gujarat as 17-19 MT a year of new capacity arrives.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 12.0 MT (FY24) → 16.9 MT (FY29E)', unit: 'Sales volume, cement + clinker (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => r.vol)].map(v => Math.round(v * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'AR FY25 (FY24); company presentations (FY25-26); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: ₹877 in FY24, ₹712-749 since; we assume a slow recovery', unit: '₹ per tonne (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹81-351 cr, lowest in the monsoon quarter', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt: ₹1,300 cr now, ~₹3,900 cr by Mar-29E', unit: 'Net debt (₹ crore, Screener basis)', x: [...NDY.slice(-4).map(f => 'Mar-' + f.slice(2)), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...NDY.slice(-4).map(f => ND[f]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (actuals: borrowings incl. leases − cash − investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}; JK Lakshmi ${pc1(X.evMove.JKLAKSHMI)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: [...X.USED.map(X.shortName), 'JK Lakshmi (not in set)'], series: [{ name: 'Move', values: [...X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), Math.round(X.evMove.JKLAKSHMI * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'JK Lakshmi (not in set)', source: 'Screener.in; GAM (set excludes JK Lakshmi, Ambuja, ACC, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net debt (Sep-27E)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.grey, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
