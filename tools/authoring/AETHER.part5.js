// Aether Industries report, part 5: Q1FY27 and guidance, our forecasts vs the street, the street view.
const X = require('./AETHER.val');
const { C, D, F, A, AS, n0, n1, Q1, YRS, KEYS, LBL, LINES, cashPath, KD, LEASE_INT, CAPIT, intBuild, epsU, hsie, hsieNow, kie, ST, gapE, rating, MULT, HB, k, sector, shortDate, price, epsSep28, implPeAtPrice, medTp, sep } = X;

const q1 = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +27%, EBITDA +31%, profit +33%; CEM +75%; ~30% margin guidance kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', '256.6', n1(Q1.revenue), `+${Q1.revenueGrowthPct}%`],
      ['  CEM', '94.7', n1(Q1.cem), '+75%'], ['  LSM', '132.5', n1(Q1.lsm), '−5% (price +22.5%, volume −22%)'], ['  CRAMS', '25.1', n1(Q1.crams), '+20%'],
      ['Gross margin', `${C.q1fy27.grossMarginQ1fy26Pct}%`, `${Q1.grossMarginPct}%`, '+190bp'],
      ['EBITDA (before other income)', '81.2', n1(Q1.ebitda), `margin ${Q1.ebitdaMarginPct}% (31.6%); company basis Q1FY26 ₹78.5 cr after ₹2.6 cr exceptional`],
      ['Other income', '2.1', n1(Q1.otherIncome), 'Includes the final fire-insurance settlement (not broken down)'],
      ['Depreciation', '14.2', n1(Q1.dep), 'Site 3++ and Magnum blocks'],
      ['Finance cost', '4.8', n1(Q1.financeCost), 'Borrowings ₹522 cr at Jun-26'],
      { hl: true, cells: ['**Net profit**', '**47.0**', `**${n1(Q1.pat)}**`, `**+${Q1.patGrowthPct}%**`] },
    ], source: 'Q1FY27 investor presentation and FAQ (31-Jul-2026); call (31-Jul-2026); Screener.in' } },
    { bullets: Q1.commentary },
    { exhibit: { type: 'table', title: 'What management guides', head: ['Item', 'Guidance (dated on or before 30-Sep-2026)'], wide: [1], rows: Object.entries(C.guidance).filter(([kk]) => kk !== 'src').map(([kk, v]) => [kk, v]), source: C.guidance.src } },
    { callout: '**Why it matters:** Q1 confirmed the contract ramp-up (CEM +75%) and that LSM pricing held. Profit grew faster than revenue partly because other income rose (₹7.7 cr vs ₹2.1 cr). The next test is whether Magnum\'s first LSM products and two new blocks add revenue from Q2-Q3 without hurting margins.' },
  ],
};

const fmtSt = (s, key, f) => (s?.[key] ? YRS.map(y => f(s[key][y])).join(' / ') : '–');
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}, ${Math.round(-gapE[0])}-${Math.round(-gapE[1])}% below HSIE on revenue, margins, depreciation and interest`,
  blocks: [
    { p: `We forecast revenue of {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])}. HSIE (1-Jul-2026) has ₹${hsie.eps.FY27E} / ${hsie.eps.FY28E} / ${hsie.eps.FY29E}. The gaps: revenue 6-11% lower (we are slower on Magnum), margin 1-2 points lower from FY28, and higher depreciation and interest because our engine funds ~₹190-300 cr a year of extra working capital with debt. No consensus EPS table dated on or before 30-Sep was available to us.` },
    { exhibit: { type: 'table', title: 'GAM vs HSIE (FY27E / FY28E / FY29E)', head: ['', 'GAM', 'HSIE (1-Jul-2026)', 'Gap FY28E'], rows: [
      ['Revenue (₹ cr)', F.sales.map(n0).join(' / '), fmtSt(hsie, 'sales', n0), `${Math.round((F.sales[1] / hsie.sales.FY28E - 1) * 100)}%`],
      ['EBITDA (₹ cr)', F.ebitda.map(n0).join(' / '), fmtSt(hsie, 'ebitda', n0), `${Math.round((F.ebitda[1] / hsie.ebitda.FY28E - 1) * 100)}%`],
      ['EPS (₹)', epsU.map(n1).join(' / '), fmtSt(hsie, 'eps', n1), `${Math.round(gapE[1])}%`],
    ], source: 'GAM; HSIE company update (1-Jul-2026). HSIE\'s later notes (14-Jul ADD) were not readable in full' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...KEYS.filter(kk => kk !== 'flop').map(kk => [`${LBL[kk]} (₹ cr)`, ...LINES[kk].map(n0), { cem: 'Q1 run-rate + Milliken ramp + Magnum CEM blocks', lsm: 'Price held 2-3 quarters; Magnum products from Q2FY27', crams: 'Fume-hood expansion; new R&D centre Q2FY28', other: 'Export incentives; no insurance claims' }[kk]]),
      ['Revenue (₹ cr)', ...X.buildTot.map(n0), 'Sum of the lines (= model revenue)'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Guidance ~30% for FY27'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'Guidance ₹300-350 cr for FY27; ~₹1,500-1,600 cr over four years'],
      ['Depreciation (₹ cr)', ...F.dep.map(n0), `${AS.depRateOnGrossBlock}% of gross block incl. capex (Q1FY27 ₹21.4 cr)`],
      ['Interest (₹ cr)', ...AS.interest.map(n1), `${KD}% on average net debt (₹${cashPath.map(v => n0(-v)).join(' → ')} cr) + ₹${LEASE_INT} cr leases − capitalised ₹${CAPIT.join('/')} cr`],
      ['Other income (₹ cr)', ...AS.otherIncome.map(n1), 'Q1 ₹7.7 cr + ~₹1 cr a quarter; then ~₹4 cr; no forex'],
      ['Tax rate', ...AS.taxRate.map(t => t + '%'), 'FY26 24.6%'],
    ], source: 'GAM Research (assumptions.json; build checked in AETHER.ctx.js)' } },
    { p: `**Other income** is built from its parts: FY26's ₹20.9 cr was ₹4.6 cr of interest (on QIP deposits, now spent), ₹16.1 cr of forex gains and ₹0.3 cr other (AR note 31). With no cash left and no forex forecast, FY27E is ₹${n1(AS.otherIncome[0])} cr (Q1's ₹7.7 cr plus ~₹1 cr a quarter) and ~₹4 cr after. **Interest** is built on the engine's net-debt path: ₹${intBuild.map(n1).join(' / ')} cr (FY26 ₹18.1 cr after ₹10.5 cr capitalised).` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage; HSIE ADD at ₹${n0(hsieNow.tp)} (14-Jul-2026) is the only standing target we could confirm`,
  blocks: [
    { p: `Aether has little public broker coverage. HDFC Securities (HSIE) kept BUY with a ₹${n0(hsie.tp)} target on 1-Jul-2026 after a site visit (EPS FY27-29E ₹${hsie.eps.FY27E} / ${hsie.eps.FY28E} / ${hsie.eps.FY29E}; the target is ~45x its FY28E EPS), then cut to ADD with a ₹${n0(hsieNow.tp)} target on 14-Jul-2026 as the stock rose. Kotak Institutional Equities initiated at REDUCE (₹810) in Dec-2024 and valued the stock on DCF at ₹${n0(kie.tp)} in Jun-2025, calling it "not inexpensive"; we found no later Kotak note. Our target is ${Math.round((1 - X.V.tp / medTp) * 100)}% below HSIE's.` },
    { exhibit: { type: 'table', title: 'The street on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Standing?', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method ? `${s.method}${s.on ? ' ' + s.on : ''}` : 'n.d.', s.standing ? 'Yes' : 'No (superseded / stale)', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E**`, '', 'Contract shift is real; returns and cash are not; own forward P/E × the sector\'s de-rating gives far less than the price'] },
    ], source: D.street.note } },
    { exhibit: { type: 'table', title: 'What the price and the street pay, on our EPS', head: ['Yardstick', 'Multiple and year', 'Our EPS (₹)', 'Value (₹)'], rows: [
      ['HSIE (1-Jul)', '~45x FY28E', n1(epsU[1]), n0(Math.round(45 * epsU[1] / 10) * 10)],
      ['HSIE multiple on Sep-28E', '45x Sep-28E', n1(sep(epsU)), n0(Math.round(45 * sep(epsU) / 10) * 10)],
      ['The share price', `${n1(implPeAtPrice)}x Sep-28E`, n1(epsSep28), n0(price)],
      { hl: true, cells: ['**GAM**', `**${MULT.base}x Sep-28E**`, `**${n1(epsSep28)}**`, '**{{dcf.tp|num}}**'] },
    ], source: 'HSIE; GAM' } },
    { p: `**Where we stand.** Our EPS is ${Math.round(-gapE[1])}% below HSIE's for FY28 and our multiple is lower. Aether's own one-year-forward P/E since Oct-2022 has a median of ${n1(HB.med)}x; specialty-chemical peers trade ${Math.abs(Math.round(sector))}% below their medians over the same window; ${n1(HB.med)}x × ${k.toFixed(3)} gives ${MULT.base}x. The price assumes Aether keeps its past premium while its sector has de-rated, and that Magnum's growth arrives on time. The rule's result is a ${rating}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [c]), source: 'Filings, calls and broker notes to 30-Sep-2026' } },
  ],
};

module.exports = { q1, forecasts, street };
