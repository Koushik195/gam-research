// GAIL report, part 5: the street and the valuation (SOTP on Sep-28E EV/EBITDA; P/E and DCF cross-checks; scenarios;
// peers). Own forward core EV/EBITDA median since Apr-2021 × gas-set move vs five-year medians (PLAYBOOK §4, §7c).
const X = require('./GAIL.ctx');
const { D, F, n0, n1, pc1, half, price, mv, OWN, evByFy, evTroughFy, sectorMv, k, evMove, peMove, P, PEERS, USED, EXCL, WIDE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, kPe, FM, SP, ebSep, rating, ST, withTp, medTp, ASOF_TXT, fwdEvNow, fwdPe, STK, listedMv, listedBook, reval, sh, segSep } = X;
const r5 = v => Math.round(v / 5) * 5;
const isOp = p => !!(p.mult) && !/net debt/.test(p.name);
const rest = SP.filter(p => !isOp(p)).reduce((s, p) => s + p.value, 0);
const atMult = m => n0(r5((ebSep * m + rest) / sh));
const atMv = d => n0(r5((ebSep * MULT.base + rest - reval.base + (listedMv * (1 - d / 100) - listedBook)) / sh));
const epsSep = (F.eps[1] + F.eps[2]) / 2;
const fmtD = d => d.split('-').reverse().join('-');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four BUYs at ₹200-206 (median ₹${n0(medTp)}), all after Q1`,
  blocks: [
    { p: `Four fundamental targets stood on ${ASOF_TXT}, all written after the Q1FY27 results: Motilal Oswal BUY ₹206 and Prabhudas Lilladher BUY ₹206 (1-2 Aug), Geojit BUY ₹200 (19-Aug) and Emkay BUY ₹200 (upgraded from ADD on 24-Sep). Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}). Morgan Stanley (Equal-weight) and Macquarie (Outperform) also published; their targets are not in our sources. Three of the four value the standalone segments on EV/EBITDA or PBIT and add investments; PL uses 12x FY28E core EPS plus investments. The street is united on the thesis: transmission volumes recover, marketing earns its ~₹4,500 cr, Pata breaks even, and the stock is cheap against its history.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'GAIL calls and ARs; broker notes; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus stakes gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E core EBITDA`,
  blocks: [
    { h: 'How the street values GAIL' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [4, 7], rows: [
      ...ST.map(s => [s.broker, fmtD(s.date), s.rating, s.tp ? n0(s.tp) : 'n.a.', s.method, s.multiple || '–', s.earningsYear || '–', s.thesis || '–']),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: segment EV/EBITDA − net debt + listed stakes at market less 20%**', `**${MULT.base}x**`, '**Sep-28E**', 'Good pipes, volatile rest; the sector has de-rated'] },
    ], source: 'MOSL, Emkay (2-Aug) and PL notes read in full; Emkay 24-Sep via Business Today; Geojit via DSIJ; MS and Macquarie via IIFL (3-Aug-2026). n.a. = not in our sources' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values GAIL on segment EV/EBITDA plus investments, so we measure the market's own price for the operating business: market value plus debt, less cash, less the listed stakes at that week's market value less 20% and the unlisted investments at book (exactly what our SOTP adds back), divided by the next full year's standalone EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close. FY23 is left out as a trough (EBITDA ₹6,698 cr, below half of FY22's ₹13,839 cr). Our ${MULT.base}x applies to EBITDA before other income.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward core EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough year left out: ${evTroughFy.join(', ')}; with it ${n1(OWN.all)}x. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Gas peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: GSPL (merged, no price), Gujarat Energy (${pc1(evMove.GUJENERGY)}, distorted by the May-2026 merger). GAIL itself (${pc1(evMove.GAIL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', `MOSL 6.5-8.5x by segment (blended ~7.6x), Emkay blended 6.7x; both add investments. On the same weekly data, EV less ALL investments at book (IOC's method) has a median of ${n1(OWN.book)}x, because it leaves the stakes' market premium inside the "core" multiple`, 'Shown, not applied'],
      ['6. Growth and returns', `Sep-28E EBITDA ₹${n0(ebSep)} cr vs ₹14,318 cr in FY25: EBITDA CAGR FY26-29E ~14% from a depressed FY26 but ~2% a year from FY25. ROE ~11% in FY28-29E vs a cost of equity of ~11.9%`, 'No uplift (§7c)'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; peers' Screener files at the NSE close; GAM estimates FY27-28E EBITDA` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, isOp(p) ? `₹${n0(p.metric)} cr` : (/net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Listed stakes: ${STK.map(s => `${s.name} ₹${n0(s.mv)} cr`).join('; ')} = ₹${n0(listedMv)} cr at market (NSE closes on ${ASOF_TXT}; China Gas at its AR FY26 implied value); Mar-26 book ₹${n0(listedBook)} cr. Unlisted at cost ₹${n0(X.unlistedBook)} cr inside net debt. Shares 657.5 cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt + stakes`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward core EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'Core EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward core EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM (FY23 trough weeks shown, not in the median)' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: GAIL's own forward P/E on standalone EPS (before the FY25 settlement) has a median of ${n1(PEOWN.med)}x since Apr-2021 (${n1(PEOWN.rep)}x on reported EPS${FM ? `; the house function on consolidated EPS gives ${n1(FM.median)}x` : ''}); gas peers' P/Es are ${pc1(SENSMV.pe)} against their medians, so ${PEMULT.base}x Sep-28E EPS gives ₹${n0(mv('pe').value)}. The DCF (₹${n0(mv('dcf').value)}) needs a 10% EBITDA margin for a decade with capex at 5% of revenue. All three methods land well below the price; the stock at ₹${n1(price)} already pays ${n1(fwdPe)}x our FY28E EPS.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Sector move incl. Gujarat Energy', `${pc1(SENSMV.withGujEnergy)} → ${half(OWN.med * (1 + SENSMV.withGujEnergy / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withGujEnergy / 100)))],
      ['Widened oil & gas set (+ ONGC, Oil India, IOC, BPCL, Coal India, Reliance, MRPL, CPCL)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['No sector move (bull multiple)', `${MULT.bull}x`, atMult(MULT.bull)],
      ['Trough year kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${half(OWN.all * k)}x`, atMult(half(OWN.all * k))],
      ['IOC-style multiple (all investments at book) with our stake add-back', `${n1(OWN.book)}x × ${k.toFixed(3)} → ${half(OWN.book * k)}x (double counts the stakes' premium)`, atMult(half(OWN.book * k))],
      ['Listed stakes at full market value', 'No 20% discount', atMv(0)],
      ['Street EBITDA (Emkay FY28E ₹16,504 cr) at our multiple', `+₹${n0(16504 - F.ebitda[1])} cr EBITDA × ${MULT.base}x`, n0(r5((ebSep + 16504 - F.ebitda[1]) * MULT.base / sh + rest / sh))],
      ['Street median target', `₹${n0(medTp)} = ${n1((medTp * sh - rest) / ebSep)}x Sep-28E EBITDA on our other parts`, n0(medTp)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E; stakes at market less 20%.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each ₹1,000 cr of EBITDA is ~₹${n1(1000 * MULT.base / sh)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC ~10.8% (beta set to 0.72 so the engine\'s rate equals our WACC; cost of equity 11.9%). Investments at book, not market, in the DCF.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Gas and wider oil & gas peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.filter(p => !p.missing && p.symbol !== 'GSPL').map(p => [p.symbol === 'GAIL' ? '**GAIL (consolidated)**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. GSPL (merged, last traded May-2026) not shown.` } },
  ],
};

module.exports = { street, valuation, segSep };
