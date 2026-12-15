// POWERGRID report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and power peers,
// how it earns, growth pipeline, operations, other businesses, moat, guidance record, earnings quality, ownership and
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in POWERGRID.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./POWERGRID.ctx');
const { V, n0, n1, n2, SQ, SA, price, eps, rating, medTp, withTp, EPS26ADJ, REP, ADJ, RE, CX, OB, Q1, HPB, PB5, pbLong, mcap, pbMult, bvSep28, pbImplied, BK } = X;
const P2 = require('./POWERGRID.part2'), P3 = require('./POWERGRID.part3'), P3b = require('./POWERGRID.part3b'), P4 = require('./POWERGRID.part4');
const ry = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], sAvg28 = ['Motilal Oswal', 'Prabhudas Lilladher', 'ICICI Direct'].reduce((s, b) => s + BK(b).eps.FY28E, 0) / 3;

const cover = {
  headline: `The grid India needs, already in the price: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, about where the stock trades; ${rating}`,
  lead: `Power Grid owns and runs most of India's inter-state transmission network (${n0(X.NET.Jun26.ckm)} circuit km, ~${X.NET.Mar26.irSharePct}% of inter-regional capacity) and is paid a regulated or contracted tariff for keeping it available, whoever uses it. After four years of flat profit, capex has tripled to ~₹40,000 cr a year to connect India's renewables, with ₹${(OB.Jun26.total / 1e5).toFixed(2)} lakh cr of work in hand. At ₹${n1(price)} (market value ₹${n0(mcap)} cr) the stock is ${Math.round((1 - price / 358.25) * 100)}% below its Aug-2024 peak; the street (median target ₹${n0(medTp)}) sees ~25% upside, we see none.`,
  arguments: [
    { h: 'Capex has tripled; earnings follow two to three years later', p: `Capex rose from ₹${n0(CX.capex.FY23)} cr (FY23) to ₹${n0(CX.capex.FY26)} cr (FY26) and capitalisation to ₹${n0(CX.capitalisation.FY26)} cr, beating guidance. But EPS before one-offs has gone from ₹${n2(ADJ[2023])} (FY23) to ₹${n2(EPS26ADJ)} (FY26): tariffs on assets older than 12 years roughly halve, and the new lines are only now coming on stream. We forecast ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} for FY27-29E.` },
    { h: 'We are below the street', p: `Q1FY27 profit was ₹${n0(Q1.pat)} cr, down 1%. Management calls the ~₹${Q1.bridge.regulatoryDrag} cr drag temporary; half of it is the step-down on ageing assets, which keeps coming. Our FY28E EPS is ${Math.round((1 - eps[1] / sAvg28) * 100)}% below the average of the three full notes we read (₹${n1(sAvg28)}).` },
    { h: 'New growth earns less than the old book', p: `The regulated book earns 15.5% on equity; most new work is bid (TBCB), won at lower returns, and booked as finance leases. PL estimates bid projects rise from ${Math.round(RE.tbcb.FY24 / RE.total.FY24 * 100)}% to ${Math.round(RE.tbcb.FY29E / RE.total.FY29E * 100)}% of Power Grid's equity by FY29E. ROE drifts from ~16.5% to ~15%. The growth is real, but it is lower-return growth.` },
    { h: `Valuation: ${pbMult}x book, not the street's 2.4-2.7x`, p: `The street values Power Grid on price-to-book. Our ${pbMult}x is its own median since Apr-2021 (${n2(HPB.med)}x) less the power sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating; the price implies ${n2(pbImplied)}x our Sep-28E book (₹${n1(bvSep28)}). The street's 2.4-2.7x is the post-2023 re-rating, which the sector has since given back. P/E (₹${n0(X.mv('pe').value)}) and the DCF (₹${n0(X.mv('dcf').value)}) both sit below the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due late October or early November 2026): whether new assets outrun the ageing step-down.',
    `Barmer HVDC (₹${n0(OB.majorBids.barmerHvdc)} cr; bids under evaluation) and government approval of the Pang-Kaithal HVDC (₹${n0(OB.excludedJun26.pangKaithalHvdc)} cr).`,
    `CERC deemed-commissioning orders for completed assets (~₹${Q1.bridge.pendingDeemedCodRevenue} cr of revenue pending in Q1FY27).`,
    'CERC\'s approach to the 2029-34 tariff regulations (return on equity, the 12-year depreciation step).',
    'Capitalisation pace against the FY27 guide of ₹30,000 cr.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue per quarter: ₹11,000-12,400 cr for three years', unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenueCr), fmt: 'num' }], labels: 'extremes', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net profit per quarter: flat; Q4FY26 lifted by a deferred-tax credit', unit: 'Net profit (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.patCr), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `Capex: ₹${n0(CX.capex.FY22)} cr (FY22) to ₹${n0(CX.capex.FY26)} cr (FY26)`, unit: '₹ crore (company)', x: SA.map(a => a.fy), series: [{ name: 'Capex', values: SA.map(a => a.capexCr), fmt: 'num' }], labels: 'all', source: 'AR FY26 five-year table; Q4FY26 presentation' },
      { type: 'stacked', title: `Equity in the regulated and bid books: ₹${n0(RE.total.FY24)} bn to ₹${n0(RE.total.FY29E)} bn`, unit: '₹ billion', x: ry, series: [{ name: 'Regulated (RTM)', values: ry.map(y => RE.rtm[y]) }, { name: 'TBCB', values: ry.map(y => RE.tbcb[y]) }], labels: 'none', source: 'Prabhudas Lilladher, 8-Aug-2026' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n2(ADJ[2022])} (FY22), ₹${n2(EPS26ADJ)} (FY26), ₹${n2(eps[2])} (FY29E)`, unit: 'EPS (₹; before one-offs)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [ADJ[2022], ADJ[2023], ADJ[2024], ADJ[2025], ADJ[2026], ...eps].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Company; GAM Research (FY22 excludes the PGInvIT gain; FY25-26 the true-ups and the deferred-tax credit)' },
      { type: 'line', title: `Forward P/B since FY17: 1.1-2x until mid-2023, ~3x in 2024, ${n2(pbLong.at(-1)[1])}x now`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `P/B we pay vs what the street pays: ${pbMult}x vs ${n2(medTp / bvSep28)}x`, unit: 'x Sep-28E book (₹' + n1(bvSep28) + ')', x: ['Bear', 'GAM base', 'Price today', 'Street median', 'Bull'], series: [{ name: 'P/B', values: [X.MULT.pb.bear, pbMult, Math.round(pbImplied * 100) / 100, Math.round(medTp / bvSep28 * 100) / 100, X.MULT.pb.bull], fmt: 'n2' }], labels: 'all', source: 'GAM Research; broker notes' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'num' }], labels: 'all', source: 'Broker notes and press reports (* = not verified against the note); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.regulated, P2.growth, P2.operations, P2.newbiz, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance,
    { ...P3.ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
