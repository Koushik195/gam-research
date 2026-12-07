// NMDC Steel report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, steel economics, the NMDC link and the stake sale, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in NSLNISP.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./NSLNISP.ctx');
const { F, V, A, b, SA, QS, bld, n0, n1, pc1, price, mv, OWN, MULT, PEERMULT, sectorMv, rating, fwdEvNow, trailEv, evKept, shares, nd27, ebSep, q26, EVT, HOUSE, shortName, bsBy } = X;
const P2 = require('./NSLNISP.part2'), P3 = require('./NSLNISP.part3'), P4 = require('./NSLNISP.part4'), P5 = require('./NSLNISP.part5'), P6 = require('./NSLNISP.part6');
const a = f => SA.find(r => r.fy === f);

const cover = {
  headline: `A new steel plant that finally earns cash, owes its ore supplier ₹6,360 cr and is already priced near build cost: ${rating}`,
  lead: `NMDC Steel owns one asset, the 3 MTPA Nagarnar hot-rolled coil plant in Chhattisgarh, demerged from NMDC in 2022 so that the Government (60.79%) could sell it. After losses of ₹3,900 cr in FY24-25 it earned EBITDA of ₹1,518 cr and a first profit of ₹59 cr in FY26; Q1FY27 EBITDA was ₹400 cr. We forecast ₹${n0(bld[0].ebitda)} / ${n0(bld[1].ebitda)} / ${n0(bld[2].ebitda)} cr for FY27-29E as coil replaces pig iron. No broker covers the stock, so we value it as the street values steel: ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (its own forward median of ${n1(OWN.med)}x since Apr-2024, steel peers ${pc1(sectorMv)} against their medians over the same period), less ₹${n0(nd27)} cr of net debt that includes what it owes NMDC. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The multiple is rich: other steelmakers get ${Math.min(...Object.values(HOUSE))}-${Math.max(...Object.values(HOUSE))}x on our rule, which would value NSL at ₹${n1(mv('peer').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The ramp-up is done; the earnings are thin and uneven', p: `Utilisation rose from 50% (FY25) to 80% (FY26) and ~89% in Q4. But FY26 EBITDA was ₹713 cr in nine months and ₹806 cr in Q4, then ₹400 cr in Q1FY27, with no volumes, call or explanation from the company. After ₹1,042 cr of depreciation and ₹487 cr of interest, FY26 profit was ₹59 cr. We assume EBITDA of ₹${n0(bld[0].ept)}-${n0(bld[2].ept)} per tonne of coil (FY26 ₹${n0(a('FY26').ebitdaPerT)}).` },
    { h: 'The real debt is more than twice the reported figure', p: `Bank net debt is ₹${n0(q26.bank)} cr. NSL also owes NMDC ₹${n0(q26.dues)} cr (unpaid ore bills of ₹4,508 cr, up from ₹1,396 cr two years ago, and a demerger liability), interest-free. We count it as debt and count the ₹${n0(q26.dta)} cr tax asset as cash-like: adjusted net debt ₹${n0(q26.adj)} cr, ${n1(q26.adj / A.ebitda[b])}x FY26 EBITDA. Free cash flow of ₹${F.fcf.map(v => n0(v)).join(' / ')} cr in FY27-29E pays it down slowly.` },
    { h: 'The stake sale is the hope in the price, and it is stalled', p: `Expressions of interest came in Jan-2023; financial bids had not been invited by Aug-2026 (Crisil). The market has valued the plant at ~₹${n0(Math.round(X.EVMED / 100) * 100)} cr through losses and profits alike: ₹${n0(EVT.now)} cr per MTPA today against ₹${n0(EVT.cost[0])}+ to build. A buyer with ore, coal and a sales network might justify that; NSL's own earnings do not.` },
    { h: 'Valuation: our rule says HOLD; every cross-check says less', p: `At ₹${n1(price)} NSL trades at ${n1(trailEv)}x FY26 and ${n1(fwdEvNow)}x FY28E EBITDA on adjusted EV. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}. At the steel peers' median multiple (${PEERMULT.base}x) the value is ₹${n1(mv('peer').value)}; the DCF gives ₹${n1(mv('dcf').value)}. Each ₹100 cr of EBITDA is worth ~₹${n1(100 * MULT.base / shares)} a share, so the range is wide.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (interest-free dues to NMDC, provisional prices, deferred tax)', v: 'AMBER' },
    { k: 'Governance (no independent directors, NMDC runs it, no disclosure)', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (vs steel peers)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether EBITDA recovers from Q1\'s ₹400 cr on higher coil prices and lower coal costs; borrowings and payables at the half-year.',
    'The stake sale: any DIPAM notice inviting financial bids for 50.79%, or a decision to change course.',
    'Trade policy: the anti-dumping probe on HR coil (China, Japan, Russia); the safeguard duty steps down to 11.5% on 21-Apr-2027.',
    'Who sells NSL\'s coil now that SAIL sold none in Q1FY27 and NMDC calls its coil trading a one-off.',
    'Appointment of independent directors; any start of investor calls or volume disclosure.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrs = ['FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'HR coil sales: 0.35 MT (FY24) → 2.45 MT (FY26) → 2.85 MT (FY29E)', unit: 'HR coil sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => a(f).salesMt), ...bld.map(r => r.vol)], fmt: 'n2' }], labels: 'all', source: 'Annual reports FY25, FY26; GAM estimates' },
      { type: 'column', title: 'Quarterly EBITDA: positive since Q1FY26, but uneven', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne of coil: ₹6,184 in FY26; we assume ₹7,000-7,500', unit: '₹ per tonne of HR coil sold (Screener basis)', x: ['FY25', 'FY26', ...F.years], series: [{ name: '₹ per tonne', values: [a('FY25').ebitdaPerT, a('FY26').ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ HR coil sales; GAM estimates FY27-29E' },
      { type: 'column', title: 'What NSL owes: dues to NMDC now exceed bank debt', unit: '₹ crore', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Bank borrowings', values: [2024, 2025, 2026].map(y => bsBy[y].debt), fmt: 'num' }, { name: 'Dues to NMDC (ore + demerger liability)', values: [2024, 2025, 2026].map(y => Math.round(bsBy[y].dues)), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY25 and FY26 related-party notes' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2024, our ${MULT.base}x`, unit: 'Adjusted EV ÷ next year\'s EBITDA (x)', x: evKept.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evKept.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; annual reports; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Adjusted net debt falls ~₹1,000 cr a year on our forecasts', unit: 'Adjusted net debt (₹ crore)', x: ['Mar-26', ...F.years], series: [{ name: 'Adjusted net debt', values: [q26.adj, ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Steel operations (EBITDA × multiple)', 'Adjusted net debt at Sep-27E'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} target against the cross-checks and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: ['GAM (base)', `Steel peers' multiple (${PEERMULT.base}x)`, 'DCF', 'Plant at build cost'], series: [{ name: 'Value', values: [V.tp, mv('peer').value, mv('dcf').value, (24000 - nd27) / shares].map(v => Math.round(v * 10) / 10), fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research. No broker targets exist for NMDC Steel.' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.steel, P3.nmdc, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
