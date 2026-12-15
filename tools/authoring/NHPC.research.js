// NHPC report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and power peers,
// how it earns, growth pipeline, operations, the group, moat, guidance record, earnings quality, ownership and governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in NHPC.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NHPC.ctx');
const { M, V, n0, n1, n2, price, eps, rating, medTp, withTp, EPS26ADJ, ADJ, RE, CX, CAP, Q1, HPB, PB5, pbLong, mcap, pbMult, bvSep28, pbImplied, BK, proj, qq, SH } = X;
const P2 = require('./NHPC.part2'), P3 = require('./NHPC.part3'), P3b = require('./NHPC.part3b'), P4 = require('./NHPC.part4');
const QM = M.quarterly, HD = BK('HDFC Securities (retail research)'), SUB = proj('Subansiri Lower'), PB2 = proj('Parbati-II');
const reY = ['FY26', 'FY27', 'FY28', 'FY29', 'FY30'], cxY = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const q1g = (qq('Q1FY27').revenueCr / qq('Q1FY26').revenueCr - 1) * 100, q1p = (qq('Q1FY27').patCr / qq('Q1FY26').patCr - 1) * 100;

const cover = {
  headline: `Hydro's long-delayed growth is finally arriving, and the price already pays for it: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; ${rating}`,
  lead: `NHPC is India's largest hydro generator (${n0(CAP.installedMw.total)} MW in ${CAP.installedMw.stations} stations, ~${Math.round(CAP.indiaHydroSharePct)}% of the country's hydro capacity), paid a cost-plus tariff set by CERC. After a decade in which its big projects sat unfinished, it added 1,850 MW in FY26, and the last units of Subansiri Lower plus Pakal Dul and Kiru should take its regulated equity from ₹${n0(RE.FY26)} cr to ~₹${n0(RE.FY28)} cr by FY28 (company). At ₹${n2(price)} (market value ₹${n0(mcap)} cr), the stock is ${Math.round((1 - price / 113.02) * 100)}% below its Jul-2024 high. The street's median target (₹${n0(medTp)}) implies ${Math.round((medTp / price - 1) * 100)}% upside; we see none.`,
  arguments: [
    { h: 'Regulated equity nearly doubles by FY28', p: `Subansiri Lower (2,000 MW; four units running, four due "one by one till March 2027"), Parbati-II (800 MW, Apr-2025), Rangit-IV, Pakal Dul and Kiru lift consolidated hydro regulated equity from ₹${n0(RE.FY26)} cr (FY26) to ₹${n0(RE.FY27)} cr (FY27) and ₹${n0(RE.FY28)} cr (FY28). The company expects ~₹${n0(RE.addedPat.FY28)} cr of extra profit in FY28 once these earn a full year. This is the growth the stock re-rated for in 2023-24.` },
    { h: 'But it arrives late, costs more and pays less at first', p: `Subansiri's cost rose 4.8x, from ₹${n0(SUB.costOrigCr)} cr to ₹${n0(SUB.costLatestCr)} cr; until CERC rules, NHPC books 80% of its claimed tariff, and Parbati-II made a ₹150 cr loss in FY26 on 80%. Interest and depreciation on the new plants hit the P&L before full tariffs do: Q1FY27 revenue rose ${Math.round(q1g)}%, profit to owners ${Math.round(q1p)}%. We forecast EPS of ₹${n2(eps[0])} / ₹${n2(eps[1])} / ₹${n2(eps[2])} for FY27-29E (FY26 ₹${n2(EPS26ADJ)} before one-offs).` },
    { h: 'We are below the street', p: `Our FY28E EPS is ${Math.round((1 - eps[1] / HD.eps.FY28E) * 100)}% below HDFC Securities' ₹${n1(HD.eps.FY28E)} (Feb-2026, the one full note we read), and CLSA's "earnings roughly double by FY28" needs CERC to allow almost all of Subansiri's cost and normal rainfall. We allow for partial disallowance, the Chenab partners' 41.84% share of Pakal Dul and Kiru, and interest at the new debt level.` },
    { h: `Valuation: ${pbMult}x book, not the street's 1.8-2.0x`, p: `Two of the four brokers that disclose a method use price-to-book on FY28E (JM Financial 1.8x, Elara 2.0x). Our ${pbMult}x is NHPC's own median since Apr-2021 (${n2(HPB.med)}x) less the power sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating. The price implies ${n2(pbImplied)}x our Sep-28E book (₹${n2(bvSep28)}). P/E gives ₹${n0(X.mv('pe').value)}; the DCF gives ₹${n0(X.mv('dcf').value)}, because the group earns less than its cost of capital until the new plants pay.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'CERC orders: the final Parbati-II tariff (expected by 30-Jun-2026, still pending at 30-Sep-2026) and the Subansiri Lower interim tariff, which decide how much of the claimed cost earns a return.',
    'Commissioning: Subansiri units 5-8 (guided by Mar-2027), Rangit-IV (Nov-2026), Pakal Dul and Kiru (Q4FY27).',
    'Q2FY27 results (due early November 2026): the first monsoon quarter with Subansiri running.',
    `Further government stake sales: ${X.PROF.goiStakePct.Jun26}% after the Jun-2026 offer for sale at ₹71.`,
    'Pumped-storage awards and the Kamala (1,720 MW, approved Apr-2026) and Etalin joint ventures in Arunachal Pradesh.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue per quarter: seasonal (monsoon-heavy Q1-Q2); Q1FY27 a record with Subansiri running', unit: 'Revenue per quarter (₹ crore)', x: QM.labels, series: [{ name: 'Revenue', values: QM.sales, fmt: 'num' }], labels: 'extremes', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Profit to owners per quarter: Q3 is always weak; Q4FY26 lifted by a deferred-tax credit', unit: 'Net profit to owners (₹ crore)', x: QM.labels, series: [{ name: 'Net profit', values: QM.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (NHPC.patch.js: profit to owners)' },
    ] },
    { pair: [
      { type: 'column', title: `Capex: ₹${n0(CX.FY19)} cr (FY19) to ₹${n0(CX.FY26)} cr (FY26); ₹${n0(CX.FY27target)} cr targeted for FY27`, unit: '₹ crore', x: [...cxY, 'FY27 target'], series: [{ name: 'Capex', values: [...cxY.map(y => CX[y]), CX.FY27target], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (FY19-FY22 standalone, then consolidated)' },
      { type: 'column', title: `Hydro regulated equity: ₹${n0(RE.FY26)} cr (FY26) to ₹${n0(RE.FY30)} cr (FY30)`, unit: '₹ crore (consolidated, company plan)', x: reY, series: [{ name: 'Regulated equity', values: reY.map(y => RE[y]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation; projects counted in the year of full commissioning' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n2(ADJ[2023])} (FY23), ₹${n2(EPS26ADJ)} (FY26), ₹${n2(eps[2])} (FY29E)`, unit: 'EPS (₹; before one-offs)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [ADJ[2022], ADJ[2023], ADJ[2024], ADJ[2025], ADJ[2026], ...eps].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Company; GAM Research (one-offs: earnings quality section)' },
      { type: 'line', title: `Forward P/B since FY17: 0.7-1.1x until mid-2023, ~2.7x in mid-2024, ${n2(pbLong.at(-1)[1])}x now`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `P/B we pay vs what the street pays: ${pbMult}x vs ${n2(medTp / bvSep28)}x`, unit: 'x Sep-28E book (₹' + n2(bvSep28) + ')', x: ['Bear', 'GAM base', 'Price today', 'Street median', 'Bull'], series: [{ name: 'P/B', values: [X.MULT.pb.bear, pbMult, Math.round(pbImplied * 100) / 100, Math.round(medTp / bvSep28 * 100) / 100, X.MULT.pb.bull], fmt: 'n2' }], labels: 'all', source: 'GAM Research; broker notes' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...withTp.map(s => s.broker.replace(' (retail research)', '') + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'num' }], labels: 'all', source: 'Broker notes and press reports (* = not verified against the note); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.regulated, P2.growth, P2.operations, P2.group, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance,
    { ...P3.ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
