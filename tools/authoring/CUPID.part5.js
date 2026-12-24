// Cupid report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own one-year-forward P/E median since Apr-2021
// x the FMCG sector's five-year move; EV/EBITDA and DCF cross-checks; regime-break windows as flagged sensitivities; peers).
const X = require('./CUPID.ctx');
const { D, F, V, AS, n0, n1, n2, pc, pc1, price, mv, OWN, OWNC, OWN25, OWN12, FM, HB, byFY, sector, k, dr5, subsets, P, PEERS, USED, PH, med5, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, sectorEv, rating, ST, ASOF_TXT, sepNow, fwdNow, fwd27, trailPe, epsRep, guideEps, impliedPeGuide } = X;
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const bob = ST[0];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers Cupid; the only forecasts on record are management\'s',
  blocks: [
    { p: `${D.street.methodSummary}` },
    { exhibit: { type: 'table', title: 'Broker coverage on record', head: ['Broker', 'Date', 'Rating', 'Target', 'Standing on 30-Sep-2026?'], rows: [
      [bob.broker, bob.date, bob.rating, `₹${bob.tpReported} (pre-bonus, pre-split)`, 'No: stale (nine years old)'],
      ['BOB Capital Markets', '2016-07-18', 'Buy', '₹432 (pre-bonus, pre-split)', 'No: stale'],
    ], source: 'Trendlyne research-reports page for CUPID. Street median: none (no standing target).' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'GAM Research, from AR FY26, company presentations and Screener data' } },
  ],
};

const sensRows = [
  row('**Since 1-Oct-2023 (after the change of control; flagged)**', ALT.coc, `Own median ${n1(OWNC.med)}x × the peers' move over the same window (${pc1(subsets.coc)})`),
  row('**Since 1-Apr-2025 (flagged)**', ALT.a25, `Own median ${n1(OWN25.med)}x × the peers' move since Apr-2025 (${pc1(subsets.a25)})`),
  row('**Last 12 months (flagged)**', ALT.last12, `Own median ${n1(OWN12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.last12)}): a window made almost entirely of the re-rating`),
  row('Pharma set instead of FMCG (healthcare consumables view)', ALT.pharma, `Nine-name pharma set, names outside the set: ${pc1(subsets.pharma)}`),
  row('Every weekly close instead of every fifth', ALT.weekly, `Median ${n1(OWN.med)}x (${OWN.n} weeks) × ${k.toFixed(3)}`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(FM.median)}x on base EPS`),
  ['Management\'s May-2026 profit targets at today\'s price', `Sep-28E EPS ₹${n2((guideEps.fy28May + guideEps.fy29May) / 2)}`, `the price implies ${n1(impliedPeGuide)}x`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E on our numbers`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'Method' },
    { p: `With no broker coverage, we use the house method for FMCG and personal-products companies: P/E on Sep-28E EPS (half FY28E, half FY29E, the year ahead the market will look at in September 2027). The multiple comes from Cupid's own one-year-forward P/E history since April 2021, moved by how far the house FMCG set has de-rated against its five-year medians (PLAYBOOK §4, §7c).` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since 1-Apr-2021, house function (every fifth weekly close; reported EPS FY23-26, ours for FY27-28E): median ${n1(FM.median)}x (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x; ${HB.n} points). By forward year: ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Trough years: none (forward EPS never below half the prior three-year peak; FY23 ₹${epsRep[2023]} vs ₹${epsRep[2020]})`, `${n1(FM.median)}x`],
      ['2. Sector move (five years)', `FMCG peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Cupid is outside the house set, so all 11 are used (Nestle India and Jyothy Labs excluded by the playbook)`, `× ${k.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `The stock re-rated after the 2023 change of control (forward ${n1(byFY(2024).med)}x on FY24 EPS) and again in 2025-26 (${n1(byFY(2027).med)}x on FY27 EPS, ${n1(byFY(2028).med)}x on our FY28E since April 2026). Published on the rule; the post-break windows are flagged sensitivity rows below. Turnaround rule not met: FY22-23 EPS were low but positive and normal for the company`, 'Rule as written'],
      ['4. Growth', `Our EPS grows ~${Math.round(X.epsCagr)}% a year FY26-29E; management's targets imply more`, 'No adjustment (§7c)'],
      ['5. Peers', `FMCG median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Cupid ${n1(trailPe)}x trailing, ${n1(fwd27)}x FY27E, ${n1(fwdNow)}x FY28E`, 'Cupid trades at ~6x the FMCG median'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'Well above the cost of capital'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x) on bull EPS. Bear: 25th percentile, moved (${n1(HB.p25)}x × ${k.toFixed(3)}) on bear EPS`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in standalone page: weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(OWN.med)}x on every weekly close; ${n1(fwdNow)}x now; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY23-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and sensitivity windows vs the share price', unit: '₹ per share (base EPS)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Since Oct-2023', 'Last 12 months', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.coc), tpAt(ALT.last12), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-42E, cost of capital {{dcf.ke|n1}}%, g ${AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: `GAM Research. EV/EBITDA multiple: own one-year-forward EV/EBITDA median since Apr-2021 ${n1(EVS.med)}x × the FMCG peers' EV/EBITDA move (${pc1(sectorEv)}).` } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (₹${n0(mv('ev').value)}) agrees with the target; the DCF (₹${n0(mv('dcf').value)}) is higher because it credits fifteen years of growth fading from ~24% to ${AS.dcf.fadeGrowthTo}% at margins that stay near 27-33%. Even so, it is ${Math.round((1 - mv('dcf').value / price) * 100)}% below the price. To reach ₹${n0(price)} on our Sep-28E EPS, the stock needs ${n1(sepNow)}x; on management's targets, ${n1(impliedPeGuide)}x.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec regime-break decision, later windows, other peer sets, growth and returns views are shown, not added to the base multiple.' } },
    { callout: `**Which value would we underwrite?** Not the rule's ₹${n0(V.tp)} with conviction: Cupid today is not the business that traded at 8-14x in 2021-23, and the post-change-of-control window (${ALT.coc}x → ₹${n0(tpAt(ALT.coc))}) is a fairer description of the new regime. But no defensible window reaches the price: the most generous one, the last 12 months, is made of the re-rating itself and still gives ₹${n0(tpAt(ALT.last12))}. The rating would be ${rating} on every row in the table.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta ${AS.dcf.beta}, risk-free ${AS.dcf.rf}%, equity risk premium ${AS.dcf.erp}%; net cash, so the cost of equity is the discount rate. Net cash includes the strategic stakes at Mar-26 book value and excludes the ~₹212 cr of unconverted Baazar Style warrants (engine limit).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed FMCG peers (and Cupid)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.filter(p => p.symbol !== 'CUPID' && !PH.includes(p.symbol)).map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe > 0 ? n1(p.pe) : '–', med5[p.symbol] != null ? n1(med5[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', p.evEbitda > 0 ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']).concat([[`**Cupid**`, n0(Math.round(X.mcap / 100) * 100), n0(X.A.sales[X.b]), `${X.FY26.ebitdaMarginPct}%`, `${n1(trailPe)} (trailing, four quarters to Jun-26)`, '–', '–', '–', '{{F.roe.0|pct}} FY27E']]), source: `asof-peers.js at the ${ASOF_TXT} close; Screener.in five-year P/E series` } },
  ],
};

module.exports = { street, valuation };
