// NTPC report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and power peers,
// how it earns, capacity pipeline, operations, NGEL, new businesses, moat, guidance record, earnings quality, ownership and
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in NTPC.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NTPC.ctx');
const { V, n0, n1, n2, SQ, price, eps, rating, medTp, withTp, B0, R, EPS26ADJ, REP, ADJ, RE, CAP, HPB, HCORE, coreImplied, coreAt, pbLong, mcap } = X;
const P2 = require('./NTPC.part2'), P3 = require('./NTPC.part3'), P3b = require('./NTPC.part3b'), P4 = require('./NTPC.part4');
const rc = RE.consolidated, long = pbLong.filter(x => x[0] >= '2016-04-01'), ngShare = B0.ngel / price * 100;

const cover = {
  headline: `A regulated utility with a listed renewables stake, priced close to fair: the core at ${n2(B0.mult)}x book plus NTPC Green at market less 20% gives {{dcf.tp|inr}}; ${rating}, with a flag on either side`,
  lead: `NTPC generates about a quarter of India's electricity from ${n1(CAP.groupJun26 / 1000)} GW of plants, three-quarters of them coal, and sells almost all of it to state utilities at tariffs that pay a 15.5% post-tax return on the equity it has invested, as long as the plants are available. It owns 89% of the listed NTPC Green Energy and is planning to grow to 150 GW by FY32, including nuclear. At ₹${n0(price)} (market value ₹${n0(mcap)} cr) the stock is 26% below its Sep-2024 peak.`,
  arguments: [
    { h: 'Earnings are regulated and grow ~7% a year', p: `Consolidated regulated equity rose from ₹${n0(rc.FY23)} cr (FY23) to ₹${n0(rc.FY26)} cr (FY26); EPS before one-offs from ₹${n1(ADJ[2023])} to ₹${n1(EPS26ADJ)}. We forecast ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} for FY27-29E, in line with or slightly above the consolidated street estimates. Availability (90%+) protects the fixed charge even as solar pushes coal PLF down.` },
    { h: 'Reported FY26 profit flatters the trend', p: `FY26 EPS of ₹${n1(REP[2026])} (+15%) includes ~₹${n1(REP[2026] - ADJ[2026])} a share of one-offs: the switch to the new tax regime, regulatory-deferral movements and prior-period tariff true-ups. Before them EPS grew ~7%. We value and forecast on the cleaner basis.` },
    { h: `NTPC Green is ${Math.round(ngShare)}% of the price for ~2% of the profit`, p: `NTPC's 89% of NGEL was worth ₹${n0(B0.ngelMkt)} cr at the 30-Sep close; less our 20% discount it is ₹${n1(B0.ngel)} a share. The market pays ~4x book for a business earning ~3% on equity whose additions keep slipping. At NTPC's own core multiple on NGEL's book the target would be ₹${n0(X.NGROWS[2].v)}.` },
    { h: `Valuation: ${n2(B0.mult)}x for the core, against ~${n2(coreImplied)}x in the price and 1.9-2.3x at the street`, p: `Our core multiple is NTPC's own median forward P/B since Apr-2021 (${n2(HPB.med)}x) less the power sector's ${Math.abs(X.PB5.f).toFixed(1)}% de-rating (exact book). The street's median target (₹${n0(medTp)}) needs ~${n2(coreAt(medTp))}x for the core; the core has traded at a median ${n2(HCORE.med)}x since NGEL listed. The DCF (₹${n0(X.mv('dcf').value)}) is a warning that returns only just cover the cost of capital.` },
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
    'Q2FY27 results (due in late October 2026): coal PLF after the monsoon, NGEL commissioning and the regulatory-deferral line.',
    'Commissioning of Patratu unit 3 and the FY27 renewable additions (~8 GW planned; ~0.6 GW done by late July).',
    'Terms of NTPC\'s further equity in NGEL (investment limit raised to ₹20,000 cr) and NGEL\'s share price.',
    'CERC\'s approach to the 2029-34 tariff regulations and the proposal to cut coal plants\' technical minimum to 40%.',
    'Nuclear: the ASHVINI (Mahi Banswara) and NPUNL EPC awards.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue per quarter: ₹42,820-50,741 cr; Q1FY27 a record`, unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenueCr), fmt: 'num' }], labels: 'extremes', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net profit per quarter: Q4FY26 inflated by the tax switch', unit: 'Net profit attributable (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Net profit', values: SQ.map(q => q.patCr), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS)' },
    ] },
    { pair: [
      { type: 'column', title: `Consolidated regulated equity: ₹${n0(rc.FY23)} cr to ₹${n0(rc.Jun26)} cr`, unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Regulated equity', values: [rc.FY23, rc.FY24, rc.FY25, rc.FY26, rc.Jun26] }], labels: 'all', source: 'Company snapshots and calls' },
      { type: 'hbar', title: `Capacity by fuel, Jun-2026: ${n1(CAP.groupJun26 / 1000)} GW`, unit: 'GW', x: ['Coal', 'Gas', 'Hydro incl. pumped storage', 'Solar and wind'], series: [{ name: 'GW', values: [CAP.opJun26Gw.coal, CAP.opJun26Gw.gas, Math.round((CAP.opJun26Gw.hydro + CAP.opJun26Gw.psp) * 100) / 100, Math.round((CAP.opJun26Gw.solar + CAP.opJun26Gw.wind) * 100) / 100], fmt: 'n1' }], labels: 'all', source: 'Analysts Meet (Jul-2026)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n1(ADJ[2022])} (FY22), ₹${n1(EPS26ADJ)} (FY26), ₹${n1(eps[2])} (FY29E)`, unit: 'EPS (₹; FY25-26 before one-offs)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [ADJ[2022], ADJ[2023], ADJ[2024], ADJ[2025], ADJ[2026], ...eps].map(v => Math.round(v * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Company; GAM Research' },
      { type: 'line', title: `Forward P/B since FY17: 1-1.4x to 2018, 0.6-1.1x in 2019-22, ~2x in 2024, ${n2(long.at(-1)[1])}x now`, unit: 'Price ÷ next year-end book (x)', x: long.map(x => x[0]), series: [{ name: 'Forward P/B', values: long.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What we pay for: the core and the NGEL stake', unit: '₹ per share (base case)', x: [`Core (${n2(B0.mult)}x × ₹${n1(B0.core)})`, 'NGEL stake less 20%', 'Target'], series: [{ name: 'Value', values: [Math.round(B0.coreVal), Math.round(B0.ngel * 10) / 10, V.tp], fmt: 'num' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'num' }], labels: 'all', source: 'Broker notes and press reports (* = not verified against the note); GAM Research' },
    ] },
  ],
};

const ownership = { ...P3.ownership, blocks: [] }; // filled in sections() from Part A's shareholding charts
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.regulated, P2.growth, P2.operations, P2.ngel, P2.newbiz, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance,
    { ...ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
