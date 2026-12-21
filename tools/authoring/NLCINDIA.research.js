// NLC India report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and power
// peers, how it earns, growth, operations, the group, moat, guidance record, earnings quality, ownership and governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in NLCINDIA.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NLCINDIA.ctx');
const { M, n0, n1, n2, price, eps, rating, medTp, withTp, EPS26ADJ, REP, ADJ, CX, CAP, TRF, GEN, S0, HPB, PB5, pbLong, bvSep28, pbImplied, coreImplied, AX, CONS, SH, L26, Q1 } = X;
const P2 = require('./NLCINDIA.part2'), P2b = require('./NLCINDIA.part2b'), P2c = require('./NLCINDIA.part2c'), P2d = require('./NLCINDIA.part2d');
const P3 = require('./NLCINDIA.part3'), P3b = require('./NLCINDIA.part3b'), P4 = require('./NLCINDIA.part4');
const QM = M.quarterly, capY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], capCo = [2542, 3308, 4270, 7736, CX.companyCr.FY26];
const epsY = [2022, 2023, 2024, 2025, 2026], coreAtMed = (medTp - S0.nirl) / S0.core;

const cover = {
  headline: `Strip out the one-offs and NLC earned ~₹${n2(EPS26ADJ)} a share in FY26, not ₹${n2(REP[2026])}: at ${n2(S0.mult)}x core book plus NIRL, our sum of the parts gives {{dcf.tp|inr}}; ${rating}`,
  lead: `NLC India mines lignite at Neyveli and Barsingsar and burns most of it in its own pit-head plants, mines coal in Odisha and Jharkhand, runs two coal-fired joint ventures (Tuticorin and the new 1,980 MW Ghatampur) and has moved its ${n0(CAP.reMw.Mar26ar)} MW of solar and wind into NIRL ahead of a listing. FY26 looked like a record (profit to owners ₹${n0(L26.owners)} cr), but ₹${n0(L26.rda)} cr of it was regulatory income, ~₹632 cr one-off other income and ₹956 cr a deferred-tax credit. Q1FY27 showed the underlying business: revenue +23% with Ghatampur, profit to owners ₹${n0(Q1.owners)} cr after an interim-tariff cut. We value the core on NLC's own forward P/B history and NIRL on EV/EBITDA, and get {{dcf.tp|inr}} ({{dcf.upside|chg}}).`,
  arguments: [
    { h: 'Reported earnings flatter the business', p: `FY26 EPS of ₹${n2(REP[2026])} was ~60% one-offs; before them it was ~₹${n2(EPS26ADJ)}. Axis (₹${n2(AX.eps.FY27E)}) and the Bloomberg consensus (~₹${n2(CONS.pat.FY27E / SH)}) carry FY27E EPS close to the reported figure; ours is ₹${n2(eps[0])}, with no regulatory income. If CERC's pending orders bring more true-ups, reported profit will beat us; the multiple should not be paid on it.` },
    { h: 'The old plants leak money; the new ones are slow', p: `Old Neyveli units ran well below their availability norms and lost ₹${n0(TRF.underRecovery.FY26)} cr of fixed charges in FY26; states surrendered ${n0(GEN.surrenderMu.group.FY26)} MU. Ghatampur is complete, but on an interim tariff with its cost revised twice. Talabira TPP (2,400 MW) was 1.9% built 16 months after its start order, and the TPS-II expansion tender has been extended three times.` },
    { h: 'A ₹1 lakh cr plan that does not pay for itself', p: `The 2030 plan (thermal to ${n0(CAP.thermalMw.plan2030)} MW, renewables to ${n0(CAP.reMw.plan.FY30)} MW, mining to ${CAP.miningMtpa.plan2030} MTPA) costs ₹${(CX.planToFY30 / 1e5).toFixed(2)} lakh cr, five times the last five years' capex, mostly debt-funded. At a regulated return close to the cost of capital, our DCF is negative: the value is in the book that already earns, not in the plan.` },
    { h: `Valuation: ${n2(S0.mult)}x core book, not 1.8-2.5x regulated equity`, p: `The street (Axis) uses a sum of the parts on regulated equity and EV/EBITDA. We use the same structure: the core at NLC's own median forward P/B since Apr-2021 (${n2(HPB.med)}x) less the power sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating = ${n2(S0.mult)}x, plus NIRL at ${S0.em}x EV/EBITDA (₹${n1(S0.nirl)} a share). The price implies ${n2(coreImplied)}x for the core; the street median target ~${n2(coreAtMed)}x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'CERC orders: the 2024-29 tariffs for the Neyveli stations and integrated mines, and Ghatampur\'s final tariff and capital cost (₹23,267 cr claimed).',
    'Q2FY27 results (due by mid-November 2026): the first full quarter with all three Ghatampur units, and whether the under-recovery has fallen as guided.',
    'NIRL\'s listing: bankers appointed; a draft prospectus would give a market value for the renewables.',
    'Commissioning of Gujarat (600 MW, guided Sep-2026) and CPSU (200 MW, Dec-2026) solar; award of the TPS-II second expansion.',
    `Further government stake sales: ${X.PROF.goiStakePct.Jun26}% after the Jun-2026 offer for sale at ₹${X.OFS.floor}.`,
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue per quarter: stepping up with Ghatampur', unit: 'Revenue per quarter (₹ crore)', x: QM.labels, series: [{ name: 'Revenue', values: QM.sales, fmt: 'num' }], labels: 'extremes', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Profit to owners per quarter: driven by true-ups and tax, not by revenue', unit: 'Net profit to owners (₹ crore)', x: QM.labels, series: [{ name: 'Net profit', values: QM.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (NLCINDIA.patch.js: profit to owners)' },
    ] },
    { pair: [
      { type: 'column', title: `Capex: ₹${n0(capCo[0])} cr (FY22) to ₹${n0(capCo[4])} cr (FY26); ₹${n0(CX.planFY27)} cr planned for FY27`, unit: '₹ crore (company basis)', x: [...capY, 'FY27 plan'], series: [{ name: 'Capex', values: [...capCo, CX.planFY27], fmt: 'num' }], labels: 'all', source: 'FY26 presentation; Axis Securities 29-May-2026' },
      { type: 'column', title: 'Fixed charges lost and power surrendered: both up in FY26', unit: 'Under-recovery (₹ crore) / surrender (MU ÷ 10)', x: ['FY25', 'FY26'], series: [{ name: 'Under-recovery (₹ cr)', values: [TRF.underRecovery.FY25, TRF.underRecovery.FY26], fmt: 'num' }, { name: 'Group surrender (MU ÷ 10)', values: [Math.round(GEN.surrenderMu.group.FY25 / 10), Math.round(GEN.surrenderMu.group.FY26 / 10)], fmt: 'num' }], labels: 'all', source: 'AR FY26; Axis Securities 29-May-2026' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: reported vs before one-offs; FY26 ₹${n2(REP[2026])} vs ₹${n2(EPS26ADJ)}`, unit: 'EPS (₹)', x: epsY.map(y => `FY${String(y).slice(2)}`), series: [{ name: 'Reported', values: epsY.map(y => +REP[y].toFixed(2)), fmt: 'n2' }, { name: 'Before one-offs', values: epsY.map(y => +ADJ[y].toFixed(2)), fmt: 'n2' }], labels: 'all', source: 'Screener.in ("Profit for EPS", "Profit for PE"); FY26 before one-offs per GAM Research. GAM FY27-29E: ₹' + eps.map(n2).join(' / ') },
      { type: 'line', title: `Forward P/B since FY17: 0.5-0.7x in FY22-23, ~1.9x at the May-2026 peak, ${n2(pbLong.at(-1)[1])}x now`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `Consolidated P/B we pay vs the street: ${n2(S0.composite)}x vs ${n2(medTp / bvSep28)}x`, unit: `x Sep-28E book (₹${n2(bvSep28)})`, x: ['Bear', 'GAM base', 'Price today', 'Street median', 'Bull'], series: [{ name: 'P/B', values: [X.R.bear.composite, S0.composite, pbImplied, medTp / bvSep28, X.R.bull.composite].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'GAM Research; Axis, SBI Securities' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...withTp.map(s => s.broker), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), Math.round(medTp), X.V.tp], fmt: 'num' }], labels: 'all', source: 'Broker notes (read in full); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.regulated, P2c.growth, P2c.operations, P2d.group, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance,
    { ...P3.ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
