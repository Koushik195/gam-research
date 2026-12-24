// Rubicon Research report, part 5: Q1FY27 and guidance, our forecasts vs the street, the street view.
const X = require('./RUBICON.ctx');
const { C, D, F, A, AS, M, n0, n1, Q1, FY26, YRS, BL, US, ROW, oiBuild, TY, Q1OI, IPO_DEP_AVG, WORK_CASH, MISC, intBuild, cashPath, epsU, sep, ST, mo, CONS, atOurs, rating, MULT, HB, k, shortDate, price, epsSep28 } = X;
const QM = M.quarterly, qi = QM.labels.indexOf('Q1FY26'), qj = QM.labels.indexOf('Q1FY27');
const q = key => [QM[key][qi], QM[key][qj]];
const SQ0 = X.SQ[0];
const restQ = (F.sales[0] - Q1.revenue) / 3;

const q1 = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +52%, operating EBITDA margin 24.2%, profit nearly doubled; the FY27 margin floor raised to 23%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n1(SQ0.revenue), n1(Q1.revenue), `+${Q1.revenueGrowthPct}% (Arinna ₹${Q1.arinnaRevenue} cr)`],
      ['US dollar revenue (USD mn)', String(SQ0.usdMn), String(Q1.usdRevenueMn), `+${Q1.usdGrowthPct}%; −USD1 mn QoQ`],
      ['Gross profit', n1(SQ0.grossProfit), n1(Q1.grossProfit), `margin ${Q1.grossMarginPct}% (company basis), +1.4 pts QoQ`],
      ['R&D', n1(SQ0.rd), n1(Q1.rd), `${Q1.rdPct}% of revenue`],
      ['Operating EBITDA (= Screener EBITDA)', n1(SQ0.opEbitda), n1(Q1.opEbitda), `margin ${Q1.opEbitdaPct}% (22.4%)`],
      ['Other income', n1(q('otherIncome')[0]), n1(Q1OI), `₹${Q1.otherIncomeRecurring} cr recurring + ₹${Q1.otherIncomeOneOff} cr insurance claim`],
      ['Interest / depreciation', `${n1(q('interest')[0])} / ${n1(q('dep')[0])}`, `${n1(Q1.interest)} / ${n1(Q1.dep)}`, 'Debt up for Arinna; new plants'],
      ['Tax rate', `${q('taxPct')[0]}%`, `${Q1.taxRatePct}%`, ''],
      { hl: true, cells: ['**Net profit**', `**${n1(q('pat')[0])}**`, `**${n1(Q1.pat)}**`, `**+${Q1.patGrowthPct}%**`] },
      ['Diluted EPS (₹)', '2.79', String(Q1.epsDiluted), '+82%'],
      ['Operating cash flow', '–', n1(Q1.cashFlow.cfo), 'GST refunds delayed'],
    ], source: 'Q1FY27 results and investor presentation (14-Aug-2026); Screener.in' } },
    { bullets: [
      '**Margin guidance raised.** FY27 operating EBITDA margin "would hold at least 23%" (previously 22-23%), after the new ESOP scheme, Arinna\'s growth costs and pre-revenue costs at Pithampur and New Jersey.',
      '**Mix over volume.** USD revenue dipped from USD56 mn to USD55 mn because the company "tactically" let go of lower-margin business; gross margin rose 1.4 points despite higher input costs. "Q2 FY27 is tracking well for sequential USD revenue growth."',
      '**Specialty 36% of gross profit** (32.8% in Q4FY26, 27% for FY26); 2 approvals in the quarter, 86 active approvals, 88% commercialised.',
      '**Pithampur:** a USFDA Form 483 with two procedural observations (Jul-2026); response filed. **New Jersey** plant bought for USD2.9 mn; commercial in CY2027.',
      '**Cash:** operating cash flow ₹28.5 cr (GST refunds delayed, "begun to normalize" after the quarter); net debt ₹86 cr at Jun-26 after paying ₹176 cr for Arinna.',
      '**Tariffs:** asked how Rubicon would cope if US tariffs were imposed on a business that exports ~97% to the US, management answered on transfer pricing and gross margin and did not address tariffs.',
    ] },
    { exhibit: { type: 'table', title: 'What management has guided', head: ['Item', 'Guidance'], wide: [1], rows: Object.entries(C.guidance).filter(([kk]) => kk !== 'src').map(([kk, v]) => [{ margin: 'EBITDA margin', revenue: 'Revenue', rd: 'R&D', capex: 'Capex', workingCapital: 'Working capital', pithampur: 'Pithampur', arinna: 'Arinna', dividend: 'Dividend' }[kk] || kk, v]), source: 'Q4FY26 call (2-Jun-2026); Q1FY27 deck and call (14-Aug-2026)' } },
    { callout: `**Why it matters:** Q1FY27 was the fourth quarter since the IPO ahead of MOFSL's estimates, and margins rose despite one-off cost pressures. Our FY27E revenue of {{F.sales.0|num}} cr needs Q2-Q4 to average ~₹${n0(restQ)} cr, ~${Math.round((restQ / Q1.revenue - 1) * 100)}% above Q1 (Arinna included): achievable if launches continue at the FY26 pace, but not a given.` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}, ~${Math.round(X.epsCagr)}% a year, close to the only broker that publishes a growth rate`,
  blocks: [
    { p: `We forecast revenue of {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), an operating EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}. FY27 growth includes ~₹70 cr from Arinna; FY28 slows to ~20% as the FY25-26 launch wave matures and before the new plants are full; FY29 picks up to ~24% as Pithampur and New Jersey add supply. MOFSL (15-Aug-2026) expects a 33% profit CAGR over FY26-28E, which implies FY28E profit of ~₹${n0(FY26.pat * 1.33 * 1.33)} cr; ours is {{F.pat.1|num}} cr. Its estimates by year were not accessible (gap).` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'MOFSL (15-Aug-26)'], wide: [4], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Not accessible'],
      ['Operating EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Not accessible'],
      ['Net profit (₹ cr)', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', `FY26-28E CAGR 33% (≈₹${n0(FY26.pat * 1.33 * 1.33)} cr in FY28E)`],
      ['EPS (₹)', n1(epsU[0]), n1(epsU[1]), n1(epsU[2]), 'FY27/28E raised 7.6% / 5% after Q1'],
    ], source: 'GAM; MOFSL note of 15-Aug-2026 as summarised by Trendlyne and a reprint (full note not accessible)' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['US revenue growth', ...BL.growth.us.map(g => g + '%'), 'Q1 run-rate USD55 mn + launches from 24 filings under review; FY29 adds Pithampur/NJ supply'],
      ['US revenue (₹ cr)', ...US.map(n0), `FY26 ₹${n0(BL.base.us)} cr`],
      ['India and other markets (₹ cr)', ...ROW.map(n0), 'Arinna ~₹6 cr a month, growing; FY26 ₹17 cr'],
      ['Revenue (₹ cr)', ...X.buildTot.map(n0), 'Sum of the two lines (= model revenue)'],
      ['Operating EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Guided ≥23% for FY27; own capacity and specialty mix after'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'FY27E includes Arinna ₹176 cr and NJ ~₹25 cr; ~₹300 cr guided over two years for plants'],
      ['Depreciation (₹ cr)', ...F.dep.map(n0), `${AS.depRateOnGrossBlock}% of gross block`],
      ['Tax rate', ...AS.taxRate.map(t => t + '%'), 'FY26 23%, Q1FY27 23.2%'],
      ['Payout', ...AS.payout.map(t => t + '%'), '₹1.50 a share for FY26 (10%)'],
    ], source: 'GAM Research (assumptions.json; the two lines are checked against model revenue in RUBICON.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Other income and interest: built from their parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Other income', n1(FY26.otherIncome), ...AS.otherIncome.map(n1), `FY27E: Q1 actual ₹${n1(Q1OI)} cr (incl. the ₹3.6 cr one-off) + ${TY}% on ~₹${IPO_DEP_AVG} cr of unspent IPO money for three quarters + ~₹${n1(MISC)} cr a year of other items; FY28-29E: ${TY}% on ~₹${WORK_CASH} cr of working cash + ₹${n1(MISC)} cr. Build ${oiBuild.map(n1).join(' / ')}`],
      ['Interest', n1(A.interest[X.b]), ...AS.interest.map(n1), `FY27E: Q1 ₹${n1(Q1.interest)} cr + 3 × ~₹9.5 cr; FY28-29E: ~11% all-in on ~₹345 / 330 cr of borrowings and leases. Build ${intBuild.map(n1).join(' / ')}`],
    ], source: 'AR FY26 note 23; Q1FY27 results; GAM (checked in RUBICON.ctx.js)' } },
    { p: `The engine starts from net cash of ₹${n0(cashPath[0])} cr at Mar-26 and ends FY27E-29E at ₹${cashPath.slice(1).map(n0).join(' / ')} cr (negative = net debt). We do not credit other income on the engine's treasury line (yield 0) because the build above already covers it.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one standing target (MOFSL ₹${n0(mo.tp)}, 70x 12M forward); its multiple doubled in ten months`,
  blocks: [
    { p: `Coverage is thin for a ₹${n0(Math.round(price * X.SHARES / 100) * 100)} cr company. Only Motilal Oswal (MOFSL), which hosts the company's results calls, had a published target standing on 30-Sep-2026: **Buy, ₹${n0(mo.tp)}** (15-Aug-2026), on **70x 12-month-forward EPS**, after a fourth quarter ahead of its estimates. Its target has risen from ₹740 at initiation (Oct-2025, 35x) to ₹1,160 (May-2026, 45x) to ₹1,915, mostly through the multiple. S&P Global's consensus on aggregator sites showed two analysts with an average target of ₹${n0(CONS.avgTp)} (range ₹${n0(CONS.low)}-${n0(CONS.high)}), last updated ${shortDate(CONS.asOf)}, before the re-rating; the second broker is not named and we show it as context only. IPO notes (Oct-2025) carried no targets.` },
    { exhibit: { type: 'table', title: 'The street on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Standing?', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), `${s.method} ${s.multiple} ${s.on}`, s.standing ? 'Yes' : 'Superseded', s.thesis]),
      ['S&P Global consensus (2 analysts)', shortDate(CONS.asOf), '–', `${n0(CONS.avgTp)} (${n0(CONS.low)}-${n0(CONS.high)})`, 'n.d.', 'Context only', 'Before the Jun-Sep 2026 re-rating'],
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E**`, '', 'Own forward P/E since Jan-2026 × the sector\'s move'] },
    ], source: D.street.note } },
    { exhibit: { type: 'table', title: "MOFSL's multiple on our EPS", head: ['Multiple and year', 'Our EPS for that year (₹)', 'Value (₹)', 'MOFSL target (₹)'], rows: [
      ['70x 12M forward from Aug-2026 (~½ FY27E + ½ FY28E)', n1((epsU[0] + epsU[1]) / 2), n0(Math.round(atOurs.fwd12 / 10) * 10), n0(mo.tp)],
      ['70x FY28E', n1(epsU[1]), n0(Math.round(atOurs.fy28 / 10) * 10), ''],
      ['70x Sep-28E (our basis)', n1(epsSep28), n0(Math.round(70 * epsSep28 / 10) * 10), ''],
      { hl: true, cells: ['**GAM: ' + MULT.base + 'x Sep-28E**', `**${n1(epsSep28)}**`, '**{{dcf.tp|num}}**', ''] },
    ], source: 'MOFSL (via Trendlyne); GAM' } },
    { p: `**Where we stand.** Our EPS is close to MOFSL's growth path; the gap is the multiple. MOFSL's 70x is roughly where Rubicon has traded since July (forward P/E ${n1(X.HB_brk.med)}x median since 1-Jun-2026); our ${MULT.base}x is its median since 1-Jan-2026 (${n1(HB.med)}x) times the pharma set's move over the same window (×${k.toFixed(3)}). MOFSL set 35x at initiation as a 30% premium to the sector's 27x; the summaries of its later notes attribute the higher multiples to better earnings visibility.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [c]), source: 'Company filings and calls; broker summaries to 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { q1, forecasts, street };
